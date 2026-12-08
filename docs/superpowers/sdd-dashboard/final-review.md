# Creator Dashboard: final whole-project review

Scope: all of `dashboard/` (app, components, lib, scripts, test, fixtures and e2e config, config files), skipping `node_modules` and `.next`. I read the spec, plan/global constraints, the ledger, the task 7/8/9 reviews and reports, and both unreviewed diffs (`final-pkg-task8-fixes.diff`, `final-pkg-task9.diff`) line by line against the current sources.

Checks I ran (all read-only):
- `npx vitest run`: 19 files, 241 tests passed.
- `npx tsc --noEmit`: clean.
- `npx tsx scripts/check-manifests.ts`: 27 entries, 0 problems.
- A throwaway node one-liner confirmed that, for all 27 manifest entries, the delivered file name the pipeline computes (`deliveredFile ?? <folder>.mp4`) exists on disk, and no folder has a second MP4. So a re-render replaces the right file. It won't drop a second copy beside it.
- I scanned the real output folder names for characters Windows rejects (`: * ? " < > |`, trailing dot or space). There are none.

No files were modified, nothing was rendered, and no mutating route was called.

## Strengths

- **Delivery swap.** In `pipeline.ts` `deliverSwap`, the old MP4 never leaves its folder until the new one is in place: copy to `.partial`, rename the old file aside, rename the new file in, then trash the old one. Every failure branch says where each file ended up. An ownership fence runs before the swap, and the worker never exits during `deliver`.
- **status.json safety.**
  - A corrupt file (for example, merge-conflict markers) is detected, reported and never overwritten.
  - Writes are serialized through a `globalThis` chain, so it holds across route bundles, and done atomically with Windows rename retries.
  - Keys are sorted, so git diffs stay small.
  - A null-prototype read protects the `__proto__` key.
- **Path security.**
  - Ids must round-trip to canonical form.
  - Trash and open resolve their targets server-side, by id.
  - File names are basename-only, with no dotfiles or junk names, and are checked by realpath containment. Symlinks are refused for single-file trash.
  - Host is checked on every route and Origin on every non-GET.
  - None of the GET routes has a side effect.
- **Queue robustness.**
  - The mkdir lock carries an owner token and has a serialized stale-lock breaker.
  - Worker liveness uses pid plus process identity plus boot time.
  - Lock release and "queue empty" happen in one critical section, so no wake-up is lost.
  - Signal handling never exits mid-delivery.
  - Process trees are killed per OS: process group plus `ps` descendants on POSIX, `taskkill /T /F` on Windows.
- **UI.** `LibrarySync`'s generation and pending discard is correct as it stands now: `pending--` is in `finally`, the generation is bumped again on settle, and a refresh always follows. All library-changing actions go through `mutate`. Trash always goes through the confirmation dialog.
- **The two unreviewed diffs are sound in their main design** (details under the Minor findings):
  - `removeOrphaned` runs under the queue lock, which a starting worker must also take before it can hold `worker.lock`, so it can never drop an item a live worker owns.
  - The spawn grace window is bounded by both time and pid liveness.

## Findings

No Critical or Important findings.

### Minor

**M1. On Windows, a transient `mkdir` EPERM fails the whole queue operation.** `lib/render/queue.ts:80-85`
- **Scenario:**
  - `withQueueLock` retries only on `EEXIST`.
  - On NTFS, when one process `rm`s `queue.lock` while another has a handle open on it (for example, a waiter's `fs.stat`), the directory can stay "delete pending" for a moment. A `mkdir` in that window gets `EPERM`/`EACCES`, and the lock function throws at once.
  - **Effect on a user click (Render or Remove):** the user sees a 500 banner.
  - **Effect in the worker's `claimNext`/`finishItem`:** the worker ends, and the queue shows Paused.
- **Impact:** rare, because the lock is only contended when a click lands while the worker claims or finishes a job. It recovers with a retry or Resume, so nothing is lost. This is the same family as the deferred Task 6 M6.
- **Fix:** treat `EPERM`, `EACCES` and `EBUSY` from `mkdir` like `EEXIST`: sleep and retry until the deadline. Give `fs.rm` of the lock `maxRetries: 3`.

**M2. The spawn grace window can block a spawn that is needed.** `lib/render/worker.ts:300`, `lib/render/queue.ts:372-383` (Task 9 diff)
- **Scenario:**
  - Within 20 s of a spawn, `ensureWorker` returns `started:false` whenever the spawned pid is alive. Two cases still pass that check even though no worker will pick up new work:
    - (a) the spawned worker has already drained the queue and dropped `worker.lock`, but has not exited yet;
    - (b) Windows has reused that pid within the 20 s, which happens because Windows reuses pids aggressively.
  - Either case needs a job that ends within 20 s of the spawn. A fast failure does that, such as "Delivered folder missing" or a cancel. Clicking Render on another episode then queues it, but no worker starts.
  - The panel says "Worker running" until the grace runs out, then "Paused" with Resume.
- **Impact:** low, and one click fixes it.
- **Fix:** have the worker delete `worker.spawn` inside `acquireWorkerLock`, under the queue lock, as soon as it holds `worker.lock`. A marker that a worker has consumed can then never suppress a spawn. Add a test: marker with a live pid, plus a released lock after a consume, means `ensureWorker` spawns.

**M3. The library GET has no time limit, so a hung GET freezes all later library updates.** `lib/librarySync.ts:45`, `lib/clientApi.ts:15`
- **Scenario:**
  - `api('/api/library')` passes no `timeoutMs`, and GETs default to none.
  - If one GET never settles (a hung server request, a laptop asleep mid-request, a stuck network-drive read on the PC), `busy` stays true forever. Every later `refresh()`, including the one after each toggle, render or trash, only sets `again`.
  - The page then shows optimistic or stale data until a browser reload. The ruling's "fetch timeouts" (N2) covered POSTs only.
- **Fix:** pass `{ timeoutMs: 120_000 }` in `loadOnce`. The worst case for legitimate probes is about 7 rounds × 8 s, so 120 s leaves headroom.

**M4. The library never re-reads changes made outside the page.** `components/hooks.ts:41-49`, `app/page.tsx:42`
- **Scenario:**
  - The library is loaded on mount, after mutations, and when a render finishes or the queue changes. Nothing else triggers a reload.
  - A few cases show stale data until a manual reload:
    - another Claude session delivers or prepares an episode;
    - the user `git pull`s a `status.json` with flags set on the PC;
    - a file is added in Finder.
- **Impact:** no data is lost. A toggle merges with what is on disk, and an unexpected existing MP4 still triggers the overwrite dialog. But the UI disagrees with the disk.
- **Fix:** call `sync.refresh()` on `visibilitychange` (when the page becomes visible) and on window `focus`.

**M5. The trash dialog promises a restore that doesn't bring back the upload flags.** `app/page.tsx:344`, `lib/api/actions.ts:52-53`
- **Scenario:**
  - Deleting an episode folder also deletes its `status.json` entry, which the spec requires. The dialog still says "You can restore it from the Trash."
  - A user who deletes by mistake and puts the folder back loses the YouTube/Facebook flags without being told. They are recoverable only from git history.
- **Fix:** for a whole-episode delete with flags set, add a line such as: "Its upload flags will be cleared; restoring the folder won't restore them."

**M6. Longform posters in JPG or WebP never load.** `lib/scan.ts:89` vs `app/api/media/route.ts:14`
- **Scenario:** the scan accepts `thumbnail.jpg/.jpeg/.webp`, but `/api/media` only allows `.mp4` and `.png`. The `<video poster>` request then gets a 400, and the longform preview shows no poster.
- **Fix:** allow those extensions in the media route with the right content type, or match only `thumbnail.png` in the scan.

**M7. e2e fixture hygiene.** `fixtures/e2e/e2e.config.json`, `fixtures/e2e/template/Season 1/Ep02 - Throwaway/throwaway.mp4`, `scripts/e2e-reset.ts:64-70`
- **Real data in the e2e config:**
  - The e2e config also lists the three real niches. An e2e session therefore exposes real Delete, Render and toggle controls; that is how 16 real flags got written during Task 9.
  - `e2e-reset` rewrites the real `status.json`, though only when fixture keys exist.
- **`throwaway.mp4` is a 1.1 MB WAV file renamed to `.mp4`,** a duplicate of `noise.wav`. That adds about 2.3 MB of binaries to a public repo.
- **Fix:**
  - Keep only `fixture-niche` in `e2e.config.json`. If the real niches are needed for a spot check, use a separate config.
  - Generate a tiny real MP4, or create the throwaway file in `e2e-reset`.

## Deferred-minor triage

None has to be fixed before the user relies on the tool. Three items need a check on the Windows PC, which code review cannot replace. They are listed first.

**Verify on the PC before relying on Windows (no code change unless the check fails):**
- **Task 6:** the Windows identity path is untested on real hardware. This is the PowerShell `StartTime` vs `ownStartTime` comparison with 2 s tolerance, and the `tasklist` fallback. On the PC:
  1. Queue a render.
  2. Sleep the PC for more than 60 s, then wake it.
  3. Confirm the panel recovers to running, not stale.
  4. Kill the worker in Task Manager.
  5. Confirm Paused/Remove appears, and that Remove clears it.
- **Task 7:** Windows open/explorer. Click Folder on an episode, ideally one whose title has a comma or apostrophe.
- **Not in the ledger, same category:** trash on Windows. Delete one throwaway file and confirm it lands in the Recycle Bin (see "Declined to judge" for why).

**Worth fixing alongside M1, but optional:**
- **Task 6 M6:** a failed Windows queue write ends the worker. It recovers with Resume. Fix it with M1, since both are Windows file-lock retries.
- **Task 7 M2:** deleting a folder whose re-render is waiting in the queue later shows a confusing failed render ("Delivered folder missing"). Fix: two lines in `trashEpisode` to `removeQueued` after a successful folder trash.

**Can stay deferred (cosmetic, unreachable from the UI, or already handled elsewhere):**

*Task 1*
- **`toRel`/`toAbs` accept outside or absolute input:** every caller checks `isInside`.
- **`CREATOR_ROOT` is not resolved:** the server and the spawned worker share the dashboard cwd, so a relative value still resolves the same way.

*Task 2*
- **`parseEpisodeId` accepts non-canonical ids:** API inputs pass through `validateId`.
- **`Title:` followed by a blank line parses as not ok:** the card shows the raw copy.
- **A missing Description:** the UI handles it ("No YouTube description…").
- **Test gaps:** none affects behavior.

*Task 3*
- **Non-ENOENT read errors:** mapped to 500, with the error code.
- **Manifest paths lack a containment check:** `resolveJob` now confines every path to the project, `out/` or the content folder.
- **`compositionExists` is not cached; the probe limiter can briefly exceed 4; a missing ffprobe is re-spawned per video:** all are performance only.
- **`readStatus` returns a null-prototype object:** every caller uses `hasOwnProperty.call`.

*Task 4*
- **Orphaned `out/ep01-onions-v1.mp4`:** a harmless build artifact.
- **The `package.json` cross-check skips longform:** a lint gap only.

*Task 5*
- **Mastering reports `attempts:0` after an outer throw:** cosmetic.

*Task 6*
- **M2 (`follow` can report an old result):** `deliver.ts` now filters by `startedAt >= enqueuedAt - 1 s`.
- **M7 (preview/raw paths only confined to the project):** superseded, because `resolveJob` requires an `.mp4` inside `out/`.
- **M8 (`ensureWorker` untested):** it is tested now.
- **Takeover in the after-wake window with a clock change:** fenced by the lock token; it can only lose progress.
- **Sync identity probes can block the server:** Windows only, when a stale lock's pid has been reused; cached for 30 s.
- **The cached match can outlive a dead worker by up to 30 s:** `alive(pid)` short-circuits first.
- **The `.break` marker can be cleared twice:** benign.

*Task 7*
- **M1 (multi-range requests get 416):** browsers send single ranges.
- **M3 (a cancel that races into delivering returns ok):** the pipeline records a warning.
- **M4 (a manifest fallback could trash a season folder):** not reachable from the UI. Delete appears only on delivered cards, and those always have a scanned folder.
- **M5 (TOCTOU between realpath and read):** single user, local.
- **M6 (test hygiene), M7 (body buffered before the size check), M8 (`AGENTS.md` regenerated):** `AGENTS.md` is already gitignored.
- **The three fix-1 re-review minors:** cosmetic.

*Task 8*
- **M7 (toggles stay enabled when `status.json` is corrupt):** the server refuses with 409, and the UI rolls back with a banner. Nothing is written.

*Task 9*
- **LUFS meta disappears after a cancelled re-render:** per-machine, cosmetic.
- **The progress count ends at 179/180:** cosmetic.

## Declined to judge

- **The mastering recipe.** The pass-2 "dynamic" result retargets to −13.0 while acceptance tops out at −13.5. This predates the dashboard and comes from the established Still Unsolved recipe. The ledger already flags it for the user; I agree it should be raised with them, not changed here.
- **Deleting an episode removes its status.json entry.** The spec requires this ("Deleting an episode also removes its entry from status.json"). Only the dialog wording is reported, as M5.
- **The Windows Recycle Bin on files too large for the bin, or on volumes with no bin** (network or some removable drives). `trash` runs sindresorhus/recycle-bin's `windows-trash.exe`. If it uses `FOF_ALLOWUNDO | FOF_NOCONFIRMATION`, Windows may delete such files permanently without asking. That would break "never permanently delete", for example on a 1.2 GB longform MP4 with a small bin. The pipeline's "still present after trash" check cannot tell recycled from deleted. I can't verify the binary's flags from here, so this goes on the PC checklist above.
- **A kill -9 or power loss between the two renames of the swap.** That would leave `<name>.old-<stamp>.mp4` plus `<name>.partial` and no `<name>.mp4`. The window is two renames (wider on Windows if a rename retries). The library still shows the `.old` MP4 as the episode's video, and the next run warns about leftovers. Nothing is lost, and only a journaled swap would close this.
- **Remove right after waking, on Windows only, when the identity probe returns "unknown".** In that case `removeOrphaned` could drop a live worker's running item before its heartbeat refreshes (at most 5 s). The worker would still finish or cancel cleanly. On macOS, `ps` identity returns "match", so it doesn't happen. This depends on the unverified Windows identity path above.
- **Odd folder names.** On macOS, `open` would launch a folder named `*.app`; Windows `explorer` handles commas in paths poorly. No real folder has either, and Node quotes paths with spaces, which every episode path has.
- **Trust in manifests and `creator.config.ts`.** These are treated as trusted, repo-controlled inputs, as the earlier task reviews ruled. Containment checks exist anyway.
- **`npm run deliver` ignores the spawn grace window.** If a dashboard-spawned worker is still booting, the terminal run may start its own worker. The lock decides which one runs and the other exits, so this is harmless.
- **Status files that `removeOrphaned` leaves in an active state.** They fade as "stale" after 10 minutes and do not affect the card. That looks intended.
- **Performance at much larger library sizes, visual design and accessibility polish.** These were covered by the Task 8 review and are outside this review's risk focus.
- **Production hosting (`next build`/`next start`).** The intended runtime is `npm run dev` on 127.0.0.1:3333, and the Host allowlist is tied to port 3333 by design (ruling 13).
- **The Node version, tsx resolution and ffmpeg PATH resolution on the PC.** These can only be confirmed by running there.

## Verdict

**Ready.** There are no Critical or Important findings. The seven Minor findings are worth a small follow-up, M1 and M2 first, but none blocks use on macOS. Before relying on it on Windows, run the three checks in the PC checklist under the triage.
