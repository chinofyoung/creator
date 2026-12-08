# Task 1 review: Ep04 1919 Boston figures, props and cast sheet

Checked: brief, report, review package (first 785 of 1950 lines), the cast sheet PNG, and the source of the molasses, tank, wave, pool, courtroom and Boston1919 files. Ran `npm run typecheck` (clean) and grepped for hex and rgb/hsl colours.

## Spec verdict: ✅ PASS (with two Important visual notes)

| Requirement | Result |
|---|---|
| Files in `src/kit/figures/` (MolassesTank, MolassesWave, Boston1919, Rescuer, Bostonian, Courtroom) plus `CastSheetEp04.tsx` | ✅ Present. Extra helpers `molasses.tsx` and `ElevatedRailway.tsx` are acceptable. `Boston1919.tsx` re-exports `ElevatedRailway` and `EL_DECK`, so the brief's import path works. |
| `Root.tsx` Still plus `package.json` `still:cast04` | ✅ Both present. The script string matches the brief exactly (package.json:14). |
| `MolassesTank x y scale leak paint burst` | ✅ All three are 0..1, clamped. Burst pops rivets in order, then splits the wall. `paint` is a brick plate with an outline overprint. |
| `MolassesWave x y scale progress height facing` | ✅ Props present. `MolassesPool x y width level` also exported (phase is an optional extra). |
| `Tenements variant`, `ElevatedRailway span bend train`, `WoodenBuilding collapse`, `Wagon` | ✅ All present with the specified props. |
| `Rescuer facing variant pose phase` (firefighter/sailor, stand/wade/pullRope) | ✅ |
| `Bostonian facing variant pose phase` (man/woman, run/stroll/stand) | ✅ No fall or caught pose. |
| `JudgeBench`, `Judge gavel`, `Blueprint stamp` | ✅ `stampProgress` and `title` are optional extras. |
| Ep 2 `Gentleman` (dealer) reused, not duplicated | ✅ Imported on the sheet; no copy created. |
| Ink palette only, no brown hex | ✅ Grep for hex and rgb/hsl across all new files returns nothing. Molasses is `ink.brick` plus an `ink.outline` dot pattern, with mustard `Gloss` and paper glints. |
| Outlines through `strokeFor`/`offFor` (OUTLINE_W) | ✅ Used throughout. |
| Conventions: x,y at the foot or base centre, `scale`, `facing`, `HalftoneDefs` in the parent | ✅ `MolassesDefs` is per figure and uses `useFigureId`. It does not touch the shared defs. |
| Tone: no person in the wave, no gore | ✅ Wave, pool and wagon are empty, the collapsed building is planks only, and there is no horse. |
| Ep 1–3 kit unchanged | ✅ `diff -rq` against `snap/base1/src` shows only new files plus `Root.tsx`. The Ep 1–3 PNG md5s match the report. |
| Cast sheet rows 1–4 as specified | ✅ All required items are present. |
| Typecheck | ✅ Clean. |

Verdict note: the brief asks the molasses to read as dark, glossy and thick. On the sheet it does (wave, pool, drips, paint, burst gush).

## Quality verdict: ✅ GOOD, approved to proceed

The code is consistent with the existing kit (level-of-detail switching, `useScreenScale`, per-figure ids). Props are clamped. The pattern pitch is set in screen pixels, so the texture stays stable across scales. There are no Critical issues.

## Findings

**Critical:** none.

**Important**

1. `src/kit/figures/MolassesWave.tsx:56` and the sheet row 1b. The wave at `progress` 0, 0.5 and 1 looks almost the same: same silhouette and almost the same crest, with only the drips and lip strands changing. The brief says `progress` "animates the crest roll". Beat 5 wants a visibly rolling wave, and as built it will look nearly static unless the scene also moves `x` and `height`.
   Fix: make the crest overhang and toe advance more strongly with `p`. For example, scale the lip's forward control points by roughly 0.6 → 1.0 and add a hollow under the curl at p>0.5. If you keep it as is, state in the Task 2 brief that scenes must animate `x` and `height` too.
2. `src/kit/figures/Courtroom.tsx:~114–120` (the judge's face block). The white brows, the round spectacle circles and the dark `MedFace` read as a bandit mask at full size (see the large judge on the sheet). The brief says dignified figures. Beat 9 shows the judge large, so the mask look is a risk.
   Fix: drop the spectacle circles, or give them a thin outline with a paper fill so the eyes show. Soften the brow bands to a short stroke.

**Minor**

1. `src/kit/figures/Courtroom.tsx:~189–196` (Blueprint). The labels say "90 FT / 50 FT" but the drawing is taller than wide. This matches report concern 1 (tank proportions). Fix: label the drawing "WIDTH / HEIGHT" differently, or flatten the elevation path (`M-130,-50 L-130,-200 …`) to about 140×95.
2. `src/kit/figures/Courtroom.tsx:~207–216` (stamp). The brick stamp on navy2 has weak contrast. Fix: use the paper colour for the inner frame, or a mustard stroke with a brick fill at 0.9 opacity.
3. `src/CastSheetEp04.tsx:87–88`. The collapse-0.4 inset floats above the row with a stray ground line, which reads like a layout glitch. Fix: lay out the 0.4 sample in its own slot, or label it "(0.4)" directly under it.
4. `src/kit/figures/Bostonian.tsx:605` (the `dazed` expression on run). A face that is "dazed" at large scale could look comic. Fix: use `neutral` or `stern` when `scale > 0.45`. Tiny runners are unaffected because they use the lod dot.
5. `src/kit/figures/Rescuer.tsx` (sailor pullRope face). The face reads as dark sunglasses on the sheet, which is a slight comic tone. Fix: show the eyes with `MedFace` "stern" or "strain" and keep the brow shadow thin.
6. `src/kit/figures/MolassesWave.tsx:171` (`MolassesPool`). It has no `scale` prop, so callers must convert units themselves. This follows the brief signature and is documented, so it is acceptable. Optionally add an optional `scale` multiplier.
7. Wide plaza layout nit: the "FIREFIGHTER · WADE" label on the sheet sits tight against the pool's left edge (`CastSheetEp04.tsx:99–100`). Fix: shift the label +10 px.
