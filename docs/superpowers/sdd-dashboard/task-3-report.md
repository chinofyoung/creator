# Task 3 report: library layer

## Built
- `lib/manifest.ts`: `loadManifest` (missing file gives empty, bad JSON gives a warning, invalid entries are skipped with warnings, id must equal niche/season/number, duplicate ids skipped), `compositionExists`, `isRenderable`.
- `lib/scan.ts`: scans `Season N` / `Longform` folders and episode folders. Ignores dotfiles and Thumbs.db. Newest MP4 wins, the rest go in `otherVideos`. Picks the copy file, `Script.md` and thumbnail.
- `lib/probe.ts`: ffprobe duration, cached by path:mtime:size, returns null on any error including ffprobe missing.
- `lib/statusStore.ts`: `readStatus`, `setUploaded`, `removeStatus`, `StatusFileCorruptError`. Sorted keys at both levels, 2-space indent, trailing newline, atomic tmp+rename, module-level promise chain (survives rejections), unknown keys preserved.
- `lib/library.ts`: `buildLibrary`, `deriveStatus`.
- `lib/types.ts`: all brief types added. `NicheView.channel` added (copied from config). `SeasonKey` and `ParsedCopy` are re-exported from the parsers.
- Fixture repo `fixtures/repo/` per the brief, with `creator.config.json` (only still-unsolved has a project).

## Decisions
- Delivered comes only from a playable MP4 in the folder. The ledger flag is never used for status; `ledgerNote` is only informational.
- `ok:true` with empty description is not an error (tested).
- `removeStatus` on a corrupt file throws `StatusFileCorruptError` rather than writing (Task 7 trash callers should handle that).

## Tests
`npx vitest run`: 7 files, 55 tests passed. `npx tsc --noEmit` is clean.
New: test/library.test.ts (16 tests, includes channel, ledger-delivered-without-MP4, empty description, ffprobe-null), test/statusStore.test.ts (7 tests).

## Real-repo smoke (read-only, script lives in scratchpad, not the repo)
- still-unsolved: seasons s1:10, 10 episodes, all delivered, default s1
- weird-history: s1:10, longform:2, 12 episodes, all delivered, default s1
- fern: s1:5, 5 episodes, all delivered, default s1
- 0 warnings, durations read for every video (ffprobe present).
No manifests exist yet (Task 4), so nothing is "ready" or has a ledgerNote in the real repo.

## Deviations
- Manifest validation is stricter than the brief states (niche and id consistency check). A manifest-only entry lacking `composition` is invalid per the brief's own fixture, so "no composition" cases arise only as a missing Root id.
- Fixture invalid entry is s1/06 (missing composition).

## Self-review
- Reading copy text per episode on every build is fine for ~30 episodes. Duration probing is cached.
- Symlinked episode folders are followed by stat during scan; the path-escape guard is Task 7's job.

## Fix round 1
Changes:
- I1 `statusStore.ts`: write chain now stored on `globalThis[Symbol.for('creator-dashboard.statusStore.chain')]`.
- I2 `probe.ts`: new `makeProbe(runner, timeoutMs=5000)`; failures/timeouts are never cached, in-flight probes for the same path:mtime:size are shared. `library.ts`: episodes built in parallel with a 4-wide limiter around probe plus an 8 s race cap (`deps.probeTimeoutMs`, so tests are fast).
- I3 `library.ts`: try/catch around renderability, probe and copy parse, a per-episode catch (fallback in-production episode + warning), and a per-niche catch (empty niche + warning).
- M1 scan: MP4s with size 0 are ignored. M2 status store uses null-prototype objects and defineProperty, so `__proto__` ids are plain keys. M3 rename retries 3x with backoff on EPERM/EBUSY/EACCES. M6 `desktop.ini` added to `isJunk` (Thumbs.db already there).
Tests added: test/probe.test.ts (4: no caching of failure, throwing runner, in-flight dedupe, missing file); library.test.ts (concurrency cap <=4, hung probe times out, throwing probe/overlay warns and library loads, 0-byte MP4, desktop.ini/Thumbs.db); statusStore.test.ts (chain shared across two module instances, `__proto__` id).
Commands: `npx vitest run test/library.test.ts test/statusStore.test.ts test/probe.test.ts` (34 passed), `npm test` (8 files, 66 tests passed), `npx tsc --noEmit` (clean).
Not tested: the niche-level catch (defensive only) and the rename retry (hard to trigger on macOS).
