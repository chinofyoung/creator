# Ep 6, Task 1 review

**Spec verdict: PASS**
**Quality verdict: PASS**

Findings: 0 Critical, 0 Important, 5 Minor.

## Spec compliance

- All files in the brief exist. `Napoleon`, `Berthier`, `Rabbit` and `RabbitSwarm`, `Hunter`, `Carriage`/`Horse`/`Coachman`, `RabbitCrate`/`TreatyScroll`/`MemoirBook`/`Farmer` carry every prop and pose in the brief. Props are only added, never dropped.
- `still:cast06` (package.json:16) matches the brief character for character. Root.tsx:10 and :32 register `CastSheetEp06` at 1080x1920.
- The sheet matches the rows in the brief. Row 1 has Napoleon in handInCoat, sign, aghast and victory with a hat rabbit. Row 2 has 5 poses in two tints plus a 30% swarm strip. Row 3 has Berthier, hunters, carriage with horse and coachman, and the crate shut and open. Row 4 has the scroll, the book and the farmer.
- Ink palette only: no hex literals in the new files. OUTLINE_W comes via `strokeFor`. The inner ear is brick at 0.38 opacity (Rabbit.tsx:145). The tail is paper. Tints are khaki or paper.
- Muskets are only ever upright or shouldered (Hunter.tsx:45-46). The whip cracks in the air. No rabbit is harmed in any pose.
- Napoleon has a bicorne with cockade, a grey greatcoat, a hand in the waistcoat, and normal proportions.
- Animation is prop-driven only: no `useCurrentFrame` and no `Math.random`. The swarm uses mulberry32 plus `useMemo`, with per-rabbit phase offsets (Rabbit.tsx:241-263). It renders in `lite` mode, about 10 paths per rabbit, so 90 rabbits is cheap.
- No existing kit file was edited. The Ep01-05 md5 claim is plausible, since the new files are only imported, not edited.

## Visual review of the cast sheet

- Napoleon reads as Napoleon: broadside black bicorne, tricolour cockade, long grey coat, boots. The hand-in-coat pose is clear. Aghast and victory both read well.
- Rabbits read as rabbits in every pose and both tints: long ears, a cotton tail, a pink inner ear.
- Berthier's plume and clipboard, the carriage, the crates and the props are all legible. The horse is small but fine.
- The swarm strip reads as many rabbits moving, though the density is thin (see Minor 3).

## Concern assessment

None of the implementer's 5 concerns is Important.

1. Halftone grey coat: acceptable. It stays ink-only and reads as grey at normal size.
2. Facing accepts `"left"|"right"|1|-1`: harmless and backward-compatible (see Minor 2).
3. Swarm looks scattered in a still: see Minor 3.
4. Berthier's clipboard: requested by the brief.
5. Face LOD below 0.45: a usage note for scene authors, not a defect.

## Findings

### Minor

1. **Duplicate "grey" constant.** `src/kit/figures/napoleonic.tsx:17` exports `GREY` as `{fill: ink.paper, htOpacity: 1}`. It is used, so it is not dead, but it only aliases `ink.paper` and the constant `1`. Fix: leave it, or inline `ink.paper` in `Napoleon.tsx` (lines 183, 215, 221, 222, 237) and drop the export. This is optional tidy-up.
2. **Facing type diverges from the kit.** `src/kit/figures/napoleonic.tsx:13-14` widens `Facing` to `1 | -1`. Existing figures use `"left" | "right"` (e.g. `ItalianSoldier.tsx:36`, `:212`). Nothing breaks, but there are now two conventions. Fix: document in `napoleonic.tsx` that scene code should prefer `"left"|"right"` for consistency. Optionally narrow the type later.
3. **Swarm density on the sheet.** `src/CastSheetEp06.tsx` (swarm row) shows 90 rabbits across about 1000 px at 30%, and they read as scattered. Fix: raise `count` to about 150-180 on the sheet, or layer a second `RabbitSwarm` with a different seed, so the sheet shows the intended charge density. Scene beats 5-7 should use at least that density.
4. **Coachman placement is undocumented for `facing="left"`.** `Coachman.tsx` takes x,y as the seat point, and the sheet computes it as `CARRIAGE_BOX_SEAT * scale` (CastSheetEp06.tsx:82). That is only correct when facing right. Fix: add a one-line doc comment that a left-facing carriage needs the seat x mirrored (`x - CARRIAGE_BOX_SEAT[0] * scale`), or export a helper such as `seatAt(x, y, scale, facing)`.
5. **Napoleon's victory face.** In the victory pose with the "glum" expression, the mouth and chin lines can read as stubble or a beard at 0.78 scale. Cosmetic only. Fix: lighten the chin stroke weight in `Napoleon.tsx` for the glum expression if it shows up in the close-up beats.

## Convention check

- Figures return a `<g>` with `translate(x,y) scale(scale*dir, scale)`, with x,y at the foot or base centre. This matches the kit.
- The new figures use `useScreenScale`, `strokeFor`, `offFor` and `Plate` from `shared.tsx`, like the existing figures.
- File sizes are reasonable: the largest is `Coach.tsx` at 355 lines, which holds three components. Shared drawing helpers sit in `napoleonic.tsx` (132 lines) rather than being duplicated across the figures.
