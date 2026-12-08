import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {
  blankStatus, createStatusWriter, effectiveState, estimateRemainingMs, readAllStatuses, statusPath, writeJsonAtomic,
  type RenderStatusFile,
} from '@/lib/render/status';

let tmp: string;
beforeEach(async () => { tmp = await fsp.mkdtemp(path.join(os.tmpdir(), 'rstatus-')); });
afterEach(async () => { vi.restoreAllMocks(); await fsp.rm(tmp, { recursive: true, force: true }); });

const iso = (ms: number) => new Date(ms).toISOString();
const s: RenderStatusFile = { ...blankStatus('still-unsolved/s1/07'), pid: process.pid };
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

describe('statusPath', () => {
  test('nests the id under .render-status', () => {
    expect(statusPath('/r', 'still-unsolved/s1/07')).toBe(path.join('/r', '.render-status', 'still-unsolved', 's1', '07.json'));
  });
  test.each(['../status', 'still-unsolved/s1/../../x', '/abs/s1/01', 'a/s1/1', ''])('rejects %j', (id) => {
    expect(() => statusPath('/r', id)).toThrow(/Invalid episode id/);
  });
});

describe('createStatusWriter', () => {
  test('writer throttles to ≤2 writes/s', async () => {
    const spy = vi.spyOn(fsp, 'rename');
    const id = 'still-unsolved/s1/07';
    const w = createStatusWriter(tmp, id, { status: 'rendering' });
    const t0 = Date.now();
    for (let i = 1; i <= 20; i++) {
      w.update({ framesRendered: i });
      await sleep(5);
    }
    expect(Date.now() - t0).toBeLessThan(500);
    await sleep(700);
    const writes = spy.mock.calls.filter(([, to]) => to === statusPath(tmp, id)).length;
    expect(writes).toBe(2); // the initial state, then one coalesced write
    const file = JSON.parse(await fsp.readFile(statusPath(tmp, id), 'utf8')) as RenderStatusFile;
    expect(file.framesRendered).toBe(20);
    await w.stop();
  });

  test('heartbeat refreshes updatedAt; stop flushes the last state', async () => {
    const id = 'still-unsolved/s1/08';
    const w = createStatusWriter(tmp, id, { status: 'rendering' }, { minIntervalMs: 10, heartbeatMs: 30 });
    await w.flush();
    const first = JSON.parse(await fsp.readFile(statusPath(tmp, id), 'utf8')).updatedAt;
    await sleep(120);
    const later = JSON.parse(await fsp.readFile(statusPath(tmp, id), 'utf8')).updatedAt;
    expect(Date.parse(later)).toBeGreaterThan(Date.parse(first));
    w.update({ status: 'done' });
    await w.stop();
    expect(JSON.parse(await fsp.readFile(statusPath(tmp, id), 'utf8')).status).toBe('done');
    const names = await fsp.readdir(path.join(tmp, '.render-status/still-unsolved/s1'));
    expect(names.filter((n) => n.includes('.tmp-'))).toEqual([]);
  });
});

describe('effectiveState', () => {
  test('active state with dead pid → stale', () => {
    expect(effectiveState({ ...s, status: 'rendering', pid: 999999, updatedAt: iso(Date.now()) }, Date.now(), () => false)).toBe('stale');
  });
  test('updatedAt 61 s old → stale; done stays done', () => {
    const now = Date.now();
    expect(effectiveState({ ...s, status: 'encoding', updatedAt: iso(now - 61_000) }, now, () => true)).toBe('stale');
    expect(effectiveState({ ...s, status: 'done', updatedAt: iso(now - 600_000) }, now, () => false)).toBe('done');
    expect(effectiveState({ ...s, status: 'mastering', updatedAt: iso(now - 1000) }, now, () => true)).toBe('mastering');
  });
  test('corrupt pid values never count as alive', () => {
    const now = Date.now();
    for (const pid of [0, 1, -3, NaN]) {
      expect(effectiveState({ ...s, status: 'rendering', pid, updatedAt: iso(now) }, now, () => true)).toBe('stale');
    }
  });
});

describe('estimateRemainingMs', () => {
  test('eta from frames', () => {
    const now = Date.now();
    expect(estimateRemainingMs({ ...s, framesRendered: 500, totalFrames: 2000, startedAt: iso(now - 60_000) }, now)).toBe(180_000);
  });
  test('null before the first frame', () => {
    expect(estimateRemainingMs({ ...s, framesRendered: 0, totalFrames: 2000 }, Date.now())).toBeNull();
  });
});

describe('readAllStatuses', () => {
  test('walks nested ids and skips queue, locks, logs, temp and misplaced files', async () => {
    const a = { ...s, id: 'still-unsolved/s1/07' };
    const b = { ...s, id: 'weird-history/longform/01', status: 'done' as const };
    await writeJsonAtomic(statusPath(tmp, a.id), a);
    await writeJsonAtomic(statusPath(tmp, b.id), b);
    const dir = path.join(tmp, '.render-status');
    await fsp.writeFile(path.join(dir, 'queue.json'), JSON.stringify({ items: [] }));
    await fsp.writeFile(path.join(dir, 'worker.lock'), JSON.stringify({ pid: 1, updatedAt: iso(0) }));
    await fsp.mkdir(path.join(dir, 'queue.lock'));
    await fsp.writeFile(path.join(dir, 'worker.log'), 'x');
    await fsp.writeFile(path.join(dir, 'still-unsolved/s1/08.json'), '{"half');
    await fsp.writeFile(path.join(dir, 'still-unsolved/s1/09.json'), JSON.stringify({ ...s, id: 'still-unsolved/s1/07' }));
    const all = await readAllStatuses(tmp);
    expect(all.map((x) => x.id)).toEqual(['still-unsolved/s1/07', 'weird-history/longform/01']);
  });
  test('missing folder → []', async () => {
    expect(await readAllStatuses(tmp)).toEqual([]);
  });
});
