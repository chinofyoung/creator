# Task 1 review: Ep06 evidence art and kit sheet

Spec verdict: PASS (✅). Quality: 0 Critical, 1 Important, 5 Minor.

## Spec coverage
- Seven scenes exist (BigEarNight, BigEarField, PrintoutStack, WowPrintout, SkySweep, SagittariusChart, EmptyField). Each wow-*.tsx file is under 350 lines (229/216/179/213). The index re-exports are appended.
- WowPrintout takes `circle` and `note` (0..1) and exports `WOW_COLUMN`. KitSheetEp06 is registered in Root, and `still:kit06` is in package.json with the exact command. The sheet PNG exists.
- Binding constraints:
  - Palette: no hex literals in the new files. Everything comes from D0-D6 (which derive from SLATE, SLATE_MID and FOG) and RED. RED appears only on the printout loop and "Wow!", and in the kit Pin and MarkerCircle on the sheet.
  - No episode imports, and no "!" in any file or component name.
  - Sheet labelSize is 34 (at least 32).
  - No aliens, UFOs or faces. The SkySweep source is a ring with a dot.
  - Big Ear is shown demolished only in EmptyField.
  - The Ep05 md5 of the PNG on disk is d26a5343..., matching the claim. A diff against snap/base1 shows only Root.tsx, scenes/index.ts, the new wow-* files and KitSheetEp06 changed. No shared kit file was modified.
- Printout column accuracy:
  - 6, E, Q, U, J, 5 reads top to bottom in column 7, rows 2-7 (wow-printout.tsx:148). Six consecutive time samples in one channel is the historical layout, and it matches the 72 s duration.
  - The "Wow!" sits in the left margin, as in the original.
  - Filler is invented 1/2/3 and spaces, and is documented as such.
- Safe area for type inside prints:
  - The characters span x 110..682 of the 800 box, and the column sits at 0.593w. Placed near frame centre, they stay under x 950. The implementer's concern is valid only for far-right placement, and Task 2 should check it.

## Quality findings

### Critical
None.

### Important
1. **wow-printout.tsx:148-150 and 209** (fillerGrid and the loop): the signature loop and the note collide with filler.
   - The loop is centred at x=474 with rx=46, so its edges are at about 428 and 520 (plus the stroke).
   - The column-6 characters are at x=422 and the column-8 characters at x=526 (each about 20 px wide), so the stroke cuts through neighbouring digits. On the sheet this shows as a "3" struck through beside Q and a "1" under the left edge.
   - The "Wow!" runs straight into a column-6 "1" on rows 4-5, so it reads as "wow!1".
   - Consequence: the headline visual looks cluttered, and the 6EQUJ5 column loses the clear isolation it has in the original.
   - Fix: also blank column 6 and column 8 for rows 2-7, or widen rx to about 62.

### Minor
1. **wow-printout.tsx:124-127**: the JSDoc says "column = ...", but the export has no `column` key (it is x/y/rx/ry/note). Fix the comment.
2. **All scene anchors, for example wow-printout.tsx:129-136 and wow-sky.tsx:79-82**: the anchors are fractions of the 800x620 viewBox, which are only exact when the host box is 800:620.
   - `slice` crops otherwise. The sheet's Print cells (680x540) already crop slightly, and the anchor checks use an exact-aspect box to avoid this.
   - Consequence: Task 2 overlays on a Print can be off by a few px. State that caveat in the anchor docs, or have Task 2 use an exact-aspect box.
3. **wow-printout.tsx:209 and 222**: `WowPrintout` has built-in marks, and the kit `MarkerCircle` and `MarkerNote` can also be overlaid (the sheet's check 1 does this).
   - There are two mechanisms for the same visual. Ep02-05 convention is overlay.
   - Settle on one for Ep06 beats so they do not diverge. The built-in is fine if used consistently.
4. **wow-site.tsx:158-170** (EmptyField "broken footings"): this is invented ruin detail. The real site is now a golf course with a marker, not ruins.
   - It is acceptable as stylised, but it leans toward implying visible remains. Consider plain mown ground with a flat marker.
5. **scenes/index.ts:27-30**: the index re-exports seven low-level helpers (BigEar, StarField, RoundTree, TreeLine, DeskLamp, FanfoldEdge, markerLoopPath) that no other episode needs yet. This widens the shared kit API. It is harmless, but it is more surface than required.
6. **KitSheetEp06.tsx:49 and 55**: `slot` duplicates the arithmetic in `cell` (+20/+10 offsets). Derive it from `cell`.

## Concerns raised by the implementer
- 40 px characters and the 92 px "Wow!": fine for central placement (see above).
- Stylised shapes and approximate star positions: acceptable. The Sagittarius chart is reasonable (RA runs east to the left, the teapot is oriented correctly, and the source ring sits east of the teapot handle at about RA 19h25m, Dec -27).
- No "72 s" in SkySweep: acceptable. The typed card carries it.
