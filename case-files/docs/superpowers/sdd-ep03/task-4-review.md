# Task 4 review: Ep03 beats 7-11

## Spec verdict: PASS (✅)

- **Safe area:** no type outside y 154-1498 or past x 950 at any resting frame viewed. Caption pills end by x ~910. FAILED, UNPROVEN, REJECTED and CASE OPEN stamps all end by x ~900.
- **Colour:** RED appears only on pins, string, stamps and the caption keyword. All else is noir ink or MANILA/PHOTO. No green or blue pigment.
- **Accuracy and hedging:**
  - Beat 7 card: "W. FRIEDMAN · CODEBREAKER / LED THE TEAM THAT BROKE / JAPAN'S PURPLE CIPHER" matches the brief's facts.
  - Beat 8: chart label "GLYPH FREQUENCY".
  - Beat 9: three theories (Cipher, Lost Language, Hoax), each stamped UNPROVEN equally.
  - Beat 10: "SOLVED!" slips with REJECTED.
  - No claimant is named and no decipherment is shown or endorsed. Slip text is grey bars only.
  - Nothing is nude or crude. The roots on the plant print are tiny abstract blobs.
- **timeline.json:** the diff against the pre-task snapshot is one line, the beat 11 stamp.wav `atFrame` 1596 to 1613.
  - The stamp clip is 18 frames, so it ends at 1631, before the end card at 1655. Endsting is at 1661.
  - SFX frames are absolute. No other cue moved.
- **Folder swing:** the cover is drawn from frame 0 at open 0.999. The swing runs 82-108 and ends on the folder slap at 99+9. Stills at 88, 93, 96, 100 and 140 show no hold near 0.5, and nothing pops in.
- **Final line:** "A SINGLE WORD." sits on the closed folder with CASE OPEN stamped over it (still f172). The stamp lands just after "word" ends.
- **Dead imports:** none in Beat07-11 or Ep03.tsx. Every named import is used.
- **Placeholder:** no references remain under src/episodes/ep03. Only ep02's own copy exists, which is out of scope.
- **File sizes and imports:** all scenes are under 110 lines. No scene imports another scene and no cross-episode imports.
- **Regressions to beats 1-6:** the diff touches only Ep03.tsx's SCENES map and its imports. Beats 1-6 are untouched.

Known and excluded per the controller: the beat 7 FAILED cue lands on "They", about 8 frames early.

## Quality verdict: Good, with minor issues only

### Critical
None.

### Important
None.

### Minor
1. **Beat07Codebreakers.tsx:39 (the CARD constant and the stamp inside IndexCard).** The card's typed lines say Friedman "LED THE TEAM THAT BROKE JAPAN'S PURPLE CIPHER", but the script never says it. The fact is accurate and from the brief. The consequence is a small on-screen claim the VO does not back, which is acceptable. The same card is reused in Beat 11 as "W. FRIEDMAN" with FAILED. Alone, that could read as a personal verdict on him. Beat 7's context makes clear it means the attempt to read the book.
2. **Beat08Patterns.tsx:34-36.** The string's end pin (GLY 0.3, 0.66) lands where the chart print overlaps and covers the glyph print. In still f96 the pin sits on the chart's top border, not on visible glyph text. The bars-to-glyphs link reads weakly. Moving the target to about (0.3, 0.35), or shifting the glyph print up, would fix it.
3. **Beat08Patterns.tsx:5.** The bar chart is a hand-drawn illustration with a Zipf-like dashed curve, labelled "GLYPH FREQUENCY" with no "illustrative" cue. A viewer could read it as measured data. This is low risk because the VO says only "follows patterns", but "ILLUSTRATION" in the label would be safer.
4. **Beat10Claims.tsx:63-69, 76-88.** The paper clips of slips 2 and 3 overdraw the "!" of SOLVED. The REJECTED stamps cross the grey bars. Both are legible. This is a polish item only.
5. **Beat11Yale.tsx:76-80.** The string chain's draw (pin-4 to pin+14, local 71-89) runs about 7 frames into the swing start at 82. The last segment is still drawing as the cover starts. It is visible only in f88, where the vault link is partial. It is nearly invisible at speed.
6. **Beat11Yale.tsx pull-back, local 45-70.** The FAILED card, star chart rim glyphs and tab label pass through y<154 in transit. This was acknowledged in the report and matches Ep02. It is a transient only, and the hold and end frames are clean.
7. **Beat10Claims.tsx:33-52.** The slip is an episode-local DOM component instead of the kit's NewsSlips. This is justified because the kit version can't animate slips individually. The kit exports NewsSlips and NEWS_SLIPS are now unused by ep03. Not a defect.

## Counts
Critical 0, Important 0, Minor 7.
