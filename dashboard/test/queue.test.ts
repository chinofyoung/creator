import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {
  claimNext, enqueue, finishItem, readQueue, removeQueued, renderOverlay, rendersView, requestCancel, resetRunning,
  lockHolderAlive, ownStartTime, processIdentity, withQueueLock, workerAlive, workerStarting, SPAWN_GRACE_MS,
} from '@/lib/render/queue';
import { blankStatus, statusPath, writeJsonAtomic } from '@/lib/render/status';

let tmp: string;
beforeEach(async () => { tmp = await fsp.mkdtemp(path.join(os.tmpdir(), 'queue-')); });
afterEach(() => fsp.rm(tmp, { recursive: true, force: true }));

const lockFile = () => path.join(tmp, '.render-status', 'worker.lock');

describe('queue', () => {
  test('enqueue twice → one item, already:true', async () => {
    expect(await enqueue(tmp, 'x/s1/01', { overwrite: false })).toEqual({ position: 1, already: false });
    expect(await enqueue(tmp, 'x/s1/01', { overwrite: false })).toEqual({ position: 1, already: true });
    expect((await readQueue(tmp)).items).toHaveLength(1);
  });

  test('a confirmed overwrite upgrades a waiting item', async () => {
    await enqueue(tmp, 'x/s1/01', { overwrite: false });
    await enqueue(tmp, 'x/s1/01', { overwrite: true });
    expect((await readQueue(tmp)).items[0].overwrite).toBe(true);
  });

  test('rejects malformed ids', async () => {
    await expect(enqueue(tmp, '../status', { overwrite: false })).rejects.toThrow(/Invalid episode id/);
  });

  test('10 parallel enqueues of distinct ids → 10 items (lock works)', async () => {
    const ids = Array.from({ length: 10 }, (_, i) => `x/s1/${String(i + 1).padStart(2, '0')}`);
    const res = await Promise.all(ids.map((id) => enqueue(tmp, id, { overwrite: false })));
    expect((await readQueue(tmp)).items.map((i) => i.id).sort()).toEqual(ids);
    expect(res.map((r) => r.position).sort((a, b) => a - b)).toEqual(ids.map((_, i) => i + 1));
  });

  test('claimNext marks first queued running; removeQueued refuses running', async () => {
    await enqueue(tmp, 'x/s1/01', { overwrite: false });
    await enqueue(tmp, 'x/s1/02', { overwrite: true });
    const c = await claimNext(tmp);
    expect(c).toMatchObject({ id: 'x/s1/01', state: 'running' });
    expect(await removeQueued(tmp, 'x/s1/01')).toBe(false);
    expect(await removeQueued(tmp, 'x/s1/02')).toBe(true);
    expect(await removeQueued(tmp, 'x/s1/99')).toBe(false);
    expect((await readQueue(tmp)).items.map((i) => i.id)).toEqual(['x/s1/01']);
    await finishItem(tmp, 'x/s1/01');
    expect((await readQueue(tmp)).items).toEqual([]);
    expect(await claimNext(tmp)).toBeNull();
  });

  test('claimNext drops waiting items whose cancel was requested', async () => {
    await enqueue(tmp, 'x/s1/01', { overwrite: false });
    await enqueue(tmp, 'x/s1/02', { overwrite: false });
    await requestCancel(tmp, 'x/s1/01', { kill: async () => { throw new Error('nothing to kill'); } });
    expect((await claimNext(tmp))?.id).toBe('x/s1/02');
  });

  test('claimNext runs whenEmpty inside the queue lock, so an enqueue cannot slip in before it', async () => {
    const events: string[] = [];
    const claim = claimNext(tmp, {
      whenEmpty: async () => {
        events.push('empty:start');
        await new Promise((r) => setTimeout(r, 80));
        events.push('empty:end');
      },
    });
    await new Promise((r) => setTimeout(r, 20));
    const enq = enqueue(tmp, 'x/s1/01', { overwrite: false }).then(() => events.push('enqueued'));
    expect(await claim).toBeNull();
    await enq;
    expect(events).toEqual(['empty:start', 'empty:end', 'enqueued']);
  });

  test('resetRunning puts a running item back to queued, dropping cancelled ones', async () => {
    await enqueue(tmp, 'x/s1/01', { overwrite: false });
    await claimNext(tmp);
    await resetRunning(tmp);
    expect((await readQueue(tmp)).items[0].state).toBe('queued');
    await claimNext(tmp);
    await requestCancel(tmp, 'x/s1/01', { kill: async () => {} });
    await resetRunning(tmp);
    expect((await readQueue(tmp)).items).toEqual([]);
  });

  test('a hand-broken queue.json reads as empty', async () => {
    await fsp.mkdir(path.join(tmp, '.render-status'), { recursive: true });
    await fsp.writeFile(path.join(tmp, '.render-status', 'queue.json'), '<<<<<<< HEAD\n{');
    expect(await readQueue(tmp)).toEqual({ items: [] });
  });
});

describe('withQueueLock', () => {
  test('serializes critical sections', async () => {
    let active = 0;
    let max = 0;
    await Promise.all(Array.from({ length: 5 }, () => withQueueLock(tmp, async () => {
      active++;
      max = Math.max(max, active);
      await new Promise((r) => setTimeout(r, 20));
      active--;
    })));
    expect(max).toBe(1);
  });
  test('a lock older than 10 s is taken over', async () => {
    const dir = path.join(tmp, '.render-status', 'queue.lock');
    await fsp.mkdir(dir, { recursive: true });
    const old = new Date(Date.now() - 20_000);
    await fsp.utimes(dir, old, old);
    expect(await withQueueLock(tmp, async () => 'ran')).toBe('ran');
  });
  test('breaking a stale lock lets exactly one waiter in at a time', async () => {
    const dir = path.join(tmp, '.render-status', 'queue.lock');
    await fsp.mkdir(dir, { recursive: true });
    const old = new Date(Date.now() - 20_000);
    await fsp.utimes(dir, old, old);
    let active = 0;
    let max = 0;
    await Promise.all(Array.from({ length: 6 }, () => withQueueLock(tmp, async () => {
      active++;
      max = Math.max(max, active);
      await new Promise((r) => setTimeout(r, 15));
      active--;
    })));
    expect(max).toBe(1);
    const left = (await fsp.readdir(path.join(tmp, '.render-status'))).filter((n) => n.startsWith('queue.lock'));
    expect(left).toEqual([]);
  });
  test('release never removes a lock that now belongs to someone else', async () => {
    const dir = path.join(tmp, '.render-status', 'queue.lock');
    await withQueueLock(tmp, async () => {
      await fsp.writeFile(path.join(dir, 'owner'), 'someone-else');
    });
    expect(fs.existsSync(dir)).toBe(true);
  });
  test('releases the lock when fn throws', async () => {
    await expect(withQueueLock(tmp, async () => { throw new Error('boom'); })).rejects.toThrow('boom');
    expect(await withQueueLock(tmp, async () => 'again')).toBe('again');
  });
});

describe('requestCancel', () => {
  test('kills childPid only for an active status with a live worker', async () => {
    const id = 'x/s1/01';
    await enqueue(tmp, id, { overwrite: false });
    await claimNext(tmp);
    const killed: number[] = [];
    const kill = async (p: number) => { killed.push(p); };
    await writeJsonAtomic(statusPath(tmp, id), { ...blankStatus(id), status: 'rendering', pid: 4242, childPid: 777 });
    await requestCancel(tmp, id, { kill, alive: () => true });
    expect(killed).toEqual([777]);
    expect((await readQueue(tmp)).items[0].cancelRequested).toBe(true);
    // Dead worker: the childPid may have been reused, so nothing is killed.
    await requestCancel(tmp, id, { kill, alive: () => false });
    await writeJsonAtomic(statusPath(tmp, id), { ...blankStatus(id), status: 'failed', pid: 4242, childPid: 778 });
    await requestCancel(tmp, id, { kill, alive: () => true });
    expect(killed).toEqual([777]);
  });
});

describe('workerAlive / rendersView / renderOverlay', () => {
  test('paused when items exist and no live worker', async () => {
    await enqueue(tmp, 'x/s1/01', { overwrite: false });
    expect((await rendersView(tmp)).paused).toBe(true);
  });

  test('not paused with a fresh lock from a live pid; dead or invalid pid → paused', async () => {
    await enqueue(tmp, 'x/s1/01', { overwrite: false });
    await fsp.writeFile(lockFile(), JSON.stringify({ pid: process.pid, updatedAt: new Date().toISOString() }));
    expect(workerAlive(tmp)).toBe(true);
    const v = await rendersView(tmp);
    expect(v).toMatchObject({ workerAlive: true, paused: false });
    await fsp.writeFile(lockFile(), JSON.stringify({ pid: 999_999_9, updatedAt: new Date().toISOString() }));
    expect(workerAlive(tmp)).toBe(false);
    await fsp.writeFile(lockFile(), JSON.stringify({ pid: 1, updatedAt: new Date().toISOString() }));
    expect(workerAlive(tmp)).toBe(false);
  });

  test('a just-spawned worker that has not taken the lock yet is "starting", not paused', async () => {
    await enqueue(tmp, 'x/s1/01', { overwrite: false });
    const spawnFile = path.join(tmp, '.render-status', 'worker.spawn');
    const now = Date.now();
    await fsp.writeFile(spawnFile, JSON.stringify({ pid: process.pid, at: now - 1000 }));
    expect(workerStarting(tmp, () => true, now)).toBe(true);
    expect(await rendersView(tmp, now)).toMatchObject({ workerAlive: true, paused: false });
    // Too old, a dead pid, or an invalid pid: back to paused.
    expect(workerStarting(tmp, () => true, now + SPAWN_GRACE_MS + 1500)).toBe(false);
    expect(workerStarting(tmp, () => false, now)).toBe(false);
    await fsp.writeFile(spawnFile, JSON.stringify({ pid: 999_999_9, at: now }));
    expect((await rendersView(tmp, now)).paused).toBe(true);
    await fsp.writeFile(spawnFile, JSON.stringify({ pid: 1, at: now }));
    expect(workerStarting(tmp, () => true, now)).toBe(false);
    await fsp.writeFile(spawnFile, 'not json');
    expect(workerStarting(tmp, () => true, now)).toBe(false);
  });

  describe('lock liveness (pid + process identity, not the heartbeat)', () => {
    const now = Date.now();
    const START = Date.parse('2026-12-08T10:00:00.000Z');
    const stale = { pid: 4242, updatedAt: new Date(now - 3_600_000).toISOString(), bootTime: 1_000_000, startTime: START };
    const boot = () => 1_000_000;
    const exec = (outputs: Record<string, string | null>) => {
      const calls: string[][] = [];
      const fn = (cmd: string, args: string[]) => { calls.push([cmd, ...args]); return outputs[cmd] ?? null; };
      return { fn, calls };
    };
    // ps -o lstart prints local time with 1 s resolution
    const lstart = (ms: number) => new Date(ms).toString().replace(/ GMT.*$/, '').replace(/^(\w+) (\w+) (\d+) (\d+) ([\d:]+)$/, '$1 $2 $3 $5 $4');
    const FT = (ms: number) => String((BigInt(ms) + 11_644_473_600_000n) * 10_000n); // ms → FILETIME

    test('fresh heartbeat with a live pid → alive, without running any command', () => {
      const e = exec({});
      expect(lockHolderAlive({ ...stale, updatedAt: new Date(now).toISOString() }, now, () => true, { bootTime: boot, exec: e.fn, platform: 'win32' })).toBe(true);
      expect(e.calls).toEqual([]);
    });
    test('dead pid or earlier boot → not alive', () => {
      expect(lockHolderAlive({ ...stale, updatedAt: new Date(now).toISOString() }, now, () => false, { bootTime: boot })).toBe(false);
      expect(lockHolderAlive({ ...stale, updatedAt: new Date(now).toISOString() }, now, () => true, { bootTime: () => 1_000_000 + 3_600_000 })).toBe(false);
    });

    test('POSIX: matching start time (a worker that slept for an hour) → alive', () => {
      const e = exec({ ps: `${lstart(START + 400)}\n` });
      expect(lockHolderAlive(stale, now, () => true, { bootTime: boot, exec: e.fn, platform: 'darwin' })).toBe(true);
      expect(e.calls).toEqual([['ps', '-o', 'lstart=', '-p', '4242']]);
    });
    test('POSIX: reused pid (different start time) → not alive', () => {
      const e = exec({ ps: `${lstart(START + 600_000)}\n` });
      expect(lockHolderAlive(stale, now, () => true, { bootTime: boot, exec: e.fn, platform: 'linux' })).toBe(false);
    });
    test('POSIX: ps fails → heartbeat rule (stale → not alive; never alive forever)', () => {
      expect(lockHolderAlive(stale, now, () => true, { bootTime: boot, exec: exec({ ps: null }).fn, platform: 'darwin' })).toBe(false);
    });

    test('win32: matching StartTime via powershell → alive (argv only, no shell)', () => {
      const e = exec({ powershell: `${FT(START)}\r\n` });
      expect(lockHolderAlive(stale, now, () => true, { bootTime: boot, exec: e.fn, platform: 'win32' })).toBe(true);
      expect(e.calls).toEqual([['powershell', '-NoProfile', '-NonInteractive', '-Command', '(Get-Process -Id 4242).StartTime.ToFileTimeUtc()']]);
    });
    test('win32: reused pid (StartTime differs) → not alive', () => {
      const e = exec({ powershell: `${FT(START + 3_600_000)}\r\n` });
      expect(lockHolderAlive(stale, now, () => true, { bootTime: boot, exec: e.fn, platform: 'win32' })).toBe(false);
    });
    test('win32: powershell fails, tasklist shows the pid is not node.exe → not alive', () => {
      const e = exec({ powershell: null, tasklist: '"svchost.exe","4242","Services","0","12,000 K"\r\n' });
      expect(lockHolderAlive(stale, now, () => true, { bootTime: boot, exec: e.fn, platform: 'win32' })).toBe(false);
      expect(e.calls[1]).toEqual(['tasklist', '/FI', 'PID eq 4242', '/FO', 'CSV', '/NH']);
    });
    test('win32: both commands fail or only say node.exe → heartbeat rule (stale → not alive)', () => {
      expect(lockHolderAlive(stale, now, () => true, { bootTime: boot, exec: exec({}).fn, platform: 'win32' })).toBe(false);
      const nodeOnly = exec({ powershell: 'Get-Process : error', tasklist: '"node.exe","4242","Console","1","80,000 K"' });
      expect(lockHolderAlive(stale, now, () => true, { bootTime: boot, exec: nodeOnly.fn, platform: 'win32' })).toBe(false);
    });
    test('win32: a stale lock that is still ours keeps working only while its identity matches', () => {
      expect(processIdentity(4242, START, { platform: 'win32', exec: exec({ powershell: FT(START + 1500) }).fn })).toBe('match');
      expect(processIdentity(4242, undefined, { platform: 'win32', exec: exec({ tasklist: 'INFO: No tasks are running which match the specified criteria.' }).fn })).toBe('unknown');
    });
  });

  test('real ps: this process matches its own start time', () => {
    if (process.platform === 'win32') return;
    expect(processIdentity(process.pid, ownStartTime())).toBe('match');
    expect(processIdentity(process.pid, ownStartTime() - 3_600_000)).toBe('mismatch');
  });

  test('statuses carry effective state and eta', async () => {
    const now = Date.now();
    const id = 'x/s1/02';
    await writeJsonAtomic(statusPath(tmp, id), {
      ...blankStatus(id), status: 'rendering', pid: 999_999_9, framesRendered: 500, totalFrames: 2000,
      startedAt: new Date(now - 60_000).toISOString(), updatedAt: new Date(now).toISOString(),
    });
    const v = await rendersView(tmp, now);
    expect(v.statuses[0]).toMatchObject({ id, effective: 'stale', etaMs: null });
    await writeJsonAtomic(statusPath(tmp, id), {
      ...blankStatus(id), status: 'rendering', pid: process.pid, framesRendered: 500, totalFrames: 2000,
      startedAt: new Date(now - 60_000).toISOString(), updatedAt: new Date(now).toISOString(),
    });
    expect((await rendersView(tmp, now)).statuses[0]).toMatchObject({ effective: 'rendering', etaMs: 180_000 });
  });

  test('renderOverlay maps queue state and last done loudness', async () => {
    await enqueue(tmp, 'x/s1/01', { overwrite: false });
    await enqueue(tmp, 'x/s1/02', { overwrite: false });
    await claimNext(tmp);
    const loud = { lufs: -13.6, dbtp: -1.2, lra: 2.4, targetI: -13, limiter: 0.8 };
    await writeJsonAtomic(statusPath(tmp, 'x/s1/03'), { ...blankStatus('x/s1/03'), status: 'done', loudness: loud });
    await writeJsonAtomic(statusPath(tmp, 'x/s1/02'), { ...blankStatus('x/s1/02'), status: 'done', loudness: loud });
    await writeJsonAtomic(statusPath(tmp, 'x/s1/04'), { ...blankStatus('x/s1/04'), status: 'failed', loudness: loud });
    const o = await renderOverlay(tmp);
    expect({ ...o }).toEqual({
      'x/s1/01': { state: 'running' },
      'x/s1/02': { state: 'queued', done: { lufs: -13.6, dbtp: -1.2 } },
      'x/s1/03': { done: { lufs: -13.6, dbtp: -1.2 } },
    });
  });
});
