# Task 2 report

Status: DONE. See /Users/chinoyoung/Desktop/Creator/case-files/episodes/ep01-mary-celeste/audio-report.md for details.


Voice: Brian (nPczCjzI2devNBz1zQrb), eleven_v4, stability 0.45 / similarity 0.75 / style 0.35 / boost on / speed 1.0. 692 TTS chars. 8 SFX generated via ElevenLabs sound generation.
Timeline: gap 0.25, lead-in 0.3, tail 0.4, extra_gaps {10: 1.0, 11: 0.8}, end card 90 frames. No holds needed.
Tests: RED (tests copied before build_timeline.py existed: import error), GREEN after (6 tests OK).

**totalFrames 1824 (60.80 s)**, inside the 55-66 s range and above 1650, so no extra holds on beats 6 and 10. No lines cut.

| Beat | start | frames | voStartFrame | VO sec |
|---|---|---|---|---|
| 1 | 0 | 223 | 9 | 6.864 |
| 2 | 223 | 159 | 223 | 5.043 |
| 3 | 382 | 194 | 382 | 6.203 |
| 4 | 576 | 139 | 576 | 4.35 |
| 5 | 715 | 165 | 715 | 5.225 |
| 6 | 880 | 123 | 880 | 3.82 |
| 7 | 1003 | 123 | 1003 | 3.839 |
| 8 | 1126 | 193 | 1126 | 6.18 |
| 9 | 1319 | 164 | 1319 | 5.198 |
| 10 | 1483 | 98 | 1483 | 2.009 |
| 11 | 1581 | 153 | 1581 | 3.631 |
| end card | 1734 | 90 | | |

## Ambient beds (timeline.json `ambient`, loop: true)
- shared/sfx/roomtone.wav, frames 0-1824 (whole video incl. end card), volume 0.18. File is 7.4 s: the 8.0 s generation with a 0.6 s tail-into-head triangular crossfade baked in, so it loops without a click.
- ep01/sfx/sea.wav (5.0 s, loop), volume 0.25, one entry each in beats 1, 4, 6, 10 (their full beat frame ranges).

## SFX (absolute frames, paths relative to public/, per-entry volume)
Offsets come from silencedetect (-35 dB, 0.1 s) phrase boundaries in each VO clip; word onsets inside a phrase are estimates (about 0.1-0.2 s).
- Beat 1: typewriter@3 (typed line); stamp@37 (title thud, "eighteen seventy-two", VO 0.95 s); paper@91 ("A ship is found", VO 2.75 s); stamp@174 (UNSOLVED, "With no one on board", VO 5.5 s).
- Beat 2: typewriter@226 (tab types); paper@280 ("bound from New York", VO 1.9 s); stamp@346 (1,701 BARRELS, "alcohol", VO 4.1 s).
- Beat 3: paper@385; typewriter@416 (names, VO 1.15 s); typewriter@498 ("+ 7 CREW", "seven crew", VO 3.86 s).
- Beat 4: paper@579; pin@615 (VO 1.3 s, "the Dei Gratia").
- Beat 5: paper/pin pairs at beat +2/+10, +50/+58, +116/+125, matching "seaworthy", "six months of food and water", "belongings left behind".
- Beat 6: paper@880; pin@943 (marker circle, VO 2.1 s, "all ten people").
- Beat 7: typewriter@1003; stamp@1033 (LAST ENTRY, "log entry", VO 1.0 s); pin@1077 (red string, VO 2.45 s).
- Beat 8: paper@1126; typewriter@1135 (THEORY 1); stamp@1292 (UNPROVEN, after "fled into the lifeboat", VO 5.55 s).
- Beat 9: paper@1319; stamp@1406 (UNPROVEN, VO 2.9 s); paper@1424 ("waterspout", VO 3.5 s); stamp@1463 (VO 4.8 s).
- Beat 10: none besides roomtone and sea.
- Beat 11: pin@1587; folder@1650 ("what happened", VO 2.3 s); stamp@1671 (CASE OPEN, "Mary Celeste", VO 3.0 s).
- End card: endsting@1740.
Volumes: typewriter 0.6, paper 0.8, pin 0.8, stamp 1.0, folder 0.9, endsting 0.7.

## Notes
- Overruns (SFX tail past its beat end): none.
- shared/pin: API minimum duration is 0.5 s (brief asked 0.4), so it was generated at 0.5 s and trimmed to 0.4 s with a 50 ms fade; lines.json records duration 0.5 and trim 0.4.
- Brief's VO durations: all 11 clips trimmed of silence at both ends (-45 dB). Audio analysed, not listened to.
- ep01-narration-preview.mp3 is the VO placed at each beat's voStartFrame per the timeline (57.8 s, up to the end card; no SFX or ambience).
- Generation is idempotent (raw mp3s cached in scripts/raw). Re-timing: edit offsets in place_sfx in scripts/build_timeline.py and run it.

## Fix round 1
- I1 roomtone: raw generation was about -52 LUFS. `loopable()` in scripts/gen_audio.py now applies loudnorm (I=-20, TP=-2) before building the crossfaded loop. Measured: -19.9 LUFS integrated, peak -4.2 dBFS, still 7.4 s. Seam re-checked by concatenating two copies: peak in the 0.1 s around the join is -10.5 dBFS against a file peak of -6.8 dBFS, so no click or step.
- sea.wav measured -19.4 LUFS, in range, left as is.
- M1 leading silence: folder.wav had 0.35 s, now trimmed (lead 0.32 s, file 0.48 s, hit starts about 50 ms in). paper.wav had 0.30 s, trimmed (lead 0.27 s, file 0.53 s) and given +12 dB because it was -42 LUFS (peak now -15.8 dBFS). pin, stamp, typewriter and endsting have 80 ms or less of lead and were left alone. Trims and gain are recorded as `lead` and `gain_db` in lines.json and applied in gen_audio.py.
- build_timeline.py re-run: no timing change, total still 1824 frames (60.80 s), tests 6 OK, no overruns. The SFX atFrame values were not shifted, so the hits now land on their frames.
