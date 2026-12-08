# Ep08 Task 1 report: evidence art and kit sheet

**Status:** DONE

## Files

Created:
- `src/kit/scenes/intrusion-shapes.tsx` (205 lines): shared shapes
- `src/kit/scenes/intrusion-tv.tsx` (173): CrtStatic, NewsDeskTv, BlankFigureTv, LivingRoomTv
- `src/kit/scenes/intrusion-city.tsx` (222): ChicagoTowers, BroadcastTower, MicrowaveDish
- `src/kit/scenes/intrusion-rack.tsx` (117): SwitchRack
- `src/KitSheetEp08.tsx` (93): kit sheet modelled on KitSheetEp07, 2160 x 3360
- `docs/screenshots/kit-sheet-ep08.png`
- `docs/screenshots/ep08t1/blank-figure-zoom.png` (scratch: a close crop of BlankFigureTv)

Edited, additive only:
- `src/kit/scenes/index.ts`: four export lines appended.
- `src/Root.tsx`: one Edit. It adds the `KitSheetEp08` import just above `export const RemotionRoot`, and the `<Still id="KitSheetEp08" …/>` as the first child of the fragment. Both went in one small contiguous hunk so nothing near the Ep07 lines was touched.
- `package.json`: one Edit adding `"still:kit08"` after `still:kit07`.

No shared kit file, episode folder or other episode's art was changed.

## Exported components (all in the 800 x 620 viewBox, `preserveAspectRatio slice`, SceneProps `w h drift`)

| Component | Extra props | Notes |
|---|---|---|
| `CrtStatic` | none | Rabbit-ear CRT on a low table in a dark room. `drift` re-rolls the snow (a new frame every 1/24). |
| `ChicagoTowers` | `labels?: boolean` (default true) | Night skyline. The stepped tube tower and the tapered cross-braced tower each carry twin antennas. The built-in tag "TV ANTENNAS" is 42 px in the box (about 33 px effective at a 680-wide print), sits top-left at x 30–~336 and y 150, with leaders to both tips. Use `labels={false}` when overlaying "WGN-TV · CHICAGO". |
| `NewsDeskTv` | `black?: 0..1` | The tube shows an empty anchor desk and empty chair. `black` cuts the picture to black and kills the room glow. A faint dying line shows for 0.5<black<1. |
| `BlankFigureTv` | none | A plain, smooth oval head on neck and shoulders, flat slate, with no features or marks across it. Behind it is a static sheet of vertical corrugated metal. `drift` sways it ±4° and moves a faint interference strip that stays over the shoulders. |
| `SwitchRack` | `flip?: 0..1` | A rack with a monitor, three meters, a big lever on a plate with two lamps, and a patch bay. `flip` throws the lever left to right (eased), swaps the lit lamp and clears the monitor's snow. |
| `LivingRoomTv` | none | A wingback armchair from behind facing a glowing TV across a dark room. `drift` re-rolls the snow and flickers the glow. |
| `BroadcastTower` | `beacon?: 0..1` (default 1) | A guyed lattice tower with a hut, night sky and a RED beacon plus glow. Blink it via `beacon`. |
| `MicrowaveDish` | `beam?: 0..1` (default 1) | A rooftop drum dish on a mast, aimed at a distant lattice tower over the city. `beam` reveals 7 pale arcs until they reach the tower. |

Shapes, also exported: `TvSet` (props `id`, `fill`, `trim`, `ears`, `children` clipped to the tube), `TV_SCREEN`, `StaticNoise`, `LatticeTower`, `ArmchairBack`, `CityBlocks`, `MicrowaveDrum`.

Anchors (fractions of the 800 x 620 box, exact in an 800:620 box):
- `BLANK_FIGURE_HEAD {x, y, r}`: head centre and radius.
- `CHICAGO_ANTENNAS {left, right}`: antenna tips (the antennas run downward from these points).
- `TOWER_BEACON {x, y}`
- `MICROWAVE_DISH {dish, tower}`: the tower point is the lattice top. In the kit sheet the loop was centred 40 px below it.
- `SWITCH_PIVOT {x, y}`: the lever pivot.

## Verification

- `npx tsc --noEmit`: clean, with no errors outside src/longform, and none at all in this run. An extra `--noUnusedLocals --noUnusedParameters` pass shows nothing in the intrusion files or KitSheetEp08. Every `<defs>` id is used.
- `npm run still:kit08` → `docs/screenshots/kit-sheet-ep08.png`, viewed. There are 12 prints, including the black 0.6 and 1 mid-states, flip 0, 0.5 and 1, and beam 0.4. There are 3 anchor checks:
  - a red loop on the blank head;
  - the dish at full beam with a loop on the tower and the marker note "WHO HAD THE GEAR?";
  - the skyline with `labels={false}`, loops on both antenna tips and a typed "WGN-TV · CHICAGO" tag.
- Each print reads as one silhouette.
- Iteration 1 fixed the following:
  - An interference band across the figure's head read like a visor or glasses. It was moved down onto the shoulders.
  - The antenna tips, the beacon and the rabbit ears were cropped at the print tops. All were moved down.
- BlankFigureTv was checked in a close crop (`docs/screenshots/ep08t1/blank-figure-zoom.png`). It is a generic featureless silhouette: no angular head, glasses, hair styling, suit or tie, and the stripes are static corrugation, not a rotating pattern.
- Ep07 regression check: KitSheetEp07 was re-rendered to a scratch file. Its md5 is identical to `kit-sheet-ep07.png` (a7c5455abd2fff3b4f44bcde4907283a). The scratch file was deleted.
- No type is inside the art apart from the optional ChicagoTowers tag. Palette: the noir inks, with D-tones from tones.tsx. Static uses slate and fog only, with no colour bars.

## Concerns

1. The BroadcastTower beacon uses RED inside a print. The brief explicitly asks for a "red beacon" / "blinking red beacon", but this is the only red pixel inside any Ep08 print. Pass `beacon={0}` (it dims to 35%) or swap the colour if the reviewer objects.
2. ChicagoTowers suggests two real Chicago towers (a stepped tube tower and a tapered X-braced tower), but neither is named. The built-in tag says only "TV ANTENNAS", to avoid asserting which station transmitted from which building. Task 3 should probably use `labels={false}` and overlay the scripted "WGN-TV · CHICAGO" tag, since the two tags would compete.
3. Root.tsx placement: the KitSheetEp08 `<Still>` sits first in the fragment rather than after KitSheetEp07, and its import sits just above `RemotionRoot`. This kept the single additive Edit contiguous and away from lines the concurrent Ep07 agent may be editing. It has no functional effect.
4. The NewsDeskTv studio picture is simple (a backdrop, an empty chair back and a lit desk edge). It reads as an "empty desk" at print size, but the chair is subtle.
