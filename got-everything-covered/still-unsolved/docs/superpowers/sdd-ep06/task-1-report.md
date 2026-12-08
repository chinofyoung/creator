# Task 1 report: Ep06 evidence art and kit sheet

Status: DONE

## Files

Created:
- `src/kit/scenes/wow-shapes.tsx` (216 lines): shared shapes `BigEar`, `StarField`, `RoundTree`, `TreeLine`, `DeskLamp`, `FanfoldEdge`, plus `smoothPath` and `markerLoopPath` helpers.
- `src/kit/scenes/wow-site.tsx` (179): `BigEarNight`, `BigEarField`, `EmptyField`, `EMPTY_FIELD_TAG`.
- `src/kit/scenes/wow-printout.tsx` (229): `PrintoutStack`, `WowPrintout`, `WOW_COLUMN`.
- `src/kit/scenes/wow-sky.tsx` (213): `SkySweep`, `SagittariusChart`, `SKY_SWEEP`, `SAGITTARIUS_POINTS`, `skySweepSource`.
- `src/KitSheetEp06.tsx` (90): kit sheet with 12 prints and 3 anchor checks.

Edited (append only):
- `src/kit/scenes/index.ts`: 4 export lines for the wow-* files.
- `src/Root.tsx`: import and `<Still id="KitSheetEp06" …/>` (2160x3360).
- `package.json`: `"still:kit06": "remotion still src/index.ts KitSheetEp06 docs/screenshots/kit-sheet-ep06.png"`.

Output: `docs/screenshots/kit-sheet-ep06.png`.

No shared kit file changed, and nothing under `src/episodes/` or in the flannan-*/cooper-* files. No file or component name contains "!". The only "!" is the "Wow!" text drawn in the printout.

## Components (all from `./kit`)

Every scene takes `SceneProps` (`w?`, `h?`, `drift?` 0..1) and draws an 800x620 viewBox with `slice`, so it can be dropped straight into `Print scene={…}`. All anchors are fractions of the 800x620 box: multiply by the scene's width and height.

| Component | Extra props | Beat | Notes |
|---|---|---|---|
| `BigEarNight` | — | 1 | 3/4 view: tall flat reflector at left, moonlit ground plane, curved paraboloid at right, under stars. `drift` twinkles the stars. |
| `BigEarField` | — | 2 | Standing on the ground plane (perspective grid), the huge tilted lattice wall with trusses, overcast sky, feed-horn house. |
| `PrintoutStack` | — | 3 | Fanfold stack on a desk, continuous sheet rising out of frame, desk lamp, pencil. No people. |
| `WowPrintout` | `circle` 0..1 (default 1), `note` 0..1 (default 1) | 4 | 12x10 grid of Special Elite characters. "6EQUJ5" runs down column 7, rows 2–7. `circle` draws the red loop round it (pathLength dash). `note` wipes on the red Permanent Marker "Wow!" in the cleared margin to its left. All other characters are invented 1/2/3 filler. |
| `SkySweep` | `sweep` 0..1 (default 0.5) | 5 | Diagram: Big Ear's fixed beam, the source moving along a dotted arc (it glows inside the beam at 0.5), and an inset intensity trace drawn solid up to `sweep` over a faint full bell curve. |
| `SagittariusChart` | `lines` 0..1 (default 1), `ring` (default true) | 7 | Approximate J2000 star chart: teapot asterism, Milky Way, RA/Dec graticule, dashed pale ring at the signal direction. `lines` grows the constellation lines. |
| `EmptyField` | — | 11 | Empty field, tree line, broken footings in a line, one bare tree. |

Anchors:
- `WOW_COLUMN = { x, y, rx, ry, note: { x, y } }`. Centre and loop radii of the 6EQUJ5 column (x≈0.593, y≈0.477, rx≈0.058, ry≈0.355), and `note` is the left baseline of the "Wow!". The kit-sheet check (kit `MarkerCircle` with `rx/ry` scaled and rot -3, and `MarkerNote` at note.y·h−70 with size 70) lines up. That gives a frame-level overlay option if later tasks prefer the kit marks to the built-in ones. If you overlay, render `WowPrintout circle={0} note={0}`.
- `SKY_SWEEP = { beamTop, inset: { x, y, w, h } }`, and `skySweepSource(sweep) → { x, y }`, which gives the source position for any sweep.
- `SAGITTARIUS_POINTS = { source, teapot }`. `source` (about RA 19h25m, Dec −27°) is the red `Pin` target. The check is verified on the sheet.
- `EMPTY_FIELD_TAG = { x: 0.375, y: 0.758 }`: bare ground for the "DEMOLISHED 1998" tag. On the sheet the check places a Typed tag at (x·w−150, y·h−20).

Also exported, as reusable pieces: `BigEar`, `StarField`, `RoundTree`, `TreeLine`, `DeskLamp`, `FanfoldEdge`, `markerLoopPath`.

## Verification

- `npx tsc --noEmit`: no errors outside the pre-existing `src/longform` ones.
- `npm run still:kit06` rendered `docs/screenshots/kit-sheet-ep06.png`. I viewed the whole sheet and full-res crops over 3 iterations:
  - BigEarNight: the paraboloid was reworked and the group scaled up.
  - SagittariusChart: the lines were cut to the teapot only and the stars enlarged.
  - EmptyField: the footings were enlarged.
  - BigEarField: the feed-horn house was made mid-tone so it reads against the wall.
  - Every print now reads as one clear silhouette. The WOW PRINTOUT reads as the signature visual, with legible characters, the red loop round 6EQUJ5 and a red "Wow!".
- Regression check: kit-sheet-ep05 was re-rendered to a scratch file. Its md5 `d26a534357c68196d688804ea4831c7e` is identical to the existing PNG, and the scratch file was deleted.
- Palette: only the D0–D6 duotone tones (from the noir inks), with RED used only for the printout loop and "Wow!".
- No aliens, UFOs, saucers or faces anywhere.

## Concerns

- The scene files hold type that later tasks must place within the safe area: the printout characters (40 px in an 800-wide box) and the "Wow!" (92 px). When `WowPrintout` is shown in a Print near frame centre, the column and note sit well inside x≤950. Check this if the print is placed far right.
- The Big Ear geometry is a stylised recreation, not survey-accurate. The paraboloid reads as a curved lattice wall rather than a smooth dish.
- Star positions are approximate. The source uses one of the two candidate beam positions (RA 19h25.5m).
- `SkySweep` has no "72 s" text. The beat's typed card is expected to carry it.
- Housekeeping: my first two crop previews went to the shared scratchpad as `row1.png` and `row4.png`. Files with those names may have existed from another agent and would have been overwritten. Later crops went to `scratchpad/ep06t1/`.

## Fix round 1

This round responds to `task-1-review.md`. Edits were limited to `src/kit/scenes/wow-*.tsx` and `src/KitSheetEp06.tsx`.

- **Important: printout clutter (`wow-printout.tsx`), fixed.**
  - `fillerGrid` now blanks columns 6 and 8 for rows 2–7.
  - It also blanks columns 6–8 on row 1 and row 8. The loop's top and bottom pass through those rows: the "3" above the 6 was struck through, and there was a "1" under the 5.
  - The "Wow!" margin is cleared for rows 2–6, columns 1–5. Column 6 is now blank too, so the note no longer reads "wow!1".
  - `WOW_RX` went from 46 to 58.
  - "6EQUJ5" is unchanged in column 7, rows 2–7.
  - Result: the loop strikes no filler and the column stands alone, as on the original.
- **Minor 1 (anchor JSDoc), fixed.** The `WOW_COLUMN` doc now names its real keys: x, y, rx, ry and note.
- **Minor 2 (anchor aspect), documented.** All anchor docs (`WOW_COLUMN`, `SKY_SWEEP`, `SAGITTARIUS_POINTS`, `EMPTY_FIELD_TAG`) now say they are fractions of the 800x620 viewBox and are exact only in an 800:620 box. A Print image area crops a few px through `slice`. Task 2 should overlay inside an exact-aspect box, as the kit-sheet checks do.
- **Minor 3 (two mechanisms), convention set.** Ep06 beats should use WowPrintout's built-in `circle` and `note` props, not kit MarkerCircle/MarkerNote overlays. This is stated in the `WOW_COLUMN` doc. The kit sheet's overlay check stays only to verify the anchor.
- **Minor 4 (invented ruins), fixed.** In EmptyField the broken footings are replaced by faint mowing stripes and one small flat marker stone, closer to today's mown site with a marker. `EMPTY_FIELD_TAG` is unchanged.
- **Minor 6 (slot duplicates cell), fixed.** `slot` is now derived from `cell` in `KitSheetEp06.tsx`.
- **Minor 5 (index re-exports), not changed.** `scenes/index.ts` is outside this round's edit scope. Trimming the 7 helper exports is a one-line change if wanted.

Verification:
- tsc is clean outside `src/longform`.
- `npm run still:kit06` re-rendered `docs/screenshots/kit-sheet-ep06.png`.
- I viewed the printout row at full resolution. All three printout states and the anchor check show clean margins around the loop and "Wow!", with no digits struck through.
- EmptyField reads as plain mown ground with the bare tree.
