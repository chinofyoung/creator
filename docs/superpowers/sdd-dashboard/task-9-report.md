# Task 9 report: end-to-end check (fixture niche)

**Method:** in-app browser pane (`mcp__Claude_Browser__*`) against `npm run dev`, started in the background with the sandbox disabled and `CREATOR_CONFIG=dashboard/fixtures/e2e/e2e.config.json`. Filesystem checks used Bash. Two clicks were sent through `javascript_tool` (`button.click()`) because the fixture render is too fast to hit by hand: Cancel mid-render, and Render right before the worker kill.

**Overall:** every step ran. One sub-step is **blocked**: the fixture cannot pass loudness acceptance at any noise amplitude (details below). Two real product bugs were found and fixed.

## Files created or changed

- `dashboard/fixtures/e2e/fixture-project/`: `package.json`, `remotion.config.ts` (verbatim copy from weird-history), `tsconfig.json` (copy of weird-history's; the Remotion CLI refuses to bundle without one), `src/index.ts`, `src/Root.tsx`, `public/noise.wav` (amplitude 0.08, as briefed), `episodes/ep01/timeline.json`, `episodes.manifest.json`
- `dashboard/fixtures/e2e/template/Season 1/{Ep01 - Test Tone, Ep02 - Throwaway}/`
- `dashboard/fixtures/e2e/e2e.config.json`: the three real niches plus fixture-niche. A `"channel"` key was added to the fixture niche because `validateConfig` requires it.
- `dashboard/scripts/e2e-reset.ts`
- `/Users/chinoyoung/Code/creator/.gitignore`: appended `/dashboard/fixtures/e2e/Content/`, `/dashboard/fixtures/e2e/fixture-project/out/` and `/dashboard/fixtures/e2e/fixture-project/node_modules/`
- Bug fixes: `lib/render/queue.ts`, `lib/render/worker.ts`, `lib/render/status.ts`, `lib/api/actions.ts`, `test/queue.test.ts`, `test/worker.test.ts`, `test/api.test.ts`

## Before / after

- **status.json:** absent at the start (`ls: ../status.json: No such file or directory`; not in `git ls-files`), so there was nothing to back up. The scratchpad holds a marker reading `ABSENT` instead of a `.bak`. Step 4 created the file. After the round trip it was deleted to restore the absent state. After Step 8 it is still absent, `git status` shows no change, and there are no fixture-niche keys. A byte-for-byte `cmp` is not possible on an absent file; absence was confirmed with `ls`.
- **Real MP4 mtimes**, identical before and after (`diff` empty, `MTIMES-IDENTICAL`):
  - `1796689886  Weird History/Longform/01 - Poyais/The Prince of a Country That Didn't Exist.mp4` (Dec 8 08:31:26)
  - `1796702366  Still Unsolved/Season 1/Ep07 - Amelia Earhart/Ep07 - Amelia Earhart.mp4` (Dec 8 11:59:26)
  - `1796613461  Weird History/Season 1/Ep01 - The Great Emu War/Ep01 - The Great Emu War.mp4` (Dec 7 11:17:41)
- Nothing under `got-everything-covered/` or `output/` changed during the task (`find -newer <task-start marker>`, excluding node_modules, returned nothing).

## Steps

### Step 1: reset + suite: PASS
`npm run e2e:reset` created `Content/Fixture Niche/Season 1/Ep01 - Test Tone/{Script.md, Post copy.txt}` and `Ep02 - Throwaway/{Script.md, Post copy.txt, throwaway.mp4}`. `npm test`: 19 files, 239 tests passed.

### Step 2: server: PASS
`next dev` became ready on 127.0.0.1:3333 in 288 ms. The page loaded in the browser pane.

### Step 3: real data: PASS
- **Sidebar:** Still Unsolved `S1 · 10` (no longform, per ruling), Weird History `S1 · 10 · LF 2`, Fern `S1 · 5`, Fixture Niche `S1 · 2`.
- **`/api/library`:** no warnings. All 27 real episodes show `delivered` with the correct titles, durations and copy.
- **Copy spot-checks** (card text checked against the source file with `grep -c` = 1):
  - SU Ep01 (card title and description);
  - SU Ep07, WH Ep01, WH LF01 (`YouTube copy.txt`) and Fern Ep03 (FB text), all via the parsed copy.
- **Preview (WH LF01 Poyais, 1.2 GB):**
  - It played muted, with duration 529.048 s.
  - Five seeks (300, 60, 500, 10 and 420 s) each landed with readyState 4. Every media request returned 206.
  - Dev-log scan for `uncaughtException|already closed|ERR_INVALID_STATE` found **0 matches**. The only `⨯` line is the `agentUpgrade` experiments notice.
- Screenshot: `docs/screenshots/e2e-overview.png`.

### Step 4: upload toggle round trip: PASS
- Toggling YouTube on WH s1/01 in the UI wrote `{"weird-history/s1/01": {"facebook": false, "updatedAt": "2026-12-08T11:59:38.423Z", "youtube": true}}`.
- Toggling it off wrote `youtube: false`.
- The file was then deleted, because it had been absent. `ls` confirmed it was gone.

### Step 5: render the fixture: PARTIAL. Loudness acceptance BLOCKED
- Ep01 showed **Ready to render**.
- **First click:** the render failed with exit 1: `Could not find a tsconfig.json file in your project`. This was a fixture gap. A `tsconfig.json` copied from weird-history fixed it, and the panel showed the error clearly.
- **Progress panel:** verified live: `✓ Prepare › Render 84% › Master`, `76 / 90 frames`, `0:01 left · 0:05 elapsed`, then `Mastering…` / `mastering loudness`. Screenshots: `e2e-render-progress.png`, `e2e-render-mastering.png`.
- **Loudness line:** every run failed mastering with `Mastering failed: integrated too high (last: -13.2 LUFS, -4.2 dBTP)`. There was no Deliver step.
- **Root cause:** clip length, not amplitude.
  - At 3.0 s (90 frames), the pass-2 loudnorm dry run reports `normalization_type: dynamic`, so the recipe retargets to I = −13.0.
  - Pink noise then lands at −13.2 / −13.3 LUFS, which is above the −13.5 ceiling. The limiter cannot lower integrated loudness on a signal whose peaks are already near −4 dBTP, so all six limiter steps fail.
- **Amplitude sweep** (only the permitted knob, run through the real `masterEpisode`):

  | Amplitude | Result |
  |---|---|
  | 0.02, 0.08, 0.3, 0.5, 0.8, 1.0, 0.002 | all `integrated too high`, last −13.3 LUFS (−3.6 to −4.0 dBTP) |
  | 0.0003 | the analysis pass errors (`measured_I out of range`) |

- **Control test:** the same noise at 6 s gives a pass-2 result of `linear` (output_i −13.94), so it would target −14 and very likely pass.
- **Not done:** I did **not** change the recipe, the duration or the manifest mastering overrides. `noise.wav` is unchanged at 0.08. **Needs a ruling.** Suggested fix: `durationInFrames=180`, `duration=6` and `totalFrames=180`, or a mastering override in the fixture manifest.
- **Consequences:**
  - A real fixture delivery and the card's Delivered + LUFS meta could **not be verified** through the pipeline.
  - So that the remaining Step 5 UI flows could be exercised, a stand-in delivered MP4 was placed in the fixture's Ep01 folder: the raw fixture video plus noise, with mtime set to `1796702400`. It was removed by the Step 8 reset.
- **Re-render → overwrite dialog:** PASS. It reads "Replace the delivered MP4? The old file goes to the Trash", with the path. Cancel queued nothing. Screenshot: `e2e-overwrite-dialog.png`.
- **Re-render → Replace and render → Cancel:**
  - The render was cancelled at frame 21/90, `status: cancelled`, `replacing: true`. **Delivered mtime unchanged** (`1796702400` before and after) and no orphan processes. PASS.
  - An earlier fresh-render cancel (no delivered file) also showed `cancelled` at Render 4%. Screenshot: `e2e-render-panel.png`.
- **Failed overwrite run:** the mastering failure also left the delivered file untouched (mtime `1796702400`).

### Step 6: stale detection: PASS (after fixing bug 2)
- **Worker kill:** the worker (pid 55421, `node --import tsx …/scripts/worker.ts`) was taken from `worker.lock` and killed with `kill -9` at frame 17/90.
- **Panel:** right away it showed `✕ Render 18%`, `stopped responding` and "The render stopped responding: its worker exited, or the machine slept or restarted. The delivered file was not touched." The card read **Render stopped**, and the sidebar showed `paused` with Resume. There was no frozen percentage. Screenshot: `e2e-stale.png`.
- **Orphans:** `pgrep -fl 'fixtures/e2e/fixture-project'` matched nothing. The Remotion command line does not contain that path, because it runs with cwd set to the project and relative args. The recorded childPid 55426 was already gone, and no `remotion-cli` or `chrome-headless-shell` processes remained. Nothing was killed besides the worker.
- **Reload:** it still showed paused.
  - My first "reload" was a same-URL hash navigate, which does not reload, but the paused state was already showing.
  - A later real `location.reload()` showed the stale row correctly.
- **Remove:** this initially did nothing visible. That is bug 2. After the fix, Remove emptied `queue.json` (`{"items": []}`), the queue showed idle, and Ep01 went back to Ready to render.

### Step 7: delete: PASS
- **Folder delete:** the dialog for Ep02 · Throwaway listed 3 files (Post copy.txt, Script.md, throwaway.mp4). After "Move to Trash" the folder was gone from `Content/`. `ls ~/.Trash` is blocked by macOS privacy even unsandboxed, so I checked with Finder via `osascript … name of every item of trash`, which showed `Ep02 - Throwaway`. Screenshot: `e2e-delete-dialog.png`.
- **Single file:** in the TextViewer for Ep01, the trash button for Script.md opened a dialog listing 1 file. After confirming, Ep01 held only `Post copy.txt`, and `Script.md` was in the Trash.

### Step 8: clean up: PASS
- The dev server was stopped: nothing listening on 3333, and no next or worker processes. Then `npm run e2e:reset` ran.
- status.json is absent, as at the start, with no fixture keys. Real mtimes are identical (see above).
- `.render-status/` now exists. It is git-ignored and holds `queue.json` (empty), `worker.log` and `worker.spawn`; `worker.lock` was released. I left it in place.

### Step 9: full suite + build: PASS
```
 Test Files  19 passed (19)
      Tests  241 passed (241)
```
`npm run build`: compiled successfully, TypeScript finished, and all 11 routes were generated (`/`, `/_not-found` and the 9 API routes).

## Bugs found and fixed

1. **A freshly queued render showed "Paused: leftover jobs wait for Resume" while the worker was starting.**
   - **Cause:** `ensureWorker` spawns `node --import tsx scripts/worker.ts`, which takes about 1–5 s to take `worker.lock`. During that window `rendersView` saw queued items with no live lock, which reads as `paused`.
   - **Effect:** the panel showed a Resume button and dropped to the 5 s slow poll. A 7 s fixture render could finish before the UI ever showed progress.
   - **Fix:** `ensureWorker` writes `.render-status/worker.spawn` `{pid, at}`. New `workerStarting()` in `queue.ts` treats a live spawned pid within 20 s (`SPAWN_GRACE_MS`) as alive, so `rendersView` is not paused and reports `workerAlive: true`. `ensureWorker` also won't spawn a second worker in that window, and `worker.spawn` was added to the reserved names in `status.ts`.
   - **Tests:** `queue.test.ts` "a just-spawned worker that has not taken the lock yet is starting, not paused", plus a spawn-marker assertion in the `worker.test.ts` ensureWorker test.
   - **Verified live:** one second after clicking Render, the panel showed "Worker running" and `Queued · #1`.
2. **Remove on a stale item (worker killed) did nothing.**
   - **Cause:** the item was still `state: running`. `cancelRender` only removes `queued` items. For running ones it calls `requestCancel`, which only sets `cancelRequested`, and only a future worker's `resetRunning` would ever drop that. So the item stayed paused or stale, with a dead Remove button.
   - **Fix:** new `removeOrphaned()` in `queue.ts`. Under the queue lock it removes the item only if no live worker holds `worker.lock`. `cancelRender` calls it for running items before falling back to flag-and-kill.
   - **Tests:** `api.test.ts` "Remove on a running item whose worker died (kill -9) drops it from the queue". The existing "flags and kills a running item" test now writes a live `worker.lock`, which is the realistic precondition.
   - **Verified live:** Remove emptied the queue.

## Concerns / notes
- **Step 5 loudness is blocked (needs a ruling).** The 3 s fixture always takes loudnorm's dynamic path, so the recipe's −13.0 retarget lands at about −13.2/−13.3 LUFS. No amplitude can pass the −13.5 ceiling.
  - The same logic means any real Short whose dynamic loudnorm lands accurately would also fail. Today it passes only because speech undershoots.
  - Fixture delivery, the Deliver phase and the Delivered card's LUFS meta were therefore not verified end to end.
- The brief's `pkill -f 'fixtures/e2e/fixture-project'` pattern cannot match the fixture's Remotion process (relative args, cwd = project). In this run the child died with the worker, so nothing was orphaned.

## Screenshots (`/Users/chinoyoung/Code/creator/docs/screenshots/`)
- `e2e-overview.png`: Weird History Longform with the LF01 preview playing (seeked)
- `e2e-render-progress.png`: `Render 84%`, `76 / 90 frames`, `0:01 left`
- `e2e-render-mastering.png`: Mastering phase, replacing-file note
- `e2e-render-master-failed.png`: the mastering failure line (−13.2 LUFS, −4.2 dBTP)
- `e2e-render-panel.png`: cancelled render
- `e2e-overwrite-dialog.png`: Re-render overwrite confirmation
- `e2e-stale.png`: stale / stopped responding after the worker kill, with the queue paused
- `e2e-delete-dialog.png`: Ep02 delete dialog listing 3 files

## Addendum: Deliver verified (attempted, still blocked)

**Ruling applied:**
- Fixture lengthened to 180 frames. `src/Root.tsx` now has `durationInFrames={180}`, and `episodes/ep01/timeline.json` has `totalFrames: 180`.
- `public/noise.wav` regenerated with the same command at `duration=6`, amplitude 0.08 (ffprobe: 6.000000 s).
- The template's `throwaway.mp4` was refreshed from it (never played).
- The mastering recipe and the manifest were not touched.

**Result: FAIL, for a second cause that amplitude can't fix.**
- `e2e:reset` → dev server (sandbox off, `CREATOR_CONFIG` set) → Render on Fixture Ep01.
- The render ran (frames reached 179/180), then `Mastering failed: integrated too high (last: -13.1 LUFS, -4.1 dBTP)`. Nothing was delivered: `Content/Fixture Niche/Season 1/Ep01 - Test Tone/` holds only `Post copy.txt` and `Script.md`.
- **Root cause (proven).** ffmpeg 9.0.2's `loudnorm` treats `measured_LRA=0` as "not supplied" and falls back to dynamic mode. Stationary pink noise has a loudness range of about 0, so the pass-1 measurement comes out as `input_lra: 0.00` or `0.10` at random.
  - On this render's raw output, rerunning pass 2 with the same measurements but `measured_LRA=0.00` gives `dynamic`, and with `measured_LRA=0.01` gives `linear`.
  - Six regenerations of the 6 s noise with the identical command gave LRA 0.10 four times (linear) and 0.00 twice (dynamic).
  - Re-encoding a 0.10 file to AAC, as Remotion does, flipped it to 0.00. Any draw can therefore flip to dynamic once Remotion encodes it.
  - In dynamic mode the recipe retargets to I = −13.0, and noise lands at about −13.1 LUFS, above the −13.5 ceiling.
  - So 6 s fixes the duration cause from the first report, but a stationary-noise fixture still can't reliably pass. Amplitude has no effect on LRA.
- **Stopped here:** I didn't change the signal type, the recipe or the manifest settings. Not verified: the loudness line, the delivered MP4, the Delivered card with LUFS meta, `e2e-delivered.png`, and the cancel check against a real delivered file. The stand-in check in Step 5 above still holds.
- **Options for a ruling:**
  - (a) make the fixture signal non-stationary so LRA > 0, e.g. pink noise with a slow volume envelope, or two segments at different levels;
  - (b) a fixture-only `mastering` override in the manifest.
  - A product-side clamp (passing `measured_LRA` as at least 0.01) would change mastering behaviour, so it's out of scope without a ruling. Real speech Shorts have LRA well above 0, so they aren't affected.

**pkill pattern:**
- `pkill -f 'fixtures/e2e/fixture-project'` matches nothing. Confirmed with `pgrep` during a live render: no output.
- The working pattern is `pkill -f 'remotion-cli.js render src/index.ts TestTone'`, which matched pid 57397 (`node …/@remotion/cli/remotion-cli.js render src/index.ts TestTone out/ep01-test-tone.mp4 --codec=h264`).
- The broken pattern appears only in `docs/superpowers/plans/2026-12-08-creator-dashboard.md` and `sdd-dashboard/task-9-brief.md`, which I don't own. I left them alone and record the fix here only.

**Minor:** the panel's last frame count on the 180-frame run was 179/180. On 90-frame runs it reached 90/90, so the final progress line probably arrived as a different line shape. Cosmetic.

**Clean-up:**
- Dev server stopped: nothing listening on 3333, and no next, worker or remotion processes. `e2e:reset` run.
- The real MP4 mtimes are still identical (`MTIMES-IDENTICAL`).
- `npm test`: 19 files, 241 tests passed. `npm run build`: compiled, TypeScript finished, 3/3 static pages.
- **`status.json` is no longer absent, and I did not write it.** The second dev server's log shows 32 `POST /api/upload` requests between 12:12:01 and 12:12:37 UTC, while I was only watching the render and running diagnostics. They set YouTube and Facebook to true on Fern s1/01–05, Weird History s1/01–10 and Still Unsolved s1/01. That looks like someone toggling flags in the browser pane by hand. These may be real upload flags, so **I left `status.json` exactly as found** (1863 bytes, mtime 20:12:37 local, untracked `?? status.json`). Whoever made them should confirm they were intended.

## Addendum 2: Deliver verified

**Ruling applied (option a):** the fixture noise gets a slow volume envelope. Nothing in the product, the mastering recipe or the manifest changed.

**Choosing the envelope:**
- The suggested `0.5+0.4*sin(2*PI*t/3)` measured LRA 0.20 (wav) and 0.10 (AAC), and pass 2 still came out `dynamic`. A 3 s period averages out inside the 3 s short-term windows that LRA uses, and the swing pushed true peak above what linear mode allows.
- Pass-2 results for the candidates I tried (two random draws each):

  | Envelope | LRA | Pass 2 |
  |---|---|---|
  | `0.6+0.4*t/6` | 1.4–1.5 | one draw `dynamic` (TP) |
  | `0.75-0.25*cos(2*PI*t/6)` | 1.3–1.4 | linear |
  | step 0.55→1.0 | 2.7–2.8 | linear, but true peak near the limit |
  | `0.5+0.5*t/6` (6 dB ramp) | 1.9–2.0 (AAC 1.9) | linear in every draw |

- **Chosen:** the 6 dB ramp `0.5+0.5*t/6`. It is now in `fixture-project/public/noise.wav` (6 s, 48 kHz stereo):
  `ffmpeg -f lavfi -i anoisesrc=color=pink:amplitude=0.08:duration=6 -af "volume='0.5+0.5*t/6':eval=frame" -ar 48000 -ac 2 public/noise.wav`
  - Generated file: measured_I −38.52, TP −27.08, LRA 1.90, pass 2 `linear`.
  - Rendered delivery: ebur128 LRA 2.5 LU.
- The template's `throwaway.mp4` was refreshed from it (never played). Composition and timeline stay at 180 frames.

**Deliver: PASS**
- `e2e:reset` → dev server (sandbox off, `CREATOR_CONFIG` set) → Render on Fixture Ep01 through the UI.
- Worker log: `fixture-niche/s1/01: done (-14.5 LUFS, -2.3 dBTP)`.
- **Loudness line:** `-14.5 LUFS · -2.3 dBTP` (LRA 2.5, targetI −14, limiter 0.8). That is within −14.6…−13.5 and ≤ −1.0 dBTP. Independent ebur128 on the delivered file: I −14.5 LUFS.
- **Delivered MP4:** `Content/Fixture Niche/Season 1/Ep01 - Test Tone/Ep01 - Test Tone.mp4` exists (175221 bytes, mtime 1796732113 = 20:15:13).
- **Panel:** `✓ Prepare › ✓ Render › ✓ Master › ✓ Preview › ✓ Deliver`. Card: **Delivered**, `Ep01 - Test Tone.mp4 · 0 MB · −14.5 LUFS · −2.3 dBTP`, duration 0:06.
- Screenshot: `docs/screenshots/e2e-delivered.png`.

**Re-render → Replace → Cancel with a real delivered file: PASS**
- The overwrite dialog offered `Cancel` and `Replace and render`; I chose Replace.
- Cancel landed at render frame 36/180: status `cancelled`, `replacing: true`.
- The delivered MP4 is unchanged:
  - mtime 1796732113 before and after;
  - size 175221 before and after;
  - sha1 prefix `cf664736893a5784` before and after.
- No `.partial` or `.old-*` file appeared, and no remotion, chrome or worker process was left.
- Screenshot: `docs/screenshots/e2e-rerender-cancelled.png`.

**Notes**
- **Thin margin.** −14.5 LUFS is 0.1 dB above the −14.6 floor. Linear loudnorm at I −14 with this ramp lands about 0.5 dB low; the ruling allows only an amplitude change if that ever becomes a problem. It passed first time.
- **LUFS figures disappear after a cancel.** After the cancelled re-render, the card lost its LUFS figures (`0 MB` only). Per ruling 9 the figures come from the last `done` status file, and the cancelled run replaced it. This matches the design, but a cancelled re-render hides the figures for a file that is still delivered. Possible follow-up: keep the last `done` loudness separately.
- The final progress count shows 179/180 on 180-frame renders (cosmetic, noted before).
- **status.json:** not read, written, deleted or restored by me, and no upload toggle was touched. The dev server log shows **0** `POST /api/upload` this run. `e2e:reset` and the dev server read the file only as their code always does; reset found no fixture-niche keys and wrote nothing.

**Clean-up**
- Dev server stopped: nothing listening on 3333, and no next, worker, remotion or chrome process.
- `e2e:reset` run. Real MP4 mtimes still identical (`MTIMES-IDENTICAL`). Dev log: 0 `uncaughtException` / "already closed".
- `npm test`: 19 files, 241 tests passed. `npm run build`: compiled, TypeScript finished, 3/3 static pages.
