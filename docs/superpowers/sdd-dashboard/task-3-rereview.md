# Task 3 re-review (fix round 1)

Verified: full vitest suite and `tsc --noEmit` re-run.

| Finding | Verdict | Note |
|---|---|---|
| I1 write chain on globalThis | ADDRESSED | `Symbol.for` key on `globalThis`. Read-and-set is synchronous, so two module instances share one chain. A test loads a second instance. |
| I2 probe bounds | ADDRESSED | 4-wide limiter. The 8 s race timer starts inside the limiter slot, so queue wait does not count. Failures and timeouts are not cached, and in-flight probes are deduped. The `makeProbe` default of 5 s sits under the 8 s cap. |
| I3 per-episode / per-niche catch | ADDRESSED | Narrow try/catch around renderability, probe and copy parse, plus an episode-level fallback and a niche-level fallback. Both emit warnings. |
| M1 0-byte MP4 | ADDRESSED | `size > 0` is required to count as a video. The file stays in `files[]`, which is fine. |
| M2 `__proto__` | ADDRESSED | Null-prototype objects and `defineProperty` on both read and write. Covered by a test. |
| M3 rename retry | ADDRESSED | 3 retries on EPERM/EBUSY/EACCES, then the tmp file is removed and the error rethrown. Untested, but the logic reads correctly. |
| M6 desktop.ini | ADDRESSED | Added to `isJunk`. |

## New issues in the fix diff (Minor only)
1. library.ts `limiter`: it uses `if (active >= n)` rather than a loop, and the slot is claimed after a microtask hop. A new caller arriving in that gap can briefly push the active count past n. All probes are queued up-front within a season, so the effect is negligible. A `while` loop or handing the slot over directly would make it exact.
2. statusStore.ts `readStatus` now returns a null-prototype object. Task 7 callers must not use `status.hasOwnProperty(...)`. Use `Object.hasOwn` or `Object.prototype.hasOwnProperty.call`.
3. probe.ts: a missing ffprobe is no longer cached, so each library build re-spawns it per video. Each spawn fails immediately, so the cost is small.

No Critical or Important issues. Fix round 1 is approved.
