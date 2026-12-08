# Task 1 review: Ep03 evidence art and kit sheet

## Spec verdict: ✅

- **Glyphs:** the 12 glyph paths are hand-authored in `voynich-glyphs.tsx:230-255`. They are not traced. Layout comes from `rng`, with the seed hashed at `:267`. There is no `Math.random` or `Date` anywhere in the new files (grepped).
- **Nudity:** none. The bathing pages are only two tubs, tubes and water. The "figures" are six plain 11-unit circles at the waterline (`voynich-drawings.tsx:174-211`). They have no bodies.
- **Ink rules:** no hex literals and no RED in any scene. Everything uses `D0..D6`, MANILA, MANILA_SHADE and PHOTO. There is no green or blue. The crown seal is duotone, which is stricter than the brief requires, and red can be overlaid.
- **Exhibit labels:** the kit sheet labels are 34 px. Scene text is 48 units (vault plate), 70 units (letter) and 76 units (SOLVED!). At 680 px prints that is about 41, 60 and 65 px, so all are at least 32 px.
- **Kit reuse:** the only existing files touched are the pure re-export `scenes/index.ts`, `Root.tsx` and `package.json`. Each diff is append-only and matches the brief.
- **Silhouette:** each scene reads as one object:
  - spread
  - closed book
  - glyph block
  - plant
  - wheel
  - tubs and tubes
  - letter
  - lamp
  - bar chart
  - slips
  - shelf with plate
- **Determinism:** all scenes are pure functions of their props.
  - The slip jag uses `rng(500 + i)` and is created per slip in a fixed order.
  - `useIds` gives unique SVG ids per instance.
- **File sizes:** the four source files are 169 to 321 lines. The sheet PNG is 14.9 MB, in line with ep02 at 13.4 MB.

## Quality verdict: Approved with minor fixes

Counts: **Critical 0, Important 1, Minor 7**

## Important

1. **`voynich-glyphs.tsx:351-361`, `GLYPH_LINE_WORD` has no timing anchor.**
   - Consequence: `GlyphLine` writes the glyphs on with `reveal`, and the red circle and "?" must appear after the circled word is written.
   - The module exports where the word is but not when it finishes. The composition would have to guess a `reveal` value.
   - The word is the middle word of row 2, so it finishes at about 0.4, not 0.5.
   - Fix: add `done: (indexOfWordsLastGlyph + 1) / total` to the export. This is cheap, because `glRow` and `glWord` are already computed.

## Minor

1. **`voynich-glyphs.tsx:230-255`, some glyphs read as digits and letters.**
   - The stacked double loop (glyph 3) reads as the digit "8", the ligature (glyph 11) as "ττ", and the loop (glyph 0) as "o".
   - On the sheet, "o8" and "888" runs are noticeable.
   - Consequence: viewers may read digits in a caption that says "alphabet no one recognizes". The gallows (glyph 1) also closely echoes real Voynich gallows. Consider thinning glyphs 3 and 11 out of the frequency table.
2. **`voynich-glyphs.tsx:356-361` and `KitSheetEp03.tsx:965`, anchor fragility.**
   - The anchors are fractions of an unrotated 800x620 box. A Print with a different aspect crops under `slice`, so the circle drifts.
   - The "?" offset of about 150 up lands on a row-1 glyph on the sheet (the red mark overlaps the third word of row 1).
   - Fix: export a suggested note offset, or place the "?" above the word and clear of row 1.
3. **`voynich-objects.tsx:561`, `FREQ_CHART_TOP` is the full-height bar top.**
   - Bar 0 reaches full height only once `progress >= 0.625`.
   - A string anchored there before that floats in air. Document it, or export a function `freqTop(progress)`.
4. **`voynich-objects.tsx:604`, bar glyphs overlap the bars.**
   - They are drawn at `BASE + 74` with scale 1.5, and gallows reach 84 units up. The tall glyph under bar 4 touches the axis, and the sheet shows it crowding the baseline.
   - Consider moving the glyphs down about 20 units.
5. **`voynich-objects.tsx:644`, `NewsSlips count` snaps.**
   - It uses `Math.round`, so a fractional count pops in with no ease. The composition has to animate scale and opacity itself.
   - Slips 2 and 3 overlap heavily at count 5, so a REJECTED stamp on slip 2 is half-hidden. Consider shifting `NEWS_SLIPS[2]` by 0.04 to 0.06.
6. **`voynich-objects.tsx:685-691`, dead code.**
   - `const lit = false` leaves unreachable branches in `LibraryVault`.
   - `svgBox` is duplicated in `pages.tsx` and `objects.tsx`, and so are `DarkDesk` and `Backdrop`. Consider moving them to a shared helper.
7. **Interface and silhouette details.**
   - `drift` is accepted by `SceneProps` but ignored by most new scenes: only `StarChart` and `PipesPools` use it. This matches the existing kit convention, but is not documented.
   - `CodebreakerDesk`: the chair (`:538-547`) reads as a stool or ladder at the right edge on the sheet, and the whole scene is low-contrast. The lamp silhouette carries it.

## Confirmed fine

- `GlyphLine`'s `reveal` is clean. It writes glyph by glyph via `pathLength` and dasharray, and 0.5 shows exactly the first two of four rows.
- `FrequencyChart` `progress` staggers the bars. All bars are complete at progress 0.975, and the trend curve fades in over 0.5 to 1. `progress=0` is safe.
- `glyphRow` always terminates, even if `width` is tiny.
