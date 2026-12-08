# Task 1 report: Ep04 (Flannan Isles) evidence art and kit sheet

Status: DONE_WITH_CONCERNS (minor; see the end).

## Files
New:
- `src/kit/scenes/flannan-shapes.tsx` (120 lines): shared drawing parts. `LighthouseStation` and `Steamer` are re-exported. `Rain`, `WaveDashes` and `ISLAND_PATH` are internal helpers.
- `src/kit/scenes/flannan-sea.tsx` (188 lines): LighthouseStorm, SteamerDarkLight, ReliefShipSeas, LighthouseBeamDusk
- `src/kit/scenes/flannan-map.tsx` (115 lines): HebridesMap, `HEBRIDES_POINTS`
- `src/kit/scenes/flannan-interior.tsx` (175 lines): KeepersKitchen, CoatHooks, `KITCHEN_CLOCK`, `COAT_HOOKS`, `coatCentre`
- `src/kit/scenes/flannan-island.tsx` (158 lines): WestLanding, EmptySeaCliffs, `WEST_LANDING_CREVICE`
- `src/KitSheetEp04.tsx` (2160x3360): exports `KitSheetEp04`, `KIT04_W` and `KIT04_H`
- `docs/screenshots/kit-sheet-ep04.png`

Edited:
- `src/Root.tsx`: one import line and `<Still id="KitSheetEp04" … />`. No other change.
- `package.json`: adds `"still:kit04"` exactly as the brief gives it. No other change.
- `src/kit/scenes/index.ts`: five appended re-export lines. Nothing existing was changed.

I touched no existing kit file or episode, and nothing in `episodes/` or `public/`. I ran no git commands, no npm install and no subagents.

**How to import:** everything comes through the kit barrel, for example `import { CoatHooks, coatCentre, HebridesMap } from "../../kit"`.

## Exported scenes and props
All scenes follow the kit convention:
- `SceneProps = { w?, h?, drift? }`, with an 800x620 viewBox and `xMidYMid slice`. Omit `w` and `h` inside a Print.
- Every scene is a pure function of its props, and SVG ids are unique per instance (`useIds`).
- Inks: duotone D0 to D6 only. No RED in any scene.
- No people or figures anywhere.

| Export | Props | Beat | Silhouette |
|---|---|---|---|
| `LighthouseStorm` | `SceneProps` (`drift` lifts the surf) | 1 | The station (tower, gallery, lantern, keepers' block, wall) on a cliff-top rock, backlit by a pale break in the clouds. Surf breaks at the foot, with rain and a dark cloud base. |
| `HebridesMap` | `SceneProps & { highlight?: "flannan" \| "lewis" \| "none"; labels?: boolean }` (defaults `"flannan"`, `true`) | 2 | A duotone map of Lewis and Harris, North Uist, Skye and the mainland coast, with a half-degree graticule. The Flannan Isles are a cluster of dots out west. The highlighted place gets a lit halo, a dashed ring and a full-strength tag; the other tag is dimmed. Tags read "EILEAN MÒR" and "LEWIS" (Special Elite, 40 units). |
| `SteamerDarkLight` | `SceneProps` (`drift` moves the waves and steamer) | 4 | Night. A steamer with lit portholes passes left of centre, with reflections in the water. The island and station sit on the horizon at right, and the lantern is **dark**. |
| `ReliefShipSeas` | `SceneProps` (`drift` sways the ship) | 5 | The relief steamer climbs a big swell bow-up, with spray over the bow and rain. |
| `KeepersKitchen` | `SceneProps & { hour?: number; minute?: number }` (defaults 8 and 45) | 6 | A big wall clock with stopped hands over a bare table, one upright chair, a cold range with its door shut, and a shelf. Nothing is on the table and no chair is overturned. The hand position is decorative and makes no claim about the real time. |
| `CoatHooks` | `SceneProps & { coats?: number }` (0..3, default 1; rounded and clamped) | 7 | A hook board with three iron hooks on a pale whitewashed wall. Coats fill from the right. With `coats=1`, hooks 0 and 1 are bare (each with a soft shadow) and one long oilskin hangs on hook 2. |
| `WestLanding` | `SceneProps` (`drift` lifts the surf) | 8 | A strata-lined cliff face. One long concrete stair runs from the top-left down to a landing stage at the sea, with posts and a railing. The middle railing span is bent and twisted, with posts knocked flat. The emptied high crevice is a dark slot near the top, inside a pale dashed ring. Torn turf clods sit on the cliff top. Surf breaks at the landing. |
| `EmptySeaCliffs` | `SceneProps` (`drift` moves the waves) | 9 | Looking down between two dark cliff edges at empty grey sea, with surf at the foot of each cliff and a high horizon. |
| `LighthouseBeamDusk` | `SceneProps` (`drift` swings the beam about 14° upward) | 11 | Dusk. The station on its rock in silhouette, with the lantern lit, a glow, and one long fading beam out over the sea to the left. |
| `LighthouseStation` | `{ fill?, glass?, house? }` | – | A reusable `<g>`. The base is at y=0 and the lamp centre at (0,-212). |
| `Steamer` | `{ fill?, ports?, smoke? }` | – | A reusable `<g>`. The waterline is at y=0 and the bow faces right. |

**Anchors, as fractions of the 800x620 scene box, for overlays.** They hold exactly only when the image area matches the 800:620 aspect; as with earlier anchors, the slice crop shifts them otherwise.
- `coatCentre(i)` returns `{ x, y, rx, ry }`: the body of the coat on hook i. Use `coatCentre(2)` for the red circle around the left-behind coat. Checked on the sheet: the bottom-left slot shows a `MarkerCircle` with `rx + 30` and `ry + 10`, plus a "?" MarkerNote about 250 px left of centre and 120 px up at a box width of 640. The "?" sits in the gap beside the bare hooks.
- `COAT_HOOKS`: the three peg positions `{ x, y }`, left to right.
- `WEST_LANDING_CREVICE` is `{ x, y, r }`. Use it for the red circle or as the target of the red string. Checked on the sheet: the bottom-middle slot.
- `KITCHEN_CLOCK` is `{ x, y, r }`: the clock face.
- `HEBRIDES_POINTS` is `{ flannan, lewis }`.

## Verification
- **Typecheck:** `npx tsc --noEmit` is clean apart from `src/longform`, which was ignored as instructed.
- **Kit sheet:** `npm run still:kit04` rendered `docs/screenshots/kit-sheet-ep04.png` (md5 `ec74adf4…`). I viewed the whole sheet and cropped rows at about 0.74 scale. It took three rounds:
  1. **Round 1:** in LighthouseStorm the tower was small and lost in the cloud base, so I made the station 1.15x, lowered the rock, thinned the cloud and moved the light break behind the tower. In WestLanding, the zig-zag stair under the crevice ring read as a creature's open mouth and eye, which is off-tone. I redrew it as a single long flight with a short turn, a craggier cliff edge, sloping strata, and a horizontal slot for the crevice, set away from the stair.
  2. **Round 2:** I thickened the railing (4.5) and the bent span (5.5) so the damage reads at phone size.
  3. **Final result:** all 12 prints read with one clear silhouette. CoatHooks with `coats=1` clearly shows two bare hooks and one hanging oilskin. `coats=0` and `coats=3` render correctly too.
- **Ep03 md5 check:** I re-rendered `KitSheetEp03` to `docs/screenshots/kit-sheet-ep03-check.png`, which gave `695cf93d9495f935adb4dd32a77a699a`. That is identical to the existing `kit-sheet-ep03.png`. I deleted the scratch file.
- PNGs are only in `docs/screenshots/`. The only extra crops went to the session scratchpad, outside the project.

## Concerns
1. **Map geography:** the coastlines are simplified hand polygons. The mainland coast is a stylised zig-zag, and inside a Print the slice crops the north tip of Lewis slightly. The Flannan Isles sit in the right place relative to Lewis, about 0.6° of latitude east-west apart.
2. **The "Ò" in the map tag:** it renders correctly in Special Elite (verified on the sheet).
3. **Hook order:** CoatHooks fills coats from the right, so the left-behind coat is on the right hook. Use `coatCentre(2)` for the circle, and put the "?" on the left in the gap, as on the sheet.
4. **Dashed rings:** the map and WestLanding both carry built-in pale or dark dashed rings. The red MarkerCircle goes over the WestLanding one; that looks fine, but it doubles up a little.
5. **ReliefShipSeas:** the spray partly covers the bow. It reads as a ship in heavy seas, but the steamer silhouette is smaller and busier than the Ep02 StormShip.
6. **Kitchen clock:** the stopped hands show 8:45 by default. The record doesn't give a time, so the episode shouldn't caption one.
