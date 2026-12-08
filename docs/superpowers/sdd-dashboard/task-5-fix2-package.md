diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix5b/dashboard/lib/render/master.ts dashboard/lib/render/master.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix5b/dashboard/lib/render/master.ts	2026-12-08 18:42:58
+++ dashboard/lib/render/master.ts	2026-12-08 18:47:08
@@ -1,3 +1,5 @@
+import fs from 'node:fs/promises';
+import path from 'node:path';
 import type { MasteringOverrides } from '../types';
 import type { Runner } from './proc';
 import {
@@ -15,7 +17,29 @@
   return [start, ...LIMITER_STEPS.filter((s) => s < start - 1e-9)];
 }
 
-export async function masterEpisode(o: {
+/** Encodes into a temp file beside `output`; only a passing result is renamed into place. */
+export async function masterEpisode(o: Parameters<typeof masterInto>[0]): Promise<MasterResult> {
+  const ops = o.fsOps ?? { rename: fs.rename, rm: (p: string) => fs.rm(p, { force: true }) };
+  const ext = path.extname(o.output);
+  const tmp = path.join(path.dirname(o.output), `${path.basename(o.output, ext)}.partial${ext}`);
+  let r: MasterResult;
+  try {
+    r = await masterInto({ ...o, output: tmp });
+  } catch (e) {
+    r = { ok: false, reason: (e as Error).message, attempts: 0 };
+  }
+  if (r.ok) {
+    try { await ops.rename(tmp, o.output); } catch (e) {
+      await ops.rm(tmp).catch(() => {});
+      return { ok: false, reason: `could not move mastered file into place: ${(e as Error).message}`, attempts: r.attempts };
+    }
+  } else {
+    await ops.rm(tmp).catch(() => {});
+  }
+  return r;
+}
+
+async function masterInto(o: {
   input: string;
   output: string;
   frames: number;
@@ -23,6 +47,7 @@
   overrides?: MasteringOverrides;
   run: Runner;
   ffmpeg?: string;
+  fsOps?: { rename: (a: string, b: string) => Promise<void>; rm: (p: string) => Promise<void> };
 }): Promise<MasterResult> {
   const ov = o.overrides ?? {};
   const ff = o.ffmpeg ?? 'ffmpeg';
@@ -66,9 +91,13 @@
   for (const L of limiters) {
     attempts++;
     const audioFilter = L == null ? base : `${base},alimiter=limit=${String(L)}:level=disabled:attack=2:release=50`;
-    const enc = await o.run(ff, finalArgs({ input: o.input, output: o.output, trim, audioFilter, faststart }));
+    let enc;
+    try { enc = await o.run(ff, finalArgs({ input: o.input, output: o.output, trim, audioFilter, faststart })); }
+    catch (e) { return fail(`ffmpeg final encode failed: ${(e as Error).message}`, last); }
     if (enc.code !== 0) return fail(`ffmpeg final encode failed: ${enc.stderr.trim().slice(-200)}`, last);
-    const meas = await o.run(ff, ebur128Args(o.output));
+    let meas;
+    try { meas = await o.run(ff, ebur128Args(o.output)); }
+    catch (e) { return fail(`ffmpeg ebur128 measurement failed: ${(e as Error).message}`, last); }
     if (meas.code !== 0) return fail('ffmpeg ebur128 measurement failed', last);
     let r;
     try { r = parseEbur128(meas.stderr); } catch (e) { return fail((e as Error).message, last); }
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix5b/dashboard/lib/render/proc.ts dashboard/lib/render/proc.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix5b/dashboard/lib/render/proc.ts	2026-12-08 18:44:54
+++ dashboard/lib/render/proc.ts	2026-12-08 18:47:08
@@ -99,15 +99,18 @@
 /**
  * Kill a process and everything below it.
  * win32: `taskkill /PID <pid> /T /F`.
+ * Returns false (and does nothing) for an invalid pid (not an integer > 1).
  * POSIX: signal the process group (runProcess makes each child a group leader),
  * plus every descendant found via ps (Chrome launches in its own group).
  */
-export async function killTree(pid: number, deps: KillDeps = {}): Promise<void> {
+export async function killTree(pid: number, deps: KillDeps = {}): Promise<boolean> {
+  // pids come from state files that may be corrupt: 0 is our own group, 1 -> kill(-1) hits everything.
+  if (!Number.isInteger(pid) || pid <= 1) return false;
   const platform = deps.platform ?? process.platform;
   const exec = deps.exec ?? defaultExec;
   if (platform === 'win32') {
     await exec('taskkill', ['/PID', String(pid), '/T', '/F']);
-    return;
+    return true;
   }
   const kill = deps.kill ?? ((p: number, s: NodeJS.Signals | 0) => process.kill(p, s));
   const alive = deps.alive ?? isAlive;
@@ -118,10 +121,13 @@
   const targets = [...descendantsFromPs(await exec('ps', ['-A', '-o', 'pid=,ppid=']), pid), pid];
   safe(-pid, 'SIGTERM'); // group
   for (const t of targets) safe(t, 'SIGTERM');
-  await sleep(deps.graceMs ?? 3000);
+  const grace = deps.graceMs ?? 3000;
+  const step = Math.min(50, grace);
+  for (let waited = 0; waited < grace && targets.some((t) => alive(t)); waited += step) await sleep(step);
   const survivors = targets.filter((t) => alive(t));
   if (survivors.length) safe(-pid, 'SIGKILL');
   for (const t of survivors) safe(t, 'SIGKILL');
+  return true;
 }
 
 /**
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix5b/dashboard/test/master.test.ts dashboard/test/master.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix5b/dashboard/test/master.test.ts	2026-12-08 18:43:37
+++ dashboard/test/master.test.ts	2026-12-08 18:47:22
@@ -1,5 +1,6 @@
 import { beforeEach, describe, expect, test } from 'vitest';
 import fs from 'node:fs';
+import os from 'node:os';
 import path from 'node:path';
 import { masterEpisode } from '@/lib/render/master';
 import type { Runner } from '@/lib/render/proc';
@@ -22,16 +23,21 @@
     return ok('');
   };
 }
-beforeEach(() => { finals = []; analyses = []; });
+beforeEach(() => { finals = []; analyses = []; renames.length = 0; removes.length = 0; });
 
-const base = { input: 'raw.mp4', output: 'final.mp4', frames: 1906, fps: 30 };
+const renames: [string, string][] = [];
+const removes: string[] = [];
+const fsOps = { rename: async (a: string, b: string) => { renames.push([a, b]); }, rm: async (p: string) => { removes.push(p); } };
+const base = { input: 'raw.mp4', output: 'final.mp4', frames: 1906, fps: 30, fsOps };
 
 describe('masterEpisode', () => {
   test('retargets to -13.0 when pass 2 is dynamic', async () => {
     const r = await masterEpisode({ ...base, run: makeRun({ pass2: 'loudnorm-pass2-dynamic.txt', ebur: ['ebur128-ok.txt'] }) });
     expect(r).toMatchObject({ ok: true, targetI: -13, limiter: 0.8, lufs: -13.6, dbtp: -1.2, attempts: 1 });
     expect(finals[0]).toContain('loudnorm=I=-13.0:TP=-1.8:LRA=11:measured_I=-21.40:measured_TP=-3.24:measured_LRA=4.50:measured_thresh=-31.87:offset=1.00,aresample=48000,alimiter=limit=0.8:level=disabled:attack=2:release=50');
-    expect(finals[0].slice(-3)).toEqual(['-t', '63.5333', 'final.mp4']);
+    expect(finals[0].slice(-3)).toEqual(['-t', '63.5333', 'final.partial.mp4']);
+    expect(renames).toEqual([['final.partial.mp4', 'final.mp4']]);
+    expect(removes).toEqual([]);
     expect(finals[0]).not.toContain('+faststart');
     expect(analyses[0]).toBe('loudnorm=I=-14:TP=-1.8:LRA=11:print_format=json');
   });
@@ -81,5 +87,45 @@
     const run: Runner = async () => ({ code: 1, signal: null, stdout: '', stderr: 'boom' });
     const r = await masterEpisode({ ...base, run });
     expect(r).toMatchObject({ ok: false });
+  });
+  test('failure removes the temp file and never touches the existing output', async () => {
+    const r = await masterEpisode({ ...base, run: makeRun({ pass2: 'loudnorm-pass2-dynamic.txt', ebur: ['ebur128-hot.txt'] }) });
+    expect(r.ok).toBe(false);
+    expect(renames).toEqual([]);
+    expect(removes).toEqual(['final.partial.mp4']);
+    expect(finals.every((a) => a[a.length - 1] === 'final.partial.mp4')).toBe(true);
+  });
+  test('real files: a good previous output survives a failed run, success replaces it', async () => {
+    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'master-'));
+    const out = path.join(dir, 'final.mp4');
+    fs.writeFileSync(out, 'GOOD');
+    const mk = (ebur: string): Runner => {
+      const inner = makeRun({ pass2: 'loudnorm-pass2-dynamic.txt', ebur: [ebur] });
+      return async (c, a) => {
+        if (a.includes('copy')) fs.writeFileSync(a[a.length - 1], 'NEW');
+        return inner(c, a);
+      };
+    };
+    const { fsOps: _omit, ...plain } = base;
+    void _omit;
+    expect((await masterEpisode({ ...plain, output: out, run: mk('ebur128-hot.txt') })).ok).toBe(false);
+    expect(fs.readFileSync(out, 'utf8')).toBe('GOOD');
+    expect(fs.readdirSync(dir)).toEqual(['final.mp4']);
+    expect((await masterEpisode({ ...plain, output: out, run: mk('ebur128-ok.txt') })).ok).toBe(true);
+    expect(fs.readFileSync(out, 'utf8')).toBe('NEW');
+    expect(fs.readdirSync(dir)).toEqual(['final.mp4']);
+    fs.rmSync(dir, { recursive: true, force: true });
+  });
+  test('rejecting runner returns ok:false instead of throwing', async () => {
+    const inner = makeRun({ pass2: 'loudnorm-pass2-dynamic.txt', ebur: ['ebur128-ok.txt'] });
+    const final: Runner = async (c, a) => { if (a.includes('copy')) throw new Error('spawn ENOENT'); return inner(c, a); };
+    const r = await masterEpisode({ ...base, run: final });
+    expect(r).toMatchObject({ ok: false });
+    if (!r.ok) expect(r.reason).toMatch(/spawn ENOENT/);
+    const meas: Runner = async (c, a) => { if (a.some((x) => x.startsWith('ebur128'))) throw new Error('boom'); return inner(c, a); };
+    const r2 = await masterEpisode({ ...base, run: meas });
+    expect(r2.ok).toBe(false);
+    const an: Runner = async () => { throw new Error('no ffmpeg'); };
+    expect((await masterEpisode({ ...base, run: an })).ok).toBe(false);
   });
 });
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix5b/dashboard/test/proc.test.ts dashboard/test/proc.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix5b/dashboard/test/proc.test.ts	2026-12-08 18:43:37
+++ dashboard/test/proc.test.ts	2026-12-08 18:47:22
@@ -2,6 +2,30 @@
 import { spawn } from 'node:child_process';
 import { descendantsFromPs, isAlive, killTree, runProcess } from '@/lib/render/proc';
 
+describe('killTree pid validation', () => {
+  test.each([0, 1, -5, NaN, 1.5, Infinity])('pid %s is a no-op returning false', async (pid) => {
+    const calls: unknown[] = [];
+    const r = await killTree(pid, {
+      platform: 'linux', exec: async (...a) => { calls.push(a); return ''; }, kill: (...a) => { calls.push(a); }, sleep: async () => {},
+    });
+    const w = await killTree(pid, { platform: 'win32', exec: async (...a) => { calls.push(a); return ''; } });
+    expect([r, w, calls]).toEqual([false, false, []]);
+  });
+  test('returns early once processes are gone (no full grace sleep)', async () => {
+    let slept = 0;
+    const r = await killTree(100, { platform: 'linux', exec: async () => '', kill: () => {}, alive: () => false, sleep: async (ms) => { slept += ms; } });
+    expect(r).toBe(true);
+    expect(slept).toBe(0);
+  });
+  test('polls while alive, then SIGKILLs after grace', async () => {
+    let slept = 0;
+    const sent: string[] = [];
+    await killTree(100, { platform: 'linux', exec: async () => '', kill: (_p, s) => { sent.push(String(s)); }, alive: () => true, sleep: async (ms) => { slept += ms; }, graceMs: 200 });
+    expect(slept).toBe(200);
+    expect(sent).toContain('SIGKILL');
+  });
+});
+
 describe('killTree command selection (injected platform)', () => {
   test('win32 uses taskkill /PID n /T /F and nothing else', async () => {
     const calls: [string, string[]][] = [];
