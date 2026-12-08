# Task 2 review (Ep07 voice, SFX, timeline)

Spec verdict: PASS (with one Important finding on stamp-cue offsets).

## Checks
- TTS text and captions: lines.json matches the brief script table verbatim for all 11 beats (numerals spelled out in TTS, caption keeps digits). SCRIPT.md matches the table.
- Voice settings: Brian, eleven_v4, 0.45 / 0.75 / 0.35, boost on, speed 1.0 (gen_audio.py:10-11).
- Keys: no `sk_` or 40+ char tokens in any .md, .json or .py. The key is read only from ELEVENLABS_API_KEY (gen_audio.py:9) and is never printed.
- Levels (ebur128): ocean -17.4 LUFS (limiter-capped), engine -25.4, radio -24.9, folder -25.7 (shared). Leading silence is 0 on engine and radio, 27 ms on the shared folder.
- Timeline: gap 0.25. extra_gaps are {6: 0.5, 9: 0.4, 11: 0.8} plus 0.2 holds on 1, 8 and 10. Frame math re-derived: the beats sum to 1816, plus the 90-frame end card is 1906, under 1980. SFX frames are absolute. The ambient array has roomtone 0.18 over 0-1906 and ocean 0.2 on beats 1, 4, 5, 8 and 10.
- The 0.2 s holds are justified: the stamp dwell is 11-12 frames on beats 1, 8 and 10, which meets the >=10 test. They do not exist to fit a stamp clip, so the controller ruling holds.
- Folder SFX is at 1772, after the VO and before CASE OPEN at 1775.
- audio-report.md is complete: LUFS per new SFX, each stamp cue with its phrase-end frame, and the total.

## Stamp cues (per-frame RMS at 33 ms, last frame above -45 dB, versus the cue)
| Stamp | Cue | Audible end | Offset | Offset using wav end (report) |
|---|---|---|---|---|
| UNSOLVED (1) | 188 | 184 | +4 | +2 |
| NO TRACE (8) | 1221 | 1217 | +4 | +2 |
| UNPROVEN 1 (9) | 1318 | 1316 | +2 | +1 |
| UNPROVEN 2 (9) | 1426 | 1421 | +5 | +2 |
| RULED OUT (10) | 1614 | 1610 | +4 | +2 |
| CASE OPEN (11) | 1775 | 1770 | +5 | +3 |

No cue lands mid-phrase.

## Findings

### Critical
None.

### Important
- I1. build_timeline.py:52 and 59-94. `vo_end` is the wav duration, which includes the decay tail and up to 50 ms of retained silence. The report's "phrase end" is therefore 2-3 frames later than the audible end, so the cues really sit +4/+4/+5/+4/+5 frames after it (CASE OPEN and UNPROVEN 2 at +5). The brief rule is 1-3 frames. Consequence: the stamps land about 130-170 ms late, though still after the phrase. Fix: use `vo_end - 2` (UNPROVEN 2 at `v(9, 6.336) - 1`). Also the audio-report.md "phrase end" column should be restated from per-frame measurement. A -2 shift keeps every stamp dwell >=10 frames. The folder SFX at 1772 would then need to move to 1771 or so, or stay as is.

### Minor
- M1. Radio crackle (radio.wav, build_timeline.py:73 and 78) is -24.9 LUFS at volume 1.0 against VO of about -21.3 LUFS, only about 3.5 dB under, and it runs under the key "cannot see you" message in beat 6. It may partly mask the clue line. The brief says "under the message" and the -24 to -29 band is binding, so this is not a violation. Consider starting it earlier or ending before the message peak.
- M2. ocean.wav is -17.4 LUFS against a -20 target, because the alimiter 0.8 caps the static gain (gen_audio.py loopable). At volume 0.2 it is about -34 LUFS effective, about 12 dB under the VO (Ep06 was accepted at -18.2). Acceptable.
- M3. timeline.json ambient: ocean on beats 4 and 5 is two separate adjacent loop entries (444-603 and 603-703), and beats 1 and 8 start abruptly. A restart at frame 603 gives a small discontinuity at about -34 LUFS. Merging into one 444-703 entry would remove it. The Ep06 reference does the same.
- M4. The beat 1 title-thud stamp at frame 24 lands mid-phrase ("In nineteen thirty-seven"). It is a title thud, not a verdict stamp, so the rule does not apply, but a reader may mistake it for one.
- M5. build_timeline.py:11 keeps the default `gap=0.35` while main uses 0.25. Harmless, but the default is misleading.

Counts: Critical 0, Important 1, Minor 5.
