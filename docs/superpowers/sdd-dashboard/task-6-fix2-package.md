diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6b/dashboard/lib/render/pipeline.ts dashboard/lib/render/pipeline.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6b/dashboard/lib/render/pipeline.ts	2026-12-08 19:08:02
+++ dashboard/lib/render/pipeline.ts	2026-12-08 19:18:57
@@ -47,7 +47,7 @@
 
 async function freeName(base: string): Promise<string> {
   for (let i = 0; ; i++) {
-    const p = i === 0 ? base : `${base}-${i}`;
+    const p = i === 0 ? base : base.replace(/\.mp4$/i, `-${i}.mp4`);
     if ((await statKind(p)) === null) return p;
   }
 }
@@ -173,7 +173,7 @@
     writer.update({ replacing });
     const leftovers = (await fs.readdir(job.deliveredFolderAbs)).filter((n) => {
       const b = path.basename(job.deliveredAbs);
-      return n === `${b}.partial` || n.startsWith(`${b}.old`);
+      return n === `${b}.partial` || n.startsWith(`${b.replace(/\.mp4$/i, '')}.old-`);
     });
     if (leftovers.length) warnings.push(`Leftover from an interrupted delivery (left in place): ${leftovers.join(', ')}`);
     await checkpoint();
@@ -270,9 +270,9 @@
 /**
  * The delivered-folder swap. The old MP4 never leaves the folder until the new one is in place:
  *   1. copy final → <name>.partial
- *   2. rename old → <name>.old            (only when replacing)
+ *   2. rename old → <base>.old-<timestamp>.mp4   (only when replacing; same folder)
  *   3. rename .partial → <name>           (retried on EPERM/EBUSY/EACCES)
- *   4. trash <name>.old
+ *   4. trash the set-aside old file
  * A failure at 1 removes the partial. A failure at 2 or 3 puts the old file back and keeps the
  * .partial for inspection. A failure at 4 leaves the .old beside the new file, with a warning.
  */
@@ -305,7 +305,9 @@
   }
   let old: string | null = null;
   if (existsNow) {
-    old = await freeName(`${job.deliveredAbs}.old`);
+    // `<base>.old-<timestamp>.mp4`: still an .mp4, so "Put Back" from the Trash gives a playable file.
+    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
+    old = await freeName(job.deliveredAbs.replace(/\.mp4$/i, `.old-${stamp}.mp4`));
     try {
       await renameRetry(job.deliveredAbs, old);
     } catch (e) {
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6b/dashboard/lib/render/queue.ts dashboard/lib/render/queue.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6b/dashboard/lib/render/queue.ts	2026-12-08 19:11:18
+++ dashboard/lib/render/queue.ts	2026-12-08 19:19:05
@@ -86,11 +86,14 @@
       try {
         const st = await fs.stat(dir);
         if (Date.now() - st.mtimeMs > LOCK_STALE_MS) {
+          if (Date.now() >= deadline) throw new Error('Timed out breaking a stale render queue lock');
           await breakStaleLock(dir);
           await sleep(Math.random() * 10);
           continue;
         }
-      } catch {
+      } catch (e) {
+        if ((e as Error).message.startsWith('Timed out')) throw e;
+        if (Date.now() >= deadline) throw new Error('Timed out waiting for the render queue lock');
         continue; // vanished between mkdir and stat: retry at once
       }
       if (Date.now() >= deadline) throw new Error('Timed out waiting for the render queue lock');
@@ -230,6 +233,8 @@
   token?: string;
   /** Wall-clock boot time of the machine when the lock was written (detects pid reuse after a reboot). */
   bootTime?: number;
+  /** Wall-clock start time (ms) of the worker process: its identity, so a reused pid is recognised. */
+  startTime?: number;
 }
 
 export function readWorkerLock(root: string): WorkerLock | null {
@@ -241,6 +246,7 @@
       updatedAt: j.updatedAt,
       ...(typeof j.token === 'string' ? { token: j.token } : {}),
       ...(typeof j.bootTime === 'number' ? { bootTime: j.bootTime } : {}),
+      ...(typeof j.startTime === 'number' ? { startTime: j.startTime } : {}),
     };
   } catch {
     return null;
@@ -248,38 +254,88 @@
 }
 
 export const currentBootTime = () => Date.now() - os.uptime() * 1000;
+/** This process's own start time, in the same wall-clock terms the OS reports for other pids. */
+export const ownStartTime = () => Math.round(Date.now() - process.uptime() * 1000);
 
-function psCommand(pid: number): string | null {
+/** Sync command runner for identity probes: argv only (no shell), short timeout; null on any failure. */
+export type ExecSync = (cmd: string, args: string[], timeoutMs: number) => string | null;
+const defaultExecSync: ExecSync = (cmd, args, timeoutMs) => {
   try {
-    return execFileSync('ps', ['-o', 'command=', '-p', String(pid)], { encoding: 'utf8', timeout: 2000, stdio: ['ignore', 'pipe', 'ignore'] });
+    return execFileSync(cmd, args, {
+      encoding: 'utf8', timeout: timeoutMs, windowsHide: true, stdio: ['ignore', 'pipe', 'ignore'],
+      env: { ...process.env, LC_ALL: 'C', LANG: 'C' },
+    });
   } catch {
     return null;
   }
+};
+
+const FILETIME_EPOCH_OFFSET_MS = 11_644_473_600_000; // 1601-01-01 → 1970-01-01
+const START_TOLERANCE_MS = 2000; // `ps -o lstart` has 1 s resolution
+
+export type Identity = 'match' | 'mismatch' | 'unknown';
+
+/**
+ * Is `pid` still the process that started at `startTime`?
+ * - POSIX: `ps -o lstart= -p <pid>`.
+ * - win32: `powershell (Get-Process -Id <pid>).StartTime.ToFileTimeUtc()`; if that fails,
+ *   `tasklist /FI "PID eq <pid>" /FO CSV /NH` rules out a pid now held by something that is not node.exe.
+ * Anything unreadable is 'unknown' (the caller then falls back to heartbeat staleness).
+ */
+export function processIdentity(pid: number, startTime: number | undefined, o: { exec?: ExecSync; platform?: NodeJS.Platform } = {}): Identity {
+  const exec = o.exec ?? defaultExecSync;
+  const platform = o.platform ?? process.platform;
+  const compare = (t: number): Identity => (Number.isFinite(t) ? (Math.abs(t - startTime!) <= START_TOLERANCE_MS ? 'match' : 'mismatch') : 'unknown');
+  if (platform === 'win32') {
+    if (startTime !== undefined) {
+      const out = exec('powershell', ['-NoProfile', '-NonInteractive', '-Command', `(Get-Process -Id ${pid}).StartTime.ToFileTimeUtc()`], 5000);
+      const ft = out?.trim();
+      if (ft && /^\d+$/.test(ft)) return compare(Number(BigInt(ft) / 10_000n) - FILETIME_EPOCH_OFFSET_MS);
+    }
+    const csv = exec('tasklist', ['/FI', `PID eq ${pid}`, '/FO', 'CSV', '/NH'], 3000);
+    const m = csv ? /^"([^"]+)","(\d+)"/m.exec(csv.trim()) : null;
+    if (m && Number(m[2]) === pid) return /^node(\.exe)?$/i.test(m[1]) ? 'unknown' : 'mismatch';
+    return 'unknown';
+  }
+  if (startTime === undefined) return 'unknown';
+  const out = exec('ps', ['-o', 'lstart=', '-p', String(pid)], 2000)?.trim();
+  return out ? compare(Date.parse(out.replace(/\s+/g, ' '))) : 'unknown';
 }
 
 export interface LockProbe {
   bootTime?: () => number;
-  /** Command line of a pid, or null if unknown (default: `ps` on POSIX, unknown on Windows). */
-  cmdline?: (pid: number) => string | null;
+  exec?: ExecSync;
+  platform?: NodeJS.Platform;
 }
 
-const WORKER_CMD = /(?:^|[\s\\/])scripts[\\/](?:worker|deliver)\.ts\b/;
+// Identity probes can take a second on Windows; the UI polls, so results are cached briefly.
+const identityCache = new Map<string, { at: number; v: Identity }>();
+const IDENTITY_CACHE_MS = 30_000;
 
 /**
- * Whether the lock's holder is still a running worker. Decided by the pid, not the heartbeat, so a worker
- * that was asleep (laptop lid, clock jump) is never displaced while it lives:
- * - dead pid, or a pid from an earlier boot → not alive;
- * - fresh heartbeat (< 60 s) → alive;
- * - stale heartbeat with a live pid → alive unless its command line shows it is some other program
- *   (pid reuse after a crash). On Windows, where that cannot be checked, a live pid counts as alive.
+ * Whether the lock's holder is still a running worker:
+ * - invalid or dead pid, or a pid from an earlier boot → not alive;
+ * - fresh heartbeat (< 60 s) → alive (only a live worker writes it);
+ * - stale heartbeat (sleep, clock jump, slow disk): ask the OS whether the pid is still the same process
+ *   (start time; image name on Windows) → alive on 'match', dead on 'mismatch';
+ *   if that cannot be told, the heartbeat rule decides: stale → not alive. Nothing is "alive forever".
  */
 export function lockHolderAlive(l: WorkerLock, now: number, alive: (pid: number) => boolean = isAlive, probe: LockProbe = {}): boolean {
   if (!Number.isInteger(l.pid) || l.pid <= 1 || !alive(l.pid)) return false;
   if (l.bootTime !== undefined && Math.abs((probe.bootTime ?? currentBootTime)() - l.bootTime) > 5 * 60_000) return false;
   const t = Date.parse(l.updatedAt);
   if (Number.isFinite(t) && now - t < 60_000) return true;
-  const cmd = (probe.cmdline ?? (process.platform === 'win32' ? () => null : psCommand))(l.pid);
-  return cmd === null ? true : WORKER_CMD.test(cmd); // unknown: never displace a live pid
+  const injected = probe.exec !== undefined || probe.platform !== undefined;
+  const key = `${l.pid}:${l.startTime ?? ''}`;
+  const hit = injected ? undefined : identityCache.get(key);
+  let id: Identity;
+  if (hit && Date.now() - hit.at < IDENTITY_CACHE_MS) {
+    id = hit.v;
+  } else {
+    id = processIdentity(l.pid, l.startTime, { exec: probe.exec, platform: probe.platform });
+    if (!injected) identityCache.set(key, { at: Date.now(), v: id });
+  }
+  return id === 'match';
 }
 
 export function workerAlive(root: string, alive: (pid: number) => boolean = isAlive, now = Date.now(), probe: LockProbe = {}): boolean {
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6b/dashboard/lib/render/worker.ts dashboard/lib/render/worker.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6b/dashboard/lib/render/worker.ts	2026-12-08 19:09:01
+++ dashboard/lib/render/worker.ts	2026-12-08 19:18:44
@@ -7,7 +7,7 @@
 import { runPipeline, type PipelineDeps, type PipelineResult, type TrashFn } from './pipeline';
 import { isAlive, killTree, runProcess, type Runner } from './proc';
 import {
-  claimNext, currentBootTime, finishItem, readQueue, readWorkerLock, resetRunning, withQueueLock, workerAlive, workerLockPath,
+  claimNext, currentBootTime, finishItem, ownStartTime, readQueue, readWorkerLock, resetRunning, withQueueLock, workerAlive, workerLockPath,
 } from './queue';
 import { readStatusFile, renderStatusDir, statusPath, TERMINAL_STATES, writeJsonAtomic, type RenderStep } from './status';
 
@@ -47,7 +47,9 @@
 
 let tokenSeq = 0;
 const lockBody = (token: string) =>
-  JSON.stringify({ pid: process.pid, token, bootTime: currentBootTime(), updatedAt: new Date().toISOString() }) + '\n';
+  JSON.stringify({
+    pid: process.pid, token, startTime: ownStartTime(), bootTime: currentBootTime(), updatedAt: new Date().toISOString(),
+  }) + '\n';
 
 /** Takes worker.lock (or a dead worker's), under the queue lock so two starters cannot both win. */
 async function acquireWorkerLock(root: string, token: string): Promise<boolean> {
@@ -87,8 +89,17 @@
   }
   const ownsSync = () => readWorkerLock(root)?.token === token;
   const owns = async () => ownsSync();
-  /** Removes worker.lock if it is still ours. Callers hold the queue lock. */
+  let releasing = false;
+  let heartbeatWrite: Promise<void> = Promise.resolve();
+  let heartbeat: ReturnType<typeof setInterval> | undefined;
+  /**
+   * Removes worker.lock if it is still ours. Callers hold the queue lock. The heartbeat is stopped and any
+   * write already in flight is awaited first, so a late heartbeat can never put the lock back.
+   */
   const dropLockUnlocked = async () => {
+    releasing = true;
+    clearInterval(heartbeat);
+    await heartbeatWrite;
     if (ownsSync()) await fs.rm(workerLockPath(root), { force: true });
   };
   const releaseLock = () => withQueueLock(root, dropLockUnlocked);
@@ -103,7 +114,8 @@
   const stopped = new Promise<null>((r) => (markStopped = () => r(null)));
   const killChildren = () => Promise.all([...children].map((p) => kill(p).catch(() => false)));
 
-  const heartbeat = setInterval(() => {
+  heartbeat = setInterval(() => {
+    if (releasing) return;
     if (!ownsSync()) {
       // Displaced (should not happen while we live, but never fight over the same files): stop our children.
       if (!lost && !released) {
@@ -113,7 +125,9 @@
       }
       return;
     }
-    void writeJsonAtomic(workerLockPath(root), JSON.parse(lockBody(token))).catch(() => {});
+    heartbeatWrite = heartbeatWrite
+      .then(() => (releasing ? undefined : writeJsonAtomic(workerLockPath(root), JSON.parse(lockBody(token)))))
+      .catch(() => {});
   }, o.heartbeatMs ?? HEARTBEAT_MS);
   heartbeat.unref?.();
 
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6b/dashboard/scripts/deliver.ts dashboard/scripts/deliver.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6b/dashboard/scripts/deliver.ts	2026-12-08 19:09:23
+++ dashboard/scripts/deliver.ts	2026-12-08 19:18:57
@@ -123,10 +123,9 @@
   for (;;) {
     if (await inQueue()) {
       if (!workerAlive(root)) {
-        if (cancel) {
-          await removeQueued(root, id); // cancelled while no worker runs: just drop it
-          continue;
-        }
+        // Cancelled while no worker runs: drop a waiting item; a `running` leftover (worker killed) is
+        // dropped by the worker below, whose resetRunning discards cancelled running items.
+        if (cancel && (await removeQueued(root, id))) continue;
         console.log('no worker is running; running it here');
         const ticker = setInterval(() => void readStatusFile(root, id).then(show), 1000);
         try {
@@ -135,6 +134,7 @@
         } finally {
           clearInterval(ticker);
         }
+        await sleep(250); // never spin, e.g. when another worker won the lock and then died at once
         continue;
       }
       if (!announced) {
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6b/dashboard/test/pipeline.test.ts dashboard/test/pipeline.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6b/dashboard/test/pipeline.test.ts	2026-12-08 19:10:34
+++ dashboard/test/pipeline.test.ts	2026-12-08 19:19:41
@@ -95,10 +95,15 @@
     }));
     expect(r.ok).toBe(true);
     const N = 'Ep01 - The Mary Celeste.mp4';
-    expect(order).toEqual([`copy→${N}.partial`, `rename ${N}→${N}.old`, `rename ${N}.partial→${N}`, `trash ${N}.old`]);
-    expect(trashed).toEqual([[abs(`${EP01_MP4}.old`)]]);
+    const OLD = /^Ep01 - The Mary Celeste\.old-\d{4}-\d{2}-\d{2}T[\d-]+Z\.mp4$/;
+    expect(order).toHaveLength(4);
+    expect(order[0]).toBe(`copy→${N}.partial`);
+    const aside = order[1].replace(`rename ${N}→`, '');
+    expect(aside).toMatch(OLD); // still an .mp4, so Put Back from the Trash gives a playable file
+    expect(order.slice(2)).toEqual([`rename ${N}.partial→${N}`, `trash ${aside}`]);
+    expect(trashed).toEqual([[abs(`${EP01_FOLDER}/${aside}`)]]);
     expect(await fsp.readFile(abs(EP01_MP4), 'utf8')).toBe('FINAL');
-    expect((await fsp.readdir(abs(EP01_FOLDER))).filter((n) => n.endsWith('.partial') || n.includes('.old'))).toEqual([]);
+    expect((await fsp.readdir(abs(EP01_FOLDER))).filter((n) => n.endsWith('.partial') || n.includes('.old-'))).toEqual([]);
     expect((await readStatusFile(root, ID))?.replacing).toBe(true);
   });
 
@@ -121,7 +126,7 @@
       const was = await oldBytes();
       const realRename = fsp.rename.bind(fsp);
       vi.spyOn(fsp, 'rename').mockImplementation(async (a, b) => {
-        if (String(b).endsWith('.old')) throw Object.assign(new Error('EACCES: denied'), { code: 'EACCES' });
+        if (/\.old-.*\.mp4$/.test(String(b))) throw Object.assign(new Error('EACCES: denied'), { code: 'EACCES' });
         return realRename(a, b);
       });
       const r = await runPipeline(ctx, ID, { overwrite: true }, deps(fakeRunner().run));
@@ -144,7 +149,7 @@
       expect(!r.ok && r.error).toMatch(/could not move .*\.partial into place .*the old .* was put back; new file kept as .*\.partial/);
       expect(tries).toBeGreaterThan(1); // retried
       expect(await oldBytes()).toBe(was);
-      expect(fs.existsSync(abs(`${EP01_MP4}.old`))).toBe(false);
+      expect((await fsp.readdir(abs(EP01_FOLDER))).filter((n) => n.includes('.old-'))).toEqual([]);
       expect(await fsp.readFile(abs(`${EP01_MP4}.partial`), 'utf8')).toBe('FINAL');
       expect(trashed).toEqual([]);
       expect(await readStatusFile(root, ID)).toMatchObject({ status: 'failed' });
@@ -163,23 +168,27 @@
       expect(await fsp.readFile(abs(EP01_MP4), 'utf8')).toBe('FINAL');
     });
 
-    test('trash fails after the swap → new file delivered, old kept as .old with a warning', async () => {
+    test('trash fails after the swap → new file delivered, old kept as <base>.old-<ts>.mp4 with a warning', async () => {
       await setEntries([ep01()]);
       const was = await oldBytes();
       const r = await runPipeline(ctx, ID, { overwrite: true }, deps(fakeRunner().run, { trash: async () => { throw new Error('Trash unavailable'); } }));
       expect(r.ok).toBe(true);
       expect(await fsp.readFile(abs(EP01_MP4), 'utf8')).toBe('FINAL');
-      expect(await fsp.readFile(abs(`${EP01_MP4}.old`), 'base64')).toBe(was);
+      const aside = (await fsp.readdir(abs(EP01_FOLDER))).filter((n) => n.includes('.old-'));
+      expect(aside).toHaveLength(1);
+      expect(aside[0]).toMatch(/^Ep01 - The Mary Celeste\.old-\d{4}-\d{2}-\d{2}T[\d-]+Z\.mp4$/);
+      expect(await fsp.readFile(abs(`${EP01_FOLDER}/${aside[0]}`), 'base64')).toBe(was);
       expect((await readStatusFile(root, ID))?.warnings).toEqual([
-        `New file delivered, but the old one could not be moved to the Trash (Trash unavailable); it is kept as ${N}.old`,
+        `New file delivered, but the old one could not be moved to the Trash (Trash unavailable); it is kept as ${aside[0]}`,
       ]);
+      void N;
     });
 
     test('leftovers from an interrupted delivery are reported, not ignored', async () => {
       await setEntries([ep01({ deliveredFile: 'Ep01 - New Cut.mp4' })]);
-      await fsp.writeFile(abs(`${EP01_FOLDER}/Ep01 - New Cut.mp4.old`), 'x');
+      await fsp.writeFile(abs(`${EP01_FOLDER}/Ep01 - New Cut.old-2026-01-01T00-00-00-000Z.mp4`), 'x');
       expect((await runPipeline(ctx, ID, { overwrite: false }, deps(fakeRunner().run))).ok).toBe(true);
-      expect((await readStatusFile(root, ID))?.warnings[0]).toMatch(/Leftover from an interrupted delivery .*New Cut\.mp4\.old/);
+      expect((await readStatusFile(root, ID))?.warnings[0]).toMatch(/Leftover from an interrupted delivery .*New Cut\.old-2026/);
     });
   });
 
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6b/dashboard/test/queue.test.ts dashboard/test/queue.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6b/dashboard/test/queue.test.ts	2026-12-08 19:10:53
+++ dashboard/test/queue.test.ts	2026-12-08 19:19:41
@@ -5,7 +5,7 @@
 import path from 'node:path';
 import {
   claimNext, enqueue, finishItem, readQueue, removeQueued, renderOverlay, rendersView, requestCancel, resetRunning,
-  lockHolderAlive, withQueueLock, workerAlive,
+  lockHolderAlive, ownStartTime, processIdentity, withQueueLock, workerAlive,
 } from '@/lib/render/queue';
 import { blankStatus, statusPath, writeJsonAtomic } from '@/lib/render/status';
 
@@ -180,21 +180,72 @@
     expect(workerAlive(tmp)).toBe(false);
   });
 
-  test('lock liveness follows the pid, not the heartbeat (sleep / clock jumps)', () => {
+  describe('lock liveness (pid + process identity, not the heartbeat)', () => {
     const now = Date.now();
-    const hourOld = { pid: 4242, updatedAt: new Date(now - 3_600_000).toISOString(), bootTime: 1_000_000 };
-    const probe = (cmd: string | null) => ({ bootTime: () => 1_000_000, cmdline: () => cmd });
-    // A live worker that slept for an hour is still the holder.
-    expect(lockHolderAlive(hourOld, now, () => true, probe('node --import tsx /x/dashboard/scripts/worker.ts'))).toBe(true);
-    expect(lockHolderAlive(hourOld, now, () => true, probe('/usr/bin/node /r/node_modules/tsx/dist/cli.mjs scripts/deliver.ts a/s1/01'))).toBe(true);
-    // Unknown command line: never displace a live pid.
-    expect(lockHolderAlive(hourOld, now, () => true, probe(null))).toBe(true);
-    // Same pid now running something else (reused after a crash) → not alive.
-    expect(lockHolderAlive(hourOld, now, () => true, probe('/usr/sbin/cupsd'))).toBe(false);
-    // Dead pid → not alive, even with a fresh heartbeat.
-    expect(lockHolderAlive({ ...hourOld, updatedAt: new Date(now).toISOString() }, now, () => false, probe(null))).toBe(false);
-    // Pid from an earlier boot → not alive.
-    expect(lockHolderAlive({ ...hourOld, updatedAt: new Date(now).toISOString() }, now, () => true, { bootTime: () => 1_000_000 + 3_600_000 })).toBe(false);
+    const START = Date.parse('2026-12-08T10:00:00.000Z');
+    const stale = { pid: 4242, updatedAt: new Date(now - 3_600_000).toISOString(), bootTime: 1_000_000, startTime: START };
+    const boot = () => 1_000_000;
+    const exec = (outputs: Record<string, string | null>) => {
+      const calls: string[][] = [];
+      const fn = (cmd: string, args: string[]) => { calls.push([cmd, ...args]); return outputs[cmd] ?? null; };
+      return { fn, calls };
+    };
+    // ps -o lstart prints local time with 1 s resolution
+    const lstart = (ms: number) => new Date(ms).toString().replace(/ GMT.*$/, '').replace(/^(\w+) (\w+) (\d+) (\d+) ([\d:]+)$/, '$1 $2 $3 $5 $4');
+    const FT = (ms: number) => String((BigInt(ms) + 11_644_473_600_000n) * 10_000n); // ms → FILETIME
+
+    test('fresh heartbeat with a live pid → alive, without running any command', () => {
+      const e = exec({});
+      expect(lockHolderAlive({ ...stale, updatedAt: new Date(now).toISOString() }, now, () => true, { bootTime: boot, exec: e.fn, platform: 'win32' })).toBe(true);
+      expect(e.calls).toEqual([]);
+    });
+    test('dead pid or earlier boot → not alive', () => {
+      expect(lockHolderAlive({ ...stale, updatedAt: new Date(now).toISOString() }, now, () => false, { bootTime: boot })).toBe(false);
+      expect(lockHolderAlive({ ...stale, updatedAt: new Date(now).toISOString() }, now, () => true, { bootTime: () => 1_000_000 + 3_600_000 })).toBe(false);
+    });
+
+    test('POSIX: matching start time (a worker that slept for an hour) → alive', () => {
+      const e = exec({ ps: `${lstart(START + 400)}\n` });
+      expect(lockHolderAlive(stale, now, () => true, { bootTime: boot, exec: e.fn, platform: 'darwin' })).toBe(true);
+      expect(e.calls).toEqual([['ps', '-o', 'lstart=', '-p', '4242']]);
+    });
+    test('POSIX: reused pid (different start time) → not alive', () => {
+      const e = exec({ ps: `${lstart(START + 600_000)}\n` });
+      expect(lockHolderAlive(stale, now, () => true, { bootTime: boot, exec: e.fn, platform: 'linux' })).toBe(false);
+    });
+    test('POSIX: ps fails → heartbeat rule (stale → not alive; never alive forever)', () => {
+      expect(lockHolderAlive(stale, now, () => true, { bootTime: boot, exec: exec({ ps: null }).fn, platform: 'darwin' })).toBe(false);
+    });
+
+    test('win32: matching StartTime via powershell → alive (argv only, no shell)', () => {
+      const e = exec({ powershell: `${FT(START)}\r\n` });
+      expect(lockHolderAlive(stale, now, () => true, { bootTime: boot, exec: e.fn, platform: 'win32' })).toBe(true);
+      expect(e.calls).toEqual([['powershell', '-NoProfile', '-NonInteractive', '-Command', '(Get-Process -Id 4242).StartTime.ToFileTimeUtc()']]);
+    });
+    test('win32: reused pid (StartTime differs) → not alive', () => {
+      const e = exec({ powershell: `${FT(START + 3_600_000)}\r\n` });
+      expect(lockHolderAlive(stale, now, () => true, { bootTime: boot, exec: e.fn, platform: 'win32' })).toBe(false);
+    });
+    test('win32: powershell fails, tasklist shows the pid is not node.exe → not alive', () => {
+      const e = exec({ powershell: null, tasklist: '"svchost.exe","4242","Services","0","12,000 K"\r\n' });
+      expect(lockHolderAlive(stale, now, () => true, { bootTime: boot, exec: e.fn, platform: 'win32' })).toBe(false);
+      expect(e.calls[1]).toEqual(['tasklist', '/FI', 'PID eq 4242', '/FO', 'CSV', '/NH']);
+    });
+    test('win32: both commands fail or only say node.exe → heartbeat rule (stale → not alive)', () => {
+      expect(lockHolderAlive(stale, now, () => true, { bootTime: boot, exec: exec({}).fn, platform: 'win32' })).toBe(false);
+      const nodeOnly = exec({ powershell: 'Get-Process : error', tasklist: '"node.exe","4242","Console","1","80,000 K"' });
+      expect(lockHolderAlive(stale, now, () => true, { bootTime: boot, exec: nodeOnly.fn, platform: 'win32' })).toBe(false);
+    });
+    test('win32: a stale lock that is still ours keeps working only while its identity matches', () => {
+      expect(processIdentity(4242, START, { platform: 'win32', exec: exec({ powershell: FT(START + 1500) }).fn })).toBe('match');
+      expect(processIdentity(4242, undefined, { platform: 'win32', exec: exec({ tasklist: 'INFO: No tasks are running which match the specified criteria.' }).fn })).toBe('unknown');
+    });
+  });
+
+  test('real ps: this process matches its own start time', () => {
+    if (process.platform === 'win32') return;
+    expect(processIdentity(process.pid, ownStartTime())).toBe('match');
+    expect(processIdentity(process.pid, ownStartTime() - 3_600_000)).toBe('mismatch');
   });
 
   test('statuses carry effective state and eta', async () => {
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6b/dashboard/test/worker.test.ts dashboard/test/worker.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix6b/dashboard/test/worker.test.ts	2026-12-08 19:11:59
+++ dashboard/test/worker.test.ts	2026-12-08 19:19:54
@@ -156,14 +156,36 @@
     expect(logs.join('\n')).toMatch(/taken over/);
   });
 
-  test('a live holder with an hour-old heartbeat is never displaced', async () => {
+  test('a live holder with an hour-old heartbeat is never displaced (identity still matches)', async () => {
     await enqueue(root, 'x/s1/01', { overwrite: false });
-    // This test process is alive; its command line is not a worker, so use a fresh-boot lock that only the pid decides.
-    const lock = JSON.stringify({ pid: process.pid, updatedAt: new Date(Date.now() - 3_600_000).toISOString() });
-    await fsp.writeFile(lockFile(), lock);
-    const { lockHolderAlive } = await import('@/lib/render/queue');
-    const alive = lockHolderAlive(JSON.parse(lock), Date.now(), undefined, { cmdline: () => 'node scripts/worker.ts' });
-    expect(alive).toBe(true);
+    const { ownStartTime } = await import('@/lib/render/queue');
+    // This test process plays the sleeping worker: live pid, its real start time, heartbeat an hour old.
+    await fsp.writeFile(lockFile(), JSON.stringify({ pid: process.pid, startTime: ownStartTime(), updatedAt: new Date(Date.now() - 3_600_000).toISOString() }));
+    if (process.platform !== 'win32') expect(workerAlive(root)).toBe(true);
+    let ran = false;
+    await runWorker(ctx, { ...noSignals, pipeline: async () => { ran = true; return { ok: false, error: 'x' }; } });
+    if (process.platform !== 'win32') expect(ran).toBe(false);
+  });
+
+  test('a stale lock whose pid now belongs to another process is taken over', async () => {
+    await enqueue(root, 'x/s1/01', { overwrite: false });
+    // Live pid (this process) but a start time an hour earlier: the pid was reused.
+    const { ownStartTime } = await import('@/lib/render/queue');
+    await fsp.writeFile(lockFile(), JSON.stringify({ pid: process.pid, startTime: ownStartTime() - 3_600_000, updatedAt: new Date(Date.now() - 120_000).toISOString() }));
+    let ran = false;
+    await runWorker(ctx, { ...noSignals, pipeline: async () => { ran = true; return { ok: false, error: 'x' }; } });
+    if (process.platform !== 'win32') expect(ran).toBe(true);
+  });
+
+  test('a heartbeat in flight never puts worker.lock back after release', async () => {
+    await enqueue(root, 'x/s1/01', { overwrite: false });
+    await runWorker(ctx, {
+      ...noSignals,
+      heartbeatMs: 1,
+      pipeline: async () => { await new Promise((r) => setTimeout(r, 30)); return { ok: false, error: 'x' }; },
+    });
+    await new Promise((r) => setTimeout(r, 50));
+    expect(fs.existsSync(lockFile())).toBe(false);
   });
 });
 
