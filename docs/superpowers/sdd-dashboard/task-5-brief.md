### Task 5: Render primitives: process control, CLI progress, ffmpeg recipe, mastering

**Files:**
- Create: `dashboard/lib/render/proc.ts`, `lib/render/progress.ts`, `lib/render/ffmpeg.ts`, `lib/render/master.ts`
- Create fixtures `dashboard/fixtures/ffmpeg/`: `loudnorm-pass1.txt`, `loudnorm-pass2-dynamic.txt`, `loudnorm-pass2-linear.txt`, `ebur128-ok.txt` (I −13.6, Peak −1.2), `ebur128-hot.txt` (I −13.6, Peak −0.9), `ebur128-quiet.txt` (I −14.9, Peak −2.0). Use exactly these shapes:

```
[Parsed_loudnorm_0 @ 0x600001] 
{
	"input_i" : "-21.40",
	"input_tp" : "-3.24",
	"input_lra" : "4.50",
	"input_thresh" : "-31.87",
	"output_i" : "-14.98",
	"output_tp" : "-1.80",
	"output_lra" : "3.80",
	"output_thresh" : "-25.40",
	"normalization_type" : "dynamic",
	"target_offset" : "1.00"
}
```
```
[Parsed_ebur128_0 @ 0x600002] Summary:

  Integrated loudness:
    I:         -13.6 LUFS
    Threshold: -23.9 LUFS

  Loudness range:
    LRA:         2.4 LU
    Threshold:  -33.9 LUFS
    LRA low:    -15.1 LUFS
    LRA high:   -12.7 LUFS

  True peak:
    Peak:       -1.2 dBFS
```
- Test: `dashboard/test/proc.test.ts`, `test/progress.test.ts`, `test/ffmpeg.test.ts`, `test/master.test.ts`

**Interfaces:**
- Consumes: `ManifestEntry` and `MasteringOverrides` (Task 3 `lib/types.ts`).
- Produces:
  - `type RunResult = { code: number | null; signal: string | null; stdout: string; stderr: string }`
  - `type Runner = (cmd: string, args: string[], opts?: { cwd?: string; env?: NodeJS.ProcessEnv; onLine?: (line: string, stream: 'stdout' | 'stderr') => void; onSpawn?: (pid: number) => void }) => Promise<RunResult>`
  - `runProcess: Runner`. Uses `child_process.spawn` with an argument array and no shell; lines are split on `\r` or `\n`.
  - `isAlive(pid: number): boolean`. `process.kill(pid, 0)`; EPERM counts as alive.
  - `killTree(pid: number): Promise<void>`.
    - On win32 it runs `taskkill /PID <pid> /T /F`.
    - Elsewhere it collects descendants from `ps -A -o pid=,ppid=`, recursively, and sends SIGTERM to them and the root. After 3 s it sends SIGKILL to survivors. This catches Chrome, which puppeteer launches in its own process group.
  - `type ProgressEvent = { phase: 'rendering' | 'encoding'; done: number; total: number } | { phase: 'rendered' } | { phase: 'encoded' }`
  - `parseRemotionProgress(line: string): ProgressEvent | null`.
    - It strips ANSI first.
    - It matches `/(Rendering|Rendered) frames\b/` and `/(Encoding|Encoded|Muxing|Muxed) (video|audio)\b/`.
    - Frames come from the first `(\d+)\/(\d+)` after the label. A done label with no fraction gives `rendered`/`encoded`.
  - `resolveRemotionCli(projectAbs: string): string`. Returns the absolute `remotion-cli.js`.
  - `remotionRenderCommand(projectAbs: string, e: ManifestEntry): { cmd: string; args: string[]; cwd: string; env: NodeJS.ProcessEnv }`.
    - `cmd` is `process.execPath`.
    - `args` is `[cli, 'render', e.entry, e.composition, e.rawOutput, '--codec=h264', ...('--concurrency=N' if set), ...('--timeout=MS' if set)]`.
    - `cwd` is `projectAbs`.
    - `env` is `{...process.env, FORCE_COLOR: '0', NO_COLOR: '1'}`.
  - `type LoudnormMeasure = { input_i: string; input_tp: string; input_lra: string; input_thresh: string; target_offset: string; normalization_type: 'dynamic' | 'linear' }`
  - `parseLoudnormJson(stderr: string): LoudnormMeasure`. Parses the last `{…}` block; throws if it's missing.
  - `parseEbur128(stderr: string): { lufs: number; dbtp: number; lra: number | null }`. Reads from the `Summary:` block.
  - `probeFrames(file: string, run: Runner): Promise<{ frames: number; fps: number }>`. Runs `ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames,r_frame_rate -of json`; `r_frame_rate` like `30/1` is evaluated.
  - `trimSeconds(frames: number, fps: number): string`. Returns `(frames / fps).toFixed(4)`, so `1906, 30` gives `'63.5333'`.
  - `analyzeArgs(input: string, trim: string, filter: string): string[]`. Returns `['-hide_banner','-nostats','-i',input,'-t',trim,'-vn','-af',filter,'-f','null','-']`.
  - `loudnormFilter(o: { I: string; TP: string; m?: LoudnormMeasure; linear?: boolean; json?: boolean }): string`
  - `finalArgs(o: { input: string; output: string; trim: string; audioFilter: string; faststart: boolean }): string[]`. Returns `['-y','-hide_banner','-nostats','-i',input,'-c:v','copy','-af',audioFilter,'-c:a','aac','-b:a','192k','-ar','48000', ...(faststart ? ['-movflags','+faststart'] : []), '-t', trim, output]`.
  - `ebur128Args(file: string): string[]`. Returns `['-hide_banner','-nostats','-i',file,'-af','ebur128=peak=true','-f','null','-']`.
  - `previewArgs(input: string, output: string, kind: 'small720' | 'phone480'): string[]`
    - small720: `['-y','-i',input,'-c:v','libx264','-crf','30','-vf','scale=720:-2','-c:a','aac','-b:a','96k',output]`.
    - phone480: `['-y','-i',input,'-c:v','libx264','-crf','30','-maxrate','380k','-bufsize','760k','-vf','scale=-2:480','-c:a','aac','-b:a','64k','-movflags','+faststart',output]`.
  - `LIMITER_STEPS = [0.8, 0.76, 0.72, 0.68, 0.64, 0.6]`
  - `type MasterResult = { ok: true; lufs: number; dbtp: number; lra: number | null; targetI: number; limiter: number | null; attempts: number } | { ok: false; reason: string; attempts: number; last?: { lufs: number; dbtp: number } }`
  - `masterEpisode(o: { input: string; output: string; frames: number; fps: number; overrides?: MasteringOverrides; run: Runner; ffmpeg?: string }): Promise<MasterResult>`. `ffmpeg` defaults to `'ffmpeg'`.

**Mastering algorithm:**

```
accept = overrides.accept ?? [-14.6, -13.5]; TP = overrides.tp ?? -1.8
m = parseLoudnorm(run(analyze, loudnorm I=-14 TP=-1.8 LRA=11 json))
if mode === 'linear': targetI = overrides.targetI (required) ; filter = loudnorm(I=targetI, TP, m, linear) + ',aresample=48000' (+ alimiter if limiterStart != null)
else: p2 = parseLoudnorm(run(analyze, loudnorm I=-14 TP=-1.8 m json)); targetI = overrides.targetI ?? (p2.normalization_type==='dynamic' ? -13.0 : -14.0)
limiters = mode==='linear' && limiterStart==null ? [null] : stepsFrom(limiterStart ?? 0.8)   // start value, then every LIMITER_STEPS value below it
for L of limiters: encode(final with alimiter=limit=L:level=disabled:attack=2:release=50 when L!=null); r = parseEbur128(run(ebur128))
  if r.lufs < accept[0] → return fail('integrated too low')
  if r.dbtp <= -1.0 && r.lufs <= accept[1] → return ok
return fail('true peak above -1.0 dBTP after limiter steps' or 'integrated too high')
```

Number formatting: `I` is `targetI.toFixed(1)` (`-13.0`); TP is `tp.toFixed(1)` (`-1.8`); `limit=` uses `String(L)` (`0.8`, `0.76`). Measured values are copied verbatim as strings.

- [ ] **Step 1: Write the failing tests**

```ts
// progress.test.ts
expect(parseRemotionProgress('Rendering frames     ━━━━━━━━━━━──────── 1262/2004 1m 48s remaining')).toEqual({ phase:'rendering', done:1262, total:2004 });
expect(parseRemotionProgress('\u001b[90mEncoding video       ━━━━━ 500/2004\u001b[39m')).toEqual({ phase:'encoding', done:500, total:2004 });
expect(parseRemotionProgress('Rendered frames      ━━━━━━━━━━━━━━━━━━━ 81234ms')).toEqual({ phase:'rendered' });
expect(parseRemotionProgress('Bundling 45%')).toBeNull();
// ffmpeg.test.ts
expect(parseLoudnormJson(fx('loudnorm-pass1.txt'))).toMatchObject({ input_i:'-21.40', target_offset:'1.00' });
expect(parseEbur128(fx('ebur128-ok.txt'))).toEqual({ lufs:-13.6, dbtp:-1.2, lra:2.4 });
expect(trimSeconds(1906, 30)).toBe('63.5333');
expect(remotionRenderCommand('/p', entryLF).args.slice(1)).toEqual(['render','src/longform/index.ts','LF01','out/lf01-poyais.mp4','--codec=h264','--concurrency=4','--timeout=120000']);
expect(previewArgs('a','b','phone480')).toContain('scale=-2:480');
// master.test.ts: fake Runner returns canned stderr by inspecting args (json+measured → pass2 fixture; ebur128 → queue of ebur fixtures); records final-encode args
test('retargets to -13.0 when pass 2 is dynamic', async () => {
  const r = await masterEpisode({ input:'raw.mp4', output:'final.mp4', frames:1906, fps:30, run });
  expect(r).toMatchObject({ ok:true, targetI:-13, limiter:0.8, lufs:-13.6, dbtp:-1.2, attempts:1 });
  expect(finals[0]).toContain('loudnorm=I=-13.0:TP=-1.8:LRA=11:measured_I=-21.40:measured_TP=-3.24:measured_LRA=4.50:measured_thresh=-31.87:offset=1.00,aresample=48000,alimiter=limit=0.8:level=disabled:attack=2:release=50');
  expect(finals[0].slice(-3)).toEqual(['-t','63.5333','final.mp4']);
});
test('keeps I=-14.0 when pass 2 is linear', ...);                // pass2-linear fixture → finals[0] contains 'loudnorm=I=-14.0:TP=-1.8:'; targetI -14
test('steps limiter 0.8 → 0.76 when TP is -0.9', ...);          // ebur queue [hot, ok] → limiter 0.76, attempts 2
test('starts at manifest limiterStart 0.72', ...);               // first final has limit=0.72, next would be 0.68
test('fails, never ok, when limiter steps run out', ...);       // ebur always hot → ok:false, attempts 6, reason /true peak/
test('fails immediately when integrated is below -14.6', ...);  // ebur quiet → ok:false, attempts 1
test('longform linear override', ...);                          // contains 'loudnorm=I=-13.0:TP=-2.3:LRA=11:…:linear=true,aresample=48000', no 'alimiter', has '-movflags','+faststart'; accept -14.5
// proc.test.ts (skip on win32)
test('killTree kills a child and its detached grandchild', async () => {
  // spawn node -e that spawns a detached `node -e "setInterval(()=>{},1e3)"`, prints grandchild pid, then idles
  // await killTree(child.pid); expect(isAlive(child.pid)).toBe(false); expect(isAlive(grandPid)).toBe(false)
});
```

- [ ] **Step 2:** Run `npx vitest run test/progress.test.ts test/ffmpeg.test.ts test/master.test.ts test/proc.test.ts`. Expected: FAIL.
- [ ] **Step 3:** Implement the four modules.
- [ ] **Step 4:** Run the same command. Expected: PASS.
- [ ] **Step 5: Run the full suite.**

---
