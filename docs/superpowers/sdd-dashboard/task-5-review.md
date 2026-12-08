# Task 5 review: render primitives

Reviewed: `dashboard/lib/render/{proc,progress,ffmpeg,master}.ts`, the tests, and the fixtures. I ran the four task test files (26 pass). No fixes were made.

Verdict: Spec ✅. Quality: Changes needed (0 Critical, 1 Important, 4 Minor).

## Mastering recipe vs the documented procedure

I compared against `still-unsolved/docs/superpowers/sdd-ep04..ep10/render-report.md` and the Weird History LF01/LF02 reports. Everything checks out.

- **Pass order.** Pass 1 is `loudnorm=I=-14:TP=-1.8:LRA=11:print_format=json` on the trimmed audio (`-t`, `-vn`). Pass 2 is the same filter plus pass-1 measured values (master.ts:46-53). Same as the reports.
- **Retarget.** `dynamic` gives -13.0 and anything else gives -14.0 (master.ts:52). The final filter keeps pass 1's measured values and `offset`, as in ep07 (offset 1.00 from pass 1).
- **Final filter string.** Byte-identical to ep07's: `loudnorm=I=-13.0:TP=-1.8:LRA=11:measured_*...:offset=1.00,aresample=48000,alimiter=limit=0.8:level=disabled:attack=2:release=50`. Args: `-c:v copy -c:a aac -b:a 192k -ar 48000 -t`.
- **Limiter steps.** 0.8, 0.76, 0.72, 0.68, 0.64, 0.60. `limiterStart` is honoured by dropping all steps above it.
- **Acceptance.** Measured by `ebur128=peak=true` on the encoded output file (master.ts:72). Lower bound is `lufs < accept[0]` (a fail), so -14.6 passes. Upper bound is `lufs <= accept[1]`, so ep06's -13.5 passes. True peak must be `<= -1.0`. Never `ok` otherwise.
- **Trim.** `(frames/fps).toFixed(4)` gives 63.5333, matching ep07's 63.533. The same trim is used for the analysis passes and the final encode.
- **Longform overrides.** `linear=true` on the final pass with `targetI` and `tp` from the manifest, no limiter, `accept` override, faststart, and `phone480` preview args. Matches the LF01/LF02 filter strings: `I=-13.0:TP=-2.3 ... linear=true,aresample=48000`.

## Process control

- **POSIX `killTree`.** Group signal on `-pid` plus every descendant from `ps -A -o pid=,ppid=`. SIGTERM, then a wait, then SIGKILL to survivors (proc.ts:105-125).
- **win32.** `taskkill /PID <pid> /T /F` through `execFile`, no shell.
- **No shell spawning.** Every spawn passes an args array. `resolveRemotionCli` walks up from the project (hoisted root CLI verified present) and runs it via `process.execPath`.
- **Parsers vs the real fixture.** `parseRemotionProgress` is anchored after ANSI stripping and ignores Bundling lines and the coloured info lines. It matches the real 4.0.548 `Rendered N/M, time remaining` and `Encoded N/M` format.

## Findings

### Important

**I1. `killTree` does not validate the pid.** proc.ts:118-119.
- `killTree(0)` runs `process.kill(-0, 'SIGTERM')`, which is `kill(0)`: it signals the dashboard's own process group, so the server kills itself. The ps walk from root 0 also treats every process as a descendant.
- `killTree(1)` signals `-1`, which on POSIX means every process the user may signal.
- `NaN` or a negative pid gives similar nonsense.
- The pid will come from `.render-status/*.json` or the queue (Task 6/8). A hand-edited or corrupt file, which Review Focus 2 and 4 explicitly care about, would turn Cancel into a self-kill or a user-wide kill.
- Fix: refuse unless `Number.isInteger(pid) && pid > 1` (and not `process.pid`). Add a test.

### Minor

**M1. `killTree` always sleeps the full 3 s.** proc.ts:121. Even when everything died on SIGTERM, Cancel takes 3 s. Poll `alive()` in short steps and return early.

**M2. `detached: true` means a terminal Ctrl-C does not reach the child.** proc.ts:26.
- `npm run deliver` in a terminal puts remotion/ffmpeg in their own group, so Ctrl-C on the parent leaves orphans rendering, unless the Task 6/8 entry installs a SIGINT/SIGTERM handler that calls `killTree` on the live pid (`onSpawn` provides it).
- No such handler exists yet in `lib/` or `scripts/`. Carry this to Task 8, or add an `AbortSignal` option.

**M3. A failed mastering run leaves the out-of-spec or partial file at `output`.** master.ts:67-79.
- Encodes use `-y` straight onto `o.output`. On `ok:false`, the last (too hot or too quiet) encode remains on disk. If a previous good final existed at that path, it is overwritten by the bad one.
- Delivery must gate on `ok`. Safer: encode to a temp name and rename only on success, or document that the caller must delete or ignore `output` on failure.

**M4. `masterEpisode` can throw instead of failing.** master.ts:67-71. Analysis passes are wrapped in try/catch, but the final encode and ebur128 runs are not. A `runProcess` rejection (e.g. ENOENT for ffmpeg after pass 2) propagates as an exception rather than `{ok:false}`. Nothing gets delivered either way, but callers that only check `ok` could crash.

## Checked and fine

- `parseLoudnormJson` takes the last `{...}` block. `-inf` values are copied verbatim and then fail in ffmpeg, so they surface as `ok:false`.
- `parseEbur128` slices from the last `Summary:`, so the per-100ms `I:` lines are ignored.
- `r.code !== 0` and signal exits all map to `ok:false`.
- The linear path takes only one analysis pass and requires `targetI`.
- `faststart ?? linear` is a defensible default.
