# Ep08 audio report - The Max Headroom Hijacking

Voice: Brian (nPczCjzI2devNBz1zQrb), eleven_v4, stability 0.45 / similarity 0.75 / style 0.35 / boost on / speed 1.0. 892 TTS chars, text verbatim from the script table ("W G N T V", "W T T W", "F.C.C." spelled as letters). 3 new SFX (ep08/tvstatic, crtoff, buzz), generic generated static/pop/buzz only; shared foley reused from public/shared/sfx.
Timeline: gap 0.25, lead-in 0.3, tail 0.4, end card 90 frames, extra_gaps {1: 0.15, 9: 0.15, 10: 0.15}.
Tests: RED first (build_timeline missing), then 11 of 11 GREEN (length cap tested at 2010 f).

**totalFrames 2001 (66.7 s).** Controller ruling: the Ep08 cap was decided at 2010 frames (67 s), so 2001 is accepted. With no extra gaps at gap 0.25 the VO alone gives 1988 frames; the brief's {9:0.4,10:0.4,11:0.8} would give 2040, so holds were shrunk to the minimum keeping >= 10 f dwell after each stamp.

| Beat | start | frames | VO sec |
|---|---|---|---|
| 1 | 0 | 223 | 6.733 |
| 2 | 223 | 163 | 5.183 |
| 3 | 386 | 143 | 4.515 |
| 4 | 529 | 170 | 5.405 |
| 5 | 699 | 162 | 5.140 |
| 6 | 861 | 199 | 6.354 |
| 7 | 1060 | 160 | 5.058 |
| 8 | 1220 | 198 | 6.332 |
| 9 | 1418 | 133 | 4.006 |
| 10 | 1551 | 167 | 5.162 |
| 11 | 1718 | 193 | 5.768 |
| end card | 1911 | 90 | |

## Stamp cues (absolute frame; phrase end = voStartFrame + ceil(VO sec*30), or silencedetect -35 dB for the mid-beat phrase)
| Cue | Phrase end frame | Cue frame | Offset | Beat-local | Dwell after |
|---|---|---|---|---|---|
| UNSOLVED (b1) | 211 | 213 | +2 | 213 | 10 f |
| UNIDENTIFIED (b9) | 1539 | 1541 | +2 | 123 | 10 f |
| UNPROVEN 1 (b10, "insider.", ends 2.052 s) | 1613 | 1615 | +2 | 64 | 103 f |
| UNPROVEN 2 (b10, "underground.") | 1706 | 1708 | +2 | 157 | 10 f |
| folder slap (b11) | 1892 | 1892 | 0 | 174 | after VO, before CASE OPEN |
| CASE OPEN (b11, "mask.") | 1892 | 1895 | +3 | 177 | 16 f |

No holds were added to fit stamp clips (controller ruling).

## Ambient beds (timeline.json `ambient`, loop: true)
- shared/sfx/roomtone.wav, frames 0-2001, volume 0.18.
- ep08/sfx/tvstatic.wav (4.4 s loop bed) volume 0.18 on beats 1, 3, 4, 6, 7.

## One-shot SFX (absolute frames)
- crtoff: beat 3, frame 502 (VO+3.85 s, on "went black").
- buzz: beat 5, frame 745 (VO+1.55 s, on "only a buzz").
- Paper / typewriter / pin cues are estimates from silencedetect phrase gaps; see comments in place_sfx.

## Levels (ebur128, stored wavs, volume 1.0)
- tvstatic.wav: raw -14.3, loopable() gain clamp max(-30,min(60,..)): **-18.2 LUFS** (same as Ep06 static), peak -7.8 dBFS; at volume 0.18 about -33 LUFS effective.
- crtoff.wav: raw -20.7 LUFS, gain_db -5.5: **-25.3 LUFS**, peak -4.9 dBFS, leading silence 0 (< 50 ms).
- buzz.wav: raw -10.7 LUFS, gain_db -17: **-26.8 LUFS** (quiet end of band, harsh by nature), peak -17.3 dBFS, leading silence 0 (< 50 ms).

## Notes
- Audio analysed (silencedetect, ebur128, durations), not listened to; letter-by-letter reading of the abbreviations is unverified by ear.
- ep08-narration-preview.mp3 is the VO at each beat's voStartFrame (no SFX or ambience).
- Idempotent: raw mp3s cached in scripts/raw. Re-timing: edit place_sfx, run scripts/build_timeline.py.
