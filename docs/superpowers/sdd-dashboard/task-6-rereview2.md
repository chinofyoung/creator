# Task 6 re-review 2: fix round 2

**Verdict:** all five in-scope findings are ADDRESSED, and the fix diff introduces no new Critical or Important problems. Spec ✅. Quality **Approved**. Three new Minor findings are noted below.

## What I checked

- `npx vitest run`: 16 files and 191 tests, all passing.
- **I read the identity code in `lib/render/queue.ts`** (`processIdentity`, `lockHolderAlive`, `ownStartTime`), the heartbeat and release changes in `worker.ts`, the `followOrRun` loop in `deliver.ts`, the deadline branches in `withQueueLock`, and the set-aside naming in `pipeline.ts`.
- **Real-machine checks on macOS:**
  - **This process's start time.** `ps -o lstart=` agrees with `Date.now() − process.uptime()` to within 82 ms, so the 2 s tolerance has room to spare.
  - **Sleep.** Node 22's `process.hrtime` tracks `CLOCK_MONOTONIC` (47 141 s here), not `CLOCK_UPTIME_RAW` (43 165 s), and this machine has slept for about 66 minutes since boot. So `process.uptime()` includes sleep time, and the recomputed `startTime` stays put across lid-close. A worker that slept still matches.

## Verdicts

| Finding | Verdict | Notes |
|---|---|---|
| **N1** Windows pid reuse blocks the queue forever | **ADDRESSED** | See the details after this table. A dead worker's lock can no longer block the queue on any platform. |
| **N3** follow-mode CPU spin | **ADDRESSED** | `if (cancel && (await removeQueued(...))) continue;`. When the item can't be removed because a killed worker left it `running`, the loop falls through to `runWorker`. Its `resetRunning` drops cancelled running items. Every `runWorker` pass is followed by `sleep(250)`, so no path through the loop runs without a sleep. |
| **N5** old-file naming | **ADDRESSED** | The set-aside file is `<base>.old-<ISO timestamp>.mp4`, picked through `freeName`. It is still an `.mp4`, so "Put Back" from the Trash gives a playable file. A rename keeps the old mtime, so if the trash fails the scanner still picks the new file, which is newer. The leftover check matches the new prefix. |
| **N2** heartbeat puts the lock back after release | **ADDRESSED** | `dropLockUnlocked` sets `releasing`, runs `clearInterval`, awaits the chained `heartbeatWrite`, and only then removes the lock. A tick that has already passed its check still re-checks `releasing` inside the chained `.then`. No write can land after the `rm`. This holds on all three release paths: `whenEmpty`, the final release, and the signal path with its fallback. |
| **N4.2** stale path skips the 5 s deadline | **ADDRESSED** | The stale-break branch (`queue.ts:89`) and the vanished-dir branch (`:96`) both check the deadline now. A "Timed out" error from the stale-break branch is re-thrown instead of being swallowed by the inner `catch`. |

**N1 in detail:**

- **FILETIME conversion.** `ToFileTimeUtc()` returns 100 ns ticks since 1601-01-01 UTC. `BigInt(ft) / 10_000n` gives ms, and subtracting `11_644_473_600_000` (the 1601→1970 offset) gives Unix ms. That is correct.
  - Using BigInt avoids precision loss, since raw FILETIME values are around 1.3e17, above 2^53.
  - The output is a plain integer, so locale doesn't matter. `trim()` removes the CRLF, and `/^\d+$/` rejects anything else.
- **Failure handling.** When `Get-Process` fails (the pid is gone, or access is denied), PowerShell writes to stderr and exits non-zero, so `execFileSync` throws and the result is null. The code then falls back to tasklist.
- **tasklist parsing.** `/FO CSV /NH` prints rows like `"node.exe","1234","Console","1","45,678 K"`.
  - `/^"([^"]+)","(\d+)"/m` captures the image name and pid, and the pid is cross-checked.
  - The "INFO: No tasks…" line, in any language, doesn't match, so the result is `unknown`.
  - A non-node image gives `mismatch`. A `node.exe` image gives `unknown`, so the heartbeat decides.
- **Injection.** `pid` has passed `Number.isInteger(l.pid) && l.pid > 1` before it is put into the `-Command` string, so nothing can be injected. Commands are run as argument arrays, never a shell string.
- **Unreadable identity.** When identity can't be read, the stale-heartbeat rule decides. A lock can therefore no longer be "alive forever" on any platform.

## New Minor findings

### R1. A stale-heartbeat window can still allow a takeover on some platforms

`startTime` is recomputed with every heartbeat as `Date.now() − process.uptime()` (`worker.ts` `lockBody`), so it absorbs any wall-clock step since the worker started. On some platforms it also absorbs sleep:

- **Linux:** libuv's monotonic clock excludes suspend.
- **Windows:** this depends on whether QPC counts sleep.
- **macOS:** confirmed fine, as above.

After such a step, the next stale-heartbeat window (about 5 s after a later wake) reads `mismatch`. A follower `deliver` polling every second, or a Resume click, can then take over. With fencing in place this only throws away the old worker's progress; it can't double-deliver.

**Fix:** compute `startTime` once at process start and reuse it.

On Windows the same window opens when PowerShell is slower than 5 s, for example on a cold start, and tasklist shows `node.exe`. The result is `unknown`, and stale then counts as dead. This is accepted for the same reason: fencing makes a takeover safe.

### R2. Identity probes run synchronously

`lockHolderAlive` runs `execFileSync` (PowerShell up to 5 s plus tasklist up to 3 s, or `ps` up to 2 s) on the Next server's event loop, through `rendersView`. This happens only while a heartbeat is stale, and results are cached for 30 s. It can still stall the API for a few seconds on Windows.

### R3. A cached `match` can outlive the worker by up to 30 s

If a worker dies and its pid is reused within 30 s, the cached `match` keeps it "alive" for the rest of that period. This is bounded and harmless; it is noted only for completeness.

## Not in scope this round

**N4.1** (two waiters clearing a crashed breaker's `.break` marker) remains open, as the implementer recorded. It needs a crash inside the breaker's own critical section first, so I accept it as a known limitation.
