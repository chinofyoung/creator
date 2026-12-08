# Task 4 report: Ep09 scenes 7-11 + finale

Status: DONE_WITH_CONCERNS (concerns at the end).

## Files
New or replaced (src/episodes/ep09/scenes/):
- Beat07Fourth.tsx (61): the K4 print slides in over beat 6's resting stack (`MessagesRest`, exported). Exports `k4Marks`.
- Beat08Clues.tsx (40): the Berlin clock board over the resting K4 print. Exports `K4Rest`.
- Beat09Theories.tsx (30): two theory cards over the resting clue board, each stamped UNPROVEN.
- Beat10Archive.tsx (72): SLOW_CAMERA. Hard reset to the clean folder (as Ep08 beat 10). Archive print, typed slip, red loop round the box, "PAPERS SEALED" note, NOT PUBLIC stamp.
- Beat11Open.tsx (123): SLOW_CAMERA. Close on the slip, pull back, red string through all exhibits, cover swing, CASE OPEN, lamp flicker. I kept Task 3's file name `Beat11Open`, which Ep09.tsx already imports; the brief calls it Beat11Unknown.
- parts/K4Band.tsx (65, new): LetterTexture (labels off) plus an SVG overlay drawn without multiply: "K4" scrap, a flat red loop (ry 40, inside the 620 box) and a "97" scrap. Also exports `loopPath` and `Scrap`.
- parts/ClueBoard.tsx (50, new): clock print, four clue slips (BERLIN TL, CLOCK TR, NORTHEAST BR, EAST BL, laid round the grid so the string never crosses a word), the red string and "WHAT DO THEY MEAN?".
- parts/TheoryCards.tsx (33, new): the two cards with UNPROVEN stamps (Ep08 geometry).
- parts/Prints.tsx (47): adds K4_PRINT/LABEL, CLOCK_PRINT/LABEL (860x640, slice crop of about 42 px) and ARCHIVE_PRINT/LABEL (852x660, crop of about 29 px; the built-in tag stays 42 px and inside the crop).

Small edits:
- Beat06Messages.tsx: `TAG_K2` and `TAG_K3` are now exported, so beat 7 can rest beat 6's tags under the K4 print. No behaviour change.
- timeline.ts: beat 10 keyword changed (see captions).
- Audio cue moved: the drawer goes from local 172 to 214 (global 1668 to 1710). I changed it in episodes/ep09-kryptos/timeline.json, scripts/build_timeline.py (`v(10, 214)`) and audio-report.md. Reason: 172 fell at the end of "without cracking the code". "The papers were sealed" is voiced 194-232 (VO_SEGMENTS) and "sealed" runs about 218-232. The drawer clip's clunk peaks about 4 frames in (RMS per frame), so a cue at 214 puts the clunk on "sealed". The ep09 Python tests still pass (11/11).

I did not touch Root.tsx, package.json, the kit, other episodes or src/longform.

## Stamp landings (impact = Stamp progress 0.6 = cue + 0.2 f; the stamp window starts at cue - 7)
| Stamp | Phrase end (global / local) | Cue (global / local) | Offset | Dwell to beat end |
|---|---|---|---|---|
| UNPROVEN 1 (b9 "location.") | 1400 / 90 | 1402 / 92 | +2 | (card 2 follows) |
| UNPROVEN 2 (b9 "Berlin.") | 1484 / 174 | 1486 / 176 | +2 | 10 f |
| NOT PUBLIC (b10 "buyer.") | 1797 / 301 | 1799 / 303 | +2 | 10 f |
| Folder slap (b11) | 1951 / 142 | 1951 / 142 | 0 | cover lands at 143 (SLAP 1) |
| CASE OPEN (b11 "cracked it.") | 1951 / 142 | 1954 / 145 | +3 | 19 f |

All cues are as Task 2 measured them; I moved no stamp cues. Cover swing: local 117-143 (26 f), linear progress through 0.5 with no hold; the cover is drawn folded back at open 0.999 from frame 0. Stamp drops, read from stills at the start of each drop: UNPROVEN right edge about 878, NOT PUBLIC about 805, CASE OPEN about 855. All are at least 20 px clear of x 950.

## Final caption chunks, beats 7-11
- 7: ["But the [fourth],"] / ["just ninety-seven characters,"] / ["refused to break."]
- 8: ["Over the years,"] / ["Sanborn released [clues]:"] / ["Berlin."] / ["Clock."] / ["Northeast."] / ["East."]
- 9: ["Some think K4 points", "to a [final location]."] / ["Others think it tells", "a story about Berlin."]
- 10: ["In 2025,"] / ["two writers found the answer", "in his [archived papers],"] / ["without cracking the code."] / ["The papers were sealed,"] / ["and the answer was sold", "to a private buyer."]. Changed from "[found the answer]" so the red keyword can't read as "cracked".
- 11: ["Somebody knows what K4 says."] / ["But [no one] has ever publicly cracked it."]. "No one" stays in the same pill as its verb.

On-screen text in beats 7-11 (no names, no ciphertext, no plaintext): EXHIBIT D · PASSAGE K4, K4, 97; EXHIBIT E · BERLIN CLOCK; CLUE · 2010/2014/2020/2020 with BERLIN, CLOCK, NORTHEAST, EAST; WHAT DO THEY MEAN?; THEORY 1 · A FINAL LOCATION / A PLACE STILL TO BE FOUND?; THEORY 2 · A BERLIN STORY / A TALE SET IN BERLIN?; UNPROVEN; EXHIBIT F · ARCHIVED PAPERS; SANBORN PAPERS (built-in); 2025 · FOUND, NOT DECIPHERED; PAPERS SEALED; NOT PUBLIC; K4 · ANSWER NOT PUBLIC; CASE OPEN. The letter texture is the kit's seeded random letters.

## Stills viewed (docs/screenshots/, guides on)
ep09-beat07 (mid), -f20, -f60, -f139; ep09-beat08 (mid), -f20, -f160, -f218; ep09-beat09 (mid), -f87, -f92, -f171, -f185; ep09-beat10 (mid), -f0, -f130, -f235, -f298, -f301, -f303, -f312; ep09-beat11 (mid), -f10, -f50, -f110, -f125, -f130, -f134, -f139, -f143, -f145, -f150, -f163.

Fixed after looking at the stills:
- Beat 8: the K4 print showed between and beside the slips. Fixed with a full-width clock print and row 1 of the slips covering its foot.
- Beat 8: the string crossed slip words. Fixed by re-laying the grid round the perimeter and moving pins to the top-right corners.
- Beat 10: the underlay clutter collided with the notes, and NOT PUBLIC read dim over the dark print. Fixed with a hard reset to the clean folder, a shorter print, and the stamp moved onto the manila.
- Beat 10: the overlay SVG lacked `xMidYMid slice` (needed once the print was shortened). Fixed.

Safe area holds in every still. Type is within x 950 and y 154-1498, and the pills end at 950 or less. During the swing the cover's right edge passes x 950 briefly, but it carries no type (same as Ep08).

## tsc
`npx tsc --noEmit -p .`: no errors outside src/longform (ep09 clean).

## Concerns
1. I moved the drawer SFX cue (172 to 214) in timeline.json, build_timeline.py and audio-report.md, because 172 played on "the code", not "sealed". This touches Task 2's files. The ep09 tests pass. I placed it by RMS and did not listen.
2. Beats 7-9 keep the earlier evidence resting underneath: the tomb print's foot and the "K3 · TUT'S TOMB" tag show below the K4 print in beat 7, and the clue slips plus "WHAT DO THEY MEAN?" show below the theory cards in beat 9. Beat 8 (stack from beat 7) and beat 10 (clean folder) are hard resets at the cut, following the Ep08 precedent.
3. In beat 9 the bottom of "WHAT DO THEY MEAN?" (about y 1340) sits just under the top of the two-line pills (about 1335). The pill draws over it.
4. The file is named Beat11Open.tsx (Task 3's import), not Beat11Unknown.tsx as the brief says.
