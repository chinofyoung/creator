# Ep05 Task 1 report: D.B. Cooper evidence art and kit sheet

**Status:** DONE_WITH_CONCERNS (minor, see the last section)

## Files

New:
- `src/kit/scenes/cooper-shapes.tsx` (237 lines): shared shapes for this episode (the 727, figure, pines, truck, briefcase, sack, packs, bill)
- `src/kit/scenes/cooper-air.tsx` (161 lines): JetNightStairs, TarmacFuelTruck, AirstairForest
- `src/kit/scenes/cooper-objects.tsx` (234 lines): TicketStub, BriefcaseSeat, MoneyParachutes, RiverbankBills
- `src/kit/scenes/cooper-map.tsx` (122 lines): WashingtonSearchMap
- `src/KitSheetEp05.tsx`: the kit-sheet still (2160x3360)
- `docs/screenshots/kit-sheet-ep05.png`: the rendered sheet

Edited, append only:
- `src/kit/scenes/index.ts`: re-exports for the four new files
- `src/Root.tsx`: `<Still id="KitSheetEp05" …>` plus its import
- `package.json`: `"still:kit05": "remotion still src/index.ts KitSheetEp05 docs/screenshots/kit-sheet-ep05.png"`

No existing kit behaviour was changed. The rain comes from the existing `Rain` helper in `./flannan-shapes`, which is kit code, not episode code. Nothing is imported from `src/episodes/*`.

## Exported components and props (all from `./kit`)

Every scene follows the standard `SceneProps` (`{ w?, h?, drift? }`). With no w/h it fills the Print image area. The viewBox is 800x620 with `xMidYMid slice`. Anchors are given as fractions of that 800x620 box, so multiply by the rendered w/h, as KitSheetEp04 does.

| Beat | Component | Extra props | Anchor |
|---|---|---|---|
| 1 | `JetNightStairs` | `stairs` 0..1 (default 1) swings the rear airstair down and lights the opening. `drift` slides the clouds. | none |
| 2 | `TicketStub` | none. All fields are left blank, with no names printed. | `TICKET_FIELDS.{name,from,to}` = `{x,y,w,h}` for the typed text |
| 3 | `BriefcaseSeat` | `drift` (rain in the window) | none |
| 4 | `MoneyParachutes` | none. One money sack and four packs. | none |
| 5 | `TarmacFuelTruck` | `drift` (reflections) | none |
| 6 | `AirstairForest` | `stairs` 0..1 (default 1). `figure` (default true) puts a tiny faceless silhouette on the stair, drawn only when stairs ≥ 0.95. `drift` moves the mist. | `AIRSTAIR_FIGURE` `{x,y}` |
| 7 / 9 | `WashingtonSearchMap` | `ring` (default true) draws a dashed slate ring with a halo. `tena` (default false) marks Tena Bar. `labels` (default true) shows the PORTLAND and COLUMBIA R. tags. | `WA_MAP_POINTS.search {x,y,rx,ry}`, `.tenaBar {x,y}`, `.portland {x,y}` |
| 8 / 9 | `RiverbankBills` | `drift` (water ripples) | `RIVERBANK_BILLS {x,y,r}` |

The map ring is slate. The red mark is meant to come from a kit `MarkerCircle` at `WA_MAP_POINTS.search`, which keeps red limited to marker, pins, string and stamps. The kit sheet shows this, and it also checks the ticket-field and bill-circle anchors.

Shape primitives are also exported for reuse:
- `Jet727 {fill, edge, stairs, windows, gear, glow}`, with `jetStairFoot(stairs)` and `JET_STAIR_HINGE`
- `FacelessFigure`
- `Pine`
- `ForestLine`
- `FuelTruck`
- `Briefcase`
- `MoneySack`
- `ParachutePack`
- `RottedBill`

## Verification

- **Typecheck:** `npx tsc --noEmit` gives 0 errors outside `src/longform`. In fact it printed no errors at all.
- **Kit sheet:** `npm run still:kit05` renders `docs/screenshots/kit-sheet-ep05.png`. I viewed it at full size and in crops, over three iterations:
  - The parachute packs first had shoulder loops and leg straps that read as "bugs".
  - The second version had pin dots, a centre seam and a ring that together read as a face. I replaced them with plain harness bands and moved the D-ring to the side.
  - The riverbank sand drift was a hard grey slab. It is now soft, and the bills are larger.
- **Final read:** each print has one clear silhouette (jet, ticket, briefcase, sack, jet on the tarmac, airstair, map ring, bills). There are no faces anywhere. The only figure is the tiny faceless one on the stair in AirstairForest, and it can be turned off.
- **Ep04 unchanged:** I re-rendered KitSheetEp04 to a scratch file. Its md5 matches the existing `kit-sheet-ep04.png` (`ec74adf4c3b42b4fdc780b9500e92094`). I then deleted the scratch file.
- **Content:** no suspects are named and there is no composite sketch. The ticket carries no printed name; "DAN COOPER" appears only as the kit-sheet overlay check.

## Concerns

1. **Type inside the map print.** The map tags (PORTLAND, COLUMBIA R.) are type inside the print. Whoever places the map print must keep the tags inside y 154–1498 and x ≤ 950. If that gets tight, pass `labels={false}`.
2. **Map geography is simplified.** The rivers, the flight line and the search ellipse (centred at about 45.93N, 122.5W) are approximate. They are meant as illustration, not survey accuracy.
3. **The jet is stylised.** The 727 is a stylised side view, and the far and near wings read a little thin at Short size. The T-tail, the rear engines and the airstair carry the identification.
4. **TarmacFuelTruck is the busiest print.** It has the jet, the truck, a light mast and a terminal strip. If it reads cluttered at Short size, consider a slower push-in on it.
