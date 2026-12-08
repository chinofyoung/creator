# Ep08 Task 1 review: 1859 figures, props, cast sheet

**Spec verdict: PASS**
**Quality verdict: PASS**

Counts: Critical 0, Important 0, Minor 6.

## Verified

- `npx tsc --noEmit` is clean.
- `package.json:18` has `still:cast08` exactly as the brief specifies. `Root.tsx:12` and `Root.tsx:40` register `CastSheetEp08`.
- Every interface in the brief exists, with the specified pose names and props. The extras (`tailStill`, `phase`, `gunsOut`, `RowBoat`, `FlagPin` and others) are optional and don't change the specified signatures.
- All four cast-sheet rows are present and match the brief.
- No existing kit file was touched. The new code imports from `shared`, `human`, `napoleonic` and `medieval`. I did not re-run the Ep01-07 md5 check and rely on the implementer's report. Nothing in the diff touches a file those sheets use.
- Palette: ink only. US troops are navy and navy2, Royal Marines are brick, and the pig is outline ink with paper points and a brick-tinted snout.
- Nested scale: both `FramedPortrait` (`PigWarProps.tsx:379`) and `RowBoat` (`PigWarProps.tsx:328`) wrap their children in `ParentScale.Provider value={screen}`. `screen` comes from `useScreenScale`, which already multiplies in any parent scale. Each nested figure therefore computes its own outline width from the true screen scale and doesn't inherit a scaled-up stroke. This avoids the Ep06 blob bug. In the sheet, the framed pig's lines are crisp.
- The Admiral's hat is a 0.76-scaled `Bicorne` that is passed `w / 0.76` (`Soldier1859.tsx:338-339`), so the stroke compensation is correct.
- Beat 4 safety: no pig pose looks hurt. `munch` has closed, blissful eyes and `tailStill` gives the curl without a wiggle. The farmer's `aim` pose is a thin level rifle line.
- Visual quality: the pig is cute and reads at every size, down to the 0.22-scale check in row 4. The sides are clearly distinct (navy kepi and plain coat against red coat, tall shako and white X). The warship has its funnel, smoke, three square-rigged masts, jibs and gun ports, so it reads as 1850s steam and sail.

## Concern assessment (implementer's list)

- **Admiral bicorne athwart vs fore-and-aft: Minor, not Important.** The brief only says "bicorne". The kit `Bicorne` is the established way to draw one, and it reads at once as an admiral at 1080x1920 poster scale. Nothing in the episode depends on the wearing style, and the telescope pose plus the epaulettes carry the identification. Fixing it would mean a new hat, which is a larger change for an invisible gain. Worth doing only if the Ep08 audience is expected to care. See Minor 1.
- **Pig head scaled 1.15 (outline about 15% heavier):** Minor and acceptable, because it adds to the cartoon read.
- **Smoke drawn in front of the sails:** a deliberate legibility choice. Fine.
- **Map labels hidden below scale 0.35:** fine.
- **Faces:** the "dark bob" read on the humans matches the existing kit. Not a regression.

## Findings

### Minor

1. **`src/kit/figures/Soldier1859.tsx:339`: the bicorne is worn athwart.** RN flag officers in 1859 wore the cocked hat fore-and-aft. If period accuracy matters, add an optional `foreAft` variant to `Bicorne` or draw a profile hat in the Admiral, rotating the existing path 90 degrees and moving the cockade to the side. Otherwise leave it.

2. **`src/CastSheetEp08.tsx:114-116`: Kaiser and warship overlap.** The ship's sea strip runs under the Kaiser's feet, and the "KAISER · TAP" label sits on the sea edge. Fix by moving the Kaiser to about x=430, or by passing `sea={false}` or a smaller scale to `Warship` on the sheet.

3. **`src/CastSheetEp08.tsx:118-125`: the row 3 props crowd each other.** The two island maps touch, and the second map abuts the fence. Spread them to about x=585, 775 and 960 or shrink them slightly. This affects the sheet only.

4. **`src/CastSheetEp08.tsx`, row 3 soldier labels (MARCH):** the feet of the marching soldiers, and the oar of the `row` pose, overlap the "MARCH" and "ROW" captions at about y=1255. Drop the label baseline about 14 px, or lift the figures.

5. **`src/CastSheetEp08.tsx`, row 4:** a roughly 170 px empty band sits between the row 3 labels (y about 1530) and the row 4 props (y about 1700). Tighten the row y values and give the framed portrait a bit more room. Cosmetic.

6. **`src/kit/figures/PigWarProps.tsx:14`: a local `useInk`.** It duplicates the one in `ItalianCities.tsx:12`, which is a small per-file helper. This is an established kit pattern and not worth fixing now. If a third copy appears, hoist it into `shared.tsx`. File sizes (about 100 to 400 lines each, 1915 in total) are reasonable, and I found no dead code.
