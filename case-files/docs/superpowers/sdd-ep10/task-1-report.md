# Task 1 report: Ep10 evidence art and kit sheet

Status: DONE

## Files

| File | Lines | Contents |
|---|---|---|
| src/kit/scenes/oakisland-island.tsx | 149 | IslandFog, OakHollow |
| src/kit/scenes/oakisland-map.tsx | 131 | NovaScotiaMap |
| src/kit/scenes/oakisland-section.tsx | 220 | Strata (shared cross-section backdrop), LogShaftSection, FloodedShaft |
| src/kit/scenes/oakisland-dig.tsx | 240 | Headframe, CarvedStone, SinkholeSection |
| src/KitSheetEp10.tsx | 92 | kit sheet (2160 x 3360), 12 prints plus a row of 3 overlay checks |
| src/kit/scenes/index.ts | +4 lines appended | re-exports |
| src/Root.tsx | one Edit | import + `<Still id="KitSheetEp10">` after KitSheetEp09 |
| package.json | one Edit | `"still:kit10"` after still:kit09 |

All scenes use the 800 x 620 viewBox with `slice` and the D0–D6 slate duotone plus HalftoneBands. There is no red in the art. Built-in tags use PHOTO and INK in Special Elite.

## Scenes and props (all take SceneProps `w?`, `h?`, `drift?`)

- **IslandFog** (`drift` slides the fog banks and swell): a wooded island hump across flat water, half hidden in fog. No tags.
- **NovaScotiaMap** (`highlight = true`, `labels = true`, `drift`): the south shore from Lunenburg to Halifax. Land is pale and the sea is dark. Mahone Bay islands are drawn, and Oak Island is the palest speck, drawn a bit larger than true.
  - `highlight` draws a dashed slate ring on the island. Turn it off before overlaying a red MarkerCircle.
  - `labels` draws the HALIFAX and ATLANTIC tags at 42 px in-scene, about 34 px on the kit sheet.
- **OakHollow** (`drift` moves the clouds): a lone broad oak whose long low limb reaches over a shallow saucer hollow, with woods behind. No tags.
- **LogShaftSection** (`layers = 1`, `labels = true`): a fill-column shaft through banded earth.
  - Log platforms sit at 10–80 ft, drawn as rows of log ends, with a pale slab at 90 ft.
  - `layers` 0..1 reveals the 9 items from the top down, with the last one fading in. The slab comes last.
  - `labels` draws depth tags 30 FT, 60 FT and 90 FT (42 px) on the left, with leader lines. A slate depth ruler on the right is always shown and has no text.
- **CarvedStone** (no extra props): a rough slab on dark ground.
  - Its face carries randomized pits, gouges and nick clusters. Each mark is cut-looking, with a pale lip.
  - Weathered patches and a crack wipe parts of the face.
  - It is abstract by construction: no alphabet, no glyph set, no translation.
- **Headframe** (`drift` swings the bucket): a timber A-frame headframe with braces, a pulley wheel, rope and bucket. It stands over a planked shaft mouth, with spoil heaps either side and woods behind.
- **FloodedShaft** (`water = 0.5`, `drift` moves the ripples): a timbered open shaft near the shore, with the sea on the right.
  - A dashed sea-level line runs across the section.
  - `water` 0..1 fills the shaft from the bottom; at `water = 1` it reaches sea level.
  - Seepage streaks show in the seaward wall. No tunnels are drawn.
- **SinkholeSection** (`drift` moves the ripples): layered bedrock under a slight dip in the ground. A small, part-flooded natural cavity has fissures running up toward the dip and out to the sea.

## Anchors exported (fractions of the 800 x 620 box)

- `NS_MAP_POINTS.oakIsland {x, y, rx, ry}`: the ring size matches the built-in ring. Also `.mahoneBay` and `.halifax`.
- `ISLAND_FOG {x, y}`: the island crest.
- `OAK_HOLLOW {x, y, rx, ry}`: the hollow. `OAK_BRANCH {x, y}`: the tip of the oak's long limb.
- `LOG_SHAFT {x, top, halfW, depth(ft), stone {x, y}}` and `LOG_SHAFT_TAGS = [30, 60, 90]`: shaft depth markers.
- `CARVED_STONE {x, y, rx, ry}`: the marked face.
- `HEADFRAME {top {x, y}, shaft {x, y}}`: the pulley and the shaft mouth.
- `FLOODED_SHAFT {x, top, bottom, seaLevel}` and `floodedWaterY(water)`: the water level, as a y fraction.
- `SINKHOLE_CAVITY {x, y, rx, ry}`.

## Kit sheet

`docs/screenshots/kit-sheet-ep10.png`, rendered by `npm run still:kit10`. I viewed it and iterated twice:

- **Map:** swapped the land and sea tones so the coast reads, and made Oak Island a pale land speck with no halo.
- **Log shaft:** rescaled it so the 90 FT tag isn't clipped by the print crop.
- **Carved stone:** made the marks larger and higher-contrast.

The kit sheet holds:

- **Prints:** every scene, plus mid-states: map with ring and labels off, log shaft at layers 0.4, at 1 and with labels off, and flooded shaft at water 0.15 and 1.
- **Overlay-check row:**
  1. Map with ring and labels off, a red MarkerCircle at `NS_MAP_POINTS.oakIsland`, and a typed "MAHONE BAY · NOVA SCOTIA".
  2. FloodedShaft at water 0.6 with the marker note "WHY?" placed using `floodedWaterY`.
  3. OakHollow with a red MarkerCircle at `OAK_HOLLOW` and a typed "THE STORY · 1795".

## Verification

- **tsc** (`npx tsc --noEmit`): no errors in any file I touched. The only errors are the known src/longform ones, plus new errors in `src/episodes/ep09/Ep09.tsx`: it can't find `./scenes/Beat0x…`. That is another agent's episode work in progress and is not caused by this task.
- **Regression check:** I re-rendered KitSheetEp09 to `/private/tmp/claude-501/s/575397903227/scratchpad/kit09-check.png`. Its md5 is `1266a6b26dfa1ef6e5a6a3b55f82f412`, identical to `docs/screenshots/kit-sheet-ep09.png`.

## Concerns / notes for Task 3

- **Built-in tags and the safe area:** the tags sit at the left edge (LogShaftSection), at the top right (HALIFAX) and at the bottom centre (ATLANTIC) of the 800 x 620 box. Task 3 must check them against x ≤ 950 and the 154/1498 y limits at its actual print placement, or pass `labels={false}`.
- **Map overlay:** beat 2 overlays its own tag, so pass `labels={false}`. Use either `highlight` or a red MarkerCircle, never both.
- **Print crop:** Print crops the 800 x 620 art top and bottom (slice). Anchors are fractions of the full box, so use the same w/h box when overlaying, as the kit-sheet checks do.
- **Map accuracy:** the coastline is a simplified sketch, not survey-accurate. It is fine as evidence art.

## Fix round 1

- **I1, NovaScotiaMap** (src/kit/scenes/oakisland-map.tsx, now 131 lines):
  - **Polarity:** land is now clearly lighter than the sea. Land uses a D5 to D4 gradient under the halftone, and the sea is D1 to D0 (slate). Mahone Bay islands are D5.
  - **ATLANTIC tag:** moved onto open sea at (430, 420). Its bottom edge is at about y 477, well clear of the bottom crop.
  - **Oak Island ring:** about 1.8x larger (rx 46 to 82, ry 34 to 60), drawn with a 5 px PHOTO dashed stroke. `NS_MAP_POINTS.oakIsland` rx/ry follow from `RING`, so they match automatically. The kit-sheet overlay check's red MarkerCircle uses them.
  - **Halifax marker:** the stray square is now an intentional city dot (r 10, D0 fill with a D6 stroke).
  - **Props:** `labels` and `highlight` off still work. The ring-off print and the overlay-check print show neither the ring nor the tags. No red in the art.
- **Minor, LogShaftSection** (oakisland-section.tsx, now 222 lines): each depth tag now fades in with its own layer, so at layers 0.4 only 30 FT shows. oakisland-dig.tsx is untouched at 240 lines.
- **Verification:**
  - tsc: no new errors. Only the known src/longform errors and the other agent's in-progress src/episodes/ep09 errors remain.
  - `still:kit10` re-rendered and viewed. The map reads as pale land over a dark sea.
  - KitSheetEp09 re-rendered to /private/tmp/claude-501/s/575397903227/scratchpad/kit09-check2.png. Its md5 is `1266a6b26dfa1ef6e5a6a3b55f82f412`, unchanged.
