# Ep05 Task 1 review: evidence art

## Spec verdict: PASS (✅)

- All 8 scenes exist and are re-exported from `src/kit/scenes/index.ts`. Files are split below 350 lines (largest 237).
- `KitSheetEp05` is registered in `Root.tsx`. `still:kit05` is in `package.json` with the exact command from the brief. The rendered sheet is in `docs/screenshots/`.
- Binding constraints:
  - Noir inks only. The scenes use the D0..D6 tone ramp and the kit INK/PHOTO. There are no stray hex literals and no red inside the art.
  - The red ring and "?" appear only as kit-sheet overlays (MarkerCircle).
  - No faces. The only figure is the tiny faceless silhouette on the airstair (`figure` prop, off-switchable). No composite sketch, no suspects named.
  - TicketStub is blank. "DAN COOPER" appears only as the kit-sheet overlay, which is the historical alias and allowed.
  - Print `labelSize={34}` (>=32).
  - No imports from `src/episodes/*`. `Rain` comes from the kit's `flannan-shapes`, which is kit code.
  - The art is sober. No glamorizing.
- Sheet read:
  - Each print has one clear silhouette.
  - The jet is legible: T-tail, rear engines, airstair.
  - Parachute packs, sack and bills read as objects.
  - There is no clutter beyond the concern the implementer noted about TarmacFuelTruck.
- Ep04 regression: the append-only index, Root and package.json edits, plus the claimed unchanged md5, give no sign of regression. The edits are purely additive.

## Quality findings

### Critical
None.

### Important
None.

### Minor
1. `src/kit/scenes/cooper-map.tsx:43-47` and the `labels` default at `:61`. The in-print tags PORTLAND and COLUMBIA R. are built-in type. Safe-area compliance depends on where the Print is placed in the episode (y 154..1498, x<=950). The tags sit at the left and bottom of the print, so the placement task must verify. `labels={false}` is the escape hatch. Consequence: a possible safe-area violation if the print is placed low or far right. Not a defect in this task.
2. `src/kit/scenes/cooper-map.tsx:34` and `:39-40`. The Tag font size is 34 in viewBox units, so it scales with the print. If the Print image area renders narrower than about 750 px, the effective size is below 32. The brief's 32 px rule targets exhibit labels, so this is borderline. Verify at placement.
3. `src/kit/scenes/cooper-map.tsx:76`. `<Blur id={id("b")} sd={4} />` is defined but never referenced. It is dead code, so remove it. The rest of the unused-import check was clean (`tsc --noUnusedLocals` reports nothing for cooper*).
4. `src/kit/scenes/cooper-map.tsx:11-30`. The rivers are approximate, and the search ellipse is only roughly placed. The implementer disclosed this. The flight line runs Seattle toward Reno on a straight line. It is acceptable as illustration but it is labelled as accurate nowhere. No change needed. If the video narrates it, keep to "search area".
5. The thin 727 wings and the busy TarmacFuelTruck are concerns the implementer raised. Both read acceptably on the sheet at kit size. At Short size, check the tarmac print in the first render. No change needed now.

## Anchors and exports (for later tasks)
These are consistent with the report and with the Ep04 convention (fractions of the 800x620 box):
- `TICKET_FIELDS.{name,from,to}`
- `AIRSTAIR_FIGURE`
- `WA_MAP_POINTS.{search,tenaBar,portland}`
- `RIVERBANK_BILLS`
- The `stairs` prop (JetNightStairs, AirstairForest)
- The `ring`, `tena` and `labels` props (WashingtonSearchMap)

No problems found.

## Shared kit changes
The only shared edits are appended exports and additive config. Ep01..04 are unaffected.
