# Task 4 review: Ep09 scenes 7-11 + finale

Verdict: SPEC ✅. Critical 0, Important 0, Minor 3.

## Spec checklist

- ✅ **Files and swap-in.** Beat07Fourth, Beat08Clues, Beat09Theories, Beat10Archive and Beat11Open are in place. Beat11Open.tsx keeps Task 3's name because Ep09.tsx imports it. That is correct and the brief's "Beat11Unknown" is cosmetic. All files are at most 123 lines, so the 240 limit holds. There are no cross-episode imports (grep clean). `tsc` is clean outside longform.
- ✅ **Stamp cues** (checked against per-frame VO loudness of public/ep09/vo/09, 10 and 11 and against timeline.json):
  - UNPROVEN 1: audible end is about frame 89-90 local, cue 1402 (local 92), so +2 to +3.
  - UNPROVEN 2: cue 1486, +1 to +2 against the clip end.
  - NOT PUBLIC: loudness drops to -53 dB at local 301, cue 1799 (local 303), so +2.
  - CASE OPEN: the "it." tail is gone by local ~142-143, cue 1954 (local 145), so +2 to +3.
  - Folder slap: cue 1951, and the clip peaks 1 frame in, so the cover lands at local 143, the phrase end. Fine.
  - Dwell after the last stamp is 10 f in beats 9 and 10 and 19 f in beat 11, which is within the accepted 10-12 f.
  - Every stamp uses `dropScale` 1.3 (Beat09's TheoryCards.tsx:30, Beat10Archive.tsx:72, Beat11Open.tsx:116 in the diff).
  - Drop-start right edges measured in stills: UNPROVEN about 855 (f87) and 880 (f171), NOT PUBLIC about 805, CASE OPEN about 855 (f139). All are at least 20 px clear of x 950.
- ✅ **Folder close.** The swing runs local 117-143 with linear progress. f130 is exactly open 0.5 and shows the cover edge-on, f134 shows a visible skew, and f139 is closed. It never holds near 0.5. The cover is drawn folded back from frame 0, so nothing pops in. The cover's right edge passes x 950 only mid-swing and carries no type.
- ✅ **SLOW_CAMERA** is on beats 10 and 11 only (plus beat 1 from Task 3). `guides` still defaults to false. The EndCard, AmbientTrack and SfxTrack wiring in Ep09.tsx is untouched. The total is 2063 frames, under the 2070 cap.
- ✅ **Moved drawer cue (1668 to 1710).**
  - It is consistent in timeline.json, build_timeline.py:93 and audio-report.md.
  - I measured the drawer.wav RMS per frame: it is silent through frame 3 and peaks at frames 4-5. That puts the clunk at about local 218-219, on "sealed" (VO segment 194-232, "sealed" about 218-232). This meets the brief's "on sealed".
  - The clip is 1.48 s, about 45 f, so it ends near local 259 against a 313-frame beat. It cannot overrun.
  - The earlier 172 did land on "the code" (VO 141-177), so the move is justified.
- ✅ **Safe area.** No type sits above y 154, below y 1498 or right of x 950 in any still. Sheet edges (clue slips, the K4 slip) reach about 965-970, but the type on them ends at about 880 or less. Caption pills end at x 920 or less.
- ✅ **Tags and rings.** Beat 10's built-in "SANBORN PAPERS" tag renders at 42 px. Beat 7 (labels off, bands 0) and beat 11 (labels off) turn the built-in tags off. The red loops in K4Band and Beat10 are drawn inside the scene with no built-in ring underneath. There is no red MarkerCircle anywhere in ep09.
- ✅ **Captions.** I dumped all 11 beats' chunks from timeline.ts (lines 117-148).
  - No pill reads false or inverted alone. "Refused to break.", "Without cracking the code.", "The papers were sealed," and "...sold to a private buyer." are each true by themselves.
  - Beat 11 keeps "no one" with its verb in one pill, and "Somebody knows what K4 says." is true.
  - Each beat has exactly one red keyword: FOURTH, CLUES, FINAL LOCATION, ARCHIVED PAPERS, NO ONE.
  - Beat 10's "[archived papers]" is a good change, since "[found the answer]" could have read as "cracked".
- ✅ **Accuracy and hedging.**
  - On-screen text: "2025 · FOUND, NOT DECIPHERED", "PAPERS SEALED", NOT PUBLIC, "K4 · ANSWER NOT PUBLIC".
  - Theory cards are phrased as questions and both are stamped UNPROVEN, so they are even-handed.
  - No solver or buyer is named, and no price appears. Sanborn is typed only as "SANBORN PAPERS".
  - No K1-K3 plaintext appears. The letter texture is the kit's seeded random letters. A spot-check of the K4 rows and top rows shows they match neither the real ciphertext opening nor its line layout.
  - The four clue words appear only as typed slips, never inside the texture.
- ✅ **Palette, type and fonts.** The clue slips use 32 px (year) and 56 px (word) Special Elite, the theory cards 38-40 px, the slips 40-42 px, and the pills Oswald. Red is the only accent.

## Adjudication of the implementer's concerns

1. **Drawer cue moved.** Accept. See above: it is correct and verified from the audio. One caveat: nobody has listened to it, and the report says "did not listen". See M3.
2. **Earlier evidence visible under beats 7 and 9.** Accept. Under beat 7 the K3 tomb foot and its tag sit below the K4 print, which reads as a continuing stack, not clutter. Under beat 9 the lower clue slips and note read as the clue board still on the desk, which suits "theories about the clues". Beats 8 and 10 reset cleanly. The only wrinkle is M2.
3. **"WHAT DO THEY MEAN?" grazing the two-line pill.** Largely moot. Beat 9's pills are one line each, because chunk lines are timed separately: the stills show "TO A FINAL LOCATION." alone. Its top is at about 1385 and the note's bottom at about 1345, a clear gap of roughly 40 px. Only beat 11 has a two-line pill, and there is no note on the folder then. The graze that does exist is the note against the bottom edge of the NORTHEAST and EAST slips (M1).
4. **Beat11Open name.** Accept (see the file bullet in the checklist above).
5. **Beat 10 keyword and the TAG_K2/TAG_K3 exports.** Accept. The exports change no behaviour. Beat07's `MessagesRest` duplicates Beat06's layout, which is acceptable, but if beat 6 is edited later beat 7 must follow.

## Issues

### Critical
None.

### Important
None.

### Minor
- **M1. Note overlaps slip edges.** At `parts/ClueBoard.tsx:466` the `MarkerNote` "WHAT DO THEY MEAN?" is at y 1284. Its tops touch the bottom edge of the NORTHEAST and EAST slips in beats 8 and 9 (see ep09-beat08-f218 and ep09-beat09-f87), and the "MEAN?" ascenders overprint the slip. Fix: y 1284 to about 1304. The note's bottom then reaches about 1365, still clear of the beat 8 pill top at about 1385 by roughly 20 px.
- **M2. Stale stills in docs/screenshots.** These predate later layout fixes and show old geometry (for example the swapped NORTHEAST/EAST order and a half-slid clock print in f89):
  - ep09-beat09-f89, f96, f173 and f176 (12:01-12:02).
  - ep09-beat07-f60, ep09-beat08-f200 and ep09-beat10-f40.
  - ep09-beat11-f140 (11:51).

  They are harmless but misleading to later reviewers. Delete them or regenerate with `npm run stills:ep09`.
- **M3. Drawer cue was placed by RMS and never auditioned.** This is not a defect, but note it for the final-delivery check. If a manual listen hears the clunk on "papers" and not on "sealed", nudge by 2-3 frames in build_timeline.py:93 and timeline.json together.
