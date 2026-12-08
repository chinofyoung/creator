# Task 1 review: Ep04 evidence art and kit sheet

## Spec verdict: PASS (✅)

Coverage against the brief:
- All nine scenes exist: LighthouseStorm, HebridesMap (`highlight`), KeepersKitchen (`hour`/`minute`, wall clock), SteamerDarkLight, ReliefShipSeas, CoatHooks (`coats` 0..3, clamped), WestLanding, EmptySeaCliffs, LighthouseBeamDusk.
- Files are split as `flannan-*.tsx`, all under 350 lines (the largest is 188). Re-exports are appended to `src/kit/scenes/index.ts` and nothing existing was changed.
- `KitSheetEp04.tsx` is registered in Root, and `still:kit04` is in package.json exactly as the brief gives it.
- The sheet renders all 9 scenes plus the variants: map flannan/lewis, coats 0/1/3, and two anchor checks.
- Constraints hold:
  - Inks are the duotone D0-D6 only. No RED sits in any scene; RED appears only via MarkerCircle and MarkerNote on the sheet.
  - No figures anywhere, and no invented log or record text. The only in-art type is the map tags "EILEAN MÒR" and "LEWIS".
  - The kitchen has a bare table and an upright chair, with no untouched meals and no overturned chair.
  - `labelSize` is 34.
  - No scene file imports an episode.
  - The sheet-level safe-area limits (y<154, y>1498, x>950) do not apply to this sheet. They apply to later placement.
- Scene-to-scene imports: `flannan-sea.tsx` and `flannan-island.tsx` import only the helper file `flannan-shapes.tsx`, not another scene. That matches the voynich and roanoke helper-file pattern.
- Ep03 md5 is `695cf93d…`, matching the implementer's claim. The only shared-kit edit is five appended lines in `scenes/index.ts`. There is no regression path to Ep01–03, and the barrel adds no name collisions.

## Quality findings

Critical: 0. Important: 0. Minor: 8.

### Minor
1. `src/kit/scenes/flannan-island.tsx:21` has a stale docstring that says "zig-zag stair". The redraw is a single flight, and the implementer's own report says so.
2. Dead `<Blur>` defs:
   - `flannan-island.tsx:48` defines `id("b")` (sd 12) in WestLanding, but only `b4` is used.
   - `flannan-map.tsx:77` defines `id("b")` in HebridesMap, and it is never referenced.
   - Both add an unused filter per instance.
3. `flannan-map.tsx:106` and `flannan-island.tsx` (the dashed crevice ring, line ~88 of the file) bake dashed rings into the art, with no prop to turn them off. They double up with the red MarkerCircle that beats 2 and 8 will add. Add a `ring?: boolean` prop (default true), or drop the ring from WestLanding, since the red circle replaces it. Magic numbers `ringR` 44/120 and `+60` are inline.
4. `HebridesMap` tags have a fixed 40-unit font size and hard-coded text, with no `size` prop. At a Print inner width of about 640 px they render at about 32 px, right at the minimum, and they fall below 32 in any narrower print. Beat 2 will also type "EILEAN MÒR · OUTER HEBRIDES" separately, so the art duplicates the label. Expose `labelSize`, or have Task 2 size the print for at least 640 px.
5. The map coastlines are hand polygons (`flannan-map.tsx:14-30`). The Flannan–Lewis offset is correct (about 0.5° of longitude, about 32 km). The mainland coast is a loose zig-zag, and the Lewis and North Uist outlines are crude. This is acceptable for a stylised evidence print, but the episode should not claim the map is to scale.
6. The WestLanding "bent railing" is a small squiggle on the sheet (about 15 px in the 1540-wide render). The turf clods at the top right are nearly invisible. The beat's key content (bent railings and torn turf) will be weak at phone size. Consider a larger bent span, or let the red circle and tag carry it.
7. Small visual artifacts on the sheet:
   - LighthouseStorm's pale cloud-break ellipse (`flannan-sea.tsx:27`) reads as a flat floating oval.
   - SteamerDarkLight has a tiny triangle at the right end of the island base, from the `ISLAND_PATH` end point.
8. The kitchen clock defaults to 8:45 (`hour=8, minute=45`). It is a prop, so it is fine, but the episode must not caption or voice a time. The record gives none. Consider defaulting to a neutral, obviously decorative position or noting this in the brief for Task 2.

Not findings, but noted for Task 2:
- Generic kit export names (`Steamer`, `LighthouseStation`) could collide with later episodes.
- `coatCentre(2)` is the left-behind coat, because coats fill from the right. The report states this clearly.
- Anchor fractions are exact only at about 800:620 aspect, because of the slice crop. The sheet's overlays line up.
