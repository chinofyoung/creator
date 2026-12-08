# Task 1 report: Ep09 evidence art and kit sheet

Status: DONE

## Files

Created:
- `src/kit/scenes/kryptos-screen.tsx` (223 lines): `randomLetters`, `CourtyardScreen`, `LetterTexture`, `COURTYARD_SCREEN`, `KRYPTOS_BANDS`
- `src/kit/scenes/kryptos-objects.tsx` (235 lines): `CipherDesk`, `BuriedSpade`, `TombDoorway`, `BURIED_SPADE`, `TOMB_CANDLE`
- `src/kit/scenes/kryptos-places.tsx` (195 lines): `BerlinClock`, `ArchiveShelves`, `BERLIN_CLOCK`, `ARCHIVE_BOX`
- `src/KitSheetEp09.tsx` (89 lines): `KitSheetEp09`, `KIT09_W` = 2160, `KIT09_H` = 3360

Changed (additive only):
- `src/kit/scenes/index.ts`: added 3 export lines at the end
- `src/Root.tsx`: one Edit adding the `KitSheetEp09` import and its `<Still id="KitSheetEp09">` (2160x3360)
- `package.json`: one Edit adding `"still:kit09": "remotion still src/index.ts KitSheetEp09 docs/screenshots/kit-sheet-ep09.png"`

## Scenes and their props

All scenes use the 800x620 viewBox, `preserveAspectRatio="xMidYMid slice"`, and the standard `SceneProps` (`w?`, `h?`, `drift?` 0..1). Anchors are fractions of the box.

| Scene | Extra props | Silhouette / notes | Anchor |
|---|---|---|---|
| `CourtyardScreen` | — | A tall S-curved screen made of shaded strips, lit and shadowed along the curve, with a seeded tiny-letter pattern over it. A petrified-wood trunk to its left, a building wall with windows behind, trees, and a pool in front. drift moves the ripples on the pool. | `COURTYARD_SCREEN` |
| `LetterTexture` | `bands` 0..1, `focus` 0..1, `labels` (default true) | A close-up of 14x24 seeded random stencil letters on a dark plate. Rows are grouped K1 0–2, K2 3–6, K3 7–11, K4 12–13. `bands` draws pale brackets one band at a time. `focus` dims K1–K3 and lifts the K4 band. `labels` gives built-in typed tags "K1".."K4" at 42 px (about 33.6 px in a kit-sheet print). | `KRYPTOS_BANDS[i]` = {y0, y1, cy, x0, x1} |
| `CipherDesk` | — | A desk under a lamp with graph paper, pencilled dash rows, two cipher wheels (alphabet rings) and two pencils. drift turns the inner discs. | — |
| `BuriedSpade` | — | A spade stuck in a mown lawn at dusk, with a mound of turned earth and a tree line. drift moves the clouds. | `BURIED_SPADE` (blade entry) |
| `TombDoorway` | — | A sealed, plastered doorway with oval seal marks in a stone wall. A candle on the floor (flame in D6/D4, not red) lights the wall. drift flickers the flame. | `TOMB_CANDLE` |
| `BerlinClock` | — | A world-clock column on a paved plaza: stepped base, segmented drum, and an orbit model on top. A needle-and-ball TV tower stands on the skyline. drift turns the drum panels and the orbit balls. | `BERLIN_CLOCK.drum`, `.top` |
| `ArchiveShelves` | `labels` (default true) | Three bays of shelves packed with boxes. One lit box sits pulled out in the middle bay. `labels` gives one built-in tag "SANBORN PAPERS" at 42 px on a string. With labels off, the lit box stays. | `ARCHIVE_BOX` |

- **Red:** none of the art uses RED; red appears only in the kit sheet's overlay checks.
- **Letters:** all come from `rng` seeds (9011, 9021). No real ciphertext, line layout or tableau. The cipher wheels show A–Z in order, which is not ciphertext.
- **Built-in rings:** none of the scenes has one, so marker circles can't stack on one.

## Kit sheet

- **Path:** `docs/screenshots/kit-sheet-ep09.png`
- **Prints (12):** every scene, plus LetterTexture at bands 0, 0.6 and 1, and at focus 1. ArchiveShelves appears with labels on and off, and CourtyardScreen at a second drift.
- **Overlay-check row:**
  1. LetterTexture with labels off, bands 1 and focus 1, a red MarkerCircle around the K4 band (from `KRYPTOS_BANDS[3]`) and a "97" MarkerNote.
  2. BerlinClock with the MarkerNote "WHAT DO THEY MEAN?".
  3. ArchiveShelves with labels off, a red MarkerCircle on `ARCHIVE_BOX` and a typed tag "SANBORN PAPERS".

I viewed the sheet and changed it once: I moved the letter rows down so the top row is no longer cropped in Print, made the S-screen larger, and repositioned the desk lamp.

## Verification

- `npx tsc --noEmit`: 0 errors over the whole project, including src/longform at the time of the run.
- `npm run still:kit09`: rendered OK (sandbox off for fonts).
- **md5 no-regression check:** I re-rendered KitSheetEp08 to `/private/tmp/claude-501/s/575397903227/scratchpad/kit08-check.png`. Its md5 is `b6f8f9e1578e115d832ff7359d280690`, the same as `docs/screenshots/kit-sheet-ep08.png`.

## Concerns (minor)

- **K4 band crop:** the K4 band sits low in the frame (y about 0.82–0.95 of the box). In the overlay check the marker loop's bottom edge reaches the slot edge. Episode scenes should frame the print with a little room below, or use a slightly smaller `ry`.
- **Desk lamp:** CipherDesk's lamp is a small side silhouette at the left; the light pool is what reads.
