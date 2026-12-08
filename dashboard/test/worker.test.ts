import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import type { runPipeline } from '@/lib/render/pipeline';
import { claimNext, enqueue, readQueue, workerAlive } from '@/lib/render/queue';
import { readStatusFile } from '@/lib/render/status';
import { CANCEL_SIGNALS, runWorker } from '@/lib/render/worker';
import type { Ctx } from '@/lib/types';
import { EP01_FOLDER, ep01, fakeRunner, makeRenderRoot, snapshot } from './helpers/renderFixture';

let root: string;
let ctx: Ctx;
let setEntries: Awaited<ReturnType<typeof makeRenderRoot>>['setEntries'];
beforeEach(async () => { ({ root, ctx, setEntries } = await makeRenderRoot()); });
afterEach(() => fsp.rm(root, { recursive: true, force: true }));

const lockFile = () => path.join(root, '.render-status', 'worker.lock');
const noSignals = { signals: null, kill: async () => true };

function fakePipeline(order: string[], track: { active: number; max: number }, delay = 15): typeof runPipeline {
  return async (_ctx, id) => {
    track.active++;
    track.max = Math.max(track.max, track.active);
    order.push(id);
    await new Promise((r) => setTimeout(r, delay));
    track.active--;
    return { ok: true, delivered: id, loudness: { lufs: -13.6, dbtp: -1.2, lra: null, targetI: -13, limiter: 0.8 } };
  };
}

describe('runWorker', () => {
  test('processes items one at a time, in order', async () => {
    for (const id of ['x/s1/01', 'x/s1/02', 'x/s1/03']) await enqueue(root, id, { overwrite: false });
    const order: string[] = [];
    const track = { active: 0, max: 0 };
    await runWorker(ctx, { ...noSignals, pipeline: fakePipeline(order, track) });
    expect(order).toEqual(['x/s1/01', 'x/s1/02', 'x/s1/03']);
    expect(track.max).toBe(1);
    expect((await readQueue(root)).items).toEqual([]);
    expect(fs.existsSync(lockFile())).toBe(false);
  });

  test('picks up items enqueued while it runs', async () => {
    await enqueue(root, 'x/s1/01', { overwrite: false });
    const order: string[] = [];
    const base = fakePipeline(order, { active: 0, max: 0 });
    let added = false;
    await runWorker(ctx, {
      ...noSignals,
      pipeline: async (...a) => {
        if (!added) { added = true; await enqueue(root, 'x/s1/02', { overwrite: false }); }
        return base(...a);
      },
    });
    expect(order).toEqual(['x/s1/01', 'x/s1/02']);
  });

  test('worker resets leftover running item to queued and runs it', async () => {
    await enqueue(root, 'x/s1/01', { overwrite: true });
    await enqueue(root, 'x/s1/02', { overwrite: false });
    await claimNext(root); // a crashed worker left x/s1/01 running
    await fsp.writeFile(lockFile(), JSON.stringify({ pid: 999_999_9, updatedAt: new Date().toISOString() })); // dead pid
    expect(workerAlive(root)).toBe(false);
    const seen: [string, boolean][] = [];
    await runWorker(ctx, {
      ...noSignals,
      pipeline: async (_c, id, o) => { seen.push([id, o.overwrite]); return { ok: false, error: 'x' }; },
    });
    expect(seen).toEqual([['x/s1/01', true], ['x/s1/02', false]]);
    expect(fs.existsSync(lockFile())).toBe(false);
  });

  test('second runWorker exits while lock is alive', async () => {
    await enqueue(root, 'x/s1/01', { overwrite: false });
    const lock = JSON.stringify({ pid: process.pid, updatedAt: new Date().toISOString() });
    await fsp.writeFile(lockFile(), lock);
    let ran = false;
    const logs: string[] = [];
    await runWorker(ctx, { ...noSignals, log: (s) => logs.push(s), pipeline: async () => { ran = true; return { ok: false, error: 'x' }; } });
    expect(ran).toBe(false);
    expect(logs.join('\n')).toMatch(/another worker is running/);
    expect(await fsp.readFile(lockFile(), 'utf8')).toBe(lock); // untouched
    expect((await readQueue(root)).items).toHaveLength(1);
  });

  test('two workers started together: only one runs the jobs', async () => {
    for (const id of ['x/s1/01', 'x/s1/02']) await enqueue(root, id, { overwrite: false });
    const order: string[] = [];
    const track = { active: 0, max: 0 };
    const p = fakePipeline(order, track, 30);
    await Promise.all([runWorker(ctx, { ...noSignals, pipeline: p }), runWorker(ctx, { ...noSignals, pipeline: p })]);
    expect(order).toEqual(['x/s1/01', 'x/s1/02']);
    expect(track.max).toBe(1);
  });

  test('heartbeats the lock while running', async () => {
    await enqueue(root, 'x/s1/01', { overwrite: false });
    const stamps: string[] = [];
    await runWorker(ctx, {
      ...noSignals,
      heartbeatMs: 20,
      pipeline: async () => {
        for (let i = 0; i < 4; i++) {
          await new Promise((r) => setTimeout(r, 30));
          stamps.push(JSON.parse(await fsp.readFile(lockFile(), 'utf8')).updatedAt);
        }
        return { ok: false, error: 'x' };
      },
    });
    expect(new Set(stamps).size).toBeGreaterThan(1);
  });

  test('a UI cancel (queue flag) kills the running child via the poll', async () => {
    await setEntries([ep01()]);
    await enqueue(root, 'still-unsolved/s1/01', { overwrite: true });
    const killed: number[] = [];
    let finishRender: ((r: { code: null; signal: string }) => void) | null = null;
    let renderPid = 0;
    const { run } = fakeRunner({ onRender: ({ pid, finish }) => { renderPid = pid; finishRender = finish; } });
    const done = runWorker(ctx, {
      signals: null,
      deps: { run, trash: async () => { throw new Error('must not trash'); } },
      kill: async (pid) => { killed.push(pid); finishRender?.({ code: null, signal: 'SIGTERM' }); },
    });
    while (!renderPid) await new Promise((r) => setTimeout(r, 10));
    const { requestCancel } = await import('@/lib/render/queue');
    await requestCancel(root, 'still-unsolved/s1/01', { kill: async () => {} }); // flag only; worker poll kills
    await done;
    expect(killed).toContain(renderPid);
    expect(await readStatusFile(root, 'still-unsolved/s1/01')).toMatchObject({ status: 'cancelled' });
    expect((await readQueue(root)).items).toEqual([]);
  });
});

describe('fencing', () => {
  test('a worker whose lock is taken over stops: no swap, no finishItem, foreign lock untouched', async () => {
    await setEntries([ep01()]);
    await enqueue(root, 'still-unsolved/s1/01', { overwrite: true });
    const before = await snapshot(path.join(root, EP01_FOLDER));
    const foreign = JSON.stringify({ pid: process.pid, token: 'other-worker', updatedAt: new Date().toISOString() });
    let calledTrash = false;
    const killed: number[] = [];
    const { run } = fakeRunner({
      onRender: ({ finish }) => {
        setTimeout(async () => { await fsp.writeFile(lockFile(), foreign); finish(); }, 20);
      },
    });
    const logs: string[] = [];
    await runWorker(ctx, { signals: null, deps: { run, trash: async () => { calledTrash = true; } }, kill: async (p) => { killed.push(p); }, log: (s) => logs.push(s) });
    expect(calledTrash).toBe(false);
    expect(await snapshot(path.join(root, EP01_FOLDER))).toEqual(before);
    expect(await fsp.readFile(lockFile(), 'utf8')).toBe(foreign);
    expect((await readQueue(root)).items.map((i) => [i.id, i.state])).toEqual([['still-unsolved/s1/01', 'running']]);
    expect(logs.join('\n')).toMatch(/taken over/);
  });

  test('a live holder with an hour-old heartbeat is never displaced (identity still matches)', async () => {
    await enqueue(root, 'x/s1/01', { overwrite: false });
    const { ownStartTime } = await import('@/lib/render/queue');
    // This test process plays the sleeping worker: live pid, its real start time, heartbeat an hour old.
    await fsp.writeFile(lockFile(), JSON.stringify({ pid: process.pid, startTime: ownStartTime(), updatedAt: new Date(Date.now() - 3_600_000).toISOString() }));
    if (process.platform !== 'win32') expect(workerAlive(root)).toBe(true);
    let ran = false;
    await runWorker(ctx, { ...noSignals, pipeline: async () => { ran = true; return { ok: false, error: 'x' }; } });
    if (process.platform !== 'win32') expect(ran).toBe(false);
  });

  test('a stale lock whose pid now belongs to another process is taken over', async () => {
    await enqueue(root, 'x/s1/01', { overwrite: false });
    // Live pid (this process) but a start time an hour earlier: the pid was reused.
    const { ownStartTime } = await import('@/lib/render/queue');
    await fsp.writeFile(lockFile(), JSON.stringify({ pid: process.pid, startTime: ownStartTime() - 3_600_000, updatedAt: new Date(Date.now() - 120_000).toISOString() }));
    let ran = false;
    await runWorker(ctx, { ...noSignals, pipeline: async () => { ran = true; return { ok: false, error: 'x' }; } });
    if (process.platform !== 'win32') expect(ran).toBe(true);
  });

  test('a heartbeat in flight never puts worker.lock back after release', async () => {
    await enqueue(root, 'x/s1/01', { overwrite: false });
    await runWorker(ctx, {
      ...noSignals,
      heartbeatMs: 1,
      pipeline: async () => { await new Promise((r) => setTimeout(r, 30)); return { ok: false, error: 'x' }; },
    });
    await new Promise((r) => setTimeout(r, 50));
    expect(fs.existsSync(lockFile())).toBe(false);
  });
});

describe('ensureWorker', () => {
  test('spawns the detached worker with env passed through, or does nothing when one is alive', async () => {
    const { ensureWorker } = await import('@/lib/render/worker');
    const spawned: { cmd: string; args: string[]; opts: Record<string, unknown> }[] = [];
    const fakeSpawn = ((cmd: string, args: string[], opts: Record<string, unknown>) => {
      spawned.push({ cmd, args, opts });
      return { on: () => {}, unref: () => {}, pid: 999_999_9 };
    }) as unknown as typeof import('node:child_process').spawn;
    expect(ensureWorker(ctx, { spawn: fakeSpawn, dashboardDir: '/dash' })).toEqual({ started: true });
    // The spawn marker records the child so the UI shows it as starting, not paused.
    expect(JSON.parse(fs.readFileSync(path.join(root, '.render-status', 'worker.spawn'), 'utf8'))).toMatchObject({ pid: 999_999_9 });
    expect(spawned[0].cmd).toBe(process.execPath);
    expect(spawned[0].args).toEqual(['--import', 'tsx', path.join('/dash', 'scripts', 'worker.ts')]);
    expect(spawned[0].opts).toMatchObject({ cwd: '/dash', detached: true });
    expect((spawned[0].opts.env as NodeJS.ProcessEnv).CREATOR_ROOT).toBe(root);
    expect(fs.existsSync(path.join(root, '.render-status', 'worker.log'))).toBe(true);
    await fsp.writeFile(lockFile(), JSON.stringify({ pid: process.pid, updatedAt: new Date().toISOString() }));
    expect(ensureWorker(ctx, { spawn: fakeSpawn, dashboardDir: '/dash' })).toEqual({ started: false });
    expect(spawned).toHaveLength(1);
  });
});

describe('signal handling', () => {
  test.each(CANCEL_SIGNALS)('%s kills the running child, marks the job cancelled, keeps the rest queued, exits', async (sig) => {
    await setEntries([ep01()]);
    await enqueue(root, 'still-unsolved/s1/01', { overwrite: true });
    await enqueue(root, 'still-unsolved/s1/02', { overwrite: false });
    const before = await snapshot(path.join(root, EP01_FOLDER));
    const target = new EventEmitter();
    const killed: number[] = [];
    const exits: number[] = [];
    let renderPid = 0;
    let finishRender: ((r: { code: null; signal: string }) => void) | null = null;
    const { run } = fakeRunner({ onRender: ({ pid, finish }) => { renderPid = pid; finishRender = finish; } });
    const done = runWorker(ctx, {
      signals: target as unknown as NodeJS.Process,
      deps: { run, trash: async () => { throw new Error('must not trash'); } },
      kill: async (pid) => { killed.push(pid); finishRender?.({ code: null, signal: 'SIGTERM' }); },
      exit: (c) => { exits.push(c); },
    });
    while (!renderPid) await new Promise((r) => setTimeout(r, 10));
    expect(target.listenerCount(sig)).toBe(1);
    target.emit(sig);
    await done;
    expect(killed).toEqual([renderPid]);
    expect(exits).toEqual([{ SIGINT: 130, SIGTERM: 143, SIGHUP: 129, SIGBREAK: 149 }[sig as string]]);
    expect(await readStatusFile(root, 'still-unsolved/s1/01')).toMatchObject({ status: 'cancelled', childPid: null });
    // The cancelled job leaves the queue; the next one waits (paused) for Resume.
    expect((await readQueue(root)).items.map((i) => [i.id, i.state])).toEqual([['still-unsolved/s1/02', 'queued']]);
    expect(fs.existsSync(lockFile())).toBe(false);
    expect(await snapshot(path.join(root, EP01_FOLDER))).toEqual(before);
    for (const s of CANCEL_SIGNALS) expect(target.listenerCount(s)).toBe(0);
  });

  test('a child that ignores SIGTERM: status is forced to cancelled after the grace period', async () => {
    await setEntries([ep01()]);
    await enqueue(root, 'still-unsolved/s1/01', { overwrite: true });
    const target = new EventEmitter();
    const exits: number[] = [];
    let renderPid = 0;
    const { run } = fakeRunner({ onRender: ({ pid }) => { renderPid = pid; } }); // never finishes
    const done = runWorker(ctx, {
      signals: target as unknown as NodeJS.Process,
      deps: { run },
      kill: async () => {},
      exit: (c) => { exits.push(c); },
      signalGraceMs: 50,
    });
    while (!renderPid) await new Promise((r) => setTimeout(r, 10));
    target.emit('SIGINT');
    await done;
    expect(exits).toEqual([130]);
    expect(await readStatusFile(root, 'still-unsolved/s1/01')).toMatchObject({ status: 'cancelled', error: 'Cancelled (SIGINT)' });
    expect((await readQueue(root)).items).toEqual([]);
  });

  test('one Ctrl-C relayed twice (two SIGINTs 30 ms apart) still runs the full cancel protocol and exits 130', async () => {
    await setEntries([ep01()]);
    await enqueue(root, 'still-unsolved/s1/01', { overwrite: true });
    await enqueue(root, 'still-unsolved/s1/02', { overwrite: false });
    const target = new EventEmitter();
    const exits: number[] = [];
    let renderPid = 0;
    let finishRender: ((r: { code: null; signal: string }) => void) | null = null;
    const { run } = fakeRunner({ onRender: ({ pid, finish }) => { renderPid = pid; finishRender = finish; } });
    const done = runWorker(ctx, {
      signals: target as unknown as NodeJS.Process,
      deps: { run },
      // Slow child teardown: the second SIGINT lands while the first is still waiting on the kill.
      kill: async () => { await new Promise((r) => setTimeout(r, 60)); finishRender?.({ code: null, signal: 'SIGTERM' }); },
      exit: (c) => { exits.push(c); },
    });
    while (!renderPid) await new Promise((r) => setTimeout(r, 10));
    target.emit('SIGINT');
    await new Promise((r) => setTimeout(r, 30));
    target.emit('SIGINT');
    await done;
    expect(exits).toEqual([130]);
    expect(await readStatusFile(root, 'still-unsolved/s1/01')).toMatchObject({ status: 'cancelled', childPid: null });
    expect((await readQueue(root)).items.map((i) => [i.id, i.state, i.cancelRequested])).toEqual([['still-unsolved/s1/02', 'queued', undefined]]);
    expect(fs.existsSync(lockFile())).toBe(false);
  });

  test('a deliberate second signal (after the dedupe window) forces cleanup of a hung child, still exit 130', async () => {
    await setEntries([ep01()]);
    await enqueue(root, 'still-unsolved/s1/01', { overwrite: true });
    const target = new EventEmitter();
    const exits: number[] = [];
    let renderPid = 0;
    const { run } = fakeRunner({ onRender: ({ pid }) => { renderPid = pid; } }); // never finishes
    const t0 = Date.now();
    const done = runWorker(ctx, {
      signals: target as unknown as NodeJS.Process, deps: { run }, kill: async () => {}, exit: (c) => { exits.push(c); },
      signalGraceMs: 60_000, signalDedupeMs: 40,
    });
    while (!renderPid) await new Promise((r) => setTimeout(r, 10));
    target.emit('SIGINT');
    await new Promise((r) => setTimeout(r, 80));
    target.emit('SIGINT');
    await done;
    expect(Date.now() - t0).toBeLessThan(5000);
    expect(exits).toEqual([130]);
    expect(await readStatusFile(root, 'still-unsolved/s1/01')).toMatchObject({ status: 'cancelled' });
    expect((await readQueue(root)).items).toEqual([]);
    expect(fs.existsSync(lockFile())).toBe(false);
  });

  test('signals during delivery never interrupt the swap: exit waits for it, then 130', async () => {
    await enqueue(root, 'x/s1/01', { overwrite: false });
    const target = new EventEmitter();
    const exits: number[] = [];
    let release: () => void = () => {};
    const gate = new Promise<void>((r) => (release = r));
    let inDeliver = false;
    let swapFinished = false;
    const { writeJsonAtomic, statusPath, blankStatus } = await import('@/lib/render/status');
    const done = runWorker(ctx, {
      signals: target as unknown as NodeJS.Process, kill: async () => {}, exit: (c) => { exits.push(c); },
      signalGraceMs: 20, signalDedupeMs: 20,
      pipeline: async (_c, id, _o, deps) => {
        deps.onStep?.('deliver');
        inDeliver = true;
        await gate;
        swapFinished = true;
        await writeJsonAtomic(statusPath(root, id), { ...blankStatus(id), status: 'done' });
        return { ok: true, delivered: id, loudness: { lufs: -13.6, dbtp: -1.2, lra: null, targetI: -13, limiter: 0.8 } };
      },
    });
    while (!inDeliver) await new Promise((r) => setTimeout(r, 5));
    target.emit('SIGINT');
    await new Promise((r) => setTimeout(r, 30));
    target.emit('SIGINT');
    await new Promise((r) => setTimeout(r, 60)); // past dedupe and grace: a forced signal too
    target.emit('SIGTERM');
    await new Promise((r) => setTimeout(r, 100));
    expect(exits).toEqual([]);
    expect(swapFinished).toBe(false);
    release();
    await done;
    expect(swapFinished).toBe(true);
    expect(exits).toEqual([130]);
    expect((await readStatusFile(root, 'x/s1/01'))?.status).toBe('done'); // not overwritten with cancelled
    expect((await readQueue(root)).items).toEqual([]);
    expect(fs.existsSync(lockFile())).toBe(false);
  });

  test('handlers are removed when the queue drains normally', async () => {
    const target = new EventEmitter();
    await runWorker(ctx, { signals: target as unknown as NodeJS.Process, kill: async () => true, pipeline: async () => ({ ok: false, error: 'x' }) });
    for (const s of CANCEL_SIGNALS) expect(target.listenerCount(s)).toBe(0);
  });
});
