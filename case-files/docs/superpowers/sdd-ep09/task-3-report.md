# Ep09 Task 3 report: composition and scenes 1-6

## Files (src/episodes/ep09/)
| File | Lines |
|---|---|
| Ep09.tsx | 78 |
| timeline.ts | 166 |
| scenes/Beat01Hook.tsx | 80 |
| scenes/Beat02Kryptos.tsx | 37 |
| scenes/Beat03Letters.tsx | 44 |
| scenes/Beat04Codes.tsx | 36 |
| scenes/Beat05Solved.tsx | 30 |
| scenes/Beat06Messages.tsx | 54 |
| scenes/Beat07Fourth.tsx ... Beat11Open.tsx | 14 each (placeholders) |
| scenes/parts/DeskBase.tsx | 21 (tab "CASE NO. 1990-11 · KRYPTOS") |
| scenes/parts/Prints.tsx | 27 (slots: courtyard, letters, desk, beat-6 letterbox prints) |
| scenes/parts/LetterBands.tsx | 41 (LetterTexture + red marker brackets + K tags) |
| scenes/parts/PassageSlips.tsx | 33 (K1-K3 slips with SOLVED stamps) |

Copied from the Ep07 structure: no cross-episode or cross-scene imports (beats share only `parts/`). Every beat uses DeskStage (push-in + drift; hook uses SLOW_CAMERA). Print scene drift continues across the cuts (courtyard 0.5 to 1 in b2, rests at 1 in b3; desk 0 to 0.6 in b4, 0.6 to 1 in b5, rests at 1 in b6).

Root.tsx: one additive edit (Ep09 import, timeline import, Composition after Ep08). package.json: one additive line, `"stills:ep09"`. Nothing else touched.

## Bed merge
`timeline.ts` has `mergeBeds()`: back-to-back ambient entries of the same file, volume and loop are merged into one bed. Ep09.tsx passes `AMBIENT = mergeBeds(timeline.ambient)` to AmbientTrack (loopVolumeCurveBehavior "extend", fade 10). Result: courtyard 0-222, 222-378 and 378-534 become **one bed, 0-534**, with no restart or fade dip at 222 or 378. The beat 7 (951-1091) and beat 9 (1310-1496) courtyard beds and the roomtone stay separate. timeline.json is unchanged.

## Cue frames (beat-local, all read from timeline.json with sfxLocal)
- **B1 (0-222):** typewriter 3, series line types from 3. Title thud stamp at 24. Courtyard print slides in from 66 (paper 69). **UNSOLVED impact at 212** (progressAt(f, 205, 12), impact at progress 0.6). Phrase end 210, then 10 f dwell. Stamp at the Ep01-07 hook position (dropScale 1.3).
- **B2 (222-378):** tab types from 3. ID card slides up 44-54, types "KRYPTOS · J. SANBORN · LANGLEY, VA" (40 px) from 54 (typewriter 52), pin at 54-58 (paper 56). The courtyard print sits pinned as "EXHIBIT A · KRYPTOS, LANGLEY".
- **B3 (378-534):** the letter print slides over the courtyard print 0-24 (paper 0), fully visible by 24. **Red brackets draw at 88, 101, 115 and 128**, 11 f each (worked out from pins 91 and 118). Each red "K1".."K4" tag pops in over 5 f only after its bracket is done (99/112/126/139). All four are up by 144, during "hiding four secret messages" (voiced from 91). LetterTexture runs with bands=0 and labels={false}, so no built-in brackets or tags sit under the red ones. The K4 bracket is inside the print (y 509-576 of 620) and is not clipped.
- **B4 (534-648):** cipher desk print slides in 0-24 over the bracketed letter print. Tag slides in 52-62, types "CODES DESIGNED WITH CIA HELP" from 62 (typewriter 60).
- **B5 (648-776):** slips K1/K2/K3 slide in, each landing 1 f before its pin (pins 3/12/21). **SOLVED impacts at 114/116/118** (global 762/764/766, Task 2's cues kept). The three stamps sit at different heights and tilts (y 194/210/188, rot -11/-4/-13). Rightmost drop edge is about 915 px on the f112 still, so ≥20 px clear of 950. Dwell after the last stamp is 10 f.
- **B6 (776-951):** spade print slides in over the top half at 0-22 (paper 0). Tag "K2 · BURIED?" in 22-32, types from 32 (typewriter 30). Tomb print slides in over the bottom half at 87-109 (paper 87). Tag "K3 · TUT'S TOMB" in 110-120, types from 120 (typewriter 118). The desk print and stamped slips stay underneath until the two letterbox prints cover them. Neither tag covers the spade, the door or the candle.
- **B7-B11:** placeholders: folder plus one resting print (letters with focus=1 / Berlin clock / courtyard / archive with labels off / courtyard), drift and push-in, no type. Task 4 replaces them.

## Captions
VO_SEGMENTS measured with silencedetect (-35 dB, d 0.15) on all 11 clips. CAPTION_CHUNKS are grouped per segment and checked against the script captions by timeCaptionChunks (tsc and render pass, so no mismatch). Red keyword per beat: 1 NEVER (changed in fix round 1), 2 KRYPTOS, 3 FOUR, 4 CIA, 5 CRACKED, 6 BURIED. Beats 7-11 have provisional keywords Task 4 can change: FOURTH, CLUES, FINAL LOCATION, FOUND THE ANSWER, NO ONE (beat 11 re-chunked in fix round 1).

## Safe area and tag sizes
- Title "THE CODE / NO ONE HAS BROKEN" (110/96 px): right edge about 843, at or under the 880 guide.
- All typed text is ≤ x 892 and inside y 190-1330 scene coords.
- K tags: 40 px Permanent Marker at the 1:1 800-wide image area (≥32).
- Exhibit labels: 34 px. Slip type: 32 and 88 px. Tags: 40-44 px.
- Caption pills end inside 950 (kit).
- Slips were moved down 32 px after the first still showed them covering the Exhibit C label.

## Stills viewed (docs/screenshots/)
- Mid-beat stills: ep09-beat01 to beat11.
- Hook: ep09-beat01-f200, f216 (UNSOLVED settled, title width).
- Beat 2: ep09-beat02-f150.
- Brackets: ep09-beat03-f30, f96 (first bracket drawing, no tag yet), f122, f150 (all four plus K tags).
- Beat 4: ep09-beat04-f110.
- SOLVED triple: ep09-beat05-f112 (third stamp at top of drop, about 915 px right edge), f115, f117, f120, f127 (all three settled).
- Beat 6: ep09-beat06-f60, f170 (final layout re-rendered after moving the tags).

## tsc
`npx tsc --noEmit -p .`: no errors outside src/longform (pre-existing). 0 errors outside src/longform. Total ep09 code: 717 lines.

## Accuracy
- No real ciphertext: seeded random letters only.
- Sanborn appears only as a typed name.
- The CIA expert is not named.
- No plaintext is quoted.

## Fix round 1

- **I1 (beat 1 caption):** `CAPTION_CHUNKS[1]` is now `["One part has"], ["[never] been publicly cracked."]` (both pills in the same segment group). The last pill reads "NEVER BEEN / PUBLICLY CRACKED." (it wraps to two lines and stays inside 950), with the red on NEVER. Checked in ep09-beat01-f216.png.
- **Beat 11 (same flaw):** the two voiced segments of "But no one has ever / publicly cracked it." are merged in `VO_SEGMENTS[11]` as `[2.452, 4.791]` (the measured split stays in a comment). The caption is now ONE pill, "But [no one] has ever publicly cracked it.", with the red on NO ONE. Checked in ep09-beat11-f140.png. I added a rule to the CAPTION_CHUNKS doc: a negation stays in the same pill as its verb.
- **Scan of all 11 beats:** no other pill reads false or inverted on its own. "code breakers had [cracked] / the first three." is true. "refused to break." is fine. "without cracking the code." is fine (it keeps its negation). "and the answer was sold / to a private buyer." and "Somebody knows what K4 says." are true.
- **M1:** the Beat01Hook comment now says "Caption keyword NEVER". The keyword list in this report is updated.
- **M2:** the K3 tag is now a two-line tag ("K3 ·" / "TUT'S TOMB", 44 px) on the tomb print's lower-right brick wall (x 636-936, y 1146-1292, text right edge about 908). It is clear of the door and the candle. Checked in ep09-beat06-f170.png.
- **M3:** the tomb print is enlarged to 872 x 520 at (84, 840), so its edges fully hide the beat 5 slips. No slivers show in f170.
- **M4:** re-rendered ep09-beat05-f112 and f127. At f127 all three SOLVED stamps are settled and legible.
- **Stills viewed:** ep09-beat01-f216, ep09-beat06-f170, ep09-beat05-f127, ep09-beat11-f140. Also re-rendered: beat01, beat01-f150, beat05, beat05-f112, beat06, beat11.
- **tsc:** 0 errors outside src/longform.
