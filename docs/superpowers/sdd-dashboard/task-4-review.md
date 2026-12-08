# Task 4 review: manifest backfill

Spec: PASS. Quality: Changes needed (Minor only).

## Verified against real files
- Entries spot-checked (all 27 compositions and rawOutputs compared): still-unsolved s1/01..10 and weird-history s1/01..10 `composition` matches `id="EpNN"` in `src/Root.tsx`; `rawOutput` matches each `render:epNN` script in package.json exactly (20 of 20).
- weird-history LF01/LF02: `composition` LF01/LF02 matches `src/longform/LongformRoot.tsx:17-18`. Timelines exist for `episodes/lf01-poyais` and `lf02-moon-hoax`. Delivered folders `Longform/01 - Poyais` and `02 - Moon Hoax` exist with the exact `deliveredFile` names.
- fern: all 5 compositions exist in `src/Root.tsx`. All 5 timelines exist. `rawOutput` names are the brief's values (see Minor 2).
- Mastering: LF01 `targetI -13.0, tp -2.3` matches `sdd-lf01/task-9-report.md:42,45`, the used row and the a.m4a filter. LF02 `-13.5 / -2.0` matches `sdd-lf02/task-8-report.md:14,56`. `linear` mode, accept -14.5 to -13.5, `phone480` and faststart are consistent with the reports. `lf01-preview-phone.mp4` and `lf02-preview-phone.mp4` exist in `out/`.
- Excluded Still Unsolved LF01 (`DBC`) is absent from the manifest, as ordered. Ids use `episodeId`. Niche slugs are correct.
- `npm run check:manifests`: 27 entries, 0 problems, exit 0.

## Critical
None.

## Important
None.

## Minor
1. `dashboard/scripts/check-manifests.ts:11,56-58` is dead special-case code. `PENDING = {'still-unsolved/longform/01'}` can never match, because that entry is excluded. It also weakens the check: when the DBC entry is added with a missing delivered folder, the script will print "pending" and exit 0, where every other entry would fail. The orchestrator ruling excludes the entry, so delete the set and the `pending` branch and fail on a missing folder uniformly.
2. Fern `rawOutput` (`fern/episodes.manifest.json`, the 5 entries): package.json has no `render:epNN` scripts, so this can't be verified there. The names are sane render targets: `out/ep02..05-*.mp4` equal the files already in `fern/out/`, and the `epNN-<slug>` pattern follows the other two series. Ep01 is the exception. The existing file is `out/ep01-onions-v1.mp4`, so a first render would write a new `ep01-onions.mp4` and leave the `-v1` file orphaned. This is harmless, but the user should know. `check-manifests` has no fallback check for Fern's names, so it can't catch a typo.
3. `dashboard/scripts/check-manifests.ts:63`. The package.json cross-check is skipped for longform because `typeof e.season === 'number'` is false. There are no `render:lf*` scripts in weird-history to check against, so this is fine today. It is a silent gap if those scripts are added later.
4. The raw `out/lf01-poyais.mp4` and `out/lf02-moon-hoax.mp4` files are not in `weird-history/out/`. This is normal, since they are render targets, and the script doesn't check them. Noted only so nobody expects them to exist.
