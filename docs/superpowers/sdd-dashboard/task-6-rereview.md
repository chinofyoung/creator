# Task 6 re-review: fix round 1

**Verdict:** all 11 in-scope findings are ADDRESSED. There is one new Important finding, Windows only, plus four new Minor findings. The new Important (N1) keeps Quality at **Changes needed** until it is fixed or the orchestrator rules Windows out of scope. If Windows is out of scope, Quality is **Approved**, with N1 recorded as a known limitation.

## What I ran

- **Full suite:** 16 files and 179 tests, all passing.
- **Targeted tests,** all green: the two-signal, deliberate-second-signal and signals-during-delivery tests; the 6 deliver-swap failure-point tests; the fencing tests; the `whenEmpty` test; and the pid-liveness test.
- **The M1 test "exactly one waiter":** I ran it 5 times and it passed 5 times.
- **Real-process repro.** I used a throwaway copy of `fixtures/repo` under the scratchpad, with a stub `remotion-cli.js` that prints progress lines and starts a `sleep 777` grandchild. The session was started with `start_new_session` and the SIGINT went to the whole group with `killpg`, the same way a terminal Ctrl-C arrives. I ran two cases:
  - **Foreground** `npm run deliver -- still-unsolved/s1/01 --overwrite`, then Ctrl-C. It exited **130**. The status was `cancelled`, the queue was empty, no `worker.lock` was left and no `queue.lock*` either. The grandchild was gone. The delivered folder was unchanged (`Ep01 - The Mary Celeste.mp4`, `Post copy.txt`, `Script.md`).
    - Before the fix, the same test exited 1 and left the item `running` and the lock behind.
  - **Follow mode:** a second `deliver` followed the first one's worker, then got a Ctrl-C. The follower exited **130**. The worker cancelled the job and exited 1, which is "cancelled" in the brief's exit codes. The queue was empty, no orphans were left and no lock was left.

## Verdicts

| Finding | Verdict | Notes |
|---|---|---|
| **C1** duplicate Ctrl-C skips cleanup | **ADDRESSED** | Repeats within the 1.5 s dedupe window are dropped (`worker.ts:205`). A later signal only forces; cleanup still runs (`:206-209`). Each finalize step has its own try/catch. Follow mode has the same dedupe, and exits 130 only after the `requestCancel` write has finished (`deliver.ts:104-118`). Verified with real processes, as above. |
| **I1** lost wake-up / follow hang | **ADDRESSED** | The lock is dropped inside `claimNext`'s critical section, through `whenEmpty` (`queue.ts:186-198`, `worker.ts:231-237`). `followOrRun` runs the worker itself whenever the id is queued and no worker is alive, so it no longer hangs. There is a narrow leftover race in the heartbeat; see N2. |
| **I2** no fencing after takeover | **ADDRESSED** | `worker.lock` now holds a per-run `token`. `owns()` is checked at every checkpoint and again just before the swap (`pipeline.ts`, `deliverSwap`). On loss the job aborts, abandons its status writer and skips `finishItem`. Liveness is decided by the pid, so sleep and clock jumps no longer trigger a takeover. On Windows this creates a new problem; see N1. |
| **I3** failed rename deletes the new copy | **ADDRESSED** | The new swap is copy → rename old to `.old` → rename `.partial` into place (with retries) → trash `.old`. On failure the old file is put back, and the `.partial` is kept and named in the error. The old MP4 never leaves the folder before the new one is in place. Each failure point has a test. |
| **M1** stale `queue.lock` break | **ADDRESSED** | Release now checks an owner token, and breaking serializes on `queue.lock.break` with staleness re-checked while holding it. With an intact `.break`, a waiter can no longer remove a fresh lock. Two small leftovers are noted in N4. |
| **M2** follow reports an old result | **ADDRESSED** | `ours()` only accepts a status that started at or after this enqueue. "left the queue without running" exits 1, or 130 after a Ctrl-C. |
| **M3** stale raw mastered | **ADDRESSED** | `fs.rm(rawAbs)` runs before Remotion. `rawAbs` is now confined to `out/` by M7, so this delete can't reach project source. |
| **M4** UI cancel during delivery dropped | **ADDRESSED** | A warning is added to the `done` status. |
| **M5** grace exits mid-copy | **ADDRESSED** | While `step === 'deliver'` the handler waits for the swap whatever the grace timeout or force signals say (`worker.ts:159-176`). The `continue` covers a delivery that starts while the handler is waiting. |
| **M7** raw/preview confinement | **ADDRESSED** | `inOut()` requires an `.mp4` inside `<project>/out/`. |
| **M8** `ensureWorker` untested | **ADDRESSED** | `ensureWorker` now takes an injectable `spawn` and has a test. |

## New findings in the fix diff

### N1 (Important, Windows only): a dead worker's lock can block the queue indefinitely once its pid is reused

- **Where:** `lib/render/queue.ts` `lockHolderAlive`: `const cmd = (probe.cmdline ?? (process.platform === 'win32' ? () => null : psCommand))(l.pid); return cmd === null ? true : …`.
- **Cause:** On Windows a live pid with a stale heartbeat always counts as alive, and the heartbeat age no longer limits it. Before this round, the 60 s heartbeat rule meant a dead worker's lock expired. Now it never expires on Windows as long as some process holds that pid.
- **How it gets there:** Windows recycles pids quickly. A worker that dies without releasing its lock leaves a lock that, sooner or later, names a live, unrelated process. Ways a worker dies that way:
  - its console is closed;
  - it is ended from Task Manager;
  - it crashes;
  - the N2 ghost write puts the lock back after release.
  The `bootTime` check doesn't help after a crash without a reboot. It also misses a Fast Startup "shutdown", which does not reset uptime.
- **What the user sees after that:**
  - `workerAlive` is true forever. `ensureWorker` never starts a worker, so Resume and Render do nothing.
  - `rendersView.paused` is false, so the panel does not even offer Resume.
  - `npm run deliver` follows forever, because `followOrRun` sees a live worker.
  - The only way out is deleting `.render-status/worker.lock` by hand.
- **macOS:** unaffected, because `ps -o command=` rules out a reused pid.
- **Fix direction:**
  - On Windows, read the command line, for example with `Get-CimInstance Win32_Process -Filter "ProcessId=N"` via `execFile('powershell', [...])`, with no shell string.
  - Or record the process start time in the lock and compare it.
  - Or bring back a long heartbeat cap on Windows only (for example, stale for more than 10 minutes means dead). This is safe now that I2 fencing stops a displaced worker before it touches the delivered folder.

### N2 (Minor): a heartbeat write already in progress can put `worker.lock` back after the worker has released it

- **Where:** `worker.ts:106-117`, against `whenEmpty`/`releaseLock`.
- **Cause:** The heartbeat checks `ownsSync()` and then does an async `writeJsonAtomic` (mkdir, write temp, rename). If `dropLockUnlocked` removes the lock between the check and the rename, the rename recreates the lock with this pid and a fresh `updatedAt`.
- **Effect:**
  - Until the process exits, `ensureWorker` sees a live worker, so an enqueue in that gap of a few milliseconds is stranded as paused. This is the I1 symptom, through a far narrower window.
  - On Windows, the leftover lock feeds N1.
- **Fix:** stop the heartbeat (`clearInterval`) and wait for any in-flight write before dropping the lock. Alternatively, re-check after the rename and remove the lock if `released` is set.

### N3 (Minor): follow mode can spin at 100% CPU

- **Where:** `deliver.ts` `followOrRun`: `if (cancel) { await removeQueued(root, id); continue; }`.
- **Cause:** `removeQueued` returns false for an item in the `running` state. Suppose the follower has asked to cancel and the worker then dies abruptly (kill -9 or a crash), leaving the item `running`. Each pass of the loop then runs `inQueue` → `!workerAlive` → `cancel` → `removeQueued` (false) → `continue`, with no sleep.
- **Way out:** a second Ctrl-C after 1.5 s still exits.
- **Fix:** if `removeQueued` fails, run `resetRunning` first, or sleep and fall through to running the worker here.

### N4 (Minor): leftovers in the M1 two-lock break

1. **Two waiters can both clear a crashed breaker's `queue.lock.break`.** Both see it stale and both `rm` it. One then creates a fresh `.break` and the other's late `rm` deletes it, so two breakers run at once. A breaker that stats the old lock as stale just before the other breaker removes it and makes a fresh one can then delete the fresh one. This needs a breaker to have crashed in its own critical section first, so it is very unlikely.
2. **The stale path skips the 5 s deadline.** Both `continue` branches return before the deadline check. If `rm` of a stale lock keeps failing (for example, Windows EPERM, swallowed by the outer `catch { continue; }`), `withQueueLock` loops forever instead of timing out. This was already true before this round, and the new path keeps it.

### N5 (Minor): the trashed old file is named `….mp4.old`

The old file goes to the Trash as `<name>.mp4.old`. Restoring it from the Trash gives a file without the `.mp4` extension, which Finder won't preview and the scanner won't pick up. Trashing it under its own name would avoid this, for example by moving `.old` into a temp folder beside it named after the original, or by renaming it back just before the trash call.

## New deviations this round

- **`workerAlive` is now pid-based instead of "alive and heartbeat under 60 s".** Accept: this is the I2 fix. It is correct on POSIX. It needs N1 on Windows.
- **New optional parameters and fields** (`owns`, `onStep`, `lostLock`, `whenEmpty`, `signalDedupeMs`, `abandon()`). Accept: the brief signatures are unchanged.
- **Follow mode exits 130 after the user's own Ctrl-C.** Accept: this is consistent with foreground mode.
