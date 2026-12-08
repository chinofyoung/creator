# Ep09 Task 1 review

**Spec verdict: PASS**
**Quality verdict: PASS**

Findings: 0 Critical, 0 Important, 5 Minor.

## Spec compliance
- All four files exist with the briefed component names. `Onoda`, `Suzuki`, `Taniguchi` and every prop in the brief's list are exported with the briefed props. Extras (`phase`, `rifle`, `scale`, `seed`, `sealed`) are additive.
- `still:cast09` in `package.json:19` matches the brief exactly. `CastSheetEp09` is registered in `src/Root.tsx:42`.
- Cast sheet rows match the brief. Row 1 has Onoda at ages 0 to 1 plus all seven poses at ages 0 and 1. Row 2 has Suzuki, Taniguchi, the hut and the jungle layer. Row 3 has the map, newspaper, orders card, leaflets, memorial and sword.
- `tsc --noEmit` is clean (re-run here). No hex literals or rgba in any new file (grep), so the palette is ink-only.
- Existing kit files are not in the diff package. Only `Root.tsx` and `package.json` were modified, additively.
- `ShoreMemorial` has candles and flowers only, with no figures (`JungleProps.tsx:439-498`).

## Visual review (cast sheet)
- **Faces:** the kit's standard dot-eye face, with no exaggerated features, no buck teeth and no squint. Nothing reads as a national stereotype.
  - Onoda's expressions are calm to stern.
  - Suzuki is plain and friendly.
- **Aging:** reads clearly across the four hero figures. Crisp khaki and black hair at 0 become halftone-faded khaki, growing paper patches, a frayed hem and paper-grey hair at 1. The greying shows only at the sides because the cap covers the crown, but that is acceptable.
- **Rifle:** always slung, upright at his side, or absent. Never aimed.
- **handOver:** the sword is upright and held in both hands with a slight bow. This is the right call. A level sword in profile would read as aiming. At 0.56 scale the pose is a bit crowded against the chest, but it reads as "something carried or offered".
- **Taniguchi:** the glasses are large, dark and round, and the grey hair is a bonnet-like halftone cap around the face. This is not a stereotype, but he looks slightly owlish. See Minor 1.

## Findings

### Minor
1. **Taniguchi glasses and hair read heavy.** `src/kit/figures/Taniguchi.tsx` (spectacle and hair paths, about lines 60-115). Thin the lens rims (use about `w*0.5` stroke) and shrink the lens radius about 15%. Pull the grey hair back so it reads as short hair and not a hood. This affects dignity slightly at close-up scale.
2. **Indentation drift in the cap group.** `src/kit/figures/Onoda.tsx` (the `<g transform="translate(0,-6)">` block, about lines 304-322) has children at the same indent as the parent `<g>`. Cosmetic only. Indent the children one level.
3. **Cast sheet label sizes of 13-16 px** (`src/CastSheetEp09.tsx:76-109`) are small, but they are review-only. They also match the earlier sheets' conventions, and the header at y=100/104 is likewise outside the safe area as in Ep08. No change needed.
4. **Jungle depth 1 is mostly hidden behind the nearer layers on the sheet** (`src/CastSheetEp09.tsx:92-94`). The implementer already noted that scenes should space the layers further apart. Optionally space the cast-sheet layers by 110 or more instead of 70 so that the khaki layer is legible.
5. **`ShoreMemorial` paper flower petals** (`src/kit/figures/JungleProps.tsx` petals array, about line 460) have low contrast against the paper background. They stay legible because of the outline. Optionally drop paper from the petal rotation and use only brick and mustard.

## Implementer concerns, assessed
- **Scratchpad overwrite:** not Important. It affects only temp files in the shared scratchpad. No project impact.
- **handOver upright:** judged correct and in the spirit of the "never aimed" rule. Beat 11 should stage it as the final quiet beat, and the scene should not rotate the figure to level.
- **Rifle muzzle above the shoulder when slung:** acceptable, since it is only carried.
- **Simplified map, with a thin Palawan:** acceptable for a poster style.
- **Beat 6 calendar pages and beat 7 island silhouette:** not kit items in the brief. Scenes will draw them. Not a finding.
