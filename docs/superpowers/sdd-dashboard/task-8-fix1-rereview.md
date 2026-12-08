# Task 8 fix round 1: scoped re-review

Reviewed: the original review, `task-8-fix1.diff`, the "Fix round 1" notes, and the current `lib/librarySync.ts`, `components/hooks.ts`, `app/page.tsx`, `components/RenderQueuePanel.tsx`, `test/librarySync.test.ts`.
Re-ran (read-only): `npx vitest run` (19 files, 234 tests passed) and `npx tsc --noEmit` (clean). Nothing was modified.

## Verdict: Approved, no Critical, no Important. 3 Minor new findings.

## I1: Fixed

The two required parts are both present.
- **Generation counter.** `mutate()` bumps `generation` before `apply` (`librarySync.ts:61`). `loadOnce()` captures `started` before the await and compares it with `!==` after (`:44,46`). The comparison is correct. A GET that began before any later mutation is discarded.
- **Refresh after every settle.** `void this.refresh()` runs after the POST settles (`:72`), on both success and failure. On failure, `rollback` runs first (`:70`). `api()` never throws, and a thrown `send` is caught and turned into a status-0 result (`:65-69`). So the follow-up runs after errors too.
- **Coalescing.** A refresh requested while a GET is in flight sets `again`, and the `do/while` loop runs one more GET (`:27-41`). A discarded GET therefore always has a follow-up behind it. It is either a mutation-triggered refresh (pending case) or the `again` rerun (generation case).
- **Permanent staleness from the pending rule.** Not possible unless a POST never settles (see N2). `pending` is decremented on every normal path, and the refresh after it runs with `pending` back at 0.
- **Unmount.** There are no timers or listeners in `LibrarySync`. After unmount, an in-flight GET only calls a state setter, which is a no-op in React 18/19. `useState(() => new LibrarySync(...))` is safe under StrictMode, and the double effect run coalesces into one request. No cleanup is needed, so this is handled.
- **All library-affecting mutations go through `mutate`** (toggle, render, cancel and remove, trash). `setLibrary` is no longer exposed (`hooks.ts:48`).

## The new test: Fixed (reproduces I1)

`test/librarySync.test.ts` test 1 follows the I1 sequence step by step:
1. A GET starts.
2. The toggle applies optimistically and the POST starts.
3. The stale GET resolves with `youtube:false`. The test asserts it was discarded and the state is still `true`.
4. The POST resolves. The test asserts a second GET fired and that its result is applied.

Test 2 covers the failure path (rollback, then re-read). Test 3 covers the pending rule. Test 4 covers coalescing and keeping the last data on error. The implementer's claim that disabling the discard line fails tests 1 and 3 is plausible from reading the code.

Gaps are minor (see N1): no test for the generation-only discard (mutation fully settled before the old GET resolves), and none for the settle window.

## Minors

| Item | Status | Note |
|---|---|---|
| M1 trash list | Fixed | The dialog reads the episode live by id with a fallback to the snapshot (`page.tsx:320`). The extra "whole folder ... hidden files and subfolders" line shows only for whole-episode trash (`:339`). |
| M2 card pill | Fixed | See N3 for a label nit. `Paused · waiting for Resume` and a red `Render stopped` replace `Rendering 0%`. |
| M3 paused polling | Fixed | `pollInterval` returns 5000 when paused and nothing is live. Resume calls `refreshRenders`, which reschedules (`page.tsx:218-225`, `hooks.ts:80-81`). Test added. |
| M4 Remove on leftovers | Fixed | `inQueue` is set on every queue-derived row. The new button (`RenderQueuePanel.tsx:108-112`) is mutually exclusive with the existing `isQueued` Remove and the Cancel button, so there are no duplicates. |
| M5 TextViewer focus trap | Fixed | The handler matches `ConfirmDialog`'s. It is skipped while `suspended`, and it recovers focus that sits outside the box. |
| M6 load error UX | Fixed | The header reads "Couldn't load the library." and the banner shows a labelled Retry (`Banners.tsx`). `dismiss('lib-error')` calls `refreshLib()` (`page.tsx:257-259`). There is still no automatic retry, which the review allowed as an alternative. |
| M7 | Deferred, as agreed | |
| M8 tab roles | Fixed | `role="group"` plus `aria-pressed` on both the season tabs and the viewer tabs. CSS keys on `.tab`, not on the role, and no role-based selectors or tests are left. |
| M9 clock | Fixed | `useNow(active, tick)` ticks only while a queue item is running. Otherwise it refreshes on each poll (at most every 5 s). This is fine for the elapsed time and the 10-minute fade. Hook order is unchanged. |

## Trash confirmation: Fixed (no regression)

- The only caller of `/api/trash` with `confirm: true` is `confirmTrash` (`page.tsx:223`), and its only caller is the `ConfirmDialog` `onConfirm`. Both the episode-level and per-file triggers (`onTrash`, `onTrashFile`) only open the dialog. It cannot be bypassed.
- The title still names the item, and the list names the files and folder. Focus handling and the in-dialog error display are untouched.
- A 500 that still moved the folder is now covered by the automatic refresh after `mutate`. The dialog stays open with the error and falls back to the snapshot if the episode is gone.

## New findings

**N1 (Minor). A GET that started while a mutation was pending but resolves after it settles is applied.** `lib/librarySync.ts:44-46`.
- Sequence: the GET starts during the POST, so `started` equals `generation`. The POST settles and `pending` drops to 0. The old GET then resolves and passes both checks.
- It applies a pre-write snapshot. The optimistic value flickers back until the already-queued `again` run corrects it.
- If that second GET fails, the stale value stays with an error banner until Retry.
- Fix: also `this.generation++` when a mutation settles (next to `pending--`), and add a test for it.

**N2 (Minor). A POST that never settles blocks library updates indefinitely.** `lib/clientApi.ts` (the fetch has no timeout) with `librarySync.ts:62,71`.
- While `pending > 0`, every GET is discarded, so the UI would stay stale until reload.
- `pending--` is also not in a `finally`, so a throwing `rollback` or `set` would leave it stuck.
- The risk is low: a local server, and the browser fetch errors on a dead server.
- Fix: wrap the settle in `try/finally`. Optionally add an `AbortSignal.timeout` to mutation POSTs.

**N3 (Minor). The card button reads "Paused" for a stale (stopped) job.** `components/EpisodeCard.tsx` (the `stalled ? 'Paused' ...` labels, about lines 143 and 153).
- The pill says "Render stopped" but the button says "Paused". For a stale status with no queue item, the button can also be enabled while it reads "Paused".
- Fix: use `stalled === 'stale' ? 'Stopped'` (or leave the normal label), and keep the disabled state consistent with it.
