# Ep10 audio report

Voice: George, eleven_v4, stability 0.4 / similarity 0.75 / style 0.5 / boost on / speed 1.05. 738 TTS chars, 6 SFX generated (pour, bubble, cough, drip, dig, pop). slam/stamp/ding/whoosh from public/ep01/sfx and gavel from public/ep04/sfx (byte-identical copies, verified with cmp).
Timeline: gap 0.2, lead-in 0.3, tail 0.4, extra_gaps {6: 0.4, 11: 0.8}, end card 90 frames.
Tests: RED (copied tests in a scratch dir without build_timeline.py: import error), GREEN in place (6 tests OK).

**totalFrames 1710 (57.00 s)** - inside the 1650-1860 target. No lines cut, no comic holds added on beats 4/7.

| Beat | start | frames |
|---|---|---|
| 1 | 0 | 163 |
| 2 | 163 | 140 |
| 3 | 303 | 144 |
| 4 | 447 | 77 |
| 5 | 524 | 170 |
| 6 | 694 | 154 |
| 7 | 848 | 104 |
| 8 | 952 | 179 |
| 9 | 1131 | 149 |
| 10 | 1280 | 160 |
| 11 | 1440 | 180 |
| end card | 1620 | 90 |

## SFX (absolute frames, word-synced via silencedetect)
slam@2 (title); stamp@175 (beat 2 tag); pour@250 (VO 2.9 s, "straight into the River Thames"); bubble@408 (VO 3.5 s, "started to cook"); stamp@497 (VO 1.67 s, "Great Stink"); cough@657 (VO 4.43 s, "could barely breathe"); drip@702 (VO 0.25 s, "soaked the curtains"); stamp@808 (VO 3.8 s, "didn't work"); gavel@1206 (VO 2.5 s) then stamp@1215 (VO 2.8 s) at "approved" (~2.56 s); dig@1338 (VO 1.95 s, "built"); pop@1563 (VO 4.10 s, on "smell" of "really bad smell"; was 1549, see note below); end card ding@1626. Beats 7-8 none.

## Notes
- Overruns (SFX tail past its beat end, into the next beat): beat 2 pour +7 frames; beat 3 bubble +36 frames; beat 5 cough +23 frames. No others.
- Word onsets are estimates from silence gaps plus syllable counts, within about 0.1-0.15 s. Beat 11 "really bad" begins ~2.8 s; the pop is placed on "smell".
- Audio analysed, not listened to. ep10-narration-preview.mp3 is VO with 0.2 s gaps (extra holds not baked in).

## Task 4 fix round 1: beat 11 pop moved 1549 → 1563
- At 1549 (3.64 s into 11.wav) the pop landed on "bad", not "smell". An RMS envelope of 11.wav in 30 ms windows shows:
  - "bad" voiced from 3.66 to 3.93 s
  - a dip at 3.96–3.99 s
  - the "s" fricative of "smell" from 4.02 to 4.17 s
  - the closure at 4.20 s
  - the "-mell" vowel from 4.23 to 4.50 s
- The pop now sits at 4.10 s (1440 + 123 = 1563), inside "smell" and just before its vowel. pop.wav is 0.48 s, so it now ends at 1578, still inside beat 11 (ends 1620).
- The scene reads the frame through `sfxLocal`, so the burst, the relief pose and the smile all moved with it.
