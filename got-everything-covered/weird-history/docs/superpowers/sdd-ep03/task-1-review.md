# Task 1 review: Ep03 medieval figures, props, cast sheet

## Spec verdict: ✅ (compliant)

- Files: Dancer, Doctor, Musician, StrongMan, MedievalTown present, plus medieval.tsx and Cathedral.tsx helpers. CastSheetEp03.tsx exists. Root.tsx registers `CastSheetEp03` (Root.tsx:20). package.json `still:cast03` is exactly as specified (package.json:13).
- `npm run typecheck`: exit 0.
- Interfaces match the brief. Dancer variant, tint, pose, expression unions are exact (Dancer.tsx:21-24), and `shoes?: "red"` is present (Dancer.tsx:26-47). Doctor, Musician, StrongMan and its pose union, `STRONGMAN_GRIP` (StrongMan.tsx:28), `HELD_SPACING` (:37), `DANCER_ARMPIT` (Dancer.tsx:61), `TimberHouse` with `door` 0..1 (MedievalTown.tsx:60), Cathedral, Stage and HillChapel are all exported with the foot/base-centre x,y, `scale` and `facing` convention. Extra props (step, tint, spectacles, flip) are optional with defaults, so they do no harm.
- Palette: no hex literals in any new file; everything comes from `ink`. No beak mask (Doctor is scholar cap and fur collar). Outlines use `strokeFor`/`OUTLINE_W`-derived widths (derived fractions of `w` for detail strokes, consistent with the kit).
- `HalftoneDefs` is in the parent (CastSheetEp03.tsx:39); the figures do not define it.
- Sheet layout follows the 4 rows in the brief. I viewed the render: the dance frames read as a folk two-step; the held dancer hangs between two StrongMen; red-shoe walker is correct; the cathedral has one tall asymmetric north spire with a flat south platform; the house door is open with Troffea in it.
- Tone: dancers look weary and dazed (drooping lids, sweat), not mocked.
- Ep1/Ep2: no existing kit file touched; the implementer reports md5 identical for both sheets. I accept this because the diff package shows only new files plus Root/package edits.

## Quality verdict: Good

Clean separation (shared medieval.tsx helpers), no randomness or per-frame hooks inside the figures, and phase is a pure prop. LOD branches exist for small crowd scale.

## Findings

Critical: none.

Important: none.

Minor:
1. Dancer.tsx (man variant, weary expression via medieval.tsx MedFace around lines 110-125): the weary lids with dark pupils read as sunglasses on the man (visible on the man dance and the walk figure on the sheet). Fix: lighten the lid fill or show a sliver of paper-white sclera below the lid at small scale.
2. Dancer.tsx, dance frames 0 and 0.5: a sliver of the hip-hand arm outline shows beside the skirt (self-reported). Fix: clip or move the elbow behind the skirt path, or tuck the forearm shape inward by a few px.
3. Dancer.tsx, dance phases .25 and .75: the knees-out bend is hidden under the skirt, so the bounce reads mainly through the arms and body drop. Optional fix: add a slight skirt-hem flare on those phases so the bounce is visible at phone size.
4. Cathedral.tsx:9 doc comment says "to the spire tip" while the report says "to the cross"; reconcile the comment with the actual height.
5. Strongman hand overlap: the gripping hands are partly hidden behind the held dancer (by design); later scenes may want to confirm the grip still reads at 27% scale.
