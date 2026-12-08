# Ep07 Task 1 report: evidence art and kit sheet

**Status:** DONE

## Files

Created:
- `src/kit/scenes/earhart-shapes.tsx` (193 lines): reusable silhouettes
- `src/kit/scenes/earhart-sea.tsx` (127 lines): ElectraOverSea, HowlandSpeck, SearchPlaneSea
- `src/kit/scenes/earhart-objects.tsx` (188 lines): ItascaCutter, RadioSet, SonarStrip
- `src/kit/scenes/earhart-map.tsx` (199 lines): WorldRouteMap, NikumaroroAtoll
- `src/KitSheetEp07.tsx` (94 lines): kit sheet, 2160 x 3360
- `docs/screenshots/kit-sheet-ep07.png`: the rendered sheet

Modified (append-only):
- `src/kit/scenes/index.ts`: four re-export lines for earhart-*
- `src/Root.tsx`: import plus `<Still id="KitSheetEp07" ...>`
- `package.json`: `"still:kit07": "remotion still src/index.ts KitSheetEp07 docs/screenshots/kit-sheet-ep07.png"`

Shared kit behaviour is unchanged. Nothing imports from an episode folder.

## Exports for later tasks

Every scene takes `SceneProps` (`w`, `h`, `drift` 0..1) and fills the Print image area. The viewBox is 800 x 620 with `slice`. All anchors are fractions of that box, so they are exact only in an 800:620 box, the same as earlier episodes.

| Scene | Extra props | Notes / anchors |
|---|---|---|
| `ElectraOverSea` | none | The Electra in plan view, seen from below, climbing across a pale sky above open ocean. Twin engines and twin tail fins read clearly. Not diving. |
| `WorldRouteMap` | `progress` 0..1 (default 1), `planned` (default true), `labels` (default true), `ring` (default true) | `progress` draws the red dashed flown route from Oakland east to Lae, with a red dot at its head. `planned` adds the unflown legs Lae → Howland → off the right edge as slate dashes. `labels` turns on the built-in LAE and HOWLAND tags (Special Elite, 38 px in the box, about 32 px at a 680-wide print). `ring` is the small slate ring around Howland; turn it off under a red MarkerCircle. Anchors: `WORLD_ROUTE_POINTS.{oakland, lae, howland}` as `{x, y}`. |
| `HowlandSpeck` | none | A top-down sea with one tiny pale island. There is no built-in ring. `HOWLAND_POINT = {x, y, r}`; the kit sheet uses MarkerCircle radius `r*w*1.6`. |
| `ItascaCutter` | none | Lake-class cutter in profile at dawn, with masts and slung radio aerials. |
| `RadioSet` | `dim` 0..1 (default 0) | 1930s receiver with a lit dial, headphones on the desk. `dim` darkens the room and kills the dial glow and wall halo (beat 7). |
| `SearchPlaneSea` | none | Navy scout biplane on a single float, over an empty swell. `drift` flies it right. |
| `NikumaroroAtoll` | none | Bold ring atoll built for small theory-card prints. `NIKUMARORO_POINT = {x, y, rx, ry}`. |
| `SonarStrip` | none | Side-scan sonar paper strip: tick marks only (no type), water-column band, and a blurred, lumpy, plane-shaped bright return with its acoustic shadow. `SONAR_BLOB = {x, y, rx, ry}`. |

Shapes in `earhart-shapes.tsx` that other tasks can reuse: `ElectraPlan`, `Floatplane`, `Cutter`, `Receiver` (needs `id`), `Headphones` and `SwellLines`.

Only WorldRouteMap has built-in rings or tags, and both can be turned off. No other scene has built-in type or rings, and none defines an unused Blur.

## Verification

- `npx tsc --noEmit`: 0 errors outside the existing `src/longform` ones.
- `npm run still:kit07` renders `docs/screenshots/kit-sheet-ep07.png`. I viewed it and iterated three times:
  - The Electra first read as nose-down. I re-posed it as climbing, to avoid any crash imagery.
  - The map's Howland was cropped at the right edge. I rescaled the map to 2.3 px/deg, so Howland now sits about 50 px inside.
  - The radio headphones were half off-frame. I moved them onto the desk.
  - The sonar return looked too crisp. I added more blur and lumps.
- Final sheet: every piece reads as one clear silhouette. The three overlay-anchor checks line up: a red loop on Howland, a red loop at Howland on the map with built-ins off plus a typed "7,000 MI TO GO" tag, and a red loop on the sonar blob plus a typed "2024 SONAR TARGET" tag.
- Ep06 regression check: re-rendered KitSheetEp06 to a scratch name. Its md5 matches `kit-sheet-ep06.png` (`ad285e996d50bc924323469ff880eb84`). The scratch file is deleted.
- Palette: only the D0–D6 duotone, plus PHOTO and INK for the map tags. RED appears only on the map route line and its head dot.
- No faces or figures anywhere.
- Scratch previews are in `/private/tmp/claude-501/s/575397903227/scratchpad/ep07t1/`.

## Concerns

- The map is a stylised equirectangular projection with simplified coastlines; it is not geographically precise. The route uses the main 1937 stops. Oakland sits near the left edge (x≈48 of 800), so a much taller-than-800:620 print would crop the start of the route.
- At its default `progress=1`, WorldRouteMap ends at Lae, which matches beat 3. Beat 2 should use the same map; animate `progress` from 0 to 1 there.
- The sonar blob is deliberately plane-shaped, as the brief asks. The VO and RULED OUT stamp carry the point that it was rocks.
- The built-in map tags measure ≈32 px effective at a 680 px-wide print. In smaller prints, use `labels={false}` and overlay kit Typed tags instead.

## Fix round 1

Responding to `task-1-review.md`.

- **Important, HOWLAND tag placement (`earhart-map.tsx`):**
  - The tag now hangs directly below the Howland dot on a short pale leader line, from (hx, hy+10) to (hx, hy+40).
  - It is right-aligned to hx+35, so its right edge sits at x 786 of 800, and it spans y 360–411.
  - It reads unambiguously as the label for the ringed mid-Pacific dot.
- **LAE tag:** moved up and to the left of the Lae dot (x 565–656, y 273–324), so it stays clear of the HOWLAND tag and the route head.
- **Minor 3, labels split:**
  - Added `laeLabel` and `howlandLabel`. Both default to `labels`, so `labels={false}` still turns both off and the old defaults are unchanged.
  - The kit sheet's last cell now shows `howlandLabel={false} ring={false}` (LAE tag only).
- **Verification:**
  - `npx tsc --noEmit`: 0 errors outside `src/longform`.
  - `npm run still:kit07` re-rendered. I viewed crops of the three map prints: the HOWLAND tag sits under the dot with its leader, and the LAE-only variant is correct.
- **Scope:** only `earhart-map.tsx` and `KitSheetEp07.tsx` were edited. Root.tsx and package.json are untouched.
- **Remaining Minors (1, 2, 4):** left as documented.
  - Minor 1: the atoll is generic. It is acceptable for the theory card, and it is not a map.
  - Minor 2: on prints narrower than 680 px, use `labels={false}` plus Typed overlays.
  - Minor 4: size the prints at about 800:620 so the anchors stay exact.
