### Task 9: End-to-end check, with a fixture niche for Render and Delete

**Files:**
- Create `dashboard/fixtures/e2e/fixture-project/`:
  - `package.json`: `{"name":"fixture-project","private":true}`, with no deps. It resolves `remotion` and `@remotion/cli` from `dashboard/node_modules`.
  - `remotion.config.ts`: a verbatim copy of `got-everything-covered/weird-history/remotion.config.ts`, which carries the browser-executable workaround.
  - `src/index.ts` and `src/Root.tsx`, registering `<Composition id="TestTone" durationInFrames={90} fps={30} width={1080} height={1920}>`. It shows a dark card with the text "FIXTURE" and `<Audio src={staticFile('noise.wav')} />`.
  - `public/noise.wav`, generated once with `ffmpeg -f lavfi -i anoisesrc=color=pink:amplitude=0.08:duration=3 -ar 48000 -ac 2 public/noise.wav`.
  - `episodes/ep01/timeline.json`: `{"fps":30,"width":1080,"height":1920,"totalFrames":90}`.
  - `episodes.manifest.json`, with one entry `fixture-niche/s1/01`:
    - `title "Test Tone"`, `composition "TestTone"`, `entry "src/index.ts"`;
    - `rawOutput "out/ep01-test-tone.mp4"`, `previewOutput "out/ep01-preview-small.mp4"`;
    - `deliveredFolder "dashboard/fixtures/e2e/Content/Fixture Niche/Season 1/Ep01 - Test Tone"`;
    - `timeline "episodes/ep01/timeline.json"`.
- Create `dashboard/fixtures/e2e/template/Season 1/`:
  - `Ep01 - Test Tone/` with `Script.md` and `Post copy.txt` (standard shape);
  - `Ep02 - Throwaway/` with `Script.md`, `Post copy.txt` and `throwaway.mp4` (a copy of `fixture-project/public/noise.wav` renamed is fine; it is never played).
- Create: `dashboard/fixtures/e2e/e2e.config.json`. It lists the three real niches, identical to `creator.config.ts`, plus `{ "slug":"fixture-niche", "name":"Fixture Niche", "tagline":"E2E fixture", "glyph":"🧪", "contentFolder":"dashboard/fixtures/e2e/Content/Fixture Niche", "project":"dashboard/fixtures/e2e/fixture-project" }`.
- Create: `dashboard/scripts/e2e-reset.ts`. It deletes and recreates `fixtures/e2e/Content/Fixture Niche/` from `template/`, using `fs.rm` only inside `dashboard/fixtures/e2e/Content`, which it asserts with `isInside`. It also removes `.render-status/fixture-niche/`, and removes `fixture-niche/*` keys from `status.json` through `removeStatus`.

**Interfaces:**
- Consumes: everything above. `loadConfig` reads `CREATOR_CONFIG`; `ensureWorker` passes env through to the worker.

- [ ] **Step 1:** Run `npm run e2e:reset && npm test`. Expected: the fixture content exists and the suite is green.
- [ ] **Step 2: Start the server** with the sandbox disabled, because the render loads network fonts: `CREATOR_CONFIG=dashboard/fixtures/e2e/e2e.config.json npm run dev`. Open `http://127.0.0.1:3333` in the browser pane.
- [ ] **Step 3: Real data.**
  - Confirm that Still Unsolved (S1 · 10, plus LF 1 ready), Weird History (S1 · 10 · LF 2) and Fern (S1 · 5) all show their episodes with the correct titles.
  - For every niche, spot-check that a card's YT title, description and FB text match its `Post copy.txt` or `YouTube copy.txt`.
  - Confirm that durations show, and that a preview plays and seeks.
  - Save `docs/screenshots/e2e-overview.png`.
- [ ] **Step 4: Upload toggle round trip.**
  - Record `cat ../status.json` (or note that it's absent).
  - Toggle YouTube on `got-everything-covered/weird-history/s1/01` in the UI. Confirm `status.json` now has `"got-everything-covered/weird-history/s1/01": { "facebook": false, "updatedAt": …, "youtube": true }`.
  - Toggle it off again. Restore `status.json` to its recorded state: delete it if it was absent, and confirm with `cat`.
- [ ] **Step 5: Render the fixture**, in the Fixture Niche tab.
  - Ep01 shows Ready to render. Click Render.
  - Watch the panel go `Render NN%` → Master → Preview → Deliver, with frames `n / 90`, an ETA, and finally the loudness line within −14.6…−13.5 LUFS and ≤ −1.0 dBTP.
  - Confirm that `Content/Fixture Niche/Season 1/Ep01 - Test Tone/Ep01 - Test Tone.mp4` exists and the card is now Delivered with its LUFS meta.
  - Then click Re-render and confirm the overwrite dialog appears; press Cancel.
  - Click Re-render → confirm → Cancel mid-render. The panel shows cancelled, and the delivered MP4's mtime is unchanged.
  - Save `docs/screenshots/e2e-render-panel.png`.
  - If the fixture misses loudness acceptance, change only the `amplitude` used to make `noise.wav` and regenerate it. Never change the mastering recipe to fit the fixture.
- [ ] **Step 6: Stale detection.**
  - Render Ep01 again with overwrite confirmed.
  - During Render, kill the worker with `kill -9 $(node -p "JSON.parse(require('fs').readFileSync('../.render-status/worker.lock','utf8')).pid")`.
  - Check the panel: it shows `stale` immediately (dead PID) or within about 60 s, never a frozen percentage.
  - Kill the orphaned fixture render with `pkill -f 'fixtures/e2e/fixture-project'`. This pattern matches only the fixture.
  - After a reload the queue shows paused. Remove the item.
- [ ] **Step 7: Delete the fixture episode.**
  - On Fixture Niche Ep02 · Throwaway, click Delete. The dialog lists 3 files. Confirm.
  - Check that the folder is gone from `Content/` and present in the macOS Trash (`ls ~/.Trash | grep Throwaway`).
  - Then delete only `Script.md` from Ep01 through the TextViewer file list, and confirm only that file went.
- [ ] **Step 8: Clean up.**
  - Stop the server and run `npm run e2e:reset`.
  - Confirm `status.json` has no `fixture-niche` keys and is otherwise as recorded in Step 4.
  - **No real episode was rendered, re-rendered, trashed or overwritten.** Confirm with `ls -la` mtimes on two real delivered MP4s, compared with their values before the task.
- [ ] **Step 9: Run the full suite.** Run `npm test && npm run build`. Report the screenshots saved in `docs/screenshots/`.
