diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6/dashboard/lib/render/pipeline.ts dashboard/lib/render/pipeline.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6/dashboard/lib/render/pipeline.ts	2026-12-08 18:52:01
+++ dashboard/lib/render/pipeline.ts	2026-12-08 19:08:02
@@ -8,23 +8,50 @@
 import { masterEpisode } from './master';
 import { remotionRenderCommand, type Runner } from './proc';
 import { parseRemotionProgress } from './progress';
-import { createStatusWriter, type RenderStatusFile } from './status';
+import { createStatusWriter, type RenderStatusFile, type RenderStep } from './status';
 
 export type TrashFn = (paths: string[]) => Promise<void>;
 export interface PipelineDeps {
   run: Runner;
   trash: TrashFn;
   isCancelled: () => Promise<boolean>;
+  /** False once this worker no longer owns worker.lock; checked before every phase and the deliver swap. */
+  owns?: () => Promise<boolean>;
+  /** Told when each phase starts (the worker never exits during 'deliver'). */
+  onStep?: (step: RenderStep) => void;
 }
 export type Loudness = NonNullable<RenderStatusFile['loudness']>;
 export type PipelineResult =
   | { ok: true; delivered: string; loudness: Loudness }
-  | { ok: false; error: string; cancelled?: boolean };
+  | { ok: false; error: string; cancelled?: boolean; lostLock?: boolean };
 
 const PHONE_PREVIEW_WARN_BYTES = 28 * 1024 * 1024;
+export const LOST_LOCK_ERROR = 'Worker lock was taken over by another worker; aborted without touching the delivered folder';
 
 class Cancelled extends Error {}
+class LostLock extends Error {}
 
+const RETRY_CODES = new Set(['EPERM', 'EBUSY', 'EACCES']);
+/** rename with a short backoff for Windows/AV/indexer locks on freshly written files. */
+export async function renameRetry(from: string, to: string, attempts = 6): Promise<void> {
+  for (let i = 0; ; i++) {
+    try {
+      await fs.rename(from, to);
+      return;
+    } catch (err) {
+      if (i + 1 >= attempts || !RETRY_CODES.has((err as NodeJS.ErrnoException).code ?? '')) throw err;
+      await new Promise((r) => setTimeout(r, 50 * 2 ** i));
+    }
+  }
+}
+
+async function freeName(base: string): Promise<string> {
+  for (let i = 0; ; i++) {
+    const p = i === 0 ? base : `${base}-${i}`;
+    if ((await statKind(p)) === null) return p;
+  }
+}
+
 async function statKind(p: string): Promise<'file' | 'dir' | null> {
   try {
     const s = await fs.stat(p);
@@ -61,11 +88,17 @@
     if (!isInside(projectAbs, abs)) throw new Error(`${what} is outside the project: ${rel}`);
     return abs;
   };
+  const outDir = path.join(projectAbs, 'out');
+  const inOut = (rel: string, what: string) => {
+    const abs = path.resolve(projectAbs, rel);
+    if (!isInside(outDir, abs) || !/\.mp4$/i.test(abs)) throw new Error(`${what} must be an .mp4 inside the project's out/: ${rel}`);
+    return abs;
+  };
   try {
-    const rawAbs = inProject(entry.rawOutput, 'rawOutput');
+    const rawAbs = inOut(entry.rawOutput, 'rawOutput');
     const base = rawAbs.replace(/\.mp4$/i, '');
     const finalAbs = `${base}-final.mp4`;
-    const previewAbs = entry.previewOutput ? inProject(entry.previewOutput, 'previewOutput') : `${base}-preview.mp4`;
+    const previewAbs = entry.previewOutput ? inOut(entry.previewOutput, 'previewOutput') : `${base}-preview.mp4`;
     const ledgerAbs = entry.ledger ? inProject(entry.ledger, 'ledger') : null;
     const deliveredFolderAbs = toAbs(ctx, entry.deliveredFolder);
     if (!isInside(contentAbs, deliveredFolderAbs)) throw new Error(`deliveredFolder is outside ${niche.contentFolder}: ${entry.deliveredFolder}`);
@@ -86,7 +119,7 @@
 
 /**
  * render → master → preview → deliver for one manifest id. Writes only the project's out/ files,
- * .render-status/<id>.json, the delivered MP4 (old one trashed first) and one ledger line.
+ * .render-status/<id>.json, the delivered MP4 (old one trashed after the new one is in place) and one ledger line.
  */
 export async function runPipeline(ctx: Ctx, id: string, o: { overwrite: boolean }, deps: PipelineDeps): Promise<PipelineResult> {
   if (!parseEpisodeId(id)) return { ok: false, error: `Unknown id: ${id}` };
@@ -104,9 +137,17 @@
     await finish({ status: 'cancelled', error: 'Cancelled' });
     return { ok: false, error: 'Cancelled', cancelled: true };
   };
-  const checkCancel = async () => {
+  const checkOwner = async () => {
+    if (deps.owns && !(await deps.owns())) throw new LostLock();
+  };
+  const checkpoint = async () => {
+    await checkOwner();
     if (await deps.isCancelled()) throw new Cancelled();
   };
+  const step = (st: RenderStep, status: RenderStatusFile['status']) => {
+    deps.onStep?.(st);
+    writer.update({ status, step: st });
+  };
   // Every child (Remotion, ffprobe, ffmpeg) is recorded as childPid so Cancel can kill it.
   const run: Runner = (cmd, args, opts = {}) =>
     deps.run(cmd, args, {
@@ -130,11 +171,18 @@
     const replacing = (await statKind(job.deliveredAbs)) !== null;
     if (replacing && !o.overwrite) return await fail('Delivered file exists; confirm overwrite');
     writer.update({ replacing });
-    await checkCancel();
+    const leftovers = (await fs.readdir(job.deliveredFolderAbs)).filter((n) => {
+      const b = path.basename(job.deliveredAbs);
+      return n === `${b}.partial` || n.startsWith(`${b}.old`);
+    });
+    if (leftovers.length) warnings.push(`Leftover from an interrupted delivery (left in place): ${leftovers.join(', ')}`);
+    await checkpoint();
 
-    // 2. Render.
-    writer.update({ status: 'rendering', step: 'render', framesRendered: 0, totalFrames: 0, encodedFrames: 0 });
+    // 2. Render. Any earlier raw file is removed first, so only this job's output can be mastered.
+    step('render', 'rendering');
+    writer.update({ framesRendered: 0, totalFrames: 0, encodedFrames: 0 });
     await fs.mkdir(path.dirname(job.rawAbs), { recursive: true });
+    await fs.rm(job.rawAbs, { force: true });
     const cmd = remotionRenderCommand(job.projectAbs, job.entry);
     let totalFrames = 0;
     const res = await run(cmd.cmd, cmd.args, {
@@ -154,7 +202,7 @@
         }
       },
     });
-    await checkCancel();
+    await checkpoint();
     if (res.code !== 0) {
       const how = res.code === null ? `signal ${res.signal ?? 'unknown'}` : `exit ${res.code}`;
       return await fail(`Render failed (${how})\n${tail(res.stderr, 20)}`.trimEnd());
@@ -162,11 +210,11 @@
     if ((await statKind(job.rawAbs)) !== 'file') return await fail(`Render finished but ${job.entry.rawOutput} is missing`);
 
     // 3. Master (into a temp file; renamed to -final.mp4 only on pass).
-    writer.update({ status: 'mastering', step: 'master' });
+    step('master', 'mastering');
     const { frames, fps } = await probeFrames(job.rawAbs, run);
-    await checkCancel();
+    await checkpoint();
     const m = await masterEpisode({ input: job.rawAbs, output: job.finalAbs, frames, fps, overrides: job.entry.mastering, run });
-    await checkCancel();
+    await checkpoint();
     if (!m.ok) {
       const last = m.last ? ` (last: ${m.last.lufs.toFixed(1)} LUFS, ${m.last.dbtp.toFixed(1)} dBTP)` : '';
       return await fail(`Mastering failed: ${m.reason}${last}`);
@@ -175,11 +223,11 @@
     writer.update({ loudness });
 
     // 4. Preview.
-    writer.update({ status: 'previewing', step: 'preview' });
+    step('preview', 'previewing');
     const kind = job.entry.mastering?.preview ?? 'small720';
     await fs.mkdir(path.dirname(job.previewAbs), { recursive: true });
     const pv = await run('ffmpeg', previewArgs(job.finalAbs, job.previewAbs, kind));
-    await checkCancel();
+    await checkpoint();
     if (pv.code !== 0) return await fail(`Preview encode failed\n${tail(pv.stderr, 20)}`.trimEnd());
     if (kind === 'phone480') {
       const size = (await fs.stat(job.previewAbs).catch(() => null))?.size ?? 0;
@@ -187,21 +235,11 @@
       writer.update({ warnings });
     }
 
-    // 5. Deliver. Last cancel point is above; from here the swap runs to completion.
-    writer.update({ status: 'delivering', step: 'deliver' });
-    if ((await statKind(job.deliveredFolderAbs)) !== 'dir') return await fail(`Delivered folder missing: ${job.entry.deliveredFolder}`);
-    const partial = `${job.deliveredAbs}.partial`;
-    await fs.copyFile(job.finalAbs, partial);
-    try {
-      const existsNow = (await statKind(job.deliveredAbs)) !== null;
-      if (existsNow && !o.overwrite) throw new Error('Delivered file appeared during the render; confirm overwrite');
-      if (existsNow) await deps.trash([job.deliveredAbs]); // spec call 10: the old MP4 goes to the Trash first
-      if ((await statKind(job.deliveredAbs)) !== null) throw new Error('Old delivered file is still in place after moving it to the Trash');
-      await fs.rename(partial, job.deliveredAbs);
-    } catch (e) {
-      await fs.rm(partial, { force: true });
-      return await fail(`Delivery failed: ${(e as Error).message}`);
-    }
+    // 5. Deliver. The last cancel point is above; from here the swap runs to completion or rolls back.
+    step('deliver', 'delivering');
+    const swap = await deliverSwap(job, o.overwrite, deps, checkOwner);
+    if (!swap.ok) return await fail(`Delivery failed: ${swap.error}`);
+    warnings.push(...swap.warnings);
 
     if (job.ledgerAbs) {
       try {
@@ -212,11 +250,90 @@
         warnings.push(`Ledger not updated: ${(e as NodeJS.ErrnoException).code === 'ENOENT' ? `${job.entry.ledger} not found` : (e as Error).message}`);
       }
     }
+    if (await deps.isCancelled().catch(() => false)) {
+      warnings.push('Cancel arrived while finishing delivery, which cannot be cancelled; the episode was delivered');
+    }
 
     await finish({ status: 'done', loudness, error: null });
     return { ok: true, delivered: job.deliveredAbs, loudness };
   } catch (e) {
     if (e instanceof Cancelled) return cancelled();
+    if (e instanceof LostLock) {
+      // Another worker owns this id now and writes its status file; leave it alone.
+      await writer.abandon();
+      return { ok: false, error: LOST_LOCK_ERROR, lostLock: true };
+    }
     return fail((e as Error).message);
   }
+}
+
+/**
+ * The delivered-folder swap. The old MP4 never leaves the folder until the new one is in place:
+ *   1. copy final → <name>.partial
+ *   2. rename old → <name>.old            (only when replacing)
+ *   3. rename .partial → <name>           (retried on EPERM/EBUSY/EACCES)
+ *   4. trash <name>.old
+ * A failure at 1 removes the partial. A failure at 2 or 3 puts the old file back and keeps the
+ * .partial for inspection. A failure at 4 leaves the .old beside the new file, with a warning.
+ */
+async function deliverSwap(
+  job: ResolvedJob,
+  overwrite: boolean,
+  deps: PipelineDeps,
+  checkOwner: () => Promise<void>,
+): Promise<{ ok: true; warnings: string[] } | { ok: false; error: string }> {
+  const name = path.basename(job.deliveredAbs);
+  const rel = (p: string) => path.basename(p);
+  if ((await statKind(job.deliveredFolderAbs)) !== 'dir') return { ok: false, error: `delivered folder missing: ${job.entry.deliveredFolder}` };
+  const partial = `${job.deliveredAbs}.partial`;
+  try {
+    await fs.copyFile(job.finalAbs, partial);
+  } catch (e) {
+    await fs.rm(partial, { force: true });
+    return { ok: false, error: `could not copy the mastered file: ${(e as Error).message}` };
+  }
+  try {
+    await checkOwner(); // fence: never swap if another worker has taken over
+  } catch {
+    await fs.rm(partial, { force: true });
+    throw new LostLock();
+  }
+  const existsNow = (await statKind(job.deliveredAbs)) !== null;
+  if (existsNow && !overwrite) {
+    await fs.rm(partial, { force: true });
+    return { ok: false, error: 'delivered file appeared during the render; confirm overwrite' };
+  }
+  let old: string | null = null;
+  if (existsNow) {
+    old = await freeName(`${job.deliveredAbs}.old`);
+    try {
+      await renameRetry(job.deliveredAbs, old);
+    } catch (e) {
+      return { ok: false, error: `could not move the old ${name} aside (${(e as Error).message}); it is untouched, new file kept as ${rel(partial)}` };
+    }
+  }
+  try {
+    await renameRetry(partial, job.deliveredAbs);
+  } catch (e) {
+    let restored = '';
+    if (old) {
+      try {
+        await renameRetry(old, job.deliveredAbs);
+        restored = `; the old ${name} was put back`;
+      } catch (e2) {
+        restored = `; the old file could not be put back and is at ${rel(old)} (${(e2 as Error).message})`;
+      }
+    }
+    return { ok: false, error: `could not move ${rel(partial)} into place (${(e as Error).message})${restored}; new file kept as ${rel(partial)}` };
+  }
+  const warnings: string[] = [];
+  if (old) {
+    try {
+      await deps.trash([old]); // spec call 10: the old MP4 goes to the Trash, never deleted outright
+      if ((await statKind(old)) !== null) throw new Error('still present after moving it to the Trash');
+    } catch (e) {
+      warnings.push(`New file delivered, but the old one could not be moved to the Trash (${(e as Error).message}); it is kept as ${rel(old)}`);
+    }
+  }
+  return { ok: true, warnings };
 }
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6/dashboard/lib/render/queue.ts dashboard/lib/render/queue.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6/dashboard/lib/render/queue.ts	2026-12-08 18:51:26
+++ dashboard/lib/render/queue.ts	2026-12-08 19:11:18
@@ -1,5 +1,7 @@
+import { execFileSync } from 'node:child_process';
 import fsSync from 'node:fs';
 import fs from 'node:fs/promises';
+import os from 'node:os';
 import path from 'node:path';
 import { parseEpisodeId } from '../parse/names';
 import type { RenderOverlay } from '../types';
@@ -29,21 +31,63 @@
 const LOCK_STALE_MS = 10_000;
 const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
 
-/** Cross-process mutex: `mkdir` of .render-status/queue.lock is atomic. A lock older than 10 s is stale. */
+let lockSeq = 0;
+const newToken = () => `${process.pid}-${Date.now().toString(36)}-${(++lockSeq).toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
+
+async function readOwner(dir: string): Promise<string | null> {
+  try {
+    return (await fs.readFile(path.join(dir, 'owner'), 'utf8')).trim();
+  } catch {
+    return null;
+  }
+}
+
+/**
+ * Breaks a stale lock. Breakers serialize on a second mkdir lock (`queue.lock.break`) and re-check
+ * staleness while holding it, so a waiter that saw the old lock as stale can never remove the fresh lock
+ * another waiter has just taken after breaking it.
+ */
+async function breakStaleLock(dir: string): Promise<void> {
+  const brk = `${dir}.break`;
+  try {
+    await fs.mkdir(brk);
+  } catch (err) {
+    if ((err as NodeJS.ErrnoException).code !== 'EEXIST') throw err;
+    try {
+      // A breaker that crashed mid-break: clear its marker and let the caller retry.
+      if (Date.now() - (await fs.stat(brk)).mtimeMs > LOCK_STALE_MS) await fs.rm(brk, { recursive: true, force: true });
+    } catch { /* gone */ }
+    return;
+  }
+  try {
+    const st = await fs.stat(dir).catch(() => null);
+    if (st && Date.now() - st.mtimeMs > LOCK_STALE_MS) await fs.rm(dir, { recursive: true, force: true });
+  } finally {
+    await fs.rm(brk, { recursive: true, force: true });
+  }
+}
+
+/**
+ * Cross-process mutex: `mkdir` of .render-status/queue.lock is atomic. A lock older than 10 s is stale.
+ * The dir holds an owner token, so release never removes a lock someone else now holds.
+ */
 export async function withQueueLock<T>(root: string, fn: () => Promise<T>): Promise<T> {
   await fs.mkdir(renderStatusDir(root), { recursive: true });
   const dir = lockDir(root);
+  const token = newToken();
   const deadline = Date.now() + LOCK_TIMEOUT_MS;
   for (;;) {
     try {
       await fs.mkdir(dir);
+      await fs.writeFile(path.join(dir, 'owner'), token);
       break;
     } catch (err) {
       if ((err as NodeJS.ErrnoException).code !== 'EEXIST') throw err;
       try {
         const st = await fs.stat(dir);
         if (Date.now() - st.mtimeMs > LOCK_STALE_MS) {
-          await fs.rm(dir, { recursive: true, force: true });
+          await breakStaleLock(dir);
+          await sleep(Math.random() * 10);
           continue;
         }
       } catch {
@@ -56,7 +100,7 @@
   try {
     return await fn();
   } finally {
-    await fs.rm(dir, { recursive: true, force: true });
+    if ((await readOwner(dir)) === token) await fs.rm(dir, { recursive: true, force: true });
   }
 }
 
@@ -139,7 +183,7 @@
 }
 
 /** Marks the first waiting item running and returns it; drops waiting items whose cancel was requested. */
-export async function claimNext(root: string): Promise<QueueItem | null> {
+export async function claimNext(root: string, o: { whenEmpty?: () => Promise<void> } = {}): Promise<QueueItem | null> {
   return withQueueLock(root, async () => {
     const q = await readQueue(root);
     const before = q.items.length;
@@ -147,6 +191,9 @@
     const next = q.items.find((x) => x.state === 'queued') ?? null;
     if (next) next.state = 'running';
     if (next || q.items.length !== before) await writeQueue(root, q);
+    // Runs inside the same critical section that saw the queue empty, so an enqueue cannot slip in
+    // between "nothing to do" and the worker giving up its lock (no lost wake-up).
+    if (!next) await o.whenEmpty?.();
     return next ? { ...next } : null;
   });
 }
@@ -176,21 +223,68 @@
   });
 }
 
-export function readWorkerLock(root: string): { pid: number; updatedAt: string } | null {
+export interface WorkerLock {
+  pid: number;
+  updatedAt: string;
+  /** Per-run owner id; a worker whose token is no longer in the file has been displaced and must stop. */
+  token?: string;
+  /** Wall-clock boot time of the machine when the lock was written (detects pid reuse after a reboot). */
+  bootTime?: number;
+}
+
+export function readWorkerLock(root: string): WorkerLock | null {
   try {
-    const j = JSON.parse(fsSync.readFileSync(workerLockPath(root), 'utf8')) as { pid?: unknown; updatedAt?: unknown };
+    const j = JSON.parse(fsSync.readFileSync(workerLockPath(root), 'utf8')) as Record<string, unknown>;
     if (typeof j.pid !== 'number' || typeof j.updatedAt !== 'string') return null;
-    return { pid: j.pid, updatedAt: j.updatedAt };
+    return {
+      pid: j.pid,
+      updatedAt: j.updatedAt,
+      ...(typeof j.token === 'string' ? { token: j.token } : {}),
+      ...(typeof j.bootTime === 'number' ? { bootTime: j.bootTime } : {}),
+    };
   } catch {
     return null;
   }
 }
 
-export function workerAlive(root: string, alive: (pid: number) => boolean = isAlive, now = Date.now()): boolean {
-  const l = readWorkerLock(root);
-  if (!l || !Number.isInteger(l.pid) || l.pid <= 1) return false;
+export const currentBootTime = () => Date.now() - os.uptime() * 1000;
+
+function psCommand(pid: number): string | null {
+  try {
+    return execFileSync('ps', ['-o', 'command=', '-p', String(pid)], { encoding: 'utf8', timeout: 2000, stdio: ['ignore', 'pipe', 'ignore'] });
+  } catch {
+    return null;
+  }
+}
+
+export interface LockProbe {
+  bootTime?: () => number;
+  /** Command line of a pid, or null if unknown (default: `ps` on POSIX, unknown on Windows). */
+  cmdline?: (pid: number) => string | null;
+}
+
+const WORKER_CMD = /(?:^|[\s\\/])scripts[\\/](?:worker|deliver)\.ts\b/;
+
+/**
+ * Whether the lock's holder is still a running worker. Decided by the pid, not the heartbeat, so a worker
+ * that was asleep (laptop lid, clock jump) is never displaced while it lives:
+ * - dead pid, or a pid from an earlier boot → not alive;
+ * - fresh heartbeat (< 60 s) → alive;
+ * - stale heartbeat with a live pid → alive unless its command line shows it is some other program
+ *   (pid reuse after a crash). On Windows, where that cannot be checked, a live pid counts as alive.
+ */
+export function lockHolderAlive(l: WorkerLock, now: number, alive: (pid: number) => boolean = isAlive, probe: LockProbe = {}): boolean {
+  if (!Number.isInteger(l.pid) || l.pid <= 1 || !alive(l.pid)) return false;
+  if (l.bootTime !== undefined && Math.abs((probe.bootTime ?? currentBootTime)() - l.bootTime) > 5 * 60_000) return false;
   const t = Date.parse(l.updatedAt);
-  return Number.isFinite(t) && now - t < 60_000 && alive(l.pid);
+  if (Number.isFinite(t) && now - t < 60_000) return true;
+  const cmd = (probe.cmdline ?? (process.platform === 'win32' ? () => null : psCommand))(l.pid);
+  return cmd === null ? true : WORKER_CMD.test(cmd); // unknown: never displace a live pid
+}
+
+export function workerAlive(root: string, alive: (pid: number) => boolean = isAlive, now = Date.now(), probe: LockProbe = {}): boolean {
+  const l = readWorkerLock(root);
+  return !!l && lockHolderAlive(l, now, alive, probe);
 }
 
 export interface RendersView {
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6/dashboard/lib/render/status.ts dashboard/lib/render/status.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6/dashboard/lib/render/status.ts	2026-12-08 18:50:51
+++ dashboard/lib/render/status.ts	2026-12-08 19:07:11
@@ -104,7 +104,14 @@
   id: string,
   init: Partial<RenderStatusFile>,
   o: { minIntervalMs?: number; heartbeatMs?: number } = {},
-): { update(p: Partial<RenderStatusFile>): void; flush(): Promise<void>; stop(): Promise<void>; current(): RenderStatusFile } {
+): {
+  update(p: Partial<RenderStatusFile>): void;
+  flush(): Promise<void>;
+  stop(): Promise<void>;
+  /** Stops without a final write (the file now belongs to another worker). */
+  abandon(): Promise<void>;
+  current(): RenderStatusFile;
+} {
   const file = statusPath(root, id);
   const minInterval = o.minIntervalMs ?? 500;
   const heartbeatMs = o.heartbeatMs ?? 5000;
@@ -113,8 +120,10 @@
   let timer: ReturnType<typeof setTimeout> | null = null;
   let chain: Promise<void> = Promise.resolve();
   let stopped = false;
+  let abandoned = false;
 
   const write = () => {
+    if (abandoned) return chain;
     if (timer) {
       clearTimeout(timer);
       timer = null;
@@ -160,6 +169,14 @@
       stopped = true;
       clearInterval(heartbeat);
       await write();
+    },
+    async abandon() {
+      stopped = true;
+      abandoned = true;
+      clearInterval(heartbeat);
+      if (timer) clearTimeout(timer);
+      timer = null;
+      await chain;
     },
     current() {
       return JSON.parse(JSON.stringify(state)) as RenderStatusFile;
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6/dashboard/lib/render/worker.ts dashboard/lib/render/worker.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6/dashboard/lib/render/worker.ts	2026-12-08 18:55:58
+++ dashboard/lib/render/worker.ts	2026-12-08 19:09:01
@@ -4,12 +4,12 @@
 import path from 'node:path';
 import { dashboardDir } from '../root';
 import type { Ctx } from '../types';
-import { runPipeline, type PipelineDeps, type TrashFn } from './pipeline';
+import { runPipeline, type PipelineDeps, type PipelineResult, type TrashFn } from './pipeline';
 import { isAlive, killTree, runProcess, type Runner } from './proc';
 import {
-  claimNext, finishItem, readQueue, readWorkerLock, resetRunning, withQueueLock, workerAlive, workerLockPath,
+  claimNext, currentBootTime, finishItem, readQueue, readWorkerLock, resetRunning, withQueueLock, workerAlive, workerLockPath,
 } from './queue';
-import { readStatusFile, renderStatusDir, statusPath, writeJsonAtomic } from './status';
+import { readStatusFile, renderStatusDir, statusPath, TERMINAL_STATES, writeJsonAtomic, type RenderStep } from './status';
 
 const HEARTBEAT_MS = 5000;
 const CANCEL_POLL_MS = 1000;
@@ -38,33 +38,34 @@
   exit?: (code: number) => void;
   /** Where signal handlers are installed (default `process`); `null` installs none. */
   signals?: SignalTarget | null;
-  /** How long a signal waits for the pipeline to record `cancelled` before forcing it (default 10 s). */
+  /** How long a signal waits for the pipeline to record `cancelled` before forcing it (default 10 s; never during delivery). */
   signalGraceMs?: number;
+  /** Repeat signals inside this window after the first are the same Ctrl-C relayed by npm/tsx (default 1500 ms). */
+  signalDedupeMs?: number;
   heartbeatMs?: number;
 }
 
+let tokenSeq = 0;
+const lockBody = (token: string) =>
+  JSON.stringify({ pid: process.pid, token, bootTime: currentBootTime(), updatedAt: new Date().toISOString() }) + '\n';
+
 /** Takes worker.lock (or a dead worker's), under the queue lock so two starters cannot both win. */
-async function acquireWorkerLock(root: string): Promise<boolean> {
+async function acquireWorkerLock(root: string, token: string): Promise<boolean> {
   return withQueueLock(root, async () => {
     const file = workerLockPath(root);
-    const body = () => JSON.stringify({ pid: process.pid, updatedAt: new Date().toISOString() }) + '\n';
     try {
-      await fs.writeFile(file, body(), { flag: 'wx' });
+      await fs.writeFile(file, lockBody(token), { flag: 'wx' });
       return true;
     } catch (err) {
       if ((err as NodeJS.ErrnoException).code !== 'EEXIST') throw err;
     }
-    if (workerAlive(root)) return false;
+    if (workerAlive(root)) return false; // a live holder is never displaced, however old its heartbeat
     await fs.rm(file, { force: true });
-    await fs.writeFile(file, body(), { flag: 'wx' });
+    await fs.writeFile(file, lockBody(token), { flag: 'wx' });
     return true;
   });
 }
 
-async function releaseWorkerLock(root: string): Promise<void> {
-  if (readWorkerLock(root)?.pid === process.pid) await fs.rm(workerLockPath(root), { force: true });
-}
-
 /**
  * Runs queued jobs one at a time until the queue is empty. Leftover `running` items from a crashed
  * worker are reset to waiting first, so they run before anything newer.
@@ -77,23 +78,45 @@
   const exit = o.exit ?? ((code: number) => process.exit(code));
   const signals = o.signals === undefined ? process : o.signals;
   const graceMs = o.signalGraceMs ?? 10_000;
+  const dedupeMs = o.signalDedupeMs ?? 1500;
+  const token = `${process.pid}-${Date.now().toString(36)}-${++tokenSeq}-${Math.random().toString(36).slice(2, 8)}`;
 
-  if (!(await acquireWorkerLock(root))) {
+  if (!(await acquireWorkerLock(root, token))) {
     log('[worker] another worker is running; exiting');
     return;
   }
-  const heartbeat = setInterval(() => {
-    if (readWorkerLock(root)?.pid !== process.pid) return;
-    void writeJsonAtomic(workerLockPath(root), { pid: process.pid, updatedAt: new Date().toISOString() }).catch(() => {});
-  }, o.heartbeatMs ?? HEARTBEAT_MS);
-  heartbeat.unref?.();
+  const ownsSync = () => readWorkerLock(root)?.token === token;
+  const owns = async () => ownsSync();
+  /** Removes worker.lock if it is still ours. Callers hold the queue lock. */
+  const dropLockUnlocked = async () => {
+    if (ownsSync()) await fs.rm(workerLockPath(root), { force: true });
+  };
+  const releaseLock = () => withQueueLock(root, dropLockUnlocked);
 
-  let current: { id: string; promise: Promise<unknown> } | null = null;
+  let current: { id: string; promise: Promise<PipelineResult> } | null = null;
+  let currentStep: RenderStep | null = null;
   const children = new Set<number>();
   let stopping = false;
+  let lost = false;
+  let released = false;
   let markStopped: () => void = () => {};
   const stopped = new Promise<null>((r) => (markStopped = () => r(null)));
+  const killChildren = () => Promise.all([...children].map((p) => kill(p).catch(() => false)));
 
+  const heartbeat = setInterval(() => {
+    if (!ownsSync()) {
+      // Displaced (should not happen while we live, but never fight over the same files): stop our children.
+      if (!lost && !released) {
+        lost = true;
+        log('[worker] worker.lock is no longer ours; stopping');
+        void killChildren();
+      }
+      return;
+    }
+    void writeJsonAtomic(workerLockPath(root), JSON.parse(lockBody(token))).catch(() => {});
+  }, o.heartbeatMs ?? HEARTBEAT_MS);
+  heartbeat.unref?.();
+
   // Track every child the pipeline spawns, so a signal or a cancel can kill it.
   const baseRun: Runner = o.deps?.run ?? runProcess;
   const trackedRun: Runner = (cmd, args, opts = {}) => {
@@ -103,96 +126,145 @@
       onSpawn: (p) => {
         pid = p;
         children.add(p);
-        if (stopping) void kill(p);
+        if (stopping || lost) void kill(p);
         opts.onSpawn?.(p);
       },
     }).finally(() => {
       if (pid !== null) children.delete(pid);
     });
   };
-  const killChildren = () => Promise.all([...children].map((p) => kill(p).catch(() => false)));
 
-  const onSignal = async (sig: NodeJS.Signals) => {
-    if (stopping) {
-      // Second signal: kill again and leave at once.
-      await killChildren();
-      exit(1);
-      return;
-    }
+  let firstSignal: { sig: NodeJS.Signals; at: number } | null = null;
+  let force: () => void = () => {};
+  const forced = new Promise<'forced'>((r) => (force = () => r('forced')));
+
+  const handleFirstSignal = async (sig: NodeJS.Signals) => {
     stopping = true;
-    log(`[worker] ${sig}: cancelling${current ? ` ${current.id}` : ''}`);
     const job = current;
+    log(`[worker] ${sig}: cancelling${job ? ` ${job.id}` : ''}`);
     if (job) {
-      await withQueueLock(root, async () => {
-        const q = await readQueue(root);
-        const it = q.items.find((i) => i.id === job.id);
-        if (it) {
-          it.cancelRequested = true;
-          await writeJsonAtomic(path.join(renderStatusDir(root), 'queue.json'), q);
-        }
-      }).catch(() => {});
+      try {
+        await withQueueLock(root, async () => {
+          const q = await readQueue(root);
+          const it = q.items.find((i) => i.id === job.id);
+          if (it) {
+            it.cancelRequested = true;
+            await writeJsonAtomic(path.join(renderStatusDir(root), 'queue.json'), q);
+          }
+        });
+      } catch { /* the pipeline is still stopped by the kill below and the forced status */ }
     }
     await killChildren();
     if (job) {
-      let timer: ReturnType<typeof setTimeout> | undefined;
-      const settled = await Promise.race([
-        job.promise.then(() => true, () => true),
-        new Promise<boolean>((r) => (timer = setTimeout(() => r(false), graceMs))),
-      ]);
-      clearTimeout(timer);
-      const s = await readStatusFile(root, job.id);
-      if (!settled || (s && s.status !== 'cancelled' && s.status !== 'done' && s.status !== 'failed')) {
-        // The pipeline did not get to record it: mark it cancelled ourselves.
-        const now = new Date().toISOString();
-        await writeJsonAtomic(statusPath(root, job.id), {
-          ...(s ?? {}), id: job.id, status: 'cancelled', childPid: null, error: `Cancelled (${sig})`, updatedAt: now, finishedAt: now,
-        }).catch(() => {});
+      for (;;) {
+        if (currentStep === 'deliver') {
+          // Never exit mid-swap: the delivery finishes (or rolls back) on its own.
+          log('[worker] finishing delivery; it cannot be cancelled');
+          await job.promise.catch(() => undefined);
+          break;
+        }
+        let timer: ReturnType<typeof setTimeout> | undefined;
+        const r = await Promise.race([
+          job.promise.then(() => 'done' as const, () => 'done' as const),
+          forced,
+          new Promise<'timeout'>((res) => (timer = setTimeout(() => res('timeout'), graceMs))),
+        ]);
+        clearTimeout(timer);
+        if (r === 'done') break;
+        if ((currentStep as RenderStep | null) === 'deliver') continue; // delivery began while we waited
+        break; // forced or timed out outside delivery
       }
+      try {
+        const s = await readStatusFile(root, job.id);
+        if (!s || !TERMINAL_STATES.has(s.status)) {
+          // The pipeline did not get to record it: mark it cancelled ourselves.
+          const now = new Date().toISOString();
+          await writeJsonAtomic(statusPath(root, job.id), {
+            ...(s ?? {}), id: job.id, status: 'cancelled', childPid: null, error: `Cancelled (${sig})`, updatedAt: now, finishedAt: now,
+          });
+        }
+      } catch { /* keep going: the queue and lock must still be finalized */ }
       await finishItem(root, job.id).catch(() => {});
     }
     clearInterval(heartbeat);
-    await releaseWorkerLock(root).catch(() => {});
+    await releaseLock().catch(() => dropLockUnlocked().catch(() => {}));
+    released = true;
     uninstall();
     markStopped();
     exit(EXIT_CODE[sig] ?? 1);
   };
+
   let signalDone: Promise<void> | null = null;
+  const onSignal = (sig: NodeJS.Signals) => {
+    const now = Date.now();
+    if (!firstSignal) {
+      firstSignal = { sig, at: now };
+      signalDone = handleFirstSignal(sig);
+      return;
+    }
+    if (now - firstSignal.at < dedupeMs) return; // the same Ctrl-C relayed again by npm/tsx
+    // A deliberate second signal: stop waiting for a graceful cancel (still never mid-delivery).
+    log(`[worker] ${sig} again: forcing`);
+    void killChildren();
+    force();
+  };
   const handlers = new Map<NodeJS.Signals, () => void>();
   for (const sig of CANCEL_SIGNALS) {
-    const h = () => {
-      const p = onSignal(sig);
-      signalDone ??= p;
-    };
+    const h = () => onSignal(sig);
     handlers.set(sig, h);
     signals?.on(sig, h);
   }
-  const uninstall = () => {
+  function uninstall() {
     for (const [sig, h] of handlers) signals?.off(sig, h);
     handlers.clear();
-  };
+  }
 
   try {
     await resetRunning(root);
     log('[worker] started');
-    while (!stopping) {
-      const item = await claimNext(root);
+    while (!stopping && !lost) {
+      if (!ownsSync()) {
+        lost = true;
+        break;
+      }
+      // Releases worker.lock in the same critical section that sees the queue empty (no lost wake-up).
+      const item = await claimNext(root, {
+        whenEmpty: async () => {
+          if (stopping) return; // the signal handler finalizes
+          await dropLockUnlocked();
+          released = true;
+        },
+      });
       if (!item || stopping) break;
       log(`[worker] ${item.id}: start${item.overwrite ? ' (overwrite)' : ''}`);
       const isCancelled = o.deps?.isCancelled ?? defaultIsCancelled(root, item.id);
-      const deps: PipelineDeps = { run: trackedRun, trash: o.deps?.trash ?? defaultTrash, isCancelled };
+      currentStep = null;
+      const deps: PipelineDeps = {
+        run: trackedRun,
+        trash: o.deps?.trash ?? defaultTrash,
+        isCancelled,
+        owns: o.deps?.owns ? async () => (await o.deps!.owns!()) && ownsSync() : owns,
+        onStep: (st) => { currentStep = st; },
+      };
       // A UI cancel flags the queue item; kill the running child as soon as we see it.
       const poll = setInterval(() => {
         void isCancelled().then((c) => (c ? killChildren() : undefined)).catch(() => {});
       }, CANCEL_POLL_MS);
       poll.unref?.();
       const promise = pipeline(ctx, item.id, { overwrite: item.overwrite }, deps)
-        .catch((e: unknown) => ({ ok: false as const, error: (e as Error).message }));
+        .catch((e: unknown): PipelineResult => ({ ok: false, error: (e as Error).message }));
       current = { id: item.id, promise };
       // A signal handler that gave up waiting on a hung child must not leave us stuck here.
       const result = await Promise.race([promise, stopped]);
       clearInterval(poll);
       current = null;
+      currentStep = null;
       if (stopping || !result) break; // the signal handler finishes the item and exits
+      if (!result.ok && result.lostLock) {
+        lost = true;
+        log(`[worker] ${item.id}: ${result.error}`);
+        break; // the item now belongs to the other worker: do not finish it
+      }
       log(`[worker] ${item.id}: ${result.ok ? `done (${result.loudness.lufs.toFixed(1)} LUFS, ${result.loudness.dbtp.toFixed(1)} dBTP)` : result.error.split('\n')[0]}`);
       await finishItem(root, item.id);
     }
@@ -202,20 +274,20 @@
     } else {
       clearInterval(heartbeat);
       uninstall();
-      await releaseWorkerLock(root).catch(() => {});
-      log('[worker] queue empty; exiting');
+      if (!released && !lost) await releaseLock().catch(() => {});
+      log(lost ? '[worker] stopped (lock lost)' : '[worker] queue empty; exiting');
     }
   }
 }
 
 /** Starts the detached worker unless one is alive. Its output is appended to .render-status/worker.log. */
-export function ensureWorker(ctx: Ctx): { started: boolean } {
+export function ensureWorker(ctx: Ctx, deps: { spawn?: typeof spawn; dashboardDir?: string } = {}): { started: boolean } {
   if (workerAlive(ctx.root, isAlive)) return { started: false };
-  const dir = dashboardDir();
+  const dir = deps.dashboardDir ?? dashboardDir();
   fsSync.mkdirSync(renderStatusDir(ctx.root), { recursive: true });
   const fd = fsSync.openSync(path.join(renderStatusDir(ctx.root), 'worker.log'), 'a');
   try {
-    const child = spawn(process.execPath, ['--import', 'tsx', path.join(dir, 'scripts', 'worker.ts')], {
+    const child = (deps.spawn ?? spawn)(process.execPath, ['--import', 'tsx', path.join(dir, 'scripts', 'worker.ts')], {
       cwd: dir,
       detached: true,
       stdio: ['ignore', fd, fd],
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6/dashboard/scripts/deliver.ts dashboard/scripts/deliver.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6/dashboard/scripts/deliver.ts	2026-12-08 18:53:09
+++ dashboard/scripts/deliver.ts	2026-12-08 19:09:23
@@ -1,7 +1,7 @@
 import fs from 'node:fs';
 import { getCtx } from '../lib/ctx';
 import { resolveJob } from '../lib/render/pipeline';
-import { enqueue, readQueue, requestCancel, workerAlive } from '../lib/render/queue';
+import { enqueue, readQueue, removeQueued, requestCancel, workerAlive } from '../lib/render/queue';
 import { readStatusFile, TERMINAL_STATES, type RenderStatusFile } from '../lib/render/status';
 import { runWorker } from '../lib/render/worker';
 import { readStatus } from '../lib/statusStore';
@@ -78,58 +78,88 @@
   }
 
   const q = await enqueue(root, id, { overwrite });
-  const inQueue = async () => (await readQueue(root)).items.some((i) => i.id === id);
-  const startedAt = Date.now();
+  const enqueuedAt = Date.parse((await readQueue(root)).items.find((i) => i.id === id)?.enqueuedAt ?? '') || Date.now();
+  console.log(`queued ${id}${q.already ? ' (already queued)' : ''} at position ${q.position} (Ctrl-C cancels)`);
+  return followOrRun(ctx, id, enqueuedAt);
+}
 
-  // Prints status changes until the item has left the queue and its status is terminal.
+/**
+ * Until this id has left the queue: run the worker here whenever none is alive (first start, or the
+ * worker died with the item still queued), otherwise follow the running one. Only a terminal status
+ * written by a run that started after this enqueue counts as the result.
+ */
+async function followOrRun(ctx: ReturnType<typeof getCtx>, id: string, enqueuedAt: number): Promise<number> {
+  const root = ctx.root;
+  const inQueue = async () => (await readQueue(root)).items.some((i) => i.id === id);
+  const ours = (s: RenderStatusFile | null) => !!s && Date.parse(s.startedAt) >= enqueuedAt - 1000;
   let last = '';
   const show = (s: RenderStatusFile | null) => {
-    if (!s || Date.parse(s.updatedAt) < startedAt - 1000) return;
-    const line = progressLine(s, Date.now());
+    if (!ours(s)) return;
+    const line = progressLine(s!, Date.now());
     if (line !== last) console.log(line);
     last = line;
   };
-  const follow = async (): Promise<RenderStatusFile | null> => {
-    for (;;) {
-      const s = await readStatusFile(root, id);
-      show(s);
-      if (!(await inQueue()) && s && TERMINAL_STATES.has(s.status)) return s;
-      if (!(await inQueue()) && !workerAlive(root)) return s; // worker died; nothing more will happen
-      await sleep(1000);
+
+  // Follow-mode Ctrl-C: ask the other worker to cancel. Repeats within 1.5 s are the same Ctrl-C relayed by npm/tsx.
+  let cancel: { at: number; done: Promise<void> } | null = null;
+  const onSig = () => {
+    const now = Date.now();
+    if (!cancel) {
+      console.log(`cancelling ${id}…`);
+      cancel = {
+        at: now,
+        done: requestCancel(root, id).catch((e: unknown) => console.error(`cancel failed: ${(e as Error).message}`)),
+      };
+      return;
     }
+    if (now - cancel.at < 1500) return;
+    // Deliberate second Ctrl-C: stop following once the cancel request is on disk.
+    void cancel.done.then(() => process.exit(130));
   };
+  const sigs: NodeJS.Signals[] = process.platform === 'win32' ? ['SIGINT', 'SIGTERM', 'SIGHUP', 'SIGBREAK'] : ['SIGINT', 'SIGTERM', 'SIGHUP'];
+  const follow = (on: boolean) => sigs.forEach((s) => (on ? process.on(s, onSig) : process.off(s, onSig)));
 
-  if (!workerAlive(root)) {
-    console.log(`queued ${id}${q.already ? ' (already queued)' : ''}; running the worker here (Ctrl-C cancels)`);
-    const ticker = setInterval(() => void readStatusFile(root, id).then(show), 1000);
-    try {
-      await runWorker(ctx, { log: (s) => { if (!s.includes(id)) console.log(s); } });
-    } finally {
-      clearInterval(ticker);
-    }
+  let announced = false;
+  for (;;) {
     if (await inQueue()) {
-      // Another worker took the lock between our check and runWorker.
-      console.log('another worker picked up the queue; following it');
-    } else {
-      const s = await readStatusFile(root, id);
+      if (!workerAlive(root)) {
+        if (cancel) {
+          await removeQueued(root, id); // cancelled while no worker runs: just drop it
+          continue;
+        }
+        console.log('no worker is running; running it here');
+        const ticker = setInterval(() => void readStatusFile(root, id).then(show), 1000);
+        try {
+          // runWorker installs its own signal handlers (kill child, mark cancelled, exit 130).
+          await runWorker(ctx, { log: (s) => { if (!s.includes(id)) console.log(s); } });
+        } finally {
+          clearInterval(ticker);
+        }
+        continue;
+      }
+      if (!announced) {
+        console.log('a worker is running; following its progress');
+        announced = true;
+        follow(true);
+      }
+      show(await readStatusFile(root, id));
+      await sleep(1000);
+      continue;
+    }
+    follow(false);
+    const s = await readStatusFile(root, id);
+    if (ours(s) && s && TERMINAL_STATES.has(s.status)) {
       show(s);
-      return s?.status === 'done' ? 0 : 1;
+      return s.status === 'done' ? 0 : cancel ? 130 : 1;
     }
-  } else {
-    console.log(`queued ${id} at position ${q.position}${q.already ? ' (already queued)' : ''}; a worker is running, following its progress (Ctrl-C cancels)`);
+    if (ours(s) && s) {
+      // Left the queue but the status is not terminal: the worker that ran it died mid-job.
+      console.error(`${id}: the worker stopped before finishing (last state: ${s.status})`);
+      return 1;
+    }
+    console.error(`${id} left the queue without running (removed or cancelled)`);
+    return cancel ? 130 : 1;
   }
-
-  let cancelling = false;
-  const onSig = () => {
-    if (cancelling) process.exit(1);
-    cancelling = true;
-    console.log(`cancelling ${id}…`);
-    void requestCancel(root, id).catch((e: unknown) => console.error(`cancel failed: ${(e as Error).message}`));
-  };
-  for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP'] as const) process.on(sig, onSig);
-  if (process.platform === 'win32') process.on('SIGBREAK', onSig);
-  const s = await follow();
-  return s?.status === 'done' ? 0 : 1;
 }
 
 main().then(
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6/dashboard/test/pipeline.test.ts dashboard/test/pipeline.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6/dashboard/test/pipeline.test.ts	2026-12-08 18:56:05
+++ dashboard/test/pipeline.test.ts	2026-12-08 19:10:34
@@ -80,33 +80,159 @@
     expect(await readStatusFile(root, ID)).toMatchObject({ status: 'failed', error: 'Delivered file exists; confirm overwrite' });
   });
 
-  test('overwrite: copies, trashes the old MP4, then renames', async () => {
+  test('overwrite: copies to .partial, moves the old MP4 aside, renames into place, then trashes the old one', async () => {
     await setEntries([ep01()]);
     const order: string[] = [];
     const realRename = fsp.rename.bind(fsp);
-    vi.spyOn(fsp, 'copyFile').mockImplementation(async (a, b) => { order.push(`copy:${path.basename(String(b))}`); await fs.promises.writeFile(b, await fs.promises.readFile(a)); });
-    vi.spyOn(fsp, 'rename').mockImplementation(async (a, b) => { if (String(b).endsWith('.mp4') && String(b).includes('Mary Celeste')) order.push(`rename:${path.basename(String(b))}`); return realRename(a, b); });
+    vi.spyOn(fsp, 'copyFile').mockImplementation(async (a, b) => { order.push(`copy→${path.basename(String(b))}`); await fs.promises.writeFile(b, await fs.promises.readFile(a)); });
+    vi.spyOn(fsp, 'rename').mockImplementation(async (a, b) => {
+      if (String(b).includes('Mary Celeste')) order.push(`rename ${path.basename(String(a))}→${path.basename(String(b))}`);
+      return realRename(a, b);
+    });
     const { run } = fakeRunner();
     const r = await runPipeline(ctx, ID, { overwrite: true }, deps(run, {
-      trash: async (p) => { order.push('trash'); trashed.push(p); for (const f of p) await fsp.rm(f); },
+      trash: async (p) => { order.push(`trash ${p.map((x) => path.basename(x)).join(',')}`); trashed.push(p); for (const f of p) await fsp.rm(f); },
     }));
     expect(r.ok).toBe(true);
-    expect(trashed).toEqual([[abs(EP01_MP4)]]);
-    expect(order).toEqual(['copy:Ep01 - The Mary Celeste.mp4.partial', 'trash', 'rename:Ep01 - The Mary Celeste.mp4']);
+    const N = 'Ep01 - The Mary Celeste.mp4';
+    expect(order).toEqual([`copy→${N}.partial`, `rename ${N}→${N}.old`, `rename ${N}.partial→${N}`, `trash ${N}.old`]);
+    expect(trashed).toEqual([[abs(`${EP01_MP4}.old`)]]);
     expect(await fsp.readFile(abs(EP01_MP4), 'utf8')).toBe('FINAL');
-    expect((await fsp.readdir(abs(EP01_FOLDER))).filter((n) => n.endsWith('.partial'))).toEqual([]);
+    expect((await fsp.readdir(abs(EP01_FOLDER))).filter((n) => n.endsWith('.partial') || n.includes('.old'))).toEqual([]);
     expect((await readStatusFile(root, ID))?.replacing).toBe(true);
   });
 
-  test('a failing trash leaves the old MP4 and no .partial', async () => {
-    await setEntries([ep01()]);
-    const before = await snapshot(abs(EP01_FOLDER));
-    const { run } = fakeRunner();
-    const r = await runPipeline(ctx, ID, { overwrite: true }, deps(run, { trash: async () => { throw new Error('Trash unavailable'); } }));
-    expect(r).toEqual({ ok: false, error: 'Delivery failed: Trash unavailable' });
-    expect(await snapshot(abs(EP01_FOLDER))).toEqual(before);
+  describe('deliver swap failure points', () => {
+    const N = 'Ep01 - The Mary Celeste.mp4';
+    const oldBytes = async () => fsp.readFile(abs(EP01_MP4), 'base64');
+
+    test('copy fails → old untouched, no .partial, nothing trashed', async () => {
+      await setEntries([ep01()]);
+      const before = await snapshot(abs(EP01_FOLDER));
+      vi.spyOn(fsp, 'copyFile').mockRejectedValue(Object.assign(new Error('ENOSPC: no space'), { code: 'ENOSPC' }));
+      const r = await runPipeline(ctx, ID, { overwrite: true }, deps(fakeRunner().run));
+      expect(!r.ok && r.error).toMatch(/^Delivery failed: could not copy the mastered file: ENOSPC/);
+      expect(await snapshot(abs(EP01_FOLDER))).toEqual(before);
+      expect(trashed).toEqual([]);
+    });
+
+    test('moving the old file aside fails → old untouched, .partial kept for inspection', async () => {
+      await setEntries([ep01()]);
+      const was = await oldBytes();
+      const realRename = fsp.rename.bind(fsp);
+      vi.spyOn(fsp, 'rename').mockImplementation(async (a, b) => {
+        if (String(b).endsWith('.old')) throw Object.assign(new Error('EACCES: denied'), { code: 'EACCES' });
+        return realRename(a, b);
+      });
+      const r = await runPipeline(ctx, ID, { overwrite: true }, deps(fakeRunner().run));
+      expect(!r.ok && r.error).toMatch(/could not move the old .* aside .*new file kept as .*\.partial/);
+      expect(await oldBytes()).toBe(was);
+      expect(await fsp.readFile(abs(`${EP01_MP4}.partial`), 'utf8')).toBe('FINAL');
+      expect(trashed).toEqual([]);
+    });
+
+    test('renaming .partial into place keeps failing → old restored, .partial kept, nothing trashed', async () => {
+      await setEntries([ep01()]);
+      const was = await oldBytes();
+      const realRename = fsp.rename.bind(fsp);
+      let tries = 0;
+      vi.spyOn(fsp, 'rename').mockImplementation(async (a, b) => {
+        if (String(a).endsWith('.partial')) { tries++; throw Object.assign(new Error('EPERM: locked'), { code: 'EPERM' }); }
+        return realRename(a, b);
+      });
+      const r = await runPipeline(ctx, ID, { overwrite: true }, deps(fakeRunner().run));
+      expect(!r.ok && r.error).toMatch(/could not move .*\.partial into place .*the old .* was put back; new file kept as .*\.partial/);
+      expect(tries).toBeGreaterThan(1); // retried
+      expect(await oldBytes()).toBe(was);
+      expect(fs.existsSync(abs(`${EP01_MP4}.old`))).toBe(false);
+      expect(await fsp.readFile(abs(`${EP01_MP4}.partial`), 'utf8')).toBe('FINAL');
+      expect(trashed).toEqual([]);
+      expect(await readStatusFile(root, ID)).toMatchObject({ status: 'failed' });
+    });
+
+    test('a transient EBUSY on the final rename is retried and succeeds', async () => {
+      await setEntries([ep01()]);
+      const realRename = fsp.rename.bind(fsp);
+      let failed = false;
+      vi.spyOn(fsp, 'rename').mockImplementation(async (a, b) => {
+        if (String(a).endsWith('.partial') && !failed) { failed = true; throw Object.assign(new Error('EBUSY'), { code: 'EBUSY' }); }
+        return realRename(a, b);
+      });
+      const r = await runPipeline(ctx, ID, { overwrite: true }, deps(fakeRunner().run));
+      expect(r.ok).toBe(true);
+      expect(await fsp.readFile(abs(EP01_MP4), 'utf8')).toBe('FINAL');
+    });
+
+    test('trash fails after the swap → new file delivered, old kept as .old with a warning', async () => {
+      await setEntries([ep01()]);
+      const was = await oldBytes();
+      const r = await runPipeline(ctx, ID, { overwrite: true }, deps(fakeRunner().run, { trash: async () => { throw new Error('Trash unavailable'); } }));
+      expect(r.ok).toBe(true);
+      expect(await fsp.readFile(abs(EP01_MP4), 'utf8')).toBe('FINAL');
+      expect(await fsp.readFile(abs(`${EP01_MP4}.old`), 'base64')).toBe(was);
+      expect((await readStatusFile(root, ID))?.warnings).toEqual([
+        `New file delivered, but the old one could not be moved to the Trash (Trash unavailable); it is kept as ${N}.old`,
+      ]);
+    });
+
+    test('leftovers from an interrupted delivery are reported, not ignored', async () => {
+      await setEntries([ep01({ deliveredFile: 'Ep01 - New Cut.mp4' })]);
+      await fsp.writeFile(abs(`${EP01_FOLDER}/Ep01 - New Cut.mp4.old`), 'x');
+      expect((await runPipeline(ctx, ID, { overwrite: false }, deps(fakeRunner().run))).ok).toBe(true);
+      expect((await readStatusFile(root, ID))?.warnings[0]).toMatch(/Leftover from an interrupted delivery .*New Cut\.mp4\.old/);
+    });
   });
 
+  describe('fencing (worker lock ownership)', () => {
+    test('lost before the swap → aborts, delivered folder untouched, status file not taken over', async () => {
+      await setEntries([ep01()]);
+      const before = await snapshot(abs(EP01_FOLDER));
+      let step = '';
+      const r = await runPipeline(ctx, ID, { overwrite: true }, deps(fakeRunner().run, {
+        onStep: (s) => { step = s; },
+        owns: async () => step !== 'deliver',
+      }));
+      expect(r).toMatchObject({ ok: false, lostLock: true });
+      expect(await snapshot(abs(EP01_FOLDER))).toEqual(before);
+      expect(trashed).toEqual([]);
+      expect((await readStatusFile(root, ID))?.status).not.toMatch(/failed|cancelled|done/);
+    });
+
+    test('lost before rendering → nothing runs', async () => {
+      await setEntries([ep01()]);
+      const { run, calls } = fakeRunner();
+      const r = await runPipeline(ctx, ID, { overwrite: true }, deps(run, { owns: async () => false }));
+      expect(r).toMatchObject({ ok: false, lostLock: true });
+      expect(calls).toEqual([]);
+    });
+  });
+
+  test('a stale raw file from an earlier run is never mastered', async () => {
+    await setEntries([ep01({ deliveredFile: 'Ep01 - New Cut.mp4' })]);
+    await fsp.mkdir(abs(`${PROJECT}/out`), { recursive: true });
+    await fsp.writeFile(abs(`${PROJECT}/out/ep01.mp4`), 'OLD RAW');
+    const { run, calls } = fakeRunner();
+    // The CLI exits 0 but writes nothing; the earlier raw must not be picked up.
+    const noOutput: typeof run = async (cmd, args, opts) => {
+      if (args[0]?.endsWith('remotion-cli.js')) { calls.push({ cmd, args }); return { code: 0, signal: null, stdout: '', stderr: '' }; }
+      return run(cmd, args, opts);
+    };
+    const r = await runPipeline(ctx, ID, { overwrite: false }, deps(noOutput));
+    expect(r).toEqual({ ok: false, error: 'Render finished but out/ep01.mp4 is missing' });
+    expect(calls.filter((c) => c.cmd === 'ffmpeg' || c.cmd === 'ffprobe')).toEqual([]);
+  });
+
+  test('a cancel that arrives during delivery is reported, not dropped', async () => {
+    await setEntries([ep01({ deliveredFile: 'Ep01 - New Cut.mp4' })]);
+    let step = '';
+    const r = await runPipeline(ctx, ID, { overwrite: false }, deps(fakeRunner().run, {
+      onStep: (s) => { step = s; },
+      isCancelled: async () => step === 'deliver',
+    }));
+    expect(r.ok).toBe(true);
+    expect((await readStatusFile(root, ID))?.warnings).toContain('Cancel arrived while finishing delivery, which cannot be cancelled; the episode was delivered');
+  });
+
   test('appends the ledger line', async () => {
     const ledger = abs(`${PROJECT}/docs/superpowers/sdd-ep05/progress.md`);
     await fsp.writeFile(ledger, '# Ep01 ledger\n- Task 2 done'); // no trailing newline
@@ -143,6 +269,10 @@
     await setEntries([ep01({ rawOutput: '../../status.mp4' })]);
     expect((await runPipeline(ctx, ID, { overwrite: true }, deps(run))).ok).toBe(false);
     await setEntries([ep01({ deliveredFile: '../x.mp4' })]);
+    expect((await runPipeline(ctx, ID, { overwrite: true }, deps(run))).ok).toBe(false);
+    await setEntries([ep01({ previewOutput: 'src/Root.tsx' })]);
+    expect(await runPipeline(ctx, ID, { overwrite: true }, deps(run))).toMatchObject({ ok: false, error: expect.stringMatching(/previewOutput must be an \.mp4 inside the project's out\//) });
+    await setEntries([ep01({ rawOutput: 'src/ep01.mp4' })]);
     expect((await runPipeline(ctx, ID, { overwrite: true }, deps(run))).ok).toBe(false);
     expect(calls).toEqual([]);
   });
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6/dashboard/test/queue.test.ts dashboard/test/queue.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6/dashboard/test/queue.test.ts	2026-12-08 18:54:33
+++ dashboard/test/queue.test.ts	2026-12-08 19:10:53
@@ -1,10 +1,11 @@
 import { afterEach, beforeEach, describe, expect, test } from 'vitest';
+import fs from 'node:fs';
 import fsp from 'node:fs/promises';
 import os from 'node:os';
 import path from 'node:path';
 import {
   claimNext, enqueue, finishItem, readQueue, removeQueued, renderOverlay, rendersView, requestCancel, resetRunning,
-  withQueueLock, workerAlive,
+  lockHolderAlive, withQueueLock, workerAlive,
 } from '@/lib/render/queue';
 import { blankStatus, statusPath, writeJsonAtomic } from '@/lib/render/status';
 
@@ -59,6 +60,22 @@
     expect((await claimNext(tmp))?.id).toBe('x/s1/02');
   });
 
+  test('claimNext runs whenEmpty inside the queue lock, so an enqueue cannot slip in before it', async () => {
+    const events: string[] = [];
+    const claim = claimNext(tmp, {
+      whenEmpty: async () => {
+        events.push('empty:start');
+        await new Promise((r) => setTimeout(r, 80));
+        events.push('empty:end');
+      },
+    });
+    await new Promise((r) => setTimeout(r, 20));
+    const enq = enqueue(tmp, 'x/s1/01', { overwrite: false }).then(() => events.push('enqueued'));
+    expect(await claim).toBeNull();
+    await enq;
+    expect(events).toEqual(['empty:start', 'empty:end', 'enqueued']);
+  });
+
   test('resetRunning puts a running item back to queued, dropping cancelled ones', async () => {
     await enqueue(tmp, 'x/s1/01', { overwrite: false });
     await claimNext(tmp);
@@ -96,6 +113,30 @@
     await fsp.utimes(dir, old, old);
     expect(await withQueueLock(tmp, async () => 'ran')).toBe('ran');
   });
+  test('breaking a stale lock lets exactly one waiter in at a time', async () => {
+    const dir = path.join(tmp, '.render-status', 'queue.lock');
+    await fsp.mkdir(dir, { recursive: true });
+    const old = new Date(Date.now() - 20_000);
+    await fsp.utimes(dir, old, old);
+    let active = 0;
+    let max = 0;
+    await Promise.all(Array.from({ length: 6 }, () => withQueueLock(tmp, async () => {
+      active++;
+      max = Math.max(max, active);
+      await new Promise((r) => setTimeout(r, 15));
+      active--;
+    })));
+    expect(max).toBe(1);
+    const left = (await fsp.readdir(path.join(tmp, '.render-status'))).filter((n) => n.startsWith('queue.lock'));
+    expect(left).toEqual([]);
+  });
+  test('release never removes a lock that now belongs to someone else', async () => {
+    const dir = path.join(tmp, '.render-status', 'queue.lock');
+    await withQueueLock(tmp, async () => {
+      await fsp.writeFile(path.join(dir, 'owner'), 'someone-else');
+    });
+    expect(fs.existsSync(dir)).toBe(true);
+  });
   test('releases the lock when fn throws', async () => {
     await expect(withQueueLock(tmp, async () => { throw new Error('boom'); })).rejects.toThrow('boom');
     expect(await withQueueLock(tmp, async () => 'again')).toBe('again');
@@ -127,16 +168,33 @@
     expect((await rendersView(tmp)).paused).toBe(true);
   });
 
-  test('not paused with a fresh lock from a live pid; stale lock → paused', async () => {
+  test('not paused with a fresh lock from a live pid; dead or invalid pid → paused', async () => {
     await enqueue(tmp, 'x/s1/01', { overwrite: false });
     await fsp.writeFile(lockFile(), JSON.stringify({ pid: process.pid, updatedAt: new Date().toISOString() }));
     expect(workerAlive(tmp)).toBe(true);
     const v = await rendersView(tmp);
     expect(v).toMatchObject({ workerAlive: true, paused: false });
-    await fsp.writeFile(lockFile(), JSON.stringify({ pid: process.pid, updatedAt: new Date(Date.now() - 61_000).toISOString() }));
+    await fsp.writeFile(lockFile(), JSON.stringify({ pid: 999_999_9, updatedAt: new Date().toISOString() }));
     expect(workerAlive(tmp)).toBe(false);
     await fsp.writeFile(lockFile(), JSON.stringify({ pid: 1, updatedAt: new Date().toISOString() }));
     expect(workerAlive(tmp)).toBe(false);
+  });
+
+  test('lock liveness follows the pid, not the heartbeat (sleep / clock jumps)', () => {
+    const now = Date.now();
+    const hourOld = { pid: 4242, updatedAt: new Date(now - 3_600_000).toISOString(), bootTime: 1_000_000 };
+    const probe = (cmd: string | null) => ({ bootTime: () => 1_000_000, cmdline: () => cmd });
+    // A live worker that slept for an hour is still the holder.
+    expect(lockHolderAlive(hourOld, now, () => true, probe('node --import tsx /x/dashboard/scripts/worker.ts'))).toBe(true);
+    expect(lockHolderAlive(hourOld, now, () => true, probe('/usr/bin/node /r/node_modules/tsx/dist/cli.mjs scripts/deliver.ts a/s1/01'))).toBe(true);
+    // Unknown command line: never displace a live pid.
+    expect(lockHolderAlive(hourOld, now, () => true, probe(null))).toBe(true);
+    // Same pid now running something else (reused after a crash) → not alive.
+    expect(lockHolderAlive(hourOld, now, () => true, probe('/usr/sbin/cupsd'))).toBe(false);
+    // Dead pid → not alive, even with a fresh heartbeat.
+    expect(lockHolderAlive({ ...hourOld, updatedAt: new Date(now).toISOString() }, now, () => false, probe(null))).toBe(false);
+    // Pid from an earlier boot → not alive.
+    expect(lockHolderAlive({ ...hourOld, updatedAt: new Date(now).toISOString() }, now, () => true, { bootTime: () => 1_000_000 + 3_600_000 })).toBe(false);
   });
 
   test('statuses carry effective state and eta', async () => {
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6/dashboard/test/worker.test.ts dashboard/test/worker.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6/dashboard/test/worker.test.ts	2026-12-08 18:55:47
+++ dashboard/test/worker.test.ts	2026-12-08 19:11:59
@@ -134,6 +134,59 @@
   });
 });
 
+describe('fencing', () => {
+  test('a worker whose lock is taken over stops: no swap, no finishItem, foreign lock untouched', async () => {
+    await setEntries([ep01()]);
+    await enqueue(root, 'still-unsolved/s1/01', { overwrite: true });
+    const before = await snapshot(path.join(root, EP01_FOLDER));
+    const foreign = JSON.stringify({ pid: process.pid, token: 'other-worker', updatedAt: new Date().toISOString() });
+    let calledTrash = false;
+    const killed: number[] = [];
+    const { run } = fakeRunner({
+      onRender: ({ finish }) => {
+        setTimeout(async () => { await fsp.writeFile(lockFile(), foreign); finish(); }, 20);
+      },
+    });
+    const logs: string[] = [];
+    await runWorker(ctx, { signals: null, deps: { run, trash: async () => { calledTrash = true; } }, kill: async (p) => { killed.push(p); }, log: (s) => logs.push(s) });
+    expect(calledTrash).toBe(false);
+    expect(await snapshot(path.join(root, EP01_FOLDER))).toEqual(before);
+    expect(await fsp.readFile(lockFile(), 'utf8')).toBe(foreign);
+    expect((await readQueue(root)).items.map((i) => [i.id, i.state])).toEqual([['still-unsolved/s1/01', 'running']]);
+    expect(logs.join('\n')).toMatch(/taken over/);
+  });
+
+  test('a live holder with an hour-old heartbeat is never displaced', async () => {
+    await enqueue(root, 'x/s1/01', { overwrite: false });
+    // This test process is alive; its command line is not a worker, so use a fresh-boot lock that only the pid decides.
+    const lock = JSON.stringify({ pid: process.pid, updatedAt: new Date(Date.now() - 3_600_000).toISOString() });
+    await fsp.writeFile(lockFile(), lock);
+    const { lockHolderAlive } = await import('@/lib/render/queue');
+    const alive = lockHolderAlive(JSON.parse(lock), Date.now(), undefined, { cmdline: () => 'node scripts/worker.ts' });
+    expect(alive).toBe(true);
+  });
+});
+
+describe('ensureWorker', () => {
+  test('spawns the detached worker with env passed through, or does nothing when one is alive', async () => {
+    const { ensureWorker } = await import('@/lib/render/worker');
+    const spawned: { cmd: string; args: string[]; opts: Record<string, unknown> }[] = [];
+    const fakeSpawn = ((cmd: string, args: string[], opts: Record<string, unknown>) => {
+      spawned.push({ cmd, args, opts });
+      return { on: () => {}, unref: () => {} };
+    }) as unknown as typeof import('node:child_process').spawn;
+    expect(ensureWorker(ctx, { spawn: fakeSpawn, dashboardDir: '/dash' })).toEqual({ started: true });
+    expect(spawned[0].cmd).toBe(process.execPath);
+    expect(spawned[0].args).toEqual(['--import', 'tsx', path.join('/dash', 'scripts', 'worker.ts')]);
+    expect(spawned[0].opts).toMatchObject({ cwd: '/dash', detached: true });
+    expect((spawned[0].opts.env as NodeJS.ProcessEnv).CREATOR_ROOT).toBe(root);
+    expect(fs.existsSync(path.join(root, '.render-status', 'worker.log'))).toBe(true);
+    await fsp.writeFile(lockFile(), JSON.stringify({ pid: process.pid, updatedAt: new Date().toISOString() }));
+    expect(ensureWorker(ctx, { spawn: fakeSpawn, dashboardDir: '/dash' })).toEqual({ started: false });
+    expect(spawned).toHaveLength(1);
+  });
+});
+
 describe('signal handling', () => {
   test.each(CANCEL_SIGNALS)('%s kills the running child, marks the job cancelled, keeps the rest queued, exits', async (sig) => {
     await setEntries([ep01()]);
@@ -186,6 +239,96 @@
     expect(exits).toEqual([130]);
     expect(await readStatusFile(root, 'still-unsolved/s1/01')).toMatchObject({ status: 'cancelled', error: 'Cancelled (SIGINT)' });
     expect((await readQueue(root)).items).toEqual([]);
+  });
+
+  test('one Ctrl-C relayed twice (two SIGINTs 30 ms apart) still runs the full cancel protocol and exits 130', async () => {
+    await setEntries([ep01()]);
+    await enqueue(root, 'still-unsolved/s1/01', { overwrite: true });
+    await enqueue(root, 'still-unsolved/s1/02', { overwrite: false });
+    const target = new EventEmitter();
+    const exits: number[] = [];
+    let renderPid = 0;
+    let finishRender: ((r: { code: null; signal: string }) => void) | null = null;
+    const { run } = fakeRunner({ onRender: ({ pid, finish }) => { renderPid = pid; finishRender = finish; } });
+    const done = runWorker(ctx, {
+      signals: target as unknown as NodeJS.Process,
+      deps: { run },
+      // Slow child teardown: the second SIGINT lands while the first is still waiting on the kill.
+      kill: async () => { await new Promise((r) => setTimeout(r, 60)); finishRender?.({ code: null, signal: 'SIGTERM' }); },
+      exit: (c) => { exits.push(c); },
+    });
+    while (!renderPid) await new Promise((r) => setTimeout(r, 10));
+    target.emit('SIGINT');
+    await new Promise((r) => setTimeout(r, 30));
+    target.emit('SIGINT');
+    await done;
+    expect(exits).toEqual([130]);
+    expect(await readStatusFile(root, 'still-unsolved/s1/01')).toMatchObject({ status: 'cancelled', childPid: null });
+    expect((await readQueue(root)).items.map((i) => [i.id, i.state, i.cancelRequested])).toEqual([['still-unsolved/s1/02', 'queued', undefined]]);
+    expect(fs.existsSync(lockFile())).toBe(false);
+  });
+
+  test('a deliberate second signal (after the dedupe window) forces cleanup of a hung child, still exit 130', async () => {
+    await setEntries([ep01()]);
+    await enqueue(root, 'still-unsolved/s1/01', { overwrite: true });
+    const target = new EventEmitter();
+    const exits: number[] = [];
+    let renderPid = 0;
+    const { run } = fakeRunner({ onRender: ({ pid }) => { renderPid = pid; } }); // never finishes
+    const t0 = Date.now();
+    const done = runWorker(ctx, {
+      signals: target as unknown as NodeJS.Process, deps: { run }, kill: async () => {}, exit: (c) => { exits.push(c); },
+      signalGraceMs: 60_000, signalDedupeMs: 40,
+    });
+    while (!renderPid) await new Promise((r) => setTimeout(r, 10));
+    target.emit('SIGINT');
+    await new Promise((r) => setTimeout(r, 80));
+    target.emit('SIGINT');
+    await done;
+    expect(Date.now() - t0).toBeLessThan(5000);
+    expect(exits).toEqual([130]);
+    expect(await readStatusFile(root, 'still-unsolved/s1/01')).toMatchObject({ status: 'cancelled' });
+    expect((await readQueue(root)).items).toEqual([]);
+    expect(fs.existsSync(lockFile())).toBe(false);
+  });
+
+  test('signals during delivery never interrupt the swap: exit waits for it, then 130', async () => {
+    await enqueue(root, 'x/s1/01', { overwrite: false });
+    const target = new EventEmitter();
+    const exits: number[] = [];
+    let release: () => void = () => {};
+    const gate = new Promise<void>((r) => (release = r));
+    let inDeliver = false;
+    let swapFinished = false;
+    const { writeJsonAtomic, statusPath, blankStatus } = await import('@/lib/render/status');
+    const done = runWorker(ctx, {
+      signals: target as unknown as NodeJS.Process, kill: async () => {}, exit: (c) => { exits.push(c); },
+      signalGraceMs: 20, signalDedupeMs: 20,
+      pipeline: async (_c, id, _o, deps) => {
+        deps.onStep?.('deliver');
+        inDeliver = true;
+        await gate;
+        swapFinished = true;
+        await writeJsonAtomic(statusPath(root, id), { ...blankStatus(id), status: 'done' });
+        return { ok: true, delivered: id, loudness: { lufs: -13.6, dbtp: -1.2, lra: null, targetI: -13, limiter: 0.8 } };
+      },
+    });
+    while (!inDeliver) await new Promise((r) => setTimeout(r, 5));
+    target.emit('SIGINT');
+    await new Promise((r) => setTimeout(r, 30));
+    target.emit('SIGINT');
+    await new Promise((r) => setTimeout(r, 60)); // past dedupe and grace: a forced signal too
+    target.emit('SIGTERM');
+    await new Promise((r) => setTimeout(r, 100));
+    expect(exits).toEqual([]);
+    expect(swapFinished).toBe(false);
+    release();
+    await done;
+    expect(swapFinished).toBe(true);
+    expect(exits).toEqual([130]);
+    expect((await readStatusFile(root, 'x/s1/01'))?.status).toBe('done'); // not overwritten with cancelled
+    expect((await readQueue(root)).items).toEqual([]);
+    expect(fs.existsSync(lockFile())).toBe(false);
   });
 
   test('handlers are removed when the queue drains normally', async () => {
