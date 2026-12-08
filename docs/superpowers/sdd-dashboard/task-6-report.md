# Task 6 report: status files, queue, pipeline, worker, `npm run deliver`

**Status:** DONE. Full suite: 16 files, 160 tests passing. `tsc --noEmit` is clean.

## What I built

- **Render status files.** These are throttled, atomic and heartbeated per-id JSON files, nested by id (`.render-status/still-unsolved/s1/07.json`). The module also provides:
  - a recursive reader;
  - `effectiveState`, which marks stale on a dead pid, an invalid pid or `updatedAt` older than 60 s;
  - `estimateRemainingMs`.
- **The file-backed queue.** `queue.json` is guarded by a `mkdir` lock (`queue.lock/`). The lock retries every 50 ms, gives up after 5 s and treats a lock older than 10 s as stale. Operations:
  - `enqueue`, `removeQueued`, `requestCancel`, `claimNext`, `finishItem`, `resetRunning`;
  - `workerAlive`, `rendersView`, `renderOverlay`.
- **The pipeline,** in this order:
  1. Pre-check.
  2. Render with the project's Remotion CLI, with progress taken from `Rendered N/T` / `Encoded N/T`.
  3. `probeFrames` and `masterEpisode`, writing to `<raw>-final.mp4`.
  4. Preview.
  5. Deliver: copy to `.partial`, trash the old MP4 if replacing, rename into place.
  6. Append one ledger line, then mark `done` with loudness.
- **The worker.** It holds a single-instance `worker.lock` with a 5 s heartbeat. It handles signal-safe cancel and a cancel poll, and `ensureWorker` starts it detached.
- **The scripts.** `scripts/deliver.ts` runs the worker in the foreground, or follows a running one. `scripts/worker.ts` is the detached entry point.
- **`buildLibrary`** now defaults `deps.renders` to `await renderOverlay(ctx.root)`. A read failure becomes a warning.

## Files

Created:
- `/Users/chinoyoung/Code/creator/dashboard/lib/render/status.ts`
- `/Users/chinoyoung/Code/creator/dashboard/lib/render/queue.ts`
- `/Users/chinoyoung/Code/creator/dashboard/lib/render/pipeline.ts`
- `/Users/chinoyoung/Code/creator/dashboard/lib/render/worker.ts`
- `/Users/chinoyoung/Code/creator/dashboard/scripts/deliver.ts`
- `/Users/chinoyoung/Code/creator/dashboard/scripts/worker.ts`
- `/Users/chinoyoung/Code/creator/dashboard/test/renderStatus.test.ts`
- `/Users/chinoyoung/Code/creator/dashboard/test/queue.test.ts`
- `/Users/chinoyoung/Code/creator/dashboard/test/pipeline.test.ts`
- `/Users/chinoyoung/Code/creator/dashboard/test/worker.test.ts`
- `/Users/chinoyoung/Code/creator/dashboard/test/helpers/renderFixture.ts`. This builds a temp fixture root with a stub CLI file that is never executed, plus a fake Runner and a folder snapshot helper.

Modified:
- `/Users/chinoyoung/Code/creator/dashboard/lib/library.ts`: overlay default.
- `/Users/chinoyoung/Code/creator/dashboard/lib/types.ts`: `RenderOverlay.state` is now optional (see Deviations).
- `/Users/chinoyoung/Code/creator/dashboard/test/library.test.ts`: one new overlay-default test.

## Process model

### Queue file and lock

- **`queue.json`** is `{items:[{id, enqueuedAt, overwrite, state:'queued'|'running', cancelRequested?}]}`.
  - Every read-modify-write runs inside `withQueueLock`, and writes are atomic (temp file then rename).
  - Malformed, duplicate or non-canonical items are filtered out on read. A hand-broken file reads as empty, which is acceptable because the file is git-ignored and per-machine.
- **`enqueue`** is idempotent and returns `{position, already}`. A later confirmed `overwrite:true` upgrades a still-waiting item.

### Worker lifecycle

1. **Lock.** `runWorker` takes `worker.lock` `{pid, updatedAt}` with `flag:'wx'`, inside the queue lock, so two starters can't both win. If the existing lock is dead (dead pid, or older than 60 s), the worker takes it over. If the lock is alive, it logs and returns.
2. **Heartbeat.** The worker rewrites the lock every 5 s.
3. **Reset.** It runs `resetRunning`: leftover `running` items go back to `queued`, and items whose cancel was requested are dropped. Leftovers keep their place, so they run first.
4. **Loop.** It repeats `claimNext` → `runPipeline` → `finishItem` until the queue is empty, then releases the lock (only if it is still its own) and exits.
5. **`ensureWorker`** spawns `process.execPath --import tsx <dashboard>/scripts/worker.ts` with:
   - `cwd: dashboardDir()` and `detached: true`;
   - stdout and stderr appended to `.render-status/worker.log`;
   - env passed through, with `CREATOR_ROOT` set to `ctx.root`;
   - then `unref()`.
6. **`workerAlive`** means the lock exists, its pid is an integer above 1 and alive, and `updatedAt` is under 60 s old.

### Cancel

Cancel works three ways:

1. **`requestCancel`** sets `cancelRequested` under the lock. It then calls `killTree(status.childPid)`, but only when the status file is in an active state with a live worker pid. A dead worker's childPid may since have been reused by an unrelated process.
2. **The pipeline records every child it spawns** (Remotion, ffprobe and every ffmpeg) as `childPid`, and flushes it at once on spawn. `isCancelled()` is checked between phases. After a killed render, the cancelled check runs before the exit-code check, so the job ends `cancelled`, not `failed`.
3. **The worker also polls `isCancelled` every 1 s** and kills its tracked children. This catches a cancel that lands between a spawn and its status flush.
   - Waiting items whose cancel was requested are dropped by `claimNext`.
   - There is no cancel point after delivery starts. The copy → trash → rename swap always runs to completion.

### Signals (carried over from Task 5, M2)

- **Handlers.** `runWorker` installs SIGINT, SIGTERM and SIGHUP handlers, plus SIGBREAK on win32. It removes them when the queue drains. This covers both the detached worker and the in-process worker of `npm run deliver`.
- **On a signal, the handler:**
  1. flags the running item cancelled;
  2. `killTree`s every tracked child;
  3. waits up to 10 s for the pipeline to record `cancelled`, and forces a `cancelled` status file itself if it doesn't;
  4. removes the item from the queue, so the other items stay queued and show as paused;
  5. releases `worker.lock`;
  6. exits with 128+n (130 for SIGINT).
- **A second signal** kills again and exits 1 immediately.
- **In follow mode,** `deliver.ts` maps Ctrl-C to `requestCancel(id)` and keeps following until a terminal state.

### Paused after restart

- `rendersView.paused` is `queue.items.length > 0 && !workerAlive`.
- After a crash, reboot or dev-server restart:
  - the status file's dead pid or old heartbeat makes it read as `stale`;
  - the queue item stays put, so the queue shows as paused.
- Nothing auto-starts. Resume or `npm run deliver` calls the worker, which resets leftovers and runs them first.

### Delivery safety

- **Paths are checked before anything runs.** `resolveJob` refuses:
  - `rawOutput`, `previewOutput` or `ledger` outside the project;
  - `deliveredFolder` outside the niche's content folder;
  - a `deliveredFile` that isn't a plain `.mp4` basename (the default is `<folder name>.mp4`).
- **Never created.** The delivered folder is never created; a missing folder fails before render with `Delivered folder missing: <rel>`. The folder is checked again right before the copy.
- **Trash only.** The old MP4 is only ever passed to `trash` (the real `trash` package by default, with `glob:false`). If the trash fails, or the file is still there afterwards, the `.partial` is removed and the old file is untouched.
- **Mastering.** It renames into `-final.mp4` only on pass, and delivery is gated on `ok`.
- **Ledger.** One line is appended, and only when the manifest has `ledger` and the file exists. A leading `\n` is added if the file lacks a trailing newline. A missing ledger only adds a warning, because delivery has already succeeded by then.

### `npm run deliver -- <id> [--overwrite]`

- **Exit 2** when:
  - there is no id (usage);
  - the id is unknown (`unknown id: <id>`);
  - the id is not renderable;
  - the delivered folder is missing;
  - the delivered file exists without `--overwrite` (the message says whether it is marked uploaded to YouTube or Facebook; `status.json` is read via `Object.hasOwn`).
- **Otherwise it enqueues the id.**
  - With no live worker, it runs `runWorker` in the foreground and prints `[render] N/T P% · m:ss left`, `[encode] …`, then `done — X LUFS, Y dBTP → <path>` or `failed: …`.
  - If a worker is alive, or one grabs the lock first, it prints the queue position and follows the status file.
- **Exit codes:** 0 done, 1 failed or cancelled.

## Test output

```
npx vitest run test/renderStatus.test.ts test/queue.test.ts test/pipeline.test.ts test/worker.test.ts
 Tests  56 passed (56)
npx vitest run           (full suite)
 Test Files  16 passed (16)
      Tests  160 passed (160)
npx tsc --noEmit -p .    (clean)
```

Every named test from the brief is present.

Extra tests:
- **Status and queue:**
  - statusPath traversal rejection;
  - heartbeat;
  - corrupt pids count as stale;
  - readAllStatuses skips the reserved, half-written and misplaced files;
  - overwrite upgrade;
  - malformed ids;
  - a lock older than 10 s is taken over;
  - the lock is released when the function throws;
  - requestCancel kills only a live, active child;
  - the shape of rendersView and renderOverlay.
- **Pipeline:**
  - a failing trash leaves the folder byte-identical;
  - a manifest without a ledger writes no ledger;
  - manifest path escapes are refused;
  - unknown and non-renderable ids;
  - render failure reports the last 20 stderr lines;
  - a phone480 preview over 28 MB adds a warning.
- **Worker:**
  - two workers started together, and only one runs the jobs;
  - the lock is heartbeated;
  - a UI cancel is caught by the poll;
  - each signal (SIGINT, SIGTERM, SIGHUP) kills the injected fake child, marks the job cancelled, keeps the next item queued, releases the lock and exits with 128+n;
  - a hung child gets a forced `cancelled` status after the grace period;
  - handlers are removed when the queue drains.

Manual checks (Step 5 and beyond):
- **Against the real root, read-only:** `npm run deliver -- still-unsolved/s1/99` printed `unknown id: still-unsolved/s1/99` and exited 2. No `.render-status/` was created. Running with no id prints usage and exits 2.
- **Against throwaway temp copies of `fixtures/repo`** (`CREATOR_ROOT`), with a stub CLI file I wrote. No real render ran.
  - The already-delivered case, the missing-folder case and the non-renderable case each exited 2.
  - A stub that exits 3 gave `failed: Render failed (exit 3)` and exit 1, with the delivered folder unchanged.
  - With a stub that sleeps 60 s, SIGINT to `deliver` gave exit 130. The stub process was gone (checked with `pgrep`), the status was `cancelled` and the queue was empty.
  - `node --import tsx scripts/worker.ts` starts and exits 0 on an empty queue.

## Deviations

1. **`RenderOverlay.state` is now optional** in `lib/types.ts`. A `done`-only episode, with loudness but not in the queue, needs an overlay entry without a state. `deriveStatus` already treated an undefined overlay correctly.
2. **Some signatures gained optional extra parameters.** Every brief signature still works as written.
   - `requestCancel(root, id, deps?: {kill, alive})`.
   - `workerAlive(root, alive?, now?)`.
   - `runWorker` options `kill`, `exit`, `signals`, `signalGraceMs` and `heartbeatMs`. These let signal handling be tested with a fake child, exit and emitter.
   - `createStatusWriter` also returns `current()`.
3. **The pipeline also exports `resolveJob`.** `deliver.ts` reuses it for its pre-checks, so the CLI and the pipeline can't disagree.
4. **Other choices:**
   - `outputPath` is repo-relative, so no absolute paths reach the UI.
   - The `queued` state counts as active for staleness.
   - A preview encode failure fails the job before delivery.
   - A missing ledger file gives a warning rather than creating the file.
5. **`deliver.ts` adds an exit-2 refusal for a missing delivered folder,** so the episode is never queued just to fail.
6. **TDD order was not strict.** I wrote the modules before running the tests, so I never observed the Step 2 "Expected: FAIL" run. All tests now pass against the implementation.

## Self-review

- **Writes are limited.** The pipeline writes only to:
  - the project's `out/`, for raw, `-final`, the `.partial` mastering temp and the preview;
  - `.render-status/`;
  - `<deliveredFolder>/<file>.partial`, renamed to the final name;
  - the ledger append.
  The trash call receives only the resolved delivered MP4, which is checked to be inside the niche content folder.
- **No orphans on a terminal Ctrl-C.** This is verified with a real process against a stub, and in unit tests with injected fakes.
- **Stale and crash handling** match Review Focus 4: dead pid → stale, paused when there is no live worker, and leftover running items are reset and run first. The delivered file is untouched on every failure path; the byte-identical snapshot tests cover mastering failure, a failing trash and cancel.
- **Known limitations:**
  - **Stale-lock race.** Breaking a stale `queue.lock` can race if two processes see it as stale at the same instant. That needs a lock held longer than 10 s, which no code path does.
  - **Worker self-check.** The worker's heartbeat skips writing if the lock pid isn't its own, but it doesn't stop working. Two workers are already prevented at acquisition.
  - **ETA in the terminal.** The follow line's ETA grows while Remotion emits no new frame lines, which is cosmetic.
  - **`ensureWorker` has no unit test** because it spawns a real detached process. Its entry command was run manually; Task 7/9 exercise it.

---

## Fix round 1

**Results:**
- Touched test files (`pipeline`, `queue`, `worker`): all pass.
- Full suite: 16 files, **179 tests** passing (was 160).
- `tsc --noEmit`: clean.
- The `queue.test.ts` stale-lock concurrency test passed 5 out of 5 runs. It failed against the first M1 attempt, a rename-tombstone scheme that let 2 holders in, which is why breaking now serializes on a second lock (see M1).

| Finding | Fix | Covering test(s) |
|---|---|---|
| **C1** duplicate Ctrl-C skips cleanup | **Worker:** see "How the C1 fix works" below. Every cleanup step is in its own try/catch, so the item, the lock and the status are always finalized. **Follow mode in `deliver.ts`:** the same 1.5 s dedupe applies. A deliberate second Ctrl-C exits 130, but only after the `requestCancel` write has finished. | **`worker.test.ts`:** "one Ctrl-C relayed twice (two SIGINTs 30 ms apart) …" (SIGINTs 30 ms apart, slow kill), "a deliberate second signal … forces cleanup of a hung child", and "signals during delivery never interrupt the swap" (SIGINT, SIGINT +30 ms, SIGTERM after dedupe and grace). **Real process:** `npm run deliver` in its own session, SIGINT sent to the whole process group with `killpg`, as a terminal Ctrl-C does. Result: exit **130**, `sleep 777` grandchild gone, status `cancelled`, queue empty, no `worker.lock` left, delivered folder unchanged. |
| **I1** lost wake-up | `claimNext(root, {whenEmpty})` runs inside the queue-lock critical section that saw the queue empty. The worker removes `worker.lock` there, so an `enqueue` either lands before (and is claimed) or after (and `ensureWorker` sees no worker). The final release otherwise also runs under the queue lock. `deliver.ts` is now one loop, `followOrRun`: while the id is queued and no worker is alive (first start, or a worker that died with the item still queued), it runs the worker in-process; otherwise it follows. | `queue.test.ts`: "claimNext runs whenEmpty inside the queue lock, so an enqueue cannot slip in before it". **Real process:** `deliver` followed a fake live worker (a `sleep` pid in `worker.lock`). After that pid was killed it printed "no worker is running; running it here", ran the job and exited, instead of hanging. |
| **I2** no fencing after takeover | See "How the I2 fix works" below. A heartbeat that finds the lock is no longer ours kills our children at once. | `worker.test.ts`: "a worker whose lock is taken over stops: no swap, no finishItem, foreign lock untouched" and "a live holder with an hour-old heartbeat is never displaced". `queue.test.ts`: "lock liveness follows the pid, not the heartbeat (sleep / clock jumps)" (slept worker, deliver cmdline, unknown cmdline, reused pid, dead pid, earlier boot). `pipeline.test.ts`: "fencing: lost before the swap …" and "lost before rendering → nothing runs". |
| **I3** failed rename deletes the only new copy | New swap, `deliverSwap`: see "How the I3 swap works" below. The swap is checked again for lock ownership just before it starts. Leftover `.partial`/`.old` files from an interrupted delivery are reported as a warning on the next run. | `pipeline.test.ts` › "deliver swap failure points": copy fails, moving the old file aside fails, the final rename keeps failing (old restored, retried), a transient EBUSY is retried and succeeds, trash fails after the swap, and leftovers are reported. The happy-path test also pins the exact order: `copy→.partial`, `rename old→.old`, `rename .partial→final`, `trash .old`. |
| **M1** stale `queue.lock` break | Every lock dir holds an owner token, and release removes the dir only if the token is still its own. Breaking a stale lock serializes on a second mkdir lock, `queue.lock.break`, and re-checks staleness while holding it, so a waiter that saw the old lock as stale can never remove the fresh lock another waiter just took. A crashed breaker's marker expires after 10 s. | `queue.test.ts`: "breaking a stale lock lets exactly one waiter in at a time" (6 concurrent waiters on a 20 s-old lock, at most 1 active, no leftover dirs), "release never removes a lock that now belongs to someone else", and the existing stale-takeover test. |
| **M3** stale raw mastered | The raw output is removed (`rm --force`, inside the project's `out/`) before Remotion runs, so only this job's file can be probed and mastered. | `pipeline.test.ts`: "a stale raw file from an earlier run is never mastered" (the CLI exits 0 without output, giving `Render finished but out/ep01.mp4 is missing`, and ffprobe/ffmpeg are never called). |
| **M4** UI cancel during delivery dropped | After the swap and ledger, if a cancel was requested, the status gets the warning "Cancel arrived while finishing delivery, which cannot be cancelled; the episode was delivered". | `pipeline.test.ts`: "a cancel that arrives during delivery is reported, not dropped". |
| **M5** grace exits mid-copy | Covered by C1: the grace timeout and forced signals are ignored while `step === 'deliver'`. | "signals during delivery never interrupt the swap" (grace 20 ms, the gate held for more than 200 ms, no exit until the swap finishes). |
| **M2** (also done) follow reports an old result | `followOrRun` accepts only a status whose `startedAt` is at or after this enqueue. An item that left the queue without running prints "left the queue without running" and exits 1 (130 if Ctrl-C'd). | Covered by the follow-mode real-process run above. |
| **M7** (also done) | `rawOutput` and `previewOutput` must be `.mp4` files inside the project's `out/`. All 27 real manifest entries already comply. | `pipeline.test.ts`: "refuses manifest paths that escape …" (`previewOutput: src/Root.tsx`, `rawOutput: src/ep01.mp4`). |
| **M8** (also done) | `ensureWorker(ctx, {spawn?, dashboardDir?})` takes an injectable spawn. | `worker.test.ts` › "ensureWorker": checks the spawn args, the detached option, `CREATOR_ROOT` in the env, that `worker.log` is created, and that nothing is spawned when a worker is alive. |

### How the C1 fix works

- **Duplicates are collapsed.** Repeat signals within `signalDedupeMs` (1500 ms) of the first are ignored, because they are the same Ctrl-C relayed by npm and tsx.
- **A later signal only forces.** It stops waiting for the pipeline, but cleanup still runs.
- **Delivery is never interrupted.** While `step === 'deliver'` (reported by the pipeline through the new optional `PipelineDeps.onStep`), the handler waits for the swap to finish or roll back, whatever the grace timeout or repeat signals say.
- **Finalization always runs, in this order:**
  1. Status is set to `cancelled`, unless the pipeline already wrote a terminal state.
  2. `finishItem`.
  3. `worker.lock` is released under the queue lock.
  4. Handlers are uninstalled.
  5. Exit with the code of the *first* signal: 130 for SIGINT, 143 for SIGTERM, 129 for SIGHUP.

### How the I2 fix works

- **Owner token.** `worker.lock` now holds `{pid, token, bootTime, updatedAt}`, where `token` is unique per run.
- **The pipeline checks ownership** (new optional `PipelineDeps.owns`) before every phase checkpoint and again immediately before the deliver swap.
- **On loss, the pipeline:**
  - aborts with `lostLock: true`;
  - removes its `.partial`;
  - abandons its status writer, so it never overwrites the new owner's status file (new `writer.abandon()`);
  - leaves the delivered folder untouched.
- **The worker,** in turn, skips `finishItem` (the item belongs to the new owner now), leaves the foreign lock alone, and stops.
- **Liveness is decided by the pid, not the heartbeat** (`lockHolderAlive`):
  - a dead pid, or a pid from an earlier boot (`bootTime` differs by more than 5 min), is not alive;
  - a fresh heartbeat (under 60 s) is alive;
  - a stale heartbeat with a live pid is alive, unless `ps -o command=` shows the pid is now some other program (reuse after a crash);
  - a command line that can't be read (for example on Windows) counts as alive, so a live worker is never displaced.
- **Result:** sleep and clock jumps can't trigger a takeover, and `acquireWorkerLock` takes over only a lock whose holder fails this test.

### How the I3 swap works

1. Copy `final` to `<name>.partial`.
2. If replacing, rename the old file to `<name>.old` (or `.old-N` if that name is taken).
3. Rename `.partial` to `<name>`, retrying on EPERM, EBUSY and EACCES with a 50→1600 ms backoff over 6 attempts.
4. Trash `.old`.

On failure:
- at step 1, the partial is removed;
- at step 2 or 3, the old file is renamed back and the `.partial` is kept for inspection, and the error names the files;
- at step 4, the new file stays delivered, the `.old` is kept, and a warning says so.

The old MP4 never leaves the folder until the new one is in place, and it is never deleted outright.

### New deviations this round

- **`workerAlive` no longer means "pid alive AND heartbeat under 60 s"; it now means `lockHolderAlive`** (see I2). The reviewer asked for exactly this. Status files keep the brief's 60 s staleness rule for display.
- **New optional parameters and fields.** All brief signatures are unchanged.
  - `PipelineDeps.owns` and `PipelineDeps.onStep`.
  - `PipelineResult.lostLock`.
  - `claimNext(root, {whenEmpty})`.
  - `runWorker` option `signalDedupeMs`.
  - `ensureWorker(ctx, {spawn, dashboardDir})`.
  - `writer.abandon()`.
  - New exports from `queue.ts`: `lockHolderAlive`, `currentBootTime` and `WorkerLock`.
- **`deliver.ts` exit codes.** A job cancelled by the user's Ctrl-C exits 130 in follow mode too. In foreground mode the worker's handler exits 130. Failures still exit 1 and refusals 2.

### Not addressed

- **M6** (retries around queue writes on Windows) was not on the fix list and is left as is.
- **Known limitation:** a `queue.lock` holder that legitimately holds the lock for more than 10 s can still be broken. No code path holds it that long.

---

## Fix round 2

**Results:**
- Touched tests (`queue`, `worker`, `pipeline`): all pass. I ran `queue` and `worker` 3 times and they passed every time.
- `npm test`: 16 files, **191 tests** passing (was 179).
- `tsc --noEmit`: clean.
- **Real-process check, repeated after this round,** with the stub CLI on a temp copy and SIGINT sent to the whole process group via `killpg`:
  - exit 130 and no orphans;
  - status `cancelled`;
  - no `worker.lock` left;
  - the lock now carries `startTime`.

| Finding | Fix | Covering test(s) |
|---|---|---|
| **N1 (Important, Windows)** a reused pid blocks the queue forever | See "How the N1 fix works" below. | `queue.test.ts` › "lock liveness (pid + process identity, not the heartbeat)". Command output is injected for every case: (1) fresh heartbeat (no command run); (2) dead pid and earlier boot; (3) POSIX matching start time (a worker that slept an hour); (4) POSIX reused pid; (5) POSIX `ps` failure → not alive; (6) win32 matching StartTime, which also asserts the exact powershell argv; (7) win32 reused pid; (8) win32 powershell fails and tasklist shows `svchost.exe` → not alive, which also asserts the exact tasklist argv; (9) win32 both commands fail, or they only report `node.exe` → not alive; (10) win32 tolerance and no-tasks output. A **real `ps`** test confirms this process matches its own start time and that an hour-off start time is a mismatch. `worker.test.ts` covers "a live holder with an hour-old heartbeat is never displaced (identity still matches)" and "a stale lock whose pid now belongs to another process is taken over". |
| **N3 (Minor)** follow mode spins at 100% CPU | If the follower has asked to cancel and `removeQueued` fails (the item was left `running` by a worker that was killed), it no longer loops. It runs the worker here, and `resetRunning` drops cancelled running items. Every pass that runs the worker now sleeps 250 ms afterwards, so the loop can't spin even if the lock race repeats. | Code path only; there is no unit harness for `scripts/deliver.ts`. The follow-mode real-process run from round 1 still behaves the same. |
| **N5 (Minor)** the Trash gets `<name>.mp4.old` | The set-aside file is now `<base>.old-<ISO timestamp>.mp4` in the delivered folder, for example `Ep01 - The Mary Celeste.old-2026-12-08T11-20-00-000Z.mp4`. It is still an `.mp4`, so "Put Back" gives a playable, previewable file. If the trash fails, the leftover is an older-mtime `.mp4`, which the scanner lists under "other videos" rather than picking. The leftover warning matches the new name. | `pipeline.test.ts`: the happy-path order test asserts the aside name pattern and that exactly that file is trashed. The trash-fails test asserts the name and the warning. The leftover test uses the new name. |
| **N2 (Minor)** a heartbeat can put the lock back after release | `dropLockUnlocked` (used by `whenEmpty`, the final release and the signal path) does the following, in order: set `releasing`, `clearInterval(heartbeat)`, await the in-flight heartbeat write, and only then remove the lock. Heartbeat ticks are no-ops once `releasing` is set, and writes are chained so the await covers them. | `worker.test.ts`: "a heartbeat in flight never puts worker.lock back after release" (1 ms heartbeat; the lock is absent 50 ms after the worker returns). |
| **N4.2 (Minor, also done)** the stale path skipped the 5 s deadline | The stale-break and vanished-dir branches now check the deadline too, so `withQueueLock` times out instead of looping forever if a stale lock can't be removed. | The existing lock tests still pass. |

### How the N1 fix works

**The lock now stores the worker's process identity:** `startTime`, computed as `Date.now() − process.uptime()` and recorded in wall-clock ms.

**`lockHolderAlive` checks, in order:**
1. A dead or invalid pid, or a pid from an earlier boot, is not alive.
2. A fresh heartbeat (under 60 s) is alive, and no command is run.
3. With a stale heartbeat, the pid's identity decides:
   - **macOS and Linux:** `ps -o lstart= -p <pid>`, run with `LC_ALL=C` and allowing up to 2 s of difference, because `ps` reports start times to the second.
   - **win32:** first `powershell -NoProfile -NonInteractive -Command "(Get-Process -Id N).StartTime.ToFileTimeUtc()"`, converted from FILETIME, with a 5 s timeout. If that fails, `tasklist /FI "PID eq N" /FO CSV /NH`, with a 3 s timeout: an image name other than `node.exe` means a mismatch.
   - All commands are run with `execFileSync` and argument arrays, never a shell string.
4. A match is alive. A mismatch is dead. If the identity can't be read, the heartbeat rule decides, so stale means not alive. Nothing is ever "alive forever".

**Other details:**
- Identity results are cached for 30 s per pid and start time, so UI polls don't run powershell every second.
- The old command-line check (`LockProbe.cmdline`) is replaced by `LockProbe.exec` and `LockProbe.platform`.

### N4.1: not addressed

Two waiters can both clear a crashed breaker's `.break` marker. This needs a crash inside the breaker's own critical section, so it is extremely unlikely, and it was not on the fix list.

### New deviations this round

- **New `queue.ts` exports:** `processIdentity`, `ownStartTime`, `ExecSync`, `Identity`. `WorkerLock.startTime` was added.
- **`LockProbe`** is now `{bootTime, exec, platform}`. `cmdline` was removed; it was internal and only used by tests.
- **The set-aside file is named `<base>.old-<timestamp>.mp4`,** which replaces round 1's `<name>.mp4.old`.
