# Task 4 report: manifest backfill

Status: DONE (one flagged concern, see Deviations 5).

## Files
- Created: got-everything-covered/{still-unsolved,weird-history,fern}/episodes.manifest.json
- Created: dashboard/scripts/check-manifests.ts (read-only; also checks deliveredFile, ledger and rawOutput vs package.json `render:epNN`)

## Entry counts
- still-unsolved: 10 (s1/01-10)
- weird-history: 12 (s1/01-10, longform/01, longform/02)
- fern: 5 (s1/01-05)
- Total 27 (brief said 28; the 28th was Still Unsolved LF01 `DBC`, left out per instruction)

## check:manifests output (exit 0, 0 problems/warnings)
```
id                        | composition        | renderable | deliveredFolder exists | rawOutput
still-unsolved/s1/01..10  | Ep01..Ep10         | yes        | yes
weird-history/s1/01..10   | Ep01..Ep10         | yes        | yes
weird-history/longform/01 | LF01               | yes        | yes                    | out/lf01-poyais.mp4
weird-history/longform/02 | LF02               | yes        | yes                    | out/lf02-moon-hoax.mp4
fern/s1/01..05            | Ep01Onions, Ep02RecordedVoice, Ep03BrainFreeze, Ep04WrinklyFingers, Ep05Cats | yes | yes
27 entries, 0 problem(s)
```
(Full per-row table is printed by `npm run check:manifests`.) Delivered folder names were generated from `ls` of the real folders, and deliveredFile names exist in each.

## Deviations
1. Still Unsolved LF01 (`DBC`) omitted entirely, per instruction. Add it when that episode is prepared. check-manifests keeps a `still-unsolved/longform/01` "pending" allowance so it will not fail when the entry is added before delivery.
2. Niche/id `fern` used in place of `why-does-that-happen`; project paths are `got-everything-covered/<name>`.
3. Weird History Ep09 delivered folder is "The Soldier Who Kept Fighting" (rawOutput `out/ep09-hiroo-onoda.mp4`), copied from the filesystem.
4. Weird History overrides: LF01 targetI -13.0 / tp -2.3 (verified in sdd-lf01/task-9-report.md); LF02 targetI -13.5 / tp -2.0 (verified in sdd-lf02/task-8-report.md, pass 2 `I=-13.5:TP=-2.0`). No other values were needed. Shorts have no mastering field (defaults).
5. Fern's package.json has no `render:epNN` scripts (only `render:cast`), so Fern rawOutputs could not be checked against package.json. They are the brief's values (`out/ep01-onions.mp4`, ...). Note the existing file is `out/ep01-onions-v1.mp4`; the new rawOutput is only the render target, but confirm the intended names. Fern has no ledger.
6. Entry `title` for Shorts is the folder title after "EpNN - " (brief did not specify).
7. Shorts compositions confirmed to exist via `compositionExists`; every timeline, ledger and entry file exists.

## Tests
- `npm run check:manifests`: exit 0
- `npx tsc --noEmit`: clean
- `npm test`: 8 files, 66 tests passed
- No git commands run; nothing in the projects touched beyond the three manifests.

## Fix round 1
Removed the dead `PENDING` special case for `still-unsolved/longform/01` from check-manifests.ts; a missing delivered folder is now always a problem. `npm run check:manifests` exit 0 (27 entries, 0 problems); `npx tsc --noEmit` clean. (Deviation 1's pending-allowance remark is superseded.)
