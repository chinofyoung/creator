# Task 1 report: Ep02 (Roanoke) evidence art and kit sheet

Status: DONE_WITH_CONCERNS (the concerns are minor; see the end).

## Files
New:
- `src/kit/scenes/roanoke-sea.tsx` (229 lines): Galleon, ShipDeparting, ArmadaHorizon, StormShip
- `src/kit/scenes/roanoke-land.tsx` (246 lines): EmptyPalisade, DismantledClearing, CroatoanShoreDusk (plus the private helpers Stakes, Pine and LongHouse)
- `src/kit/scenes/roanoke-objects.tsx` (208 lines): CarvedPost, CradleQuill, DigTrench, CARVED_POST_WORD
- `src/kit/scenes/roanoke-map.tsx` (111 lines): OuterBanksMap, OUTER_BANKS_POINTS
- `src/KitSheetEp02.tsx` (2160x3360): exports `KitSheetEp02`, `KIT02_W` and `KIT02_H`
- `docs/screenshots/kit-sheet-ep02.png`

Edited:
- `src/Root.tsx`: imports and registers `<Still id="KitSheetEp02" />`. No other change.
- `package.json`: adds `"still:kit02"` exactly as the brief gives it. No other change.
- `src/kit/scenes/index.ts`: four appended `export { … } from "./roanoke-*"` lines. The file is a pure re-export file, so this is the route the caller allowed. Nothing existing was changed.

**How to import:** the new scenes come through the kit barrel, so Ep02 can do `import { CarvedPost, OuterBanksMap, ... } from "../../kit"`, the same way Ep01 does.

I touched nothing in `src/episodes/ep01/` and no other existing `src/kit` file.

## Exported scenes and props
Every scene follows the Ep1 convention:
- `SceneProps = { w?: number; h?: number; drift?: number }`.
- The drawing area is 800x620 with `xMidYMid slice`, and the scene fills its box, so omit `w` and `h` inside a Print.
- `drift` (0..1) moves fog, smoke, water or the ship slightly.
- They use only the duotone tones D0 to D6 and halftone bands. The one exception is `OuterBanksMap`'s optional `routeColor`, described below.
- Every scene is a pure function of its props, and its SVG ids are unique per instance.

| Export | Props | Beat | Silhouette |
|---|---|---|---|
| `EmptyPalisade` | `SceneProps` | 1 | A palisade of sharpened stakes running away from the eye in fog, with the gate gap open; coastal pines faint behind |
| `OuterBanksMap` | `SceneProps & { highlight?: "roanoke" \| "croatoan" (default "roanoke"); route?: boolean (default false); progress?: number (0..1, default 1, draws the route from Roanoke); routeColor?: string (default D0; pass RED for the beat 8 marker line); labels?: boolean (default true) }` | 2, 8 | A duotone Outer Banks: dark mainland, the barrier islands, and Roanoke Island in the sound. The highlighted island gets a lit halo, a dashed ring and a full-strength tag; the other tag is dimmed. Typed tags "ROANOKE" and "CROATOAN" are 44 units. |
| `CradleQuill` | `SceneProps` | 3 | A hooded wooden rocking cradle, with a quill standing in an inkpot beside it. No people. |
| `ShipDeparting` | `SceneProps` | 4a | A galleon sailing away to the right with a wake, and a dark shore with grass in the bottom-left foreground |
| `ArmadaHorizon` | `SceneProps` | 4b | A line of about 10 galleons on a smoky horizon, small and pale on the wings, with a flagship nearest at the centre |
| `DismantledClearing` | `SceneProps` | 5 | Inside the palisade: one bare house frame (posts, tie beam, rafters), a second frame half taken down, timbers stacked on the ground, post stubs of a third house |
| `CarvedPost` | `SceneProps & { reveal?: number }` (0..1, default 1) | 6 | A close-up of a weathered post face (grain, a split, a knot) with "CROATOAN" in knife-cut capitals across it: a dark groove with a lit lower lip. See the reveal notes below. |
| `CroatoanShoreDusk` | `SceneProps` | 8 | Croatoan Island at dusk seen from the water: a low line of pines and oaks, three arched-roof houses, two thin columns of cook-fire smoke, a small fire glow and a canoe on the beach. No figures. |
| `StormShip` | `SceneProps` | 9 | A galleon heeled about 17° between dark swells under rain and a cloud base, with spray at the bow |
| `DigTrench` | `SceneProps` | 11 | An archaeological trench: a banded strata wall, a dark pot shard exposed in one layer, survey stakes and string, and a large lit trowel stuck in the spoil heap |

**Extras:**
- `Galleon { fill?=D0, sail?, rigging?=true, flags?=true }` is a flat late-1500s galleon `<g>`. The waterline is at y=0 and the bow points right; it spans x from -232 to +300, and the main masthead is at y≈-404. It is reusable, for example for a small icon.
- `CARVED_POST_WORD = { x, y, w, h }` gives the carved word's box as fractions of the scene box, for placing a MarkerCircle or a light sweep.
- `OUTER_BANKS_POINTS = { roanoke: {x,y}, croatoan: {x,y} }` gives the island centres as fractions, for placing a red MarkerCircle or MarkerArrow over the print, like `EMPTY_DECK_GAP`.

**CarvedPost reveal:**
- Each of the 8 letters owns 1/8 of the range.
- A letter's cuts draw on over the first 40% of its slot, then it holds whole. So a still almost always shows whole letters, and in motion each letter visibly carves in turn.
- reveal 0.25 shows "CR", 0.3 shows "CRO", 0.6 shows "CROAT" and 1 shows "CROATOAN".
- Drive it, for example, with `reveal = seg(f, a, a + 45)`, and sync `ep02/carve` to the start.

## Respectful portrayal
- **CroatoanShoreDusk** shows only the island, houses and smoke, as a calm, domestic, peaceful evening.
  - The houses are the arched-roof Carolina Algonquian type.
  - There are no people at all, so there is no caricature, no headdress and no "savage" framing.
- **The map** names the island "CROATOAN" and nothing else.
- **No other scene** depicts Native people.

## Verification
- `npx tsc --noEmit`: clean, with no errors in any file.
- `npm run still:kit02` rendered `docs/screenshots/kit-sheet-ep02.png`. I viewed it at full size and at about 0.71 scale, where each print is about 300 px wide, about what a phone shows for a mid-size print. I iterated three rounds:
  - **Round 1 fixes:** I snapped CarvedPost to whole letters, because at 0.3 a half-cut "O" read as a "7". I replaced the lollipop-like trees, enlarged the Croatoan houses, and replaced the StormShip "headlight" glows with a horizon band and irregular spray. I also brightened DigTrench and enlarged its trowel.
  - **Round 2 fix:** I rebuilt the pine shape as one mass and added a soft treeline behind the palisade, so the blurred pines no longer read as smoke.
  - **Final:** each of the 10 scenes reads with one dominant silhouette at phone scale. CarvedPost reads letter by letter: "CRO" at 0.3, "CROAT" at 0.6 and "CROATOAN" at 1, all clean and legible.
- **Kit sheet md5:**
  - The baseline in `snap/kit-sheet.md5` is `4e538ab8…`, and the on-disk `docs/screenshots/kit-sheet.png` still matches it.
  - A fresh render to `docs/screenshots/kit-sheet-check.png` gave `b262d162…`, so it differs. I diffed the pixels through BMP conversion:
    - 4,319 channel values differ, all inside one box: x 1882–1907, y 2521–2603.
    - That box is the end of the "[Mary Celeste]." caption pill. The full stop now sits inside the red keyword tag instead of after it.
  - The cause is the concurrent agent's edit to `src/kit/Caption.tsx`, which was modified at 01:31 and differs from `snap/base1` ("punctuation glued to a keyword rides inside the red tag"). It is not anything I changed.
  - Apart from that pill, the render is byte-identical. I deleted the scratch file.
- PNGs are only in `docs/screenshots/`.

## Concerns
1. **Caption change in kit-sheet.png:** a re-render of `kit-sheet.png` no longer matches its md5, because the other agent changed Caption.tsx (the red tag now includes trailing punctuation). That is expected from their work, not a regression from Task 1. The Ep01 stills will likely change for the same reason.
2. **Map geography:** OuterBanksMap is a stylised map, not an accurate survey. The mainland and Albemarle Sound are simplified, and Croatoan is placed at the Cape Hatteras / Buxton area.
   - The tags are 44 units, so they reach 32 px or more only when the print's image area is at least about 580 px wide.
   - The map's route is dark by default. Pass `routeColor={RED}` for beat 8, which treats it as a marker line. Or leave the route off and overlay a kit `MarkerArrow dashed` using `OUTER_BANKS_POINTS`.
3. **Ships:** the Armada and the departing ship use the same Galleon silhouette. The Armada's far ships are small and blurred, which reads as a fleet at print size but becomes texture in a very small print.
4. **CarvedPost crop:** the word sits slightly above the centre (y 244–354 of 620). It suits landscape prints; in a tall print the slice crop keeps the word but loses the post's edges.
