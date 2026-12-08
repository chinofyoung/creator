# Task 2 report: Ep 3 voice, SFX, timeline

Status: DONE with concern (total length over target).

## Files
- episodes/ep03-dancing-plague/: SCRIPT.md, lines.json, scripts/{gen_audio.py,build_timeline.py,test_build_timeline.py,raw/}, timeline.json, audio-report.md, ep03-narration-preview.mp3
- public/ep03/vo/01-11.wav; public/ep03/sfx/: slam, stamp, ding, whoosh (copied), jig, stomp, sour, bell, tap (generated)
- Scripts copied from Ep 2 with EP_DIR/EPN changed; plan_beats unchanged; place_sfx rewritten for Ep 3.

## Tests
RED (empty build_timeline.py):   ---------------------------------------------------------------------- Ran 1 test in 0.000s  FAILED (errors=1) 
GREEN: ---------------------------------------------------------------------- Ran 4 tests in 0.000s  OK 

## Result
totalFrames 1942 = 64.73 s at gap 0.2 (expected 1650-1860). Over by 82 frames. Not cut. VO alone is 58.64 s, so 62 s cap is only reachable with fewer/shorter lines or a faster speed (~1.15, breaks the George constraint) or smaller lead/tail.
Per-line VO seconds: 1 5.24, 2 6.49, 3 5.84, 4 5.17, 5 5.68, 6 6.32, 7 1.24, 8 6.00, 9 3.00, 10 7.43, 11 6.23.

## Concerns
- Over length (above). Longest candidates to trim: lines 10 (7.43), 2 (6.49), 6 (6.32), 11 (6.23).
- Line 7 only 44 frames; stamp+sour sit inside it; Task 3 should keep the freeze/stamp tight.
- Line 5 quote pauses (~0.5 s each side) look natural; line 7 is clipped and deadpan by duration. Not auditioned by ear.
- Timeline has no SFX volume, so quiet jig needs render-time handling.
- See audio-report.md for details.
