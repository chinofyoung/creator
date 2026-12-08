# Ep02 audio report - The Lost Colony of Roanoke

Voice: Brian (nPczCjzI2devNBz1zQrb), eleven_v4, stability 0.45 / similarity 0.75 / style 0.35 / boost on / speed 1.0. 897 TTS chars. 4 SFX generated (ep02 wind, carve, storm, dig); shared foley reused from public/shared/sfx/.
Timeline: gap 0.25, lead-in 0.3, tail 0.4, extra_gaps {6: 0.8, 11: 0.8}, end card 90 frames.
Tests: RED (test copied before build_timeline.py existed: import error), GREEN after (6 tests OK).

**totalFrames 1983 (66.10 s)** including the 3 s end card (63.1 s before it). This is 3 frames (0.1 s) over the 66 s accepted ceiling with the brief's prescribed parameters. Lever if it must come under: tail 0.4 -> 0.3 saves 3 frames (1980 = 66.00 s). No lines cut.

| Beat | start | frames | voStartFrame | VO sec |
|---|---|---|---|---|
| 1 | 0 | 179 | 9 | 5.415 |
| 2 | 179 | 188 | 179 | 6.016 |
| 3 | 367 | 161 | 367 | 5.115 |
| 4 | 528 | 166 | 528 | 5.269 |
| 5 | 694 | 185 | 694 | 5.909 |
| 6 | 879 | 147 | 879 | 3.833 |
| 7 | 1026 | 178 | 1026 | 5.683 |
| 8 | 1204 | 125 | 1204 | 3.891 |
| 9 | 1329 | 126 | 1329 | 3.918 |
| 10 | 1455 | 218 | 1455 | 7.001 |
| 11 | 1673 | 220 | 1673 | 5.851 |
| end card | 1893 | 90 | | |

## Ambient beds (timeline.json `ambient`, loop: true)
- shared/sfx/roomtone.wav, frames 0-1983, volume 0.18.
- ep02/sfx/wind.wav (loopable, 4.4 s after 0.6 s tail-into-head crossfade), volume 0.25, one entry each in beats 1, 5, 6, 8.
- ep02/sfx/storm.wav (3.0 s), volume 0.4, beat 9 (looped across the beat).

## SFX (absolute frames, paths relative to public/)
Offsets from silencedetect (-35 dB, 0.1 s) phrase boundaries in each VO clip; in-phrase word onsets are estimates (about 0.1-0.2 s). Volumes: typewriter 0.6, paper 0.8, pin 0.8, stamp 1.0, folder 0.9, endsting 0.7, carve 0.9, dig 0.8.
- Beat 1: typewriter@3, stamp@19, paper@58, stamp@139
- Beat 2: typewriter@182, paper@223, typewriter@284
- Beat 3: paper@370, typewriter@402, paper@441
- Beat 4: paper@531, paper@597, typewriter@615, pin@654
- Beat 5: paper@696, typewriter@808, typewriter@832
- Beat 6: paper@879, carve@967
- Beat 7: typewriter@1026, stamp@1179, pin@1190
- Beat 8: paper@1204, pin@1240, paper@1274
- Beat 9: paper@1329, typewriter@1407
- Beat 10: paper@1455, stamp@1536, paper@1555, stamp@1600, paper@1607, stamp@1653
- Beat 11: dig@1676, pin@1746, folder@1808, stamp@1832
- End card: endsting@1899
Key syncs: carve starts as "Croatoan" begins (VO 2.99 s); title stamp on "fifteen ninety"; UNSOLVED on "Everyone was gone"; NONE stamp on "no cross" (5.1 s); CASE OPEN stamp on "colony" (5.3 s).

## Notes
- Overruns (SFX tail past its beat end): none (beat 5 second typewriter moved to 4.6 s and beat 10 last stamp to 6.6 s to fit).
- VO clips trimmed of silence at both ends (-45 dB). Audio analysed, not listened to.
- ep02-narration-preview.mp3 is the VO at each beat's voStartFrame (61.6 s, up to the end card; no SFX or ambience).
- Generation is idempotent (raw mp3s cached in scripts/raw). Re-timing: edit offsets in place_sfx in scripts/build_timeline.py and run it.

## Levels (after controller note: loudnorm loopable(), lead/gain_db)
- wind.wav: loudnorm to -20 LUFS then loop crossfade; measured -19.9 LUFS, peak -9.2 dBFS (4.4 s).
- carve.wav: leading 0.08 s silence trimmed (lead 0.08); -15.9 LUFS, peak -3.0 dBFS.
- storm.wav: no leading silence; -15.2 LUFS, peak -1.7 dBFS (unchanged).
- dig.wav: raw was very quiet (-37 LUFS, peak -21.5); lead 0.02 trimmed, +14 dB gain; now -23.4 LUFS, peak -7.5 dBFS (gentle by design; placed at volume 0.8).
- gen_audio.py re-copied loudnorm + lead/gain_db logic from Ep01. Shared foley untouched.

## Fix round 1
extra_gaps changed to {6: 0.5, 11: 0.8} (beat 6 hold 0.8 -> 0.5 s). totalFrames now 1974 (65.80 s), inside the 66 s ceiling; beat 6 is 138 frames, beats 7-11 and the end card (start 1884) shifted 9 frames earlier. SFX are voStart-relative so they moved with the beats; no overruns. Narration preview regenerated. The beat/SFX frame tables above predate this fix; timeline.json is authoritative.
