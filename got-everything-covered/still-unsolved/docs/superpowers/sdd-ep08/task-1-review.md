# Ep08 Task 1 review (evidence art)

## Spec compliance: PASS

- Content: BlankFigureTv (intrusion-tv.tsx ~L129-132) is a smooth oval head plus shoulders path, flat dark fill, no face, mask, glasses, hair or suit detail. Zoom and kit sheet confirm. Stripes are static vertical corrugation. No lewd content, no real broadcaster logos (ChicagoTowers tag is only "TV ANTENNAS").
- Files: intrusion-city 222, tv 173, rack 117, shapes 205 lines, all <=240. index.ts diff against base: four export lines appended, existing lines unchanged.
- Props: NewsDeskTv `black`, SwitchRack `flip`, MicrowaveDish `beam`, BroadcastTower `beacon`, ChicagoTowers `labels` (default true, false removes tag and leaders) all exist with the stated semantics. Kit sheet shows black 0.6/1, flip 0/0.5/1, beam 0.4/1.
- Tag size: built-in tag fontSize 42 in an 800-wide viewBox, about 35 px effective at a 680-wide print (>=32).
- Red: only RED use in scenes is the BroadcastTower beacon and its glow (intrusion-city.tsx L122-123, L151-152). Red in the kit sheet is pins and overlay circles/handwriting only. beacon={0} dims it to 0.35 (glow fully off).
- Regression: `diff -rq` of src/kit against the pre-task snapshot shows only index.ts changed plus four new files; no other kit-sheet or episode file differs apart from Ep07 work from the other agent. Root.tsx has only the KitSheetEp08 import (L26) and Still (L30) from this task. package.json has still:kit08. Ep07 md5 claim is plausible; I did not re-render.
- `npx tsc --noEmit`: clean (run by reviewer, no output).

## Findings

Critical: 0
Important: 0
Minor: 3

M1. intrusion-city.tsx L151-152: with `beacon={0}` the beacon dot is still 35% red (not fully off). Brief says dims, so compliant; if Task 3 wants a true off-phase for blinking, use beacon={0} knowing it still shows a dim dot. No fix required.
M2. intrusion-city.tsx L90 (tag fontSize 42): effective size is 33-36 px only when the print is >=~610 px wide. If Task 3 renders the print narrower than 610, the built-in tag falls under 32 px. Fix: use `labels={false}` and overlay the scripted tag (already the report's plan).
M3. Root.tsx L30: the Still sits first in the fragment instead of after KitSheetEp07; harmless, purely cosmetic.
