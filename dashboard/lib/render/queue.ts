import { execFileSync } from 'node:child_process';
import fsSync from 'node:fs';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { parseEpisodeId } from '../parse/names';
import type { RenderOverlay } from '../types';
import { isAlive, killTree } from './proc';
import {
  ACTIVE_STATES, effectiveState, estimateRemainingMs, readAllStatuses, readStatusFile, renderStatusDir, writeJsonAtomic,
  type RenderState, type RenderStatusFile,
} from './status';

export interface QueueItem {
  id: string;
  enqueuedAt: string;
  overwrite: boolean;
  state: 'queued' | 'running';
  cancelRequested?: boolean;
}
export interface QueueFile {
  items: QueueItem[];
}

const queueFile = (root: string) => path.join(renderStatusDir(root), 'queue.json');
const lockDir = (root: string) => path.join(renderStatusDir(root), 'queue.lock');
export const workerLockPath = (root: string) => path.join(renderStatusDir(root), 'worker.lock');

const LOCK_RETRY_MS = 50;
const LOCK_TIMEOUT_MS = 5000;
const LOCK_STALE_MS = 10_000;
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

let lockSeq = 0;
const newToken = () => `${process.pid}-${Date.now().toString(36)}-${(++lockSeq).toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

async function readOwner(dir: string): Promise<string | null> {
  try {
    return (await fs.readFile(path.join(dir, 'owner'), 'utf8')).trim();
  } catch {
    return null;
  }
}

/**
 * Breaks a stale lock. Breakers serialize on a second mkdir lock (`queue.lock.break`) and re-check
 * staleness while holding it, so a waiter that saw the old lock as stale can never remove the fresh lock
 * another waiter has just taken after breaking it.
 */
async function breakStaleLock(dir: string): Promise<void> {
  const brk = `${dir}.break`;
  try {
    await fs.mkdir(brk);
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== 'EEXIST') throw err;
    try {
      // A breaker that crashed mid-break: clear its marker and let the caller retry.
      if (Date.now() - (await fs.stat(brk)).mtimeMs > LOCK_STALE_MS) await fs.rm(brk, { recursive: true, force: true });
    } catch { /* gone */ }
    return;
  }
  try {
    const st = await fs.stat(dir).catch(() => null);
    if (st && Date.now() - st.mtimeMs > LOCK_STALE_MS) await fs.rm(dir, { recursive: true, force: true });
  } finally {
    await fs.rm(brk, { recursive: true, force: true });
  }
}

/**
 * Cross-process mutex: `mkdir` of .render-status/queue.lock is atomic. A lock older than 10 s is stale.
 * The dir holds an owner token, so release never removes a lock someone else now holds.
 */
export async function withQueueLock<T>(root: string, fn: () => Promise<T>): Promise<T> {
  await fs.mkdir(renderStatusDir(root), { recursive: true });
  const dir = lockDir(root);
  const token = newToken();
  const deadline = Date.now() + LOCK_TIMEOUT_MS;
  for (;;) {
    try {
      await fs.mkdir(dir);
      await fs.writeFile(path.join(dir, 'owner'), token);
      break;
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== 'EEXIST') throw err;
      try {
        const st = await fs.stat(dir);
        if (Date.now() - st.mtimeMs > LOCK_STALE_MS) {
          if (Date.now() >= deadline) throw new Error('Timed out breaking a stale render queue lock');
          await breakStaleLock(dir);
          await sleep(Math.random() * 10);
          continue;
        }
      } catch (e) {
        if ((e as Error).message.startsWith('Timed out')) throw e;
        if (Date.now() >= deadline) throw new Error('Timed out waiting for the render queue lock');
        continue; // vanished between mkdir and stat: retry at once
      }
      if (Date.now() >= deadline) throw new Error('Timed out waiting for the render queue lock');
      await sleep(LOCK_RETRY_MS);
    }
  }
  try {
    return await fn();
  } finally {
    if ((await readOwner(dir)) === token) await fs.rm(dir, { recursive: true, force: true });
  }
}

function validItem(x: unknown): x is QueueItem {
  if (!x || typeof x !== 'object') return false;
  const i = x as Record<string, unknown>;
  return typeof i.id === 'string' && parseEpisodeId(i.id) !== null && typeof i.enqueuedAt === 'string' &&
    typeof i.overwrite === 'boolean' && (i.state === 'queued' || i.state === 'running');
}

/** A missing or unreadable queue reads as empty (it is a git-ignored, per-machine file). */
export async function readQueue(root: string): Promise<QueueFile> {
  try {
    const j = JSON.parse(await fs.readFile(queueFile(root), 'utf8')) as { items?: unknown };
    const items = Array.isArray(j?.items) ? j.items.filter(validItem) : [];
    const seen = new Set<string>();
    return { items: items.filter((i) => (seen.has(i.id) ? false : (seen.add(i.id), true))) };
  } catch {
    return { items: [] };
  }
}

const writeQueue = (root: string, q: QueueFile) => writeJsonAtomic(queueFile(root), q);

export async function enqueue(root: string, id: string, o: { overwrite: boolean }): Promise<{ position: number; already: boolean }> {
  if (!parseEpisodeId(id)) throw new Error(`Invalid episode id: ${JSON.stringify(id)}`);
  return withQueueLock(root, async () => {
    const q = await readQueue(root);
    const i = q.items.findIndex((x) => x.id === id);
    if (i >= 0) {
      const item = q.items[i];
      // A confirmed overwrite upgrades a still-waiting item; a running one keeps what it started with.
      if (item.state === 'queued' && o.overwrite && !item.overwrite) {
        item.overwrite = true;
        await writeQueue(root, q);
      }
      return { position: i + 1, already: true };
    }
    q.items.push({ id, enqueuedAt: new Date().toISOString(), overwrite: o.overwrite, state: 'queued' });
    await writeQueue(root, q);
    return { position: q.items.length, already: false };
  });
}

/** Removes a waiting item. False when the item is running or not queued at all. */
export async function removeQueued(root: string, id: string): Promise<boolean> {
  return withQueueLock(root, async () => {
    const q = await readQueue(root);
    const item = q.items.find((x) => x.id === id);
    if (!item || item.state === 'running') return false;
    q.items = q.items.filter((x) => x !== item);
    await writeQueue(root, q);
    return true;
  });
}

/**
 * Removes a `running` item left behind by a worker that died (kill -9, crash, reboot): with no live
 * worker holding worker.lock nothing will ever finish it, so Remove must drop it outright. Checked under
 * the queue lock, which a starting worker also takes to acquire worker.lock, so a live run is never dropped.
 */
export async function removeOrphaned(root: string, id: string, alive: (pid: number) => boolean = isAlive): Promise<boolean> {
  return withQueueLock(root, async () => {
    if (workerAlive(root, alive)) return false;
    const q = await readQueue(root);
    const item = q.items.find((x) => x.id === id);
    if (!item) return false;
    q.items = q.items.filter((x) => x !== item);
    await writeQueue(root, q);
    return true;
  });
}

/**
 * Flags the item as cancelled and kills the current child process, if the status file shows a live
 * worker on an active job (a dead worker's childPid may since have been reused by another process).
 */
export async function requestCancel(
  root: string,
  id: string,
  deps: { kill?: (pid: number) => Promise<unknown>; alive?: (pid: number) => boolean } = {},
): Promise<void> {
  await withQueueLock(root, async () => {
    const q = await readQueue(root);
    const item = q.items.find((x) => x.id === id);
    if (item && !item.cancelRequested) {
      item.cancelRequested = true;
      await writeQueue(root, q);
    }
  });
  const s = await readStatusFile(root, id);
  if (!s || s.childPid == null) return;
  const alive = deps.alive ?? isAlive;
  const eff = effectiveState(s, Date.now(), alive);
  if (eff === 'stale' || !ACTIVE_STATES.has(eff)) return;
  await (deps.kill ?? killTree)(s.childPid);
}

/** Marks the first waiting item running and returns it; drops waiting items whose cancel was requested. */
export async function claimNext(root: string, o: { whenEmpty?: () => Promise<void> } = {}): Promise<QueueItem | null> {
  return withQueueLock(root, async () => {
    const q = await readQueue(root);
    const before = q.items.length;
    q.items = q.items.filter((x) => !(x.state === 'queued' && x.cancelRequested));
    const next = q.items.find((x) => x.state === 'queued') ?? null;
    if (next) next.state = 'running';
    if (next || q.items.length !== before) await writeQueue(root, q);
    // Runs inside the same critical section that saw the queue empty, so an enqueue cannot slip in
    // between "nothing to do" and the worker giving up its lock (no lost wake-up).
    if (!next) await o.whenEmpty?.();
    return next ? { ...next } : null;
  });
}

export async function finishItem(root: string, id: string): Promise<void> {
  await withQueueLock(root, async () => {
    const q = await readQueue(root);
    const n = q.items.length;
    q.items = q.items.filter((x) => x.id !== id);
    if (q.items.length !== n) await writeQueue(root, q);
  });
}

/** After a crash: running items go back to waiting (cancelled ones are dropped). */
export async function resetRunning(root: string): Promise<void> {
  await withQueueLock(root, async () => {
    const q = await readQueue(root);
    let changed = false;
    q.items = q.items.filter((x) => {
      if (x.state !== 'running') return true;
      changed = true;
      if (x.cancelRequested) return false;
      x.state = 'queued';
      return true;
    });
    if (changed) await writeQueue(root, q);
  });
}

export interface WorkerLock {
  pid: number;
  updatedAt: string;
  /** Per-run owner id; a worker whose token is no longer in the file has been displaced and must stop. */
  token?: string;
  /** Wall-clock boot time of the machine when the lock was written (detects pid reuse after a reboot). */
  bootTime?: number;
  /** Wall-clock start time (ms) of the worker process: its identity, so a reused pid is recognised. */
  startTime?: number;
}

export function readWorkerLock(root: string): WorkerLock | null {
  try {
    const j = JSON.parse(fsSync.readFileSync(workerLockPath(root), 'utf8')) as Record<string, unknown>;
    if (typeof j.pid !== 'number' || typeof j.updatedAt !== 'string') return null;
    return {
      pid: j.pid,
      updatedAt: j.updatedAt,
      ...(typeof j.token === 'string' ? { token: j.token } : {}),
      ...(typeof j.bootTime === 'number' ? { bootTime: j.bootTime } : {}),
      ...(typeof j.startTime === 'number' ? { startTime: j.startTime } : {}),
    };
  } catch {
    return null;
  }
}

export const currentBootTime = () => Date.now() - os.uptime() * 1000;
/** This process's own start time, in the same wall-clock terms the OS reports for other pids. */
export const ownStartTime = () => Math.round(Date.now() - process.uptime() * 1000);

/** Sync command runner for identity probes: argv only (no shell), short timeout; null on any failure. */
export type ExecSync = (cmd: string, args: string[], timeoutMs: number) => string | null;
const defaultExecSync: ExecSync = (cmd, args, timeoutMs) => {
  try {
    return execFileSync(cmd, args, {
      encoding: 'utf8', timeout: timeoutMs, windowsHide: true, stdio: ['ignore', 'pipe', 'ignore'],
      env: { ...process.env, LC_ALL: 'C', LANG: 'C' },
    });
  } catch {
    return null;
  }
};

const FILETIME_EPOCH_OFFSET_MS = 11_644_473_600_000; // 1601-01-01 → 1970-01-01
const START_TOLERANCE_MS = 2000; // `ps -o lstart` has 1 s resolution

export type Identity = 'match' | 'mismatch' | 'unknown';

/**
 * Is `pid` still the process that started at `startTime`?
 * - POSIX: `ps -o lstart= -p <pid>`.
 * - win32: `powershell (Get-Process -Id <pid>).StartTime.ToFileTimeUtc()`; if that fails,
 *   `tasklist /FI "PID eq <pid>" /FO CSV /NH` rules out a pid now held by something that is not node.exe.
 * Anything unreadable is 'unknown' (the caller then falls back to heartbeat staleness).
 */
export function processIdentity(pid: number, startTime: number | undefined, o: { exec?: ExecSync; platform?: NodeJS.Platform } = {}): Identity {
  const exec = o.exec ?? defaultExecSync;
  const platform = o.platform ?? process.platform;
  const compare = (t: number): Identity => (Number.isFinite(t) ? (Math.abs(t - startTime!) <= START_TOLERANCE_MS ? 'match' : 'mismatch') : 'unknown');
  if (platform === 'win32') {
    if (startTime !== undefined) {
      const out = exec('powershell', ['-NoProfile', '-NonInteractive', '-Command', `(Get-Process -Id ${pid}).StartTime.ToFileTimeUtc()`], 5000);
      const ft = out?.trim();
      if (ft && /^\d+$/.test(ft)) return compare(Number(BigInt(ft) / 10_000n) - FILETIME_EPOCH_OFFSET_MS);
    }
    const csv = exec('tasklist', ['/FI', `PID eq ${pid}`, '/FO', 'CSV', '/NH'], 3000);
    const m = csv ? /^"([^"]+)","(\d+)"/m.exec(csv.trim()) : null;
    if (m && Number(m[2]) === pid) return /^node(\.exe)?$/i.test(m[1]) ? 'unknown' : 'mismatch';
    return 'unknown';
  }
  if (startTime === undefined) return 'unknown';
  const out = exec('ps', ['-o', 'lstart=', '-p', String(pid)], 2000)?.trim();
  return out ? compare(Date.parse(out.replace(/\s+/g, ' '))) : 'unknown';
}

export interface LockProbe {
  bootTime?: () => number;
  exec?: ExecSync;
  platform?: NodeJS.Platform;
}

// Identity probes can take a second on Windows; the UI polls, so results are cached briefly.
const identityCache = new Map<string, { at: number; v: Identity }>();
const IDENTITY_CACHE_MS = 30_000;

/**
 * Whether the lock's holder is still a running worker:
 * - invalid or dead pid, or a pid from an earlier boot → not alive;
 * - fresh heartbeat (< 60 s) → alive (only a live worker writes it);
 * - stale heartbeat (sleep, clock jump, slow disk): ask the OS whether the pid is still the same process
 *   (start time; image name on Windows) → alive on 'match', dead on 'mismatch';
 *   if that cannot be told, the heartbeat rule decides: stale → not alive. Nothing is "alive forever".
 */
export function lockHolderAlive(l: WorkerLock, now: number, alive: (pid: number) => boolean = isAlive, probe: LockProbe = {}): boolean {
  if (!Number.isInteger(l.pid) || l.pid <= 1 || !alive(l.pid)) return false;
  if (l.bootTime !== undefined && Math.abs((probe.bootTime ?? currentBootTime)() - l.bootTime) > 5 * 60_000) return false;
  const t = Date.parse(l.updatedAt);
  if (Number.isFinite(t) && now - t < 60_000) return true;
  const injected = probe.exec !== undefined || probe.platform !== undefined;
  const key = `${l.pid}:${l.startTime ?? ''}`;
  const hit = injected ? undefined : identityCache.get(key);
  let id: Identity;
  if (hit && Date.now() - hit.at < IDENTITY_CACHE_MS) {
    id = hit.v;
  } else {
    id = processIdentity(l.pid, l.startTime, { exec: probe.exec, platform: probe.platform });
    if (!injected) identityCache.set(key, { at: Date.now(), v: id });
  }
  return id === 'match';
}

export function workerAlive(root: string, alive: (pid: number) => boolean = isAlive, now = Date.now(), probe: LockProbe = {}): boolean {
  const l = readWorkerLock(root);
  return !!l && lockHolderAlive(l, now, alive, probe);
}

export const workerSpawnPath = (root: string) => path.join(renderStatusDir(root), 'worker.spawn');
/** How long a just-spawned worker counts as starting before it must hold worker.lock. */
export const SPAWN_GRACE_MS = 20_000;

/**
 * True while a worker that ensureWorker spawned moments ago is still booting (tsx start-up takes a
 * second or more) and has not taken worker.lock yet. Without this, a freshly queued item reads as
 * "paused" in that window and the UI drops to its slow poll.
 */
export function workerStarting(root: string, alive: (pid: number) => boolean = isAlive, now = Date.now()): boolean {
  try {
    const j = JSON.parse(fsSync.readFileSync(workerSpawnPath(root), 'utf8')) as Record<string, unknown>;
    const pid = j.pid;
    const at = j.at;
    if (typeof pid !== 'number' || !Number.isInteger(pid) || pid <= 1 || typeof at !== 'number') return false;
    const age = now - at;
    return age >= 0 && age <= SPAWN_GRACE_MS && alive(pid);
  } catch {
    return false;
  }
}

export interface RendersView {
  workerAlive: boolean;
  paused: boolean;
  queue: QueueItem[];
  statuses: (RenderStatusFile & { effective: RenderState | 'stale'; etaMs: number | null })[];
}

export async function rendersView(root: string, now = Date.now()): Promise<RendersView> {
  const [q, statuses] = await Promise.all([readQueue(root), readAllStatuses(root)]);
  const wa = workerAlive(root, isAlive, now) || workerStarting(root, isAlive, now);
  return {
    workerAlive: wa,
    paused: q.items.length > 0 && !wa,
    queue: q.items,
    statuses: statuses.map((s) => {
      const effective = effectiveState(s, now);
      return { ...s, effective, etaMs: effective === s.status && s.status === 'rendering' ? estimateRemainingMs(s, now) : null };
    }),
  };
}

/** Per-episode overlay for the library: queue state, plus loudness from the last `done` run. */
export async function renderOverlay(root: string): Promise<RenderOverlay> {
  const [q, statuses] = await Promise.all([readQueue(root), readAllStatuses(root)]);
  const out: RenderOverlay = Object.create(null);
  for (const s of statuses) {
    if (s.status === 'done' && s.loudness) out[s.id] = { done: { lufs: s.loudness.lufs, dbtp: s.loudness.dbtp } };
  }
  for (const i of q.items) out[i.id] = { ...out[i.id], state: i.state };
  return out;
}
