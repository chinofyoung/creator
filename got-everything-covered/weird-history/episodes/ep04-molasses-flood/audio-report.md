# Ep 4 audio report

Timeline gap 0.2, plus 0.6 s extra hold after line 7: totalFrames 1873 = 62.43 s. Target 1650-1860 (55-62 s): over by 13 frames (0.43 s), well inside the accepted 1980 (66 s). No lines cut.

Per-line VO seconds: 1 5.63, 2 6.60, 3 4.67, 4 2.32, 5 6.52, 6 4.07, 7 4.13, 8 5.63, 9 4.01, 10 5.95, 11 6.26 (total spoken 55.79 s).
Beat frames (start/dur): 1 0/184, 2 184/204, 3 388/147, 4 535/76, 5 611/202, 6 813/129, 7 942/148, 8 1090/175, 9 1265/127, 10 1392/185, 11 1577/206, end card 1783/90.

Line 7 ("Twenty-one people died. About a hundred and fifty were hurt."): 4.13 s, one internal pause of 0.46 s at the sentence break (1.70-2.16 s). Beat is 148 frames: after the voice ends there is 0.2 s gap + 0.6 s extra hold = 0.8 s of silence, and no SFX is placed in this beat. By pacing this reads sober: unhurried, a clear full stop between the two facts. Judged from silences only (no ears); an audition is still advised.

Other pauses (silencedetect -35 dB, 0.25 s): line 4 "Just after noon, it burst." 2.32 s, pause 0.32 s after "noon," so the burst lands with a beat. Line 11 has two pauses (0.37 s and 0.40 s) around "locals said" and the ellipsis, as intended. Lines 1, 2, 5, 8 have 2 pauses each, lines 3 and 6 none.

Flags: nothing odd found. Overall length is 0.43 s above the 62 s soft target; Task 3 could trim by tightening gaps if wanted.

SFX placement (frames from beat start): b1 slam +2; b2 stamp +12; b3 drip +6; b4 rivets +2; b5 wave +6; b6 crash +12; b7 none; b8 wind +0 (render very quiet, no volume field in timeline); b9 gavel at 50%, stamp at 62% (gavel falls, then the UNSAFE stamp); b10 stamp at 70%; end card ding +6. Whoosh is copied but unplaced (available for composition). The title has slam only, no comedic sounds.
Per-line extra gap: `plan_beats(..., extra_gaps={7: 0.6})`, default none; other beats unchanged.
Generated: drip, rivets, wave, crash, wind, gavel (ElevenLabs sound-generation). Copied from ep01: slam, stamp, ding, whoosh. TTS chars used: 785.
Preview: ep04-narration-preview.mp3 (VO concatenated with 0.2 s gaps, 0.8 s after line 7).
