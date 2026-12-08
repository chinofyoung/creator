# Task 8 review: UI

Reviewed: the brief, global.md, the implementer's report, `task-8-review-package.diff` (checked against the files on disk; they match), the mockup `docs/mockups/dashboard.html`, all nine `docs/screenshots/dashboard-*.png`, `app/api/**` and `lib/api/actions.ts`.
Re-ran: `npx vitest run test/view.test.ts` (11 passed) and `npx tsc --noEmit` (clean). No files were modified and no mutating route was called.

## Spec compliance: ✅

Every item in the brief is present:
- `lib/view.ts` has the exact interfaces: `Filter`, `filterEpisodes`, `seasonStats`, `sidebarSummary`, `formatDuration` and `formatEta`. The brief's example values pass.
- **Sidebar, header, stats, panel, chips and cards.**
  - The sidebar has the queue summary and `paused` with Resume. The header has the niche name, tagline and season tabs.
  - The stats row reads `x / y` with y = delivered.
  - The panel has the step trail, `1 262 / 2 004` frames, `M:SS left · M:SS elapsed`, Cancel/Remove, red stale/failed rows with the error, the loudness line, and the 10-minute fade.
  - The chips and the four card kinds use the brief's wording word for word.
- **Delete and overwrite dialogs** use the mockup's wording. Per-file trash uses the same dialog.
- **Library warnings** show as a dismissible banner above the stats.

Binding decisions:
1. **Trash.** Always goes through `ConfirmDialog`. It is titled `Move “…” to the Trash?` and the button reads "Move to Trash". Focus starts on Cancel, so Enter cancels. API refusals, including the 409 "cancel the render first", show inside the dialog (`app/page.tsx:208-223`, `ConfirmDialog.tsx:48-54`). ✅ (see Minor 1 on completeness)
2. **Cancel 409.** Surfaced as an info banner that names the episode (`app/page.tsx:184-187`). ✅
3. **Polling.** Polls are chained with `setTimeout` and coalesced by `useSerial`, so they never overlap. The interval is 1 s while active or queued and 5 s when idle or after an error. Cleanup on unmount stops rescheduling (`hooks.ts:81-119`). ✅ (see Minor 3)
4. **Preview.** A native `<video controls preload="metadata">` over `/api/media?id&name`, with a poster on longform. ✅
5. **`status.json` errors.**
   - A library load failure keeps the last data and shows a banner.
   - A toggle 409/500 rolls back and shows a banner.
   - Warnings show in a banner, and the page never throws. ✅
6. **Render buttons.** A ready card needs `manifest && renderable`. Re-render needs `renderable`, which `lib/library.ts:61-64` only sets when there is a manifest entry. In-production cards get a disabled "Not ready yet". ✅

Path safety: every client call sends an `id` (plus a `name` for a single file). No client code sends a filesystem path (`hooks.ts:133-136`, `page.tsx:159,168,180,210`).

Tests: `test/view.test.ts` uses in-memory objects only, with type-only imports. It reads no files and makes no network or trash calls. ✅

Mockup fidelity: the overview, queue, ready/in-production and dialog screenshots match the mockup's layout, hierarchy, palette, card grid and pill colours. The listed deviations (worker state in place of `Mac · M1`, an always-visible panel, chip counts, the full repo-relative folder in the dialog) are reasonable and documented.

## Task quality: Approved

No Critical issues. There is one Important race that should be fixed in this task or tracked to Task 9. The rest are Minor.

## Findings

### Important

**I1. A library refetch already in flight can overwrite an optimistic upload toggle with stale data, and nothing corrects it.**
`app/page.tsx:156-166` with `components/hooks.ts:58-69`.

Scenario:
1. A render is active. A poll sees a queue change, so `onChange` calls `refreshLib()`, and `GET /api/library` starts. It can be slow, because it scans and probes.
2. The user flips "YouTube" on. The optimistic patch sets `uploaded.youtube = true`, and `POST /api/upload` starts.
3. The library GET read `status.json` before the POST wrote it. It returns `youtube: false`, and `setLibrary(r.data)` replaces the optimistic state.
4. The POST succeeds, so no rollback runs and no refetch follows.

The card and the "On YouTube" stat now show "not uploaded" while `status.json` says uploaded. Nothing corrects this until some later refetch, and none happens while the queue is idle. The user may re-upload the video, or flip the toggle again and get confused. The reverse (turning a flag off) fails the same way.

Fix (any one):
- (a) Keep a `pendingToggles` map (`id:platform → value`) and reapply it over every `setLibrary(r.data)` until the POST settles.
- (b) Give `useLibrary` a mutation generation counter. Discard a GET response whose request started before the latest mutation, and call `refreshLib()` after each toggle POST settles.
- (c) Simplest: call `void refreshLib()` after a successful toggle as well. `useSerial` coalesces it into a follow-up run, which reads the written value.

### Minor

**M1. The trash dialog's file list can be incomplete or stale, while the API trashes the whole folder.**
`app/page.tsx:20,171,309-333`; scan at `lib/scan.ts:58-73`.
- The list comes from `ep.files`. That holds only regular, non-junk files: subfolders, `.DS_Store` and `._*` are left out. The API, though, moves `folderAbs` with everything in it (`actions.ts:52-55`).
- `dialog.ep` is also a snapshot taken when the dialog opened. If the library refreshes while it is open (for example a render finishes and adds files), the list is out of date.

No real episode folder has subfolders today, and everything can be restored from the Trash, hence Minor. But binding decision 1 asks for "exactly what will be removed".

Fix:
- Read the episode live by id from `episodesById` when rendering the dialog.
- Add a line such as "The whole folder is moved, including any hidden files and subfolders."
- Better: expose subfolder names from the scan and list them.

**M2. Episode cards show "Rendering 0%" indefinitely for a paused or stale leftover job.**
`components/EpisodeCard.tsx:22-29,49`; `app/page.tsx:115`.
- After a worker crash, the queue item stays `running`. The library overlay keeps `status: 'rendering'`, but `rowById` drops stale rows.
- So `pillFor` shows `Rendering 0%`, and Re-render shows `↻ Rendering…` (disabled) until Resume.
- The panel itself is correct (paused/stale in red). The card contradicts it and resembles the "stuck" state that Review Focus 4 warns about.

Fix: pass `renders.paused` and the stale row to the card. Show `Paused · waiting for Resume` or `Stopped` (red) instead of a percentage.

**M3. Polls run every 1 s indefinitely while the queue is paused.**
`lib/view.ts:250-252`. `activeIds` counts every queue entry, so a paused queue (no worker, nothing progressing) is polled at 1 s until someone presses Resume. That could be hours. Each poll also runs the lock and pid checks.

Fix: return 5000 when `renders.paused` is true (or `!workerAlive`) and no status file is live-active.

**M4. Stale or paused `running` queue entries have no Cancel or Remove.**
`components/RenderQueuePanel.tsx:103-112`. The `stale` and `paused` kinds with `position === null` render no button. `cancelRender` would accept them (`actions.ts:121-124`), but the user's only option is Resume. That re-runs a job they may want to drop.

Fix: show Remove (calling `/api/renders/cancel`) for `stale` rows and paused rows that still have a queue item.

**M5. The TextViewer dialog has no focus trap.**
`components/TextViewer.tsx:59-95`. It is `aria-modal="true"`, but Tab moves into the page behind it. `ConfirmDialog` does trap focus.

Fix: reuse the same Tab-wrapping handler, or make the background `inert` while a modal is open.

**M6. Library load error UX.**
`app/page.tsx:233,239-243,260`.
- On a failed first load, the header still says "Loading the library…" beside the error banner.
- The banner's "×" (labelled "Dismiss") actually retries.
- Nothing retries on its own.

Fix: show "Couldn't load the library" in the header. Label the button "Retry" for `lib-error`, or add a slow retry while `library === null`.

**M7. Toggles stay enabled when the library warns that `status.json` is corrupt.**
`EpisodeCard.tsx:57-62`. The warning itself says "upload toggles are read-only until it is fixed" (see `dashboard-cancel-notice-narrow-mocked.png`). Clicking a toggle still flips it, gets a 409, rolls back and adds a banner. This is safe, because the server refuses the write, but noisy.

Fix: if Task 3 can expose a structured `statusCorrupt` flag on `Library`, disable the toggles while it is set.

**M8. Season tabs and viewer tabs lack arrow-key navigation.**
`SeasonTabs.tsx`, `TextViewer.tsx:71-77`. They use `role="tab"` without roving tabindex, arrow keys, or `tabpanel` association. Either add these, or drop the tab roles and use `aria-pressed` buttons.

**M9. `useNow(true)` re-renders the whole page every second, even when idle.**
`app/page.tsx:57`. The cards are memoized, so this is cheap. It could still tick only while the panel has a running row (`useNow(jobs.some(j => j.kind === 'running'))`).

## ⚠️ Cannot verify from diff

- Real Render, Cancel (including the 409 during `delivering`), Resume, Trash and upload round-trips against a live worker and server. The screenshots of these states came from a mocked `window.fetch`. These belong to Task 9's fixture end-to-end run.
- That the fade happens 10 minutes after a real `done` file's `finishedAt`, and that live 1 s progress updates against a real worker.
- How the polling behaves under React StrictMode double-mount in the real browser. Reading the code (`useSerial` coalescing) says a single chain survives, but this was not observed.
- Seeking in the 900 MB longform preview. This depends on the Task 7 `/api/media` stream fix, which is out of scope here.
- `npm run build` was not re-run, only `tsc --noEmit`, which is clean.
