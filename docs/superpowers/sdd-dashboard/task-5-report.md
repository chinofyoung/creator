# Task 5 report: render primitives

## Built
- `lib/render/proc.ts`: `runProcess` (spawn, no shell, `detached` on POSIX so each child leads its own process group, lines split on `\r`/`\n`), `isAlive` (EPERM = alive), `descendantsFromPs`, `killTree` with injectable deps (platform, exec, kill, alive, sleep, graceMs), `resolveRemotionCli` (createRequire on `<project>/package.json`), `remotionRenderCommand`.
  - win32: `taskkill /PID <pid> /T /F` only.
  - POSIX: SIGTERM to group `-pid` plus every descendant from `ps -A -o pid=,ppid=`, wait 3 s, SIGKILL survivors.
- `lib/render/progress.ts`: `parseRemotionProgress` (ANSI stripped; done labels give rendered/encoded).
- `lib/render/ffmpeg.ts`: parsers, `probeFrames`, `trimSeconds`, `analyzeArgs`, `loudnormFilter`, `finalArgs`, `ebur128Args`, `previewArgs`.
- `lib/render/master.ts`: `LIMITER_STEPS`, `masterEpisode` per the brief's algorithm.
- Fixtures in `fixtures/ffmpeg/` (6 files, shapes from the brief).
- Tests: `test/proc.test.ts`, `progress.test.ts`, `ffmpeg.test.ts`, `master.test.ts`.

## Test output
`npx vitest run`: 12 files, 91 tests passed. `npx tsc --noEmit`: clean.

## Progress fixtures: SYNTHETIC
I could not capture real Remotion output. `got-everything-covered/still-unsolved/node_modules` is now an empty directory (only `.cache`), not the symlink the plan describes, and no `@remotion/cli` is installed in any project or in `dashboard/node_modules`. I did not install anything. The lines are the brief's shapes. The parser is lenient (label regex + first `N/M`). Re-verify against real CLI output once a project has node_modules again.
The ffmpeg argument order matches the real ep07 render-report (loudnorm string, `-c:a aac -b:a 192k -ar 48000 -t`).

## Deviations
- `remotionRenderCommand` takes an optional third arg `cli` (default `resolveRemotionCli`) so it is unit-testable without Remotion installed.
- `killTree(pid, deps?)` has an optional deps arg, and also signals the process group (lead's instruction) in addition to the brief's descendant walk.
- A done label (Rendered/Encoded) with a stray fraction still returns `rendered`/`encoded`. An in-progress label without a fraction returns null.
- `faststart` defaults to true in linear mode if `overrides.faststart` is unset.
- Extra tests: unusable ffprobe data throws, linear without `targetI` fails, ffmpeg non-zero exit returns `ok:false` instead of throwing.

## Self-review notes
- No real ffmpeg or renders run in tests. The only real processes are `node -e` children in the killTree and line-split tests, skipped on win32.
- `masterEpisode` never returns ok unless TP <= -1.0 and I within the accept window. Pass-1/2 failures return `ok:false`, so the pipeline can fail before delivery.
- Mixed `attempts` counts only final encodes, not analysis passes.
- Windows: the real taskkill path is only command-selection tested, since it can't run here.

## Fix round 1
- **Real progress captured** (Ep01, `--frames=0-30`, non-TTY, sandbox off) into `dashboard/fixtures/remotion/real-progress.txt`. The earlier "synthetic" fixtures are replaced and the progress fixtures are now REAL. The real format differs from the brief:
  - `Rendered 17/31, time remaining: 7s` (past-tense label, no "frames") is rendering progress.
  - `Encoded 25/31` is encoding progress.
  - There is no `━` bar and no "Rendering frames"/"Encoding video" in non-TTY output.
  - Bundling lines (`Bundling 6%`) and ANSI-coloured info lines (`Composition Ep01`, `+ <path> 631.8 kB`) also appear and must be ignored.
- **Parser** rewritten: it is anchored to the line start (ANSI stripped) and matches Rendering/Rendered/Encoding/Encoded/Muxing/Muxed with an optional `frames|video|audio` word. A fraction gives a progress event (Rendered = rendering, Encoded = encoding). No fraction: `Rendered` gives `rendered`, `Encoded`/`Muxed` give `encoded`. The old TTY-style lines still parse. A test over the whole real file expects 32 rendering events, 2 encoding events, and nothing else matched.
- **CLI resolution:** `resolveRemotionCli` now walks up from the project to the nearest `node_modules/@remotion/cli/remotion-cli.js` (the file `.bin/remotion` and `remotion.cmd` point at), run via `process.execPath` with no shell. This avoids the Windows `.cmd` shim problem and does not assume `<project>/node_modules`. Test: temp tree with an empty project node_modules, hoisted root CLI is found, a nearer ancestor wins, and it throws when none exist.
- Tests: 12 files, 93 tests pass; `tsc --noEmit` clean.

## Fix round 2
1. `killTree` validates the pid (`Number.isInteger(pid) && pid > 1`). Otherwise it is a no-op returning `false`, on both platforms. It now returns `Promise<boolean>` (true when a kill was attempted). Tests for 0, 1, -5, NaN, 1.5 and Infinity.
2. The POSIX grace wait polls every 50 ms and returns as soon as all targets are dead. Tests: zero sleep when already dead; full grace then SIGKILL when still alive.
3. `masterEpisode` now encodes into `<name>.partial<ext>` beside `output` and renames it into place only on success. On failure the temp file is removed and the existing output is untouched. Optional `fsOps` injection for tests. Tests: injected rename/rm, plus a real-temp-dir test where a good previous file survives a failed run and is replaced on success, leaving no stray files.
4. Runner rejections during analysis, final encode or ebur128 return `ok:false` with the message. Test covers all three, and a rename failure also gives `ok:false`.
- Ctrl-C/detached orphan issue left for Task 6, per the coordinator.
- Results: touched tests 25/25; `npm test` 12 files, 103 tests pass; tsc clean.
