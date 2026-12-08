### Task 4: Backfill `episodes.manifest.json` for the three projects

**Files:**
- Create: `got-everything-covered/still-unsolved/episodes.manifest.json`, `got-everything-covered/weird-history/episodes.manifest.json`, `got-everything-covered/fern/episodes.manifest.json`. These are new files at each project root. Touch nothing else in the projects.
- Create: `dashboard/scripts/check-manifests.ts`. It is read-only: it validates the real manifests and prints a table.

**Interfaces:**
- Consumes: `ManifestFile`/`ManifestEntry` (Task 3), `loadManifest`, `isRenderable`, `loadConfig`, `resolveRoot`.
- Produces: three manifests that Task 6, Task 8 and Task 9 rely on.

**Entry values.** Each file has the shape `{ "version": 1, "project": "<folder>", "episodes": [...] }`.

- **Shorts defaults:**
  - `entry: "src/index.ts"`.
  - `deliveredFile` is `<folder name>.mp4`.
  - `timeline: "episodes/<episode dir>/timeline.json"`.
  - `previewOutput: "out/epNN-preview-small.mp4"`.
  - No `mastering` field, so the defaults apply.
- **Still Unsolved** (`got-everything-covered/still-unsolved`), s1/01–10:
  - `composition` is `Ep01`…`Ep10`.
  - `rawOutput` is taken from each `render:epNN` script in `got-everything-covered/still-unsolved/package.json` (for example `out/ep07-amelia-earhart.mp4`).
  - `deliveredFolder` is `output/Got Everything Covered/Still Unsolved/Season 1/EpNN - <exact folder title>`.
  - `ledger` is `docs/superpowers/sdd-epNN/progress.md`.
  - The episode dirs are `episodes/ep01-mary-celeste` … `episodes/ep10-oak-island`.
- **Still Unsolved LF01** (`still-unsolved/longform/01`):
  - `title: "D.B. Cooper - The Man Who Jumped"`, `composition: "DBC"`, `entry: "src/longform/index.ts"`.
  - `rawOutput: "out/lf01-db-cooper.mp4"`.
  - `deliveredFolder: "output/Got Everything Covered/Still Unsolved/Longform/01 - D.B. Cooper"`, `deliveredFile: "D.B. Cooper - The Man Who Jumped.mp4"`.
  - `previewOutput: "out/lf01-preview-phone.mp4"`, `timeline: "episodes/lf01-db-cooper/timeline.json"`, `ledger: "docs/superpowers/sdd-lf01/progress.md"`.
  - `mastering: { "accept": [-14.5, -13.5], "preview": "phone480", "faststart": true }`. Its own brief says auto mode, with the limiter 0.8 "if AAC overshoots".
  - `renderOptions: { "concurrency": 4, "timeoutMs": 120000 }`.
- **Weird History** (`got-everything-covered/weird-history`), s1/01–10:
  - `rawOutput` is taken from the `render:epNN` scripts.
  - `ledger`: Ep01 is `docs/superpowers/sdd/progress.md`; the others are `docs/superpowers/sdd-epNN/progress.md`.
  - The episode dirs are `episodes/ep01-emu-war` … `episodes/ep10-great-stink`.
- **Weird History LF01:**
  - `title: "The Prince of a Country That Didn't Exist"`, `composition: "LF01"`, `entry: "src/longform/index.ts"`.
  - `rawOutput: "out/lf01-poyais.mp4"`.
  - `deliveredFolder: "output/Got Everything Covered/Weird History/Longform/01 - Poyais"`, `deliveredFile: "The Prince of a Country That Didn't Exist.mp4"`.
  - `previewOutput: "out/lf01-preview-phone.mp4"`, `timeline: "episodes/lf01-poyais/timeline.json"`, `ledger: "docs/superpowers/sdd-lf01/progress.md"`.
  - `mastering: { "mode": "linear", "targetI": -13.0, "tp": -2.3, "limiterStart": null, "accept": [-14.5, -13.5], "preview": "phone480", "faststart": true }`.
  - `renderOptions` as for Still Unsolved LF01.
- **Weird History LF02:** as LF01, with these differences:
  - `title: "The Newspaper That Found Life on the Moon"`, `composition: "LF02"`;
  - `rawOutput: "out/lf02-moon-hoax.mp4"`;
  - folder `.../Longform/02 - Moon Hoax`, file `The Newspaper That Found Life on the Moon.mp4`;
  - `previewOutput: "out/lf02-preview-phone.mp4"`, `timeline: "episodes/lf02-moon-hoax/timeline.json"`, `ledger: "docs/superpowers/sdd-lf02/progress.md"`;
  - `targetI: -13.5`, `tp: -2.0`.
- **Fern** (`got-everything-covered/fern`), s1/01–05:
  - `composition` is `Ep01Onions`, `Ep02RecordedVoice`, `Ep03BrainFreeze`, `Ep04WrinklyFingers`, `Ep05Cats`.
  - `rawOutput` is `out/ep01-onions.mp4`, `out/ep02-recorded-voice.mp4`, `out/ep03-brain-freeze.mp4`, `out/ep04-wrinkly-fingers.mp4`, `out/ep05-cats.mp4`.
  - `deliveredFolder` is `output/Got Everything Covered/Fern/Season 1/EpNN - <exact folder title>`.
  - No `ledger`.
  - The episode dirs are `episodes/ep01-onions` … `episodes/ep05-cats`.

- [ ] **Step 1:** Write `scripts/check-manifests.ts`.
  - For every configured niche with a project, it loads the manifest and prints `id | composition | renderable | deliveredFolder exists | rawOutput`.
  - It exits 1 if there are any warnings, if any entry is not renderable, or if the `id` doesn't equal `episodeId(niche, season, number)`.
  - It exits 1 if any delivered folder is missing, except `still-unsolved/longform/01`, which is printed as `pending (being delivered by another session)`.
- [ ] **Step 2:** Run `npm run check:manifests`. Expected: FAIL (no manifests).
- [ ] **Step 3:** Write the three JSON files. Copy exact folder titles from `ls`, including `The Wow! Signal`, `Napoleon's Rabbit Attack` and `The Soldier Who Kept Fighting`.
- [ ] **Step 4:** Run `npm run check:manifests`. Expected: exit 0 with 28 rows: 10 + 1 + 10 + 2 + 5.
- [ ] **Step 5: Run the full suite.**

---
