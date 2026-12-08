diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/fixtures/ffmpeg/ebur128-hot.txt dashboard/fixtures/ffmpeg/ebur128-hot.txt
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/fixtures/ffmpeg/ebur128-hot.txt	1970-01-01 08:00:00
+++ dashboard/fixtures/ffmpeg/ebur128-hot.txt	2026-12-08 18:43:05
@@ -0,0 +1,14 @@
+[Parsed_ebur128_0 @ 0x600002] Summary:
+
+  Integrated loudness:
+    I:         -13.6 LUFS
+    Threshold: -23.9 LUFS
+
+  Loudness range:
+    LRA:         2.4 LU
+    Threshold:  -33.9 LUFS
+    LRA low:    -15.1 LUFS
+    LRA high:   -12.7 LUFS
+
+  True peak:
+    Peak:       -0.9 dBFS
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/fixtures/ffmpeg/ebur128-ok.txt dashboard/fixtures/ffmpeg/ebur128-ok.txt
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/fixtures/ffmpeg/ebur128-ok.txt	1970-01-01 08:00:00
+++ dashboard/fixtures/ffmpeg/ebur128-ok.txt	2026-12-08 18:43:05
@@ -0,0 +1,14 @@
+[Parsed_ebur128_0 @ 0x600002] Summary:
+
+  Integrated loudness:
+    I:         -13.6 LUFS
+    Threshold: -23.9 LUFS
+
+  Loudness range:
+    LRA:         2.4 LU
+    Threshold:  -33.9 LUFS
+    LRA low:    -15.1 LUFS
+    LRA high:   -12.7 LUFS
+
+  True peak:
+    Peak:       -1.2 dBFS
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/fixtures/ffmpeg/ebur128-quiet.txt dashboard/fixtures/ffmpeg/ebur128-quiet.txt
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/fixtures/ffmpeg/ebur128-quiet.txt	1970-01-01 08:00:00
+++ dashboard/fixtures/ffmpeg/ebur128-quiet.txt	2026-12-08 18:43:05
@@ -0,0 +1,14 @@
+[Parsed_ebur128_0 @ 0x600002] Summary:
+
+  Integrated loudness:
+    I:         -14.9 LUFS
+    Threshold: -23.9 LUFS
+
+  Loudness range:
+    LRA:         2.4 LU
+    Threshold:  -33.9 LUFS
+    LRA low:    -15.1 LUFS
+    LRA high:   -12.7 LUFS
+
+  True peak:
+    Peak:       -2.0 dBFS
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/fixtures/ffmpeg/loudnorm-pass1.txt dashboard/fixtures/ffmpeg/loudnorm-pass1.txt
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/fixtures/ffmpeg/loudnorm-pass1.txt	1970-01-01 08:00:00
+++ dashboard/fixtures/ffmpeg/loudnorm-pass1.txt	2026-12-08 18:43:05
@@ -0,0 +1,15 @@
+Stream mapping:
+  Stream #0:1 -> #0:0 (aac (native) -> pcm_s16le (native))
+[Parsed_loudnorm_0 @ 0x600001] 
+{
+	"input_i" : "-21.40",
+	"input_tp" : "-3.24",
+	"input_lra" : "4.50",
+	"input_thresh" : "-31.87",
+	"output_i" : "-14.98",
+	"output_tp" : "-1.80",
+	"output_lra" : "3.80",
+	"output_thresh" : "-25.40",
+	"normalization_type" : "dynamic",
+	"target_offset" : "1.00"
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/fixtures/ffmpeg/loudnorm-pass2-dynamic.txt dashboard/fixtures/ffmpeg/loudnorm-pass2-dynamic.txt
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/fixtures/ffmpeg/loudnorm-pass2-dynamic.txt	1970-01-01 08:00:00
+++ dashboard/fixtures/ffmpeg/loudnorm-pass2-dynamic.txt	2026-12-08 18:43:05
@@ -0,0 +1,13 @@
+[Parsed_loudnorm_0 @ 0x600001] 
+{
+	"input_i" : "-21.40",
+	"input_tp" : "-3.24",
+	"input_lra" : "4.50",
+	"input_thresh" : "-31.87",
+	"output_i" : "-14.98",
+	"output_tp" : "-1.80",
+	"output_lra" : "3.80",
+	"output_thresh" : "-25.40",
+	"normalization_type" : "dynamic",
+	"target_offset" : "1.00"
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/fixtures/ffmpeg/loudnorm-pass2-linear.txt dashboard/fixtures/ffmpeg/loudnorm-pass2-linear.txt
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/fixtures/ffmpeg/loudnorm-pass2-linear.txt	1970-01-01 08:00:00
+++ dashboard/fixtures/ffmpeg/loudnorm-pass2-linear.txt	2026-12-08 18:43:05
@@ -0,0 +1,13 @@
+[Parsed_loudnorm_0 @ 0x600001] 
+{
+	"input_i" : "-21.40",
+	"input_tp" : "-3.24",
+	"input_lra" : "4.50",
+	"input_thresh" : "-31.87",
+	"output_i" : "-14.02",
+	"output_tp" : "-1.80",
+	"output_lra" : "3.80",
+	"output_thresh" : "-25.40",
+	"normalization_type" : "linear",
+	"target_offset" : "1.00"
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/fixtures/remotion/real-progress.txt dashboard/fixtures/remotion/real-progress.txt
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/fixtures/remotion/real-progress.txt	1970-01-01 08:00:00
+++ dashboard/fixtures/remotion/real-progress.txt	2026-12-08 18:44:54
@@ -0,0 +1,51 @@
+Bundling 6%
+Bundling 17%
+Bundling 35%
+Bundling 62%
+Bundling 69%
+Bundling 74%
+Bundling 80%
+Bundling 85%
+Bundling 90%
+Bundling 95%
+Bundling 100%
+Getting composition
+[90mComposition          Ep01[39m
+[90mCodec                h264[39m
+[90mOutput               /private/tmp/claude-501/s/041328240169/scratchpad/p.mp4[39m
+[90mConcurrency          4x[39m
+Rendered 0/31
+Rendered 1/31, time remaining: 1m 35s
+Rendered 2/31, time remaining: 46s
+Rendered 3/31, time remaining: 32s
+Rendered 4/31, time remaining: 23s
+Rendered 5/31, time remaining: 23s
+Rendered 6/31, time remaining: 21s
+Rendered 7/31, time remaining: 17s
+Rendered 8/31, time remaining: 14s
+Rendered 9/31, time remaining: 16s
+Rendered 10/31, time remaining: 13s
+Rendered 11/31, time remaining: 12s
+Rendered 12/31, time remaining: 10s
+Rendered 13/31, time remaining: 11s
+Rendered 14/31, time remaining: 9s
+Rendered 15/31, time remaining: 8s
+Rendered 16/31, time remaining: 7s
+Rendered 17/31, time remaining: 7s
+Rendered 18/31, time remaining: 7s
+Rendered 19/31, time remaining: 6s
+Rendered 20/31, time remaining: 5s
+Rendered 21/31, time remaining: 5s
+Rendered 22/31, time remaining: 4s
+Rendered 23/31, time remaining: 3s
+Rendered 24/31, time remaining: 3s
+Rendered 25/31, time remaining: 3s
+Rendered 26/31, time remaining: 2s
+Rendered 27/31, time remaining: 1s
+Rendered 28/31, time remaining: 1s
+Rendered 29/31, time remaining: 1s
+Rendered 30/31, time remaining: 0s
+Rendered 31/31
+Encoded 25/31
+Encoded 31/31
+[34m+                    /private/tmp/claude-501/s/041328240169/scratchpad/p.mp4[39m [90m631.8 kB[39m
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/lib/render/ffmpeg.ts dashboard/lib/render/ffmpeg.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/lib/render/ffmpeg.ts	1970-01-01 08:00:00
+++ dashboard/lib/render/ffmpeg.ts	2026-12-08 18:42:58
@@ -0,0 +1,96 @@
+import type { Runner } from './proc';
+
+export type LoudnormMeasure = {
+  input_i: string;
+  input_tp: string;
+  input_lra: string;
+  input_thresh: string;
+  target_offset: string;
+  normalization_type: 'dynamic' | 'linear';
+};
+
+export function parseLoudnormJson(stderr: string): LoudnormMeasure {
+  const blocks = stderr.match(/\{[^{}]*\}/g);
+  if (!blocks) throw new Error('loudnorm JSON block not found');
+  const j = JSON.parse(blocks[blocks.length - 1]) as Record<string, string>;
+  for (const k of ['input_i', 'input_tp', 'input_lra', 'input_thresh', 'target_offset', 'normalization_type']) {
+    if (j[k] == null) throw new Error(`loudnorm JSON missing ${k}`);
+  }
+  return {
+    input_i: j.input_i,
+    input_tp: j.input_tp,
+    input_lra: j.input_lra,
+    input_thresh: j.input_thresh,
+    target_offset: j.target_offset,
+    normalization_type: j.normalization_type === 'linear' ? 'linear' : 'dynamic',
+  };
+}
+
+export function parseEbur128(stderr: string): { lufs: number; dbtp: number; lra: number | null } {
+  const i = stderr.lastIndexOf('Summary:');
+  if (i < 0) throw new Error('ebur128 Summary not found');
+  const s = stderr.slice(i);
+  const lufs = s.match(/^\s*I:\s+(-?\d+(?:\.\d+)?)\s+LUFS/m);
+  const peak = s.match(/^\s*Peak:\s+(-?\d+(?:\.\d+)?)\s+dBFS/m);
+  const lra = s.match(/^\s*LRA:\s+(-?\d+(?:\.\d+)?)\s+LU/m);
+  if (!lufs || !peak) throw new Error('ebur128 Summary missing integrated loudness or true peak');
+  return { lufs: Number(lufs[1]), dbtp: Number(peak[1]), lra: lra ? Number(lra[1]) : null };
+}
+
+export async function probeFrames(file: string, run: Runner): Promise<{ frames: number; fps: number }> {
+  const r = await run('ffprobe', [
+    '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=nb_frames,r_frame_rate', '-of', 'json', file,
+  ]);
+  if (r.code !== 0) throw new Error(`ffprobe failed: ${r.stderr.trim().slice(0, 200)}`);
+  const s = (JSON.parse(r.stdout) as { streams?: { nb_frames?: string; r_frame_rate?: string }[] }).streams?.[0];
+  if (!s) throw new Error('ffprobe found no video stream');
+  const [n, d] = String(s.r_frame_rate ?? '').split('/').map(Number);
+  const fps = d === undefined ? n : n / d;
+  const frames = Number(s.nb_frames);
+  if (!Number.isFinite(fps) || fps <= 0 || !Number.isFinite(frames) || frames <= 0) {
+    throw new Error('ffprobe returned unusable frame data');
+  }
+  return { frames, fps };
+}
+
+export function trimSeconds(frames: number, fps: number): string {
+  return (frames / fps).toFixed(4);
+}
+
+export function analyzeArgs(input: string, trim: string, filter: string): string[] {
+  return ['-hide_banner', '-nostats', '-i', input, '-t', trim, '-vn', '-af', filter, '-f', 'null', '-'];
+}
+
+export function loudnormFilter(o: { I: string; TP: string; m?: LoudnormMeasure; linear?: boolean; json?: boolean }): string {
+  let f = `loudnorm=I=${o.I}:TP=${o.TP}:LRA=11`;
+  if (o.m) {
+    f += `:measured_I=${o.m.input_i}:measured_TP=${o.m.input_tp}:measured_LRA=${o.m.input_lra}` +
+      `:measured_thresh=${o.m.input_thresh}:offset=${o.m.target_offset}`;
+  }
+  if (o.linear) f += ':linear=true';
+  if (o.json) f += ':print_format=json';
+  return f;
+}
+
+export function finalArgs(o: { input: string; output: string; trim: string; audioFilter: string; faststart: boolean }): string[] {
+  return [
+    '-y', '-hide_banner', '-nostats', '-i', o.input, '-c:v', 'copy', '-af', o.audioFilter,
+    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
+    ...(o.faststart ? ['-movflags', '+faststart'] : []),
+    '-t', o.trim, o.output,
+  ];
+}
+
+export function ebur128Args(file: string): string[] {
+  return ['-hide_banner', '-nostats', '-i', file, '-af', 'ebur128=peak=true', '-f', 'null', '-'];
+}
+
+export function previewArgs(input: string, output: string, kind: 'small720' | 'phone480'): string[] {
+  if (kind === 'small720') {
+    return ['-y', '-i', input, '-c:v', 'libx264', '-crf', '30', '-vf', 'scale=720:-2', '-c:a', 'aac', '-b:a', '96k', output];
+  }
+  return [
+    '-y', '-i', input, '-c:v', 'libx264', '-crf', '30', '-maxrate', '380k', '-bufsize', '760k',
+    '-vf', 'scale=-2:480', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', output,
+  ];
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/lib/render/master.ts dashboard/lib/render/master.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/lib/render/master.ts	1970-01-01 08:00:00
+++ dashboard/lib/render/master.ts	2026-12-08 18:42:58
@@ -0,0 +1,83 @@
+import type { MasteringOverrides } from '../types';
+import type { Runner } from './proc';
+import {
+  analyzeArgs, ebur128Args, finalArgs, loudnormFilter, parseEbur128, parseLoudnormJson, trimSeconds,
+} from './ffmpeg';
+
+export const LIMITER_STEPS = [0.8, 0.76, 0.72, 0.68, 0.64, 0.6];
+
+export type MasterResult =
+  | { ok: true; lufs: number; dbtp: number; lra: number | null; targetI: number; limiter: number | null; attempts: number }
+  | { ok: false; reason: string; attempts: number; last?: { lufs: number; dbtp: number } };
+
+function limiterSteps(start: number): number[] {
+  // The start value, then every LIMITER_STEPS value below it.
+  return [start, ...LIMITER_STEPS.filter((s) => s < start - 1e-9)];
+}
+
+export async function masterEpisode(o: {
+  input: string;
+  output: string;
+  frames: number;
+  fps: number;
+  overrides?: MasteringOverrides;
+  run: Runner;
+  ffmpeg?: string;
+}): Promise<MasterResult> {
+  const ov = o.overrides ?? {};
+  const ff = o.ffmpeg ?? 'ffmpeg';
+  const accept = ov.accept ?? [-14.6, -13.5];
+  const tp = ov.tp ?? -1.8;
+  const TP = tp.toFixed(1);
+  const trim = trimSeconds(o.frames, o.fps);
+  const linear = ov.mode === 'linear';
+  let attempts = 0;
+  const fail = (reason: string, last?: { lufs: number; dbtp: number }): MasterResult => ({ ok: false, reason, attempts, ...(last ? { last } : {}) });
+
+  const analyze = async (filter: string) => {
+    const r = await o.run(ff, analyzeArgs(o.input, trim, filter));
+    if (r.code !== 0) throw new Error(`ffmpeg analysis failed: ${r.stderr.trim().slice(-200)}`);
+    return parseLoudnormJson(r.stderr);
+  };
+
+  let m;
+  let targetI: number;
+  try {
+    const p1 = await analyze(loudnormFilter({ I: '-14', TP: '-1.8', json: true }));
+    if (linear) {
+      if (ov.targetI == null) return fail('linear mastering requires targetI');
+      targetI = ov.targetI;
+      m = p1;
+    } else {
+      m = p1;
+      const p2 = await analyze(loudnormFilter({ I: '-14', TP: '-1.8', m: p1, json: true }));
+      targetI = ov.targetI ?? (p2.normalization_type === 'dynamic' ? -13.0 : -14.0);
+    }
+  } catch (e) {
+    return fail((e as Error).message);
+  }
+
+  const limiters: (number | null)[] = linear && ov.limiterStart == null ? [null] : limiterSteps(ov.limiterStart ?? 0.8);
+  const base = loudnormFilter({ I: targetI.toFixed(1), TP, m, linear }) + ',aresample=48000';
+  const faststart = ov.faststart ?? linear;
+  let last: { lufs: number; dbtp: number } | undefined;
+  let tooHot = false;
+
+  for (const L of limiters) {
+    attempts++;
+    const audioFilter = L == null ? base : `${base},alimiter=limit=${String(L)}:level=disabled:attack=2:release=50`;
+    const enc = await o.run(ff, finalArgs({ input: o.input, output: o.output, trim, audioFilter, faststart }));
+    if (enc.code !== 0) return fail(`ffmpeg final encode failed: ${enc.stderr.trim().slice(-200)}`, last);
+    const meas = await o.run(ff, ebur128Args(o.output));
+    if (meas.code !== 0) return fail('ffmpeg ebur128 measurement failed', last);
+    let r;
+    try { r = parseEbur128(meas.stderr); } catch (e) { return fail((e as Error).message, last); }
+    last = { lufs: r.lufs, dbtp: r.dbtp };
+    if (r.lufs < accept[0]) return fail('integrated too low', last);
+    if (r.dbtp <= -1.0 && r.lufs <= accept[1]) {
+      return { ok: true, lufs: r.lufs, dbtp: r.dbtp, lra: r.lra, targetI, limiter: L, attempts };
+    }
+    tooHot = r.dbtp > -1.0;
+  }
+  return fail(tooHot ? 'true peak above -1.0 dBTP after limiter steps' : 'integrated too high', last);
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/lib/render/proc.ts dashboard/lib/render/proc.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/lib/render/proc.ts	1970-01-01 08:00:00
+++ dashboard/lib/render/proc.ts	2026-12-08 18:44:54
@@ -0,0 +1,153 @@
+import { spawn, execFile } from 'node:child_process';
+import fs from 'node:fs';
+import path from 'node:path';
+import type { ManifestEntry } from '../types';
+
+export type RunResult = { code: number | null; signal: string | null; stdout: string; stderr: string };
+export type Runner = (
+  cmd: string,
+  args: string[],
+  opts?: {
+    cwd?: string;
+    env?: NodeJS.ProcessEnv;
+    onLine?: (line: string, stream: 'stdout' | 'stderr') => void;
+    onSpawn?: (pid: number) => void;
+  },
+) => Promise<RunResult>;
+
+/** Spawn without a shell; lines are split on \r or \n (Remotion redraws with \r). */
+export const runProcess: Runner = (cmd, args, opts = {}) =>
+  new Promise((resolve, reject) => {
+    const child = spawn(cmd, args, {
+      cwd: opts.cwd,
+      env: opts.env ?? process.env,
+      stdio: ['ignore', 'pipe', 'pipe'],
+      // Own process group on POSIX so killTree can signal the whole group.
+      detached: process.platform !== 'win32',
+      windowsHide: true,
+    });
+    if (child.pid && opts.onSpawn) opts.onSpawn(child.pid);
+    let stdout = '';
+    let stderr = '';
+    const pending = { stdout: '', stderr: '' };
+    const feed = (stream: 'stdout' | 'stderr', chunk: string) => {
+      if (!opts.onLine) return;
+      const parts = (pending[stream] + chunk).split(/[\r\n]/);
+      pending[stream] = parts.pop() ?? '';
+      for (const p of parts) if (p.length) opts.onLine(p, stream);
+    };
+    child.stdout.setEncoding('utf8');
+    child.stderr.setEncoding('utf8');
+    child.stdout.on('data', (d: string) => { stdout += d; feed('stdout', d); });
+    child.stderr.on('data', (d: string) => { stderr += d; feed('stderr', d); });
+    child.on('error', reject);
+    child.on('close', (code, signal) => {
+      for (const s of ['stdout', 'stderr'] as const) if (pending[s].length) opts.onLine?.(pending[s], s);
+      resolve({ code, signal, stdout, stderr });
+    });
+  });
+
+export function isAlive(pid: number): boolean {
+  try {
+    process.kill(pid, 0);
+    return true;
+  } catch (e) {
+    return (e as NodeJS.ErrnoException).code === 'EPERM';
+  }
+}
+
+/** Descendant pids of `root` from `ps -A -o pid=,ppid=` output (recursive). */
+export function descendantsFromPs(psOutput: string, root: number): number[] {
+  const kids = new Map<number, number[]>();
+  for (const line of psOutput.split('\n')) {
+    const m = line.trim().match(/^(\d+)\s+(\d+)$/);
+    if (!m) continue;
+    const pid = Number(m[1]);
+    const ppid = Number(m[2]);
+    if (!kids.has(ppid)) kids.set(ppid, []);
+    kids.get(ppid)!.push(pid);
+  }
+  const out: number[] = [];
+  const seen = new Set<number>([root]);
+  const stack = [root];
+  while (stack.length) {
+    for (const k of kids.get(stack.pop()!) ?? []) {
+      if (seen.has(k)) continue;
+      seen.add(k);
+      out.push(k);
+      stack.push(k);
+    }
+  }
+  return out;
+}
+
+export type KillDeps = {
+  platform?: NodeJS.Platform;
+  /** Run a command, resolving with stdout (never rejects on non-zero exit). */
+  exec?: (cmd: string, args: string[]) => Promise<string>;
+  kill?: (pid: number, signal: NodeJS.Signals | 0) => void;
+  alive?: (pid: number) => boolean;
+  sleep?: (ms: number) => Promise<void>;
+  graceMs?: number;
+};
+
+const defaultExec = (cmd: string, args: string[]) =>
+  new Promise<string>((resolve) => {
+    execFile(cmd, args, { maxBuffer: 16 * 1024 * 1024, windowsHide: true }, (_e, stdout) => resolve(String(stdout ?? '')));
+  });
+
+/**
+ * Kill a process and everything below it.
+ * win32: `taskkill /PID <pid> /T /F`.
+ * POSIX: signal the process group (runProcess makes each child a group leader),
+ * plus every descendant found via ps (Chrome launches in its own group).
+ */
+export async function killTree(pid: number, deps: KillDeps = {}): Promise<void> {
+  const platform = deps.platform ?? process.platform;
+  const exec = deps.exec ?? defaultExec;
+  if (platform === 'win32') {
+    await exec('taskkill', ['/PID', String(pid), '/T', '/F']);
+    return;
+  }
+  const kill = deps.kill ?? ((p: number, s: NodeJS.Signals | 0) => process.kill(p, s));
+  const alive = deps.alive ?? isAlive;
+  const sleep = deps.sleep ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
+  const safe = (p: number, s: NodeJS.Signals) => {
+    try { kill(p, s); } catch { /* already gone */ }
+  };
+  const targets = [...descendantsFromPs(await exec('ps', ['-A', '-o', 'pid=,ppid=']), pid), pid];
+  safe(-pid, 'SIGTERM'); // group
+  for (const t of targets) safe(t, 'SIGTERM');
+  await sleep(deps.graceMs ?? 3000);
+  const survivors = targets.filter((t) => alive(t));
+  if (survivors.length) safe(-pid, 'SIGKILL');
+  for (const t of survivors) safe(t, 'SIGKILL');
+}
+
+/**
+ * Walk up from the project to the nearest node_modules/@remotion/cli (npm workspaces hoist it to the
+ * repo root; per-project node_modules may be empty). Returns the absolute remotion-cli.js, which is
+ * what node_modules/.bin/remotion (and remotion.cmd on Windows) point at; running it with
+ * process.execPath needs no shell on any platform.
+ */
+export function resolveRemotionCli(projectAbs: string): string {
+  let dir = path.resolve(projectAbs);
+  for (;;) {
+    const cli = path.join(dir, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
+    if (fs.existsSync(cli)) return cli;
+    const parent = path.dirname(dir);
+    if (parent === dir) throw new Error(`@remotion/cli not found in any node_modules above ${projectAbs}`);
+    dir = parent;
+  }
+}
+
+export function remotionRenderCommand(
+  projectAbs: string,
+  e: ManifestEntry,
+  cli: string = resolveRemotionCli(projectAbs),
+): { cmd: string; args: string[]; cwd: string; env: NodeJS.ProcessEnv } {
+  const args = [cli, 'render', e.entry, e.composition, e.rawOutput, '--codec=h264'];
+  if (e.renderOptions?.concurrency != null) args.push(`--concurrency=${e.renderOptions.concurrency}`);
+  if (e.renderOptions?.timeoutMs != null) args.push(`--timeout=${e.renderOptions.timeoutMs}`);
+  return { cmd: process.execPath, args, cwd: projectAbs, env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1' } };
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/lib/render/progress.ts dashboard/lib/render/progress.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/lib/render/progress.ts	1970-01-01 08:00:00
+++ dashboard/lib/render/progress.ts	2026-12-08 18:44:54
@@ -0,0 +1,26 @@
+export type ProgressEvent =
+  | { phase: 'rendering' | 'encoding'; done: number; total: number }
+  | { phase: 'rendered' }
+  | { phase: 'encoded' };
+
+// eslint-disable-next-line no-control-regex
+const ANSI = /\u001b\[[0-9;?]*[ -/]*[@-~]/g;
+
+/**
+ * Remotion 4.0.548 non-TTY output (captured, see fixtures/remotion/real-progress.txt):
+ *   "Rendered 17/31, time remaining: 7s"   -> rendering progress (label is past tense)
+ *   "Encoded 25/31"                        -> encoding progress
+ * Older/TTY style is also accepted: "Rendering frames ━━ 1262/2004", "Encoding video ━━ 500/2004",
+ * and fraction-less "Rendered frames ━━ 81234ms" -> rendered.
+ */
+export function parseRemotionProgress(line: string): ProgressEvent | null {
+  const s = line.replace(ANSI, '').trim();
+  const m = s.match(/^(Rendering|Rendered|Encoding|Encoded|Muxing|Muxed)\b(?:\s+(?:frames|video|audio)\b)?/);
+  if (!m) return null;
+  const isRender = m[1].startsWith('Render');
+  const frac = s.slice(m[0].length).match(/(\d+)\/(\d+)/);
+  if (frac) return { phase: isRender ? 'rendering' : 'encoding', done: Number(frac[1]), total: Number(frac[2]) };
+  if (m[1] === 'Rendered') return { phase: 'rendered' };
+  if (m[1] === 'Encoded' || m[1] === 'Muxed') return { phase: 'encoded' };
+  return null;
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/test/ffmpeg.test.ts dashboard/test/ffmpeg.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/test/ffmpeg.test.ts	1970-01-01 08:00:00
+++ dashboard/test/ffmpeg.test.ts	2026-12-08 18:45:05
@@ -0,0 +1,70 @@
+import { describe, expect, test } from 'vitest';
+import fs from 'node:fs';
+import path from 'node:path';
+import {
+  analyzeArgs, ebur128Args, finalArgs, loudnormFilter, parseEbur128, parseLoudnormJson, previewArgs, probeFrames, trimSeconds,
+} from '@/lib/render/ffmpeg';
+import os from 'node:os';
+import { remotionRenderCommand, resolveRemotionCli } from '@/lib/render/proc';
+import type { ManifestEntry } from '@/lib/types';
+import type { Runner } from '@/lib/render/proc';
+
+const fx = (n: string) => fs.readFileSync(path.join(__dirname, '../fixtures/ffmpeg', n), 'utf8');
+const entryLF: ManifestEntry = {
+  id: 'weird-history/longform/01', niche: 'weird-history', season: 'longform', number: 1, title: 'Poyais',
+  composition: 'LF01', entry: 'src/longform/index.ts', rawOutput: 'out/lf01-poyais.mp4', deliveredFolder: 'x',
+  renderOptions: { concurrency: 4, timeoutMs: 120000 },
+};
+
+test('parseLoudnormJson', () => {
+  expect(parseLoudnormJson(fx('loudnorm-pass1.txt'))).toMatchObject({ input_i: '-21.40', target_offset: '1.00', normalization_type: 'dynamic' });
+  expect(parseLoudnormJson(fx('loudnorm-pass2-linear.txt')).normalization_type).toBe('linear');
+  expect(() => parseLoudnormJson('nothing here')).toThrow();
+});
+test('parseEbur128', () => {
+  expect(parseEbur128(fx('ebur128-ok.txt'))).toEqual({ lufs: -13.6, dbtp: -1.2, lra: 2.4 });
+  expect(parseEbur128(fx('ebur128-hot.txt')).dbtp).toBe(-0.9);
+  expect(() => parseEbur128('no summary')).toThrow();
+});
+test('trimSeconds', () => expect(trimSeconds(1906, 30)).toBe('63.5333'));
+test('remotionRenderCommand', () => {
+  const c = remotionRenderCommand('/p', entryLF, '/p/cli.js');
+  expect(c.args.slice(1)).toEqual(['render', 'src/longform/index.ts', 'LF01', 'out/lf01-poyais.mp4', '--codec=h264', '--concurrency=4', '--timeout=120000']);
+  expect(c.cmd).toBe(process.execPath);
+  expect(c.cwd).toBe('/p');
+  expect(c.env.NO_COLOR).toBe('1');
+  const bare = remotionRenderCommand('/p', { ...entryLF, renderOptions: undefined }, '/p/cli.js');
+  expect(bare.args).not.toContain('--concurrency=4');
+});
+test('arg builders', () => {
+  expect(previewArgs('a', 'b', 'phone480')).toContain('scale=-2:480');
+  expect(previewArgs('a', 'b', 'small720')).toContain('scale=720:-2');
+  expect(analyzeArgs('i', '1.0000', 'f')).toEqual(['-hide_banner', '-nostats', '-i', 'i', '-t', '1.0000', '-vn', '-af', 'f', '-f', 'null', '-']);
+  expect(ebur128Args('x').slice(-5)).toEqual(['-af', 'ebur128=peak=true', '-f', 'null', '-']);
+  expect(finalArgs({ input: 'a', output: 'b', trim: '1', audioFilter: 'f', faststart: true }))
+    .toEqual(['-y', '-hide_banner', '-nostats', '-i', 'a', '-c:v', 'copy', '-af', 'f', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', '-t', '1', 'b']);
+  expect(loudnormFilter({ I: '-14', TP: '-1.8', json: true })).toBe('loudnorm=I=-14:TP=-1.8:LRA=11:print_format=json');
+});
+test('probeFrames evaluates r_frame_rate', async () => {
+  const run: Runner = async () => ({ code: 0, signal: null, stderr: '', stdout: JSON.stringify({ streams: [{ nb_frames: '1906', r_frame_rate: '30/1' }] }) });
+  expect(await probeFrames('f.mp4', run)).toEqual({ frames: 1906, fps: 30 });
+  const ntsc: Runner = async () => ({ code: 0, signal: null, stderr: '', stdout: JSON.stringify({ streams: [{ nb_frames: '10', r_frame_rate: '30000/1001' }] }) });
+  expect((await probeFrames('f.mp4', ntsc)).fps).toBeCloseTo(29.97, 2);
+});
+
+test('resolveRemotionCli walks up to the nearest hoisted node_modules, not <project>/node_modules', () => {
+  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rcli-'));
+  const proj = path.join(root, 'niche', 'proj');
+  fs.mkdirSync(path.join(proj, 'node_modules', '.cache'), { recursive: true }); // empty per-project node_modules
+  expect(() => resolveRemotionCli(proj)).toThrow(/not found/);
+  const cli = path.join(root, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
+  fs.mkdirSync(path.dirname(cli), { recursive: true });
+  fs.writeFileSync(cli, '');
+  expect(resolveRemotionCli(proj)).toBe(cli);
+  expect(remotionRenderCommand(proj, entryLF).args[0]).toBe(cli);
+  const nearer = path.join(root, 'niche', 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
+  fs.mkdirSync(path.dirname(nearer), { recursive: true });
+  fs.writeFileSync(nearer, '');
+  expect(resolveRemotionCli(proj)).toBe(nearer);
+  fs.rmSync(root, { recursive: true, force: true });
+});
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/test/master.test.ts dashboard/test/master.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/test/master.test.ts	1970-01-01 08:00:00
+++ dashboard/test/master.test.ts	2026-12-08 18:43:37
@@ -0,0 +1,85 @@
+import { beforeEach, describe, expect, test } from 'vitest';
+import fs from 'node:fs';
+import path from 'node:path';
+import { masterEpisode } from '@/lib/render/master';
+import type { Runner } from '@/lib/render/proc';
+
+const fx = (n: string) => fs.readFileSync(path.join(__dirname, '../fixtures/ffmpeg', n), 'utf8');
+let finals: string[][];
+let analyses: string[];
+
+function makeRun(opts: { pass2: string; ebur: string[]; pass1?: string }): Runner {
+  let eb = 0;
+  return async (_cmd, args) => {
+    const af = args[args.indexOf('-af') + 1];
+    const ok = (stderr: string) => ({ code: 0, signal: null, stdout: '', stderr });
+    if (af.startsWith('ebur128')) return ok(fx(opts.ebur[Math.min(eb++, opts.ebur.length - 1)]));
+    if (af.includes('print_format=json')) {
+      analyses.push(af);
+      return ok(af.includes('measured_I') ? fx(opts.pass2) : fx(opts.pass1 ?? 'loudnorm-pass1.txt'));
+    }
+    finals.push(args);
+    return ok('');
+  };
+}
+beforeEach(() => { finals = []; analyses = []; });
+
+const base = { input: 'raw.mp4', output: 'final.mp4', frames: 1906, fps: 30 };
+
+describe('masterEpisode', () => {
+  test('retargets to -13.0 when pass 2 is dynamic', async () => {
+    const r = await masterEpisode({ ...base, run: makeRun({ pass2: 'loudnorm-pass2-dynamic.txt', ebur: ['ebur128-ok.txt'] }) });
+    expect(r).toMatchObject({ ok: true, targetI: -13, limiter: 0.8, lufs: -13.6, dbtp: -1.2, attempts: 1 });
+    expect(finals[0]).toContain('loudnorm=I=-13.0:TP=-1.8:LRA=11:measured_I=-21.40:measured_TP=-3.24:measured_LRA=4.50:measured_thresh=-31.87:offset=1.00,aresample=48000,alimiter=limit=0.8:level=disabled:attack=2:release=50');
+    expect(finals[0].slice(-3)).toEqual(['-t', '63.5333', 'final.mp4']);
+    expect(finals[0]).not.toContain('+faststart');
+    expect(analyses[0]).toBe('loudnorm=I=-14:TP=-1.8:LRA=11:print_format=json');
+  });
+  test('keeps I=-14.0 when pass 2 is linear', async () => {
+    const r = await masterEpisode({ ...base, run: makeRun({ pass2: 'loudnorm-pass2-linear.txt', ebur: ['ebur128-ok.txt'] }) });
+    expect(r).toMatchObject({ ok: true, targetI: -14 });
+    expect(finals[0].join(' ')).toContain('loudnorm=I=-14.0:TP=-1.8:');
+  });
+  test('steps limiter 0.8 -> 0.76 when TP is -0.9', async () => {
+    const r = await masterEpisode({ ...base, run: makeRun({ pass2: 'loudnorm-pass2-dynamic.txt', ebur: ['ebur128-hot.txt', 'ebur128-ok.txt'] }) });
+    expect(r).toMatchObject({ ok: true, limiter: 0.76, attempts: 2 });
+    expect(finals[1].join(' ')).toContain('alimiter=limit=0.76:');
+  });
+  test('starts at manifest limiterStart 0.72', async () => {
+    const run = makeRun({ pass2: 'loudnorm-pass2-dynamic.txt', ebur: ['ebur128-hot.txt', 'ebur128-ok.txt'] });
+    const r = await masterEpisode({ ...base, run, overrides: { limiterStart: 0.72 } });
+    expect(finals[0].join(' ')).toContain('alimiter=limit=0.72:');
+    expect(finals[1].join(' ')).toContain('alimiter=limit=0.68:');
+    expect(r).toMatchObject({ ok: true, limiter: 0.68, attempts: 2 });
+  });
+  test('fails, never ok, when limiter steps run out', async () => {
+    const r = await masterEpisode({ ...base, run: makeRun({ pass2: 'loudnorm-pass2-dynamic.txt', ebur: ['ebur128-hot.txt'] }) });
+    expect(r.ok).toBe(false);
+    expect(r).toMatchObject({ attempts: 6, last: { dbtp: -0.9 } });
+    if (!r.ok) expect(r.reason).toMatch(/true peak/);
+  });
+  test('fails immediately when integrated is below -14.6', async () => {
+    const r = await masterEpisode({ ...base, run: makeRun({ pass2: 'loudnorm-pass2-dynamic.txt', ebur: ['ebur128-quiet.txt'] }) });
+    expect(r).toMatchObject({ ok: false, attempts: 1 });
+    expect(finals).toHaveLength(1);
+  });
+  test('longform linear override', async () => {
+    const run = makeRun({ pass2: 'loudnorm-pass2-linear.txt', ebur: ['ebur128-ok.txt'] });
+    const r = await masterEpisode({ ...base, run, overrides: { mode: 'linear', targetI: -13.0, tp: -2.3, accept: [-14.5, -13.5], preview: 'phone480', faststart: true } });
+    expect(r).toMatchObject({ ok: true, limiter: null, targetI: -13 });
+    const af = finals[0][finals[0].indexOf('-af') + 1];
+    expect(af).toMatch(/^loudnorm=I=-13\.0:TP=-2\.3:LRA=11:.*:linear=true,aresample=48000$/);
+    expect(af).not.toContain('alimiter');
+    expect(finals[0]).toContain('+faststart');
+    expect(analyses).toHaveLength(1);
+  });
+  test('linear mode without targetI fails', async () => {
+    const r = await masterEpisode({ ...base, run: makeRun({ pass2: 'loudnorm-pass2-linear.txt', ebur: ['ebur128-ok.txt'] }), overrides: { mode: 'linear' } });
+    expect(r.ok).toBe(false);
+  });
+  test('ffmpeg failure is reported, not thrown', async () => {
+    const run: Runner = async () => ({ code: 1, signal: null, stdout: '', stderr: 'boom' });
+    const r = await masterEpisode({ ...base, run });
+    expect(r).toMatchObject({ ok: false });
+  });
+});
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/test/proc.test.ts dashboard/test/proc.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/test/proc.test.ts	1970-01-01 08:00:00
+++ dashboard/test/proc.test.ts	2026-12-08 18:43:37
@@ -0,0 +1,55 @@
+import { describe, expect, test } from 'vitest';
+import { spawn } from 'node:child_process';
+import { descendantsFromPs, isAlive, killTree, runProcess } from '@/lib/render/proc';
+
+describe('killTree command selection (injected platform)', () => {
+  test('win32 uses taskkill /PID n /T /F and nothing else', async () => {
+    const calls: [string, string[]][] = [];
+    const kills: number[] = [];
+    await killTree(4242, { platform: 'win32', exec: async (c, a) => { calls.push([c, a]); return ''; }, kill: (p) => { kills.push(p); } });
+    expect(calls).toEqual([['taskkill', ['/PID', '4242', '/T', '/F']]]);
+    expect(kills).toEqual([]);
+  });
+  test('posix signals the process group and descendants, then SIGKILLs survivors', async () => {
+    const sent: [number, string | number][] = [];
+    const ps = '  1 0\n 100 1\n 101 100\n 102 101\n 200 1\n';
+    await killTree(100, {
+      platform: 'linux',
+      exec: async () => ps,
+      kill: (p, s) => { sent.push([p, s]); },
+      alive: (p) => p === 102,
+      sleep: async () => {},
+    });
+    expect(sent).toContainEqual([-100, 'SIGTERM']);
+    for (const p of [100, 101, 102]) expect(sent).toContainEqual([p, 'SIGTERM']);
+    expect(sent.some(([p]) => p === 200)).toBe(false);
+    expect(sent).toContainEqual([102, 'SIGKILL']);
+    expect(sent).not.toContainEqual([101, 'SIGKILL']);
+  });
+  test('descendantsFromPs is recursive and ignores junk', () => {
+    expect(descendantsFromPs('1 0\n10 1\n11 10\n12 11\nbad line\n', 10).sort()).toEqual([11, 12]);
+  });
+});
+
+describe.skipIf(process.platform === 'win32')('real process tree', () => {
+  test('runProcess splits lines on \\r and \\n', async () => {
+    const lines: string[] = [];
+    const r = await runProcess(process.execPath, ['-e', 'process.stdout.write("a\\rb\\nc\\r\\nd")'], { onLine: (l) => lines.push(l) });
+    expect(r.code).toBe(0);
+    expect(lines).toEqual(['a', 'b', 'c', 'd']);
+  });
+  test('killTree kills a child and its detached grandchild', async () => {
+    const grand = 'setInterval(()=>{},1e3)';
+    const parent = `const {spawn}=require("child_process");const g=spawn(process.execPath,["-e",${JSON.stringify(grand)}],{detached:true,stdio:"ignore"});console.log(g.pid);setInterval(()=>{},1e3)`;
+    const child = spawn(process.execPath, ['-e', parent], { stdio: ['ignore', 'pipe', 'ignore'] });
+    const grandPid = await new Promise<number>((res) => child.stdout.once('data', (d) => res(Number(String(d).trim()))));
+    expect(isAlive(child.pid!)).toBe(true);
+    expect(isAlive(grandPid)).toBe(true);
+    const closed = new Promise((r) => child.on('close', r));
+    await killTree(child.pid!, { graceMs: 200 });
+    await closed;
+    await new Promise((r) => setTimeout(r, 100));
+    expect(isAlive(child.pid!)).toBe(false);
+    expect(isAlive(grandPid)).toBe(false);
+  });
+});
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/test/progress.test.ts dashboard/test/progress.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base5/dashboard/test/progress.test.ts	1970-01-01 08:00:00
+++ dashboard/test/progress.test.ts	2026-12-08 18:44:54
@@ -0,0 +1,33 @@
+import fs from 'node:fs';
+import path from 'node:path';
+import { describe, expect, test } from 'vitest';
+import { parseRemotionProgress } from '@/lib/render/progress';
+
+describe('parseRemotionProgress', () => {
+  test('rendering frames', () => {
+    expect(parseRemotionProgress('Rendering frames     ━━━━━━━━━━━──────── 1262/2004 1m 48s remaining')).toEqual({ phase: 'rendering', done: 1262, total: 2004 });
+  });
+  test('encoding video with ANSI', () => {
+    expect(parseRemotionProgress('\u001b[90mEncoding video       ━━━━━ 500/2004\u001b[39m')).toEqual({ phase: 'encoding', done: 500, total: 2004 });
+  });
+  test('done labels', () => {
+    expect(parseRemotionProgress('Rendered frames      ━━━━━━━━━━━━━━━━━━━ 81234ms')).toEqual({ phase: 'rendered' });
+    expect(parseRemotionProgress('Encoded video        ━━━━━━━━━━━━━━━━━━━ 4210ms')).toEqual({ phase: 'encoded' });
+  });
+  test('unrelated lines', () => {
+    expect(parseRemotionProgress('Bundling 45%')).toBeNull();
+    expect(parseRemotionProgress('')).toBeNull();
+  });
+  test('real 4.0.548 non-TTY output', () => {
+    const lines = fs.readFileSync(path.join(__dirname, '../fixtures/remotion/real-progress.txt'), 'utf8').split('\n');
+    const ev = lines.map((l) => parseRemotionProgress(l)).filter((e) => e !== null);
+    expect(parseRemotionProgress('Rendered 1/31, time remaining: 1m 35s')).toEqual({ phase: 'rendering', done: 1, total: 31 });
+    expect(parseRemotionProgress('Encoded 25/31')).toEqual({ phase: 'encoding', done: 25, total: 31 });
+    expect(ev.filter((e) => e.phase === 'rendering')).toHaveLength(32);
+    expect(ev.filter((e) => e.phase === 'encoding')).toEqual([
+      { phase: 'encoding', done: 25, total: 31 }, { phase: 'encoding', done: 31, total: 31 },
+    ]);
+    // nothing else in the real output (bundling, composition info, output line) is misread
+    expect(ev).toHaveLength(34);
+  });
+});
