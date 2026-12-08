# Task 6 review: status files, queue, pipeline, worker, `npm run deliver`

**Reviewer verdict**

- Spec compliance: ✅. Every interface, phase, script and named test in the brief is present. All five binding requirements are met on paper: signal handlers, slugs and paths, `Object.hasOwn` on `status.json`, delivery safety, and temp fixtures only. The findings below are about behaviour, not missing pieces.
- Quality: **Changes needed.** One Critical, three Important and eight Minor findings.

**How I checked**

- I read the brief, global.md, spec calls 6–10, the report and the review package, plus the real files in `lib/render/` and `scripts/`.
- `npx vitest run` on the four Task 6 test files: 56/56 pass.
- **I ran two real end-to-end tests against throwaway copies of `fixtures/repo`** (`CREATOR_ROOT` under the scratchpad). A stub `remotion-cli.js` printed progress lines and started a `sleep 777` grandchild. No real content folder was touched and nothing was rendered.
  - A harness started `npm run deliver` in its own session, then sent SIGINT to the whole process group, the way a terminal Ctrl-C does.
  - A separate harness showed that **one Ctrl-C on `npm run deliver` reaches the deliver process twice, about 33 ms apart** (`SIGINT 1 …825`, `SIGINT 2 …858`). npm forwards the signal to its child, so tsx gets it twice and relays the second copy.

The order of operations in the deliver phase is right: copy to `.partial`, trash the old file, then rename. Copying first means a failed copy never touches the old file. What remains wrong is the error and interruption handling around that swap (C1, I3).

---

## Critical

### C1. Ctrl-C on `npm run deliver` always takes the "second signal" path, which skips the cancel protocol and can stop the deliver swap halfway

- **Files:** `lib/render/worker.ts:115-121` (second-signal branch) and `scripts/deliver.ts:123-125` (follow-mode `onSig`).
- **Cause:** `onSignal` treats any signal after the first as "kill again and leave at once": `await killChildren(); exit(1)`. Under `npm run deliver`, one Ctrl-C produces two SIGINTs 33 ms apart. The terminal sends one to the process group, and npm's signal forwarding makes tsx relay a second one, because the child already acknowledged the first. I verified this with a real process tree.
- **What I saw with the real stack** (`npm run deliver -- still-unsolved/s1/01 --overwrite` during the stub render, then Ctrl-C):
  - The exit code was **1**, not 130. npm printed "Lifecycle script failed".
  - `queue.json` still held the item as `state: "running", cancelRequested: true`. The first handler never reached `finishItem`.
  - `worker.lock` was left behind with the dead pid.
  - The `cancelled` status was written only because the stub died quickly enough for the pipeline to record it before `exit(1)`. With a slow Chrome teardown, it races the exit.
  - The child tree was killed, so nothing was orphaned. That part works.
  - **Result in the UI:** `rendersView.paused` is true (one item, no live worker), so the panel shows a paused queue for a job the user just cancelled.
- **Worst case: Ctrl-C during the `delivering` phase.**
  1. The user sees `[deliver] copying into the delivered folder…` and presses Ctrl-C.
  2. The first handler waits for the pipeline, as designed, because there is no cancel point once the swap starts.
  3. 33 ms later the second SIGINT arrives. `children` is empty, because `copyFile` and `trash` are not tracked children, so `exit(1)` runs at once. What is left depends on where the swap was:
     - **During `copyFile`:** a multi-hundred-MB `Ep07 - ….mp4.partial` stays in the delivered folder, which is a write outside the allowed set. The old MP4 is still in place.
     - **During or just after `deps.trash`:** the `trash` package's helper binary is a separate process. It finishes and moves the old MP4 to the Trash, but the rename never runs. The delivered folder ends up with **no MP4, only a `.partial`**. The user has to restore from the Trash or rename the partial by hand. This breaks the "delivered file untouched or intact" requirement.
- **Follow mode:** `deliver.ts:124`, `if (cancelling) process.exit(1)`, fires on the duplicate SIGINT 33 ms after `requestCancel` starts.
  - In my run, the queue write won the race and the UI worker cancelled.
  - If the write loses (for example, `queue.lock` is contended by the UI), Ctrl-C prints "cancelling…", exits 1 and **does not cancel**. The render keeps going, and the user thinks it stopped.
  - If `exit` lands while `requestCancel` holds `queue.lock`, the lock dir is left behind. Every queue operation then blocks for 10 s, and M1 applies.
- **Why the tests miss it:** each test delivers exactly one signal, and the report's manual check sent SIGINT to the deliver pid with `kill`, not to the process group.
- **Fix direction:**
  - Ignore repeat signals that arrive within about 1–2 s of the first, or require a second signal from the user before forcing.
  - Never force-exit while `step === 'deliver'`. Let the swap finish.
  - Make the swap recoverable: on the next run, a `.partial` with no delivered MP4 should be finished or reported, not ignored.
  - Add a test that sends two signals 30 ms apart.

## Important

### I1. Lost wake-up: an item queued while the worker is shutting down is stranded, and `npm run deliver` then follows it forever

- **Files:** `lib/render/worker.ts:177-207`, `lib/render/worker.ts:212-213` (`ensureWorker`) and `scripts/deliver.ts:92-100`, `:110-112`.
- **Cause:** `claimNext` returns null under the queue lock, but the worker releases `worker.lock` later, outside that lock (`finally` → `releaseWorkerLock`). During that gap `workerAlive()` is still true.
- **Scenario:**
  1. The worker finishes episode A. `claimNext` returns null.
  2. The user clicks Render on episode B. `enqueue` writes B, `ensureWorker` sees `workerAlive` is true, and starts nothing.
  3. The worker removes its lock and exits.
  4. B sits in the queue as "paused" until someone presses Resume.
- **The same race from the terminal:** `deliver.ts` sees the worker alive, prints "a worker is running, following its progress", and enters `follow()`. `follow()` returns only when the item has left the queue. B never leaves, so **`npm run deliver` hangs forever** with no output.
- **The same hang happens whenever the worker dies with the item still queued** (crash, `kill -9`, the C1 exit). Line 97 checks `!workerAlive` only after `!inQueue`.
- **Fix direction:**
  - Release `worker.lock` inside the same `withQueueLock` critical section that saw the queue empty. Equivalently, re-check the queue after releasing and loop if it is non-empty.
  - In `follow()`, stop (or call `ensureWorker`/`runWorker`) when `!workerAlive` regardless of queue membership.

### I2. No fencing after a `worker.lock` takeover: two workers can process the queue at once, including the same id

- **Files:** `lib/render/worker.ts:47-62` (takeover), `:85-88` (heartbeat stops writing when ownership is lost but the worker keeps going), `:175` (`resetRunning`), `:177-198` (loop never re-checks ownership).
- **Cause:** "Alive" is judged from wall-clock `updatedAt`, which must be under 60 s old. When a live worker's lock looks stale, a second worker deletes it and takes over. The new worker's `resetRunning` turns the in-flight `running` item back into `queued` and claims it. The old worker never learns this:
  - its heartbeat just stops writing (line 86);
  - it finishes its pipeline, calls `finishItem` (removing the item the new worker is running), and goes back to `claimNext`.
- **Realistic triggers:**
  - **Laptop sleep during a long longform render.** On wake, wall time has jumped by hours, but Node's monotonic interval timer can take up to 5 s to fire the heartbeat. During that window the panel shows paused/stale with a Resume button, and clicking it, or running `npm run deliver`, starts a second worker that wins the takeover.
  - **An NTP step forward of more than 60 s.**
  - **Heartbeat write failures for 60 s or more,** for example a disk filling up during a render. They are swallowed at `worker.ts:87`.
- **Consequence:**
  - Two Remotion or ffmpeg processes write the same `out/*.mp4`, `-final.mp4` and `.partial`.
  - Both run the deliver swap on the same path, and both call `trash`.
  - The second `trash` can send the first worker's freshly delivered MP4 to the Trash.
  - Two ledger lines can be written.
  This breaks "one worker at a time", "exactly one ledger line" and "the delivered file is never deleted outright".
- **Fix direction:**
  - Before each `claimNext`, and before the deliver swap, check that `worker.lock` still names this pid (and a per-run token). If not, abort without touching the delivered folder.
  - Let the takeover also require `!isAlive(pid)`, not just an old `updatedAt`, so a live worker is never displaced.

### I3. A rename failure after the trash step deletes the only new copy, leaving the delivered folder empty

- **File:** `lib/render/pipeline.ts:198-203`.
- **Cause:** If `deps.trash` succeeds and `fs.rename(partial, deliveredAbs)` then throws, the `catch` runs `fs.rm(partial)`. The old MP4 is in the Trash, the new one is deleted, and the folder has no MP4. Only `out/…-final.mp4` survives. The status says "Delivery failed", with nothing about the old file being in the Trash.
- **Scenario:** on Windows, antivirus or the Search indexer often holds a freshly written 900 MB file open, and `MoveFileEx` fails with `EPERM`/`EBUSY`. `writeJsonAtomic` retries those codes, but this rename does not. On macOS the same can happen on a network or cloud-synced volume.
- **Fix direction:**
  - Once the trash has succeeded, never remove the partial. Retry the rename with backoff, as `writeJsonAtomic` does. If it still fails, keep the `.partial` and fail with a message naming both the partial and the Trash.
  - A sturdier order:
    1. Rename the old file to `<name>.mp4.old` in the same folder (atomic, reversible).
    2. Rename `.partial` to the final name.
    3. Trash `.old`.
    4. On failure at step 2, rename `.old` back.

    The old file then never leaves the folder until the new one is in place, and it still goes to the Trash, never deleted outright.

## Minor

- **M1. Breaking a stale `queue.lock` can let two holders in.**
  - Where: `lib/render/queue.ts:43-47` and `:59`.
  - Cause: Waiters poll every 50 ms, so after a crash leaves `queue.lock/` behind, two waiters cross the 10 s mark within one tick. A sees it stale, removes it and creates a fresh one. B saw it stale too, removes **A's fresh lock** and creates its own. Both now run their read-modify-write, and the last `queue.json` write wins, so an enqueue or a `cancelRequested` flag is lost. The `finally` `rm` also removes whatever lock is there, even one taken by someone else.
  - Fix: break by renaming the dir to a unique name (only one renamer wins), or write an owner token into the dir and check it before removing.
  - The report calls this unlikely, but C1's `exit(1)` while `requestCancel` holds the lock is one way to leave a stale lock.
- **M2. Follow mode can report an old result.**
  - Where: `scripts/deliver.ts:96` (and `:114-116`).
  - Cause: If the item leaves the queue without running (the UI's `removeQueued`, or a cancel before `claimNext` drops it), `follow()` returns the status file from the **previous** run. If that run was `done`, deliver exits 0 and the user believes the job succeeded.
  - Fix: only accept a terminal status whose `startedAt` is at or after this enqueue.
- **M3. A stale raw file can be mastered.**
  - Where: `lib/render/pipeline.ts:162`.
  - Cause: The only post-render check is that `rawOutput` exists. If the CLI exits 0 without writing it, the previous run's raw is mastered and delivered.
  - Fix: remove the old raw before rendering, or require its mtime to be at or after the job start.
- **M4. A UI cancel during `delivering` is silently ignored.**
  - Where: `lib/render/pipeline.ts:190-217`.
  - Cause: The job ends `done` while the queue still says `cancelRequested`. Not cancelling is correct by design, but the status should carry a warning such as "cancel arrived after delivery began" so the panel doesn't contradict the user.
- **M5. The 10 s grace in `onSignal` can exit mid-copy.**
  - Where: `lib/render/worker.ts:136-157`.
  - Cause: Even with a single signal, a copy that takes more than 10 s (an external or network drive) makes the handler force `cancelled` and `exit()`, leaving a `.partial` in the delivered folder.
  - Fix: skip the grace timeout when the current step is `deliver`.
- **M6. Windows: a failed queue write ends the worker, and the item reads as paused.**
  - Where: `lib/render/status.ts:60-72`, and `claimNext`/`finishItem` in `worker.ts:178,197`.
  - Cause: `rendersView` reads `queue.json` outside the lock, so on Windows a polling UI can hold it open while the worker renames over it. Three retries over about 150 ms may not be enough. If `claimNext` or `finishItem` throws, the worker loop ends (after `finally` releases the lock) and the item reads as paused.
  - Fix: catch and retry around queue writes in the loop.
- **M7. Preview and raw paths are only confined to the project.**
  - Where: `lib/render/pipeline.ts:65-68`.
  - Cause: `rawOutput` and `previewOutput` must sit inside the project, not inside `out/`. A mistyped manifest entry (`"previewOutput": "src/Root.tsx"`) would let ffmpeg overwrite project source. Global constraints limit pipeline writes to "a project's `out/`".
  - Fix: confine both to `<project>/out/`.
- **M8. `ensureWorker` is untested, and TDD order was not followed.**
  - `ensureWorker` has no test, not even one with an injected `spawn`.
  - The Step 2 "FAIL" run was never observed (report, Deviation 6).
  - Process only. The tests are good.

## Deviations the implementer reported

| Deviation | Ruling |
|---|---|
| `RenderOverlay.state` made optional | **Accept.** A done-only overlay entry, carrying loudness and not queued, needs it. `library.ts:110` passes `ov?.state` and `deriveStatus` already handles `undefined`. |
| Extra optional params (`requestCancel` deps, `workerAlive(alive, now)`, `runWorker` `kill/exit/signals/signalGraceMs/heartbeatMs`, writer `current()`) | **Accept.** Brief signatures still work as written, and the params exist only to make signal and cancel behaviour testable. |
| `resolveJob` exported and reused by `deliver.ts` | **Accept. This is an improvement.** The CLI and the pipeline can't disagree, and it adds path-escape checks the brief didn't ask for. |
| Preview failure fails the job before delivery | **Accept.** The brief orders preview before deliver, and spec call 7 lists the preview among the pipeline's outputs. Failing closed is the conservative choice. The mastered `-final.mp4` remains in `out/`. |
| Missing ledger file gives a warning instead of creating it | **Accept. This is correct.** Creating a file would go beyond "one appended ledger line", and the delivery has already succeeded by then. |
| `deliver.ts` exit 2 for a missing delivered folder | **Accept.** It matches Ruling 10 and avoids queueing a job that is bound to fail. |

## Checks that passed

- **Spawning:**
  - No shell anywhere: `spawn`/`execFile` with argv arrays only, and Remotion run via `process.execPath <cli.js>`.
  - The id is checked by the `parseEpisodeId` regex before any path is built.
  - `deliveredFile` is checked to be a plain `.mp4` basename.
- **killTree:**
  - On POSIX it signals the process group plus a ps-derived descendant walk, with SIGKILL for survivors and a guard against pids ≤ 1.
  - On Windows it runs `taskkill /T /F`.
  - The real-process test left no orphans: `sleep 777` was gone after both runs.
- **Restart:**
  - A dead pid, or an `updatedAt` more than 60 s old, gives `stale`. Both are required for "alive", so pid reuse after a reboot is handled.
  - `resetRunning` drops cancelled leftovers and re-queues the others, in place.
  - Nothing starts on boot.
- **`status.json`:** `deliver.ts:71` uses `Object.hasOwn`, and there is no `.hasOwnProperty` call on the null-prototype object (`statusStore.ts` uses `Object.prototype.hasOwnProperty.call`, which is fine).
- **Delivered folder:** it is never created; the job fails before render and again before the copy.
- **Trash:** the old MP4 only ever goes to `trash`, with `glob:false`. A failed trash, or a file still present afterwards, leaves the old file intact and removes the partial. The tests pin this byte-for-byte.
- **Ledger:** exactly one line, written only when `ledger` is set, with the leading-newline rule implemented.
- **Paths:** the slugs and paths match `got-everything-covered/*` and `output/Got Everything Covered/...`.
- **Tests:** they use `mkdtemp` copies of `fixtures/repo` and a stub CLI that throws if it is ever executed. No test calls the real `trash`.
