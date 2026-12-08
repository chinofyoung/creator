import { spawn } from 'node:child_process';
import fsSync from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { dashboardDir } from '../root';
import type { Ctx } from '../types';
import { runPipeline, type PipelineDeps, type PipelineResult, type TrashFn } from './pipeline';
import { isAlive, killTree, runProcess, type Runner } from './proc';
import {
  claimNext, currentBootTime, finishItem, ownStartTime, readQueue, readWorkerLock, resetRunning, withQueueLock, workerAlive, workerLockPath,
  workerSpawnPath, workerStarting,
} from './queue';
import { readStatusFile, renderStatusDir, statusPath, TERMINAL_STATES, writeJsonAtomic, type RenderStep } from './status';

const HEARTBEAT_MS = 5000;
const CANCEL_POLL_MS = 1000;

export const defaultTrash: TrashFn = async (paths) => {
  const { default: trash } = await import('trash');
  await trash(paths, { glob: false });
};

export function defaultIsCancelled(root: string, id: string): () => Promise<boolean> {
  return async () => (await readQueue(root)).items.some((i) => i.id === id && i.cancelRequested === true);
}

type SignalTarget = Pick<NodeJS.Process, 'on' | 'off'>;
export const CANCEL_SIGNALS: NodeJS.Signals[] =
  process.platform === 'win32' ? ['SIGINT', 'SIGTERM', 'SIGHUP', 'SIGBREAK'] : ['SIGINT', 'SIGTERM', 'SIGHUP'];
const EXIT_CODE: Partial<Record<NodeJS.Signals, number>> = { SIGHUP: 129, SIGINT: 130, SIGTERM: 143, SIGBREAK: 149 };

export interface RunWorkerOptions {
  deps?: Partial<PipelineDeps>;
  log?: (s: string) => void;
  pipeline?: typeof runPipeline;
  /** Kills a child process tree (default `killTree`). */
  kill?: (pid: number) => Promise<unknown>;
  /** Called after a signal has been handled (default `process.exit`). */
  exit?: (code: number) => void;
  /** Where signal handlers are installed (default `process`); `null` installs none. */
  signals?: SignalTarget | null;
  /** How long a signal waits for the pipeline to record `cancelled` before forcing it (default 10 s; never during delivery). */
  signalGraceMs?: number;
  /** Repeat signals inside this window after the first are the same Ctrl-C relayed by npm/tsx (default 1500 ms). */
  signalDedupeMs?: number;
  heartbeatMs?: number;
}

let tokenSeq = 0;
const lockBody = (token: string) =>
  JSON.stringify({
    pid: process.pid, token, startTime: ownStartTime(), bootTime: currentBootTime(), updatedAt: new Date().toISOString(),
  }) + '\n';

/** Takes worker.lock (or a dead worker's), under the queue lock so two starters cannot both win. */
async function acquireWorkerLock(root: string, token: string): Promise<boolean> {
  return withQueueLock(root, async () => {
    const file = workerLockPath(root);
    try {
      await fs.writeFile(file, lockBody(token), { flag: 'wx' });
      return true;
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== 'EEXIST') throw err;
    }
    if (workerAlive(root)) return false; // a live holder is never displaced, however old its heartbeat
    await fs.rm(file, { force: true });
    await fs.writeFile(file, lockBody(token), { flag: 'wx' });
    return true;
  });
}

/**
 * Runs queued jobs one at a time until the queue is empty. Leftover `running` items from a crashed
 * worker are reset to waiting first, so they run before anything newer.
 */
export async function runWorker(ctx: Ctx, o: RunWorkerOptions = {}): Promise<void> {
  const root = ctx.root;
  const log = o.log ?? (() => {});
  const pipeline = o.pipeline ?? runPipeline;
  const kill = o.kill ?? killTree;
  const exit = o.exit ?? ((code: number) => process.exit(code));
  const signals = o.signals === undefined ? process : o.signals;
  const graceMs = o.signalGraceMs ?? 10_000;
  const dedupeMs = o.signalDedupeMs ?? 1500;
  const token = `${process.pid}-${Date.now().toString(36)}-${++tokenSeq}-${Math.random().toString(36).slice(2, 8)}`;

  if (!(await acquireWorkerLock(root, token))) {
    log('[worker] another worker is running; exiting');
    return;
  }
  const ownsSync = () => readWorkerLock(root)?.token === token;
  const owns = async () => ownsSync();
  let releasing = false;
  let heartbeatWrite: Promise<void> = Promise.resolve();
  let heartbeat: ReturnType<typeof setInterval> | undefined;
  /**
   * Removes worker.lock if it is still ours. Callers hold the queue lock. The heartbeat is stopped and any
   * write already in flight is awaited first, so a late heartbeat can never put the lock back.
   */
  const dropLockUnlocked = async () => {
    releasing = true;
    clearInterval(heartbeat);
    await heartbeatWrite;
    if (ownsSync()) await fs.rm(workerLockPath(root), { force: true });
  };
  const releaseLock = () => withQueueLock(root, dropLockUnlocked);

  let current: { id: string; promise: Promise<PipelineResult> } | null = null;
  let currentStep: RenderStep | null = null;
  const children = new Set<number>();
  let stopping = false;
  let lost = false;
  let released = false;
  let markStopped: () => void = () => {};
  const stopped = new Promise<null>((r) => (markStopped = () => r(null)));
  const killChildren = () => Promise.all([...children].map((p) => kill(p).catch(() => false)));

  heartbeat = setInterval(() => {
    if (releasing) return;
    if (!ownsSync()) {
      // Displaced (should not happen while we live, but never fight over the same files): stop our children.
      if (!lost && !released) {
        lost = true;
        log('[worker] worker.lock is no longer ours; stopping');
        void killChildren();
      }
      return;
    }
    heartbeatWrite = heartbeatWrite
      .then(() => (releasing ? undefined : writeJsonAtomic(workerLockPath(root), JSON.parse(lockBody(token)))))
      .catch(() => {});
  }, o.heartbeatMs ?? HEARTBEAT_MS);
  heartbeat.unref?.();

  // Track every child the pipeline spawns, so a signal or a cancel can kill it.
  const baseRun: Runner = o.deps?.run ?? runProcess;
  const trackedRun: Runner = (cmd, args, opts = {}) => {
    let pid: number | null = null;
    return baseRun(cmd, args, {
      ...opts,
      onSpawn: (p) => {
        pid = p;
        children.add(p);
        if (stopping || lost) void kill(p);
        opts.onSpawn?.(p);
      },
    }).finally(() => {
      if (pid !== null) children.delete(pid);
    });
  };

  let firstSignal: { sig: NodeJS.Signals; at: number } | null = null;
  let force: () => void = () => {};
  const forced = new Promise<'forced'>((r) => (force = () => r('forced')));

  const handleFirstSignal = async (sig: NodeJS.Signals) => {
    stopping = true;
    const job = current;
    log(`[worker] ${sig}: cancelling${job ? ` ${job.id}` : ''}`);
    if (job) {
      try {
        await withQueueLock(root, async () => {
          const q = await readQueue(root);
          const it = q.items.find((i) => i.id === job.id);
          if (it) {
            it.cancelRequested = true;
            await writeJsonAtomic(path.join(renderStatusDir(root), 'queue.json'), q);
          }
        });
      } catch { /* the pipeline is still stopped by the kill below and the forced status */ }
    }
    await killChildren();
    if (job) {
      for (;;) {
        if (currentStep === 'deliver') {
          // Never exit mid-swap: the delivery finishes (or rolls back) on its own.
          log('[worker] finishing delivery; it cannot be cancelled');
          await job.promise.catch(() => undefined);
          break;
        }
        let timer: ReturnType<typeof setTimeout> | undefined;
        const r = await Promise.race([
          job.promise.then(() => 'done' as const, () => 'done' as const),
          forced,
          new Promise<'timeout'>((res) => (timer = setTimeout(() => res('timeout'), graceMs))),
        ]);
        clearTimeout(timer);
        if (r === 'done') break;
        if ((currentStep as RenderStep | null) === 'deliver') continue; // delivery began while we waited
        break; // forced or timed out outside delivery
      }
      try {
        const s = await readStatusFile(root, job.id);
        if (!s || !TERMINAL_STATES.has(s.status)) {
          // The pipeline did not get to record it: mark it cancelled ourselves.
          const now = new Date().toISOString();
          await writeJsonAtomic(statusPath(root, job.id), {
            ...(s ?? {}), id: job.id, status: 'cancelled', childPid: null, error: `Cancelled (${sig})`, updatedAt: now, finishedAt: now,
          });
        }
      } catch { /* keep going: the queue and lock must still be finalized */ }
      await finishItem(root, job.id).catch(() => {});
    }
    clearInterval(heartbeat);
    await releaseLock().catch(() => dropLockUnlocked().catch(() => {}));
    released = true;
    uninstall();
    markStopped();
    exit(EXIT_CODE[sig] ?? 1);
  };

  let signalDone: Promise<void> | null = null;
  const onSignal = (sig: NodeJS.Signals) => {
    const now = Date.now();
    if (!firstSignal) {
      firstSignal = { sig, at: now };
      signalDone = handleFirstSignal(sig);
      return;
    }
    if (now - firstSignal.at < dedupeMs) return; // the same Ctrl-C relayed again by npm/tsx
    // A deliberate second signal: stop waiting for a graceful cancel (still never mid-delivery).
    log(`[worker] ${sig} again: forcing`);
    void killChildren();
    force();
  };
  const handlers = new Map<NodeJS.Signals, () => void>();
  for (const sig of CANCEL_SIGNALS) {
    const h = () => onSignal(sig);
    handlers.set(sig, h);
    signals?.on(sig, h);
  }
  function uninstall() {
    for (const [sig, h] of handlers) signals?.off(sig, h);
    handlers.clear();
  }

  try {
    await resetRunning(root);
    log('[worker] started');
    while (!stopping && !lost) {
      if (!ownsSync()) {
        lost = true;
        break;
      }
      // Releases worker.lock in the same critical section that sees the queue empty (no lost wake-up).
      const item = await claimNext(root, {
        whenEmpty: async () => {
          if (stopping) return; // the signal handler finalizes
          await dropLockUnlocked();
          released = true;
        },
      });
      if (!item || stopping) break;
      log(`[worker] ${item.id}: start${item.overwrite ? ' (overwrite)' : ''}`);
      const isCancelled = o.deps?.isCancelled ?? defaultIsCancelled(root, item.id);
      currentStep = null;
      const deps: PipelineDeps = {
        run: trackedRun,
        trash: o.deps?.trash ?? defaultTrash,
        isCancelled,
        owns: o.deps?.owns ? async () => (await o.deps!.owns!()) && ownsSync() : owns,
        onStep: (st) => { currentStep = st; },
      };
      // A UI cancel flags the queue item; kill the running child as soon as we see it.
      const poll = setInterval(() => {
        void isCancelled().then((c) => (c ? killChildren() : undefined)).catch(() => {});
      }, CANCEL_POLL_MS);
      poll.unref?.();
      const promise = pipeline(ctx, item.id, { overwrite: item.overwrite }, deps)
        .catch((e: unknown): PipelineResult => ({ ok: false, error: (e as Error).message }));
      current = { id: item.id, promise };
      // A signal handler that gave up waiting on a hung child must not leave us stuck here.
      const result = await Promise.race([promise, stopped]);
      clearInterval(poll);
      current = null;
      currentStep = null;
      if (stopping || !result) break; // the signal handler finishes the item and exits
      if (!result.ok && result.lostLock) {
        lost = true;
        log(`[worker] ${item.id}: ${result.error}`);
        break; // the item now belongs to the other worker: do not finish it
      }
      log(`[worker] ${item.id}: ${result.ok ? `done (${result.loudness.lufs.toFixed(1)} LUFS, ${result.loudness.dbtp.toFixed(1)} dBTP)` : result.error.split('\n')[0]}`);
      await finishItem(root, item.id);
    }
  } finally {
    if (stopping) {
      await signalDone;
    } else {
      clearInterval(heartbeat);
      uninstall();
      if (!released && !lost) await releaseLock().catch(() => {});
      log(lost ? '[worker] stopped (lock lost)' : '[worker] queue empty; exiting');
    }
  }
}

/** Starts the detached worker unless one is alive. Its output is appended to .render-status/worker.log. */
export function ensureWorker(ctx: Ctx, deps: { spawn?: typeof spawn; dashboardDir?: string } = {}): { started: boolean } {
  if (workerAlive(ctx.root, isAlive) || workerStarting(ctx.root, isAlive)) return { started: false };
  const dir = deps.dashboardDir ?? dashboardDir();
  fsSync.mkdirSync(renderStatusDir(ctx.root), { recursive: true });
  const fd = fsSync.openSync(path.join(renderStatusDir(ctx.root), 'worker.log'), 'a');
  try {
    const child = (deps.spawn ?? spawn)(process.execPath, ['--import', 'tsx', path.join(dir, 'scripts', 'worker.ts')], {
      cwd: dir,
      detached: true,
      stdio: ['ignore', fd, fd],
      env: { ...process.env, CREATOR_ROOT: ctx.root },
      windowsHide: true,
    });
    child.on('error', () => {});
    child.unref();
    // Lets the UI tell "worker still booting" from "paused" until the child takes worker.lock.
    if (typeof child.pid === 'number') {
      try {
        fsSync.writeFileSync(workerSpawnPath(ctx.root), JSON.stringify({ pid: child.pid, at: Date.now() }) + '\n');
      } catch { /* cosmetic only: the worker still runs */ }
    }
  } finally {
    fsSync.closeSync(fd);
  }
  return { started: true };
}
