# Task 3 review: library layer

Spec: PASS. Quality: Changes needed. 55/55 tests pass (re-run).

## Spec check
- Types, signatures, scan rules, merge, season order, defaultSeason, `deriveStatus` precedence, `status.json` format (sorted keys, 2-space indent, trailing newline, tmp+rename, promise chain, unknown keys kept, corrupt file refused, `removeStatus` no-op) all match the brief.
- Orchestrator additions are met:
  - `NicheView.channel` (library.ts:147).
  - Delivered comes only from the MP4 (library.ts:93-94); the ledger flag is never consulted.
  - An empty-description copy is not an error.
  - ffprobe missing gives null (probe.ts:23).
  - Tests use fixtures only.
- Status edge cases are correct:
  - MP4 with no manifest gives delivered.
  - Manifest with no folder gives `folder: null`, then ready or in-production.
  - Newest MP4 wins and the rest go in `otherVideos` (scan.ts:75-85).
  - A ledger with no manifest entry is never read, so no `ledgerNote`.
- Corrupt `status.json`: `readStatus` throws, `setUploaded` and `removeStatus` abort before `writeStatus`, and `buildLibrary` warns (library.ts:163-167). It is never overwritten.
- Windows: `toRel` normalizes separators to `/`. A BOM and CRLF are handled. Junk names are filtered case-insensitively.

## Brief deviation: stricter manifest validation
Acceptable. An entry whose `id` disagrees with `niche/season/number` could never merge with its folder, because `buildNiche` keys by `episodeId(season, number)` against `entry.id`. It would become a ghost entry, or its status key would not match the upload flags. Skipping it with a visible warning is the safe choice. Condition: Task 4's manifest generator must emit ids via `episodeId` (padStart 2) and the right `niche`. Task 4's `check-manifests` should surface these warnings.

## Critical
None.

## Important
1. **Module-level write chain is not guaranteed to be shared** (statusStore.ts:54-59).
   - `chain` is module state. Next dev and Turbopack can load this module separately per route bundle or worker.
   - Scenario: `/api/status` and `/api/trash` each get their own copy of `chain`. Two near-simultaneous writes both read the old file, and the later rename drops the other's flag. This is the "concurrent toggles must not lose updates" requirement.
   - Fix: hold the chain on `globalThis` (for example `Symbol.for('creator.statusChain')`). A cross-process guard (lockfile, or re-read and compare before rename) is optional, but at least use `globalThis`.
2. **Probing is unbounded in aggregate and failures are cached forever** (probe.ts:18-33; library.ts:64, 135).
   - There is a 15 s per-call timeout, which is good. But `buildEpisode` is awaited sequentially for every episode. If ffprobe hangs (a stalled disk or a network volume), 30 videos x 15 s is about 7 minutes before the page renders.
   - A timeout or transient error stores `null` under the `path:mtime:size` key (probe.ts:32). It stays null until the file changes or the server restarts.
   - Fix: probe with a concurrency of about 4, use a shorter timeout (3 to 5 s), and do not cache failures other than ENOENT (ffprobe missing). Also dedupe in-flight probes with a Map of promises.
3. **One throwing episode takes down the entire library** (library.ts:59-65, 135, 170).
   - `buildEpisode` and `buildNiche` have no try/catch. The scan and file reads are guarded, but anything that throws rejects `buildLibrary`, and every niche vanishes.
   - Concrete cases: an injected or future `probe` that rejects (the dep is public API), `parsePostCopy` hitting an unexpected input, or `isRenderable` hitting a bad `entry` string. The page and API would return a 500 for all niches.
   - Fix: wrap each episode build and each niche build in try/catch, push a warning, and keep going. A broken niche should become a `NicheView` with zero seasons. A broken episode should fall back to a minimal one or be skipped.

## Minor
1. library.ts:61 and scan.ts:73. A 0-byte MP4 (a copy in progress, or a failed deliver) counts as "playable" and gives `delivered`. Suggest requiring `sizeBytes > 0`. A `durationSec` of null cannot be the gate, because tests use dummy bytes and ffprobe may be absent.
2. statusStore.ts:77. `data[id] = entry` with `id = '__proto__'` sets the prototype of the plain object, and the flag is lost on write. Task 7 validates ids with `parseEpisodeId`, so this is only defence in depth. `Object.create(null)` or a `hasOwn` check would harden it.
3. statusStore.ts:47. On Windows, `rename` over an existing file can fail with EPERM or EBUSY when an antivirus or indexer holds it. There is no retry, and the error only surfaces as a 500. Suggest 2-3 retries with a short backoff.
4. statusStore.ts:19-22. A non-ENOENT read error (EACCES, EISDIR) propagates as a raw error from `setUploaded`. `buildLibrary` handles it, but Task 7 callers must map `StatusFileCorruptError` and other errors separately.
5. manifest.ts:101-107, library.ts:74. `entry`, `timeline`, `ledger` and `rawOutput` are resolved with `path.resolve(proj, x)` and have no inside-project check. The manifest is a trusted, repo-controlled file, so this is read-only and low risk. A `..` entry could probe or read files outside the project, and the ledger text lands in `ledgerNote`.
6. scan.ts:27. `isJunk` does not cover `desktop.ini`. It is harmless, but it shows up in `files[]` (and a delete list) for Windows-synced folders.
7. `compositionExists` re-reads every `.ts` and `.tsx` file in the entry's directory per episode per build, with no per-build cache. This is fine at current scale.
