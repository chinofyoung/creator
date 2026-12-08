# Ep06 audio report - The Wow! Signal

Voice: Brian (nPczCjzI2devNBz1zQrb), eleven_v4, stability 0.45 / similarity 0.75 / style 0.35 / boost on / speed 1.0. 879 TTS chars (beat 11 TTS "Wow signal", caption keeps "Wow!"). 3 new SFX (ep06/static, printer, tone); shared foley reused from public/shared/sfx.
Timeline: gap 0.25, lead-in 0.3, tail 0.4, extra_gaps {4: 0.6, 11: 0.8}, end card 90 frames. No holds needed.
Tests: 6 OK.

**totalFrames 1969 (65.63 s)**, under the 1980 ceiling, over the 62 s target (long VO: beat 1 = 7.09 s, beat 9 = 6.08 s). No lines cut.

| Beat | start | frames | VO sec |
|---|---|---|---|
| 1 | 0 | 230 | 7.085 |
| 2 | 230 | 151 | 4.773 |
| 3 | 381 | 159 | 5.049 |
| 4 | 540 | 191 | 5.494 |
| 5 | 731 | 186 | 5.947 |
| 6 | 917 | 179 | 5.706 |
| 7 | 1096 | 95 | 2.885 |
| 8 | 1191 | 154 | 4.851 |
| 9 | 1345 | 190 | 6.079 |
| 10 | 1535 | 169 | 5.376 |
| 11 | 1704 | 175 | 4.372 |
| end card | 1879 | 90 | |

## Ambient beds (timeline.json `ambient`, loop: true)
- shared/sfx/roomtone.wav, frames 0-1969, volume 0.18.
- ep06/sfx/static.wav (4.4 s loop bed, seam crossfade baked in), volume 0.2 on beats 1, 2, 5, 6, 7, 8, 10.

## SFX (absolute frames, paths relative to public/)
Offsets from silencedetect (-35 dB, 0.1 s) phrase boundaries in each VO clip; word onsets inside a phrase are estimates (about 0.1-0.2 s). See comments in place_sfx in scripts/build_timeline.py.
- Beat 1: typewriter at beat start+3; stamp VO+0.5; paper VO+1.95; stamp UNSOLVED VO+6.0.
- Beat 2: typewriter VO+0.1; paper VO+0.9; typewriter VO+1.75.
- Beat 3: paper VO+0.0; printer VO+0.15; typewriter VO+1.15 (J. EHMAN card).
- Beat 4: paper VO+0.0; tone VO+2.2 (starts about 0.1 s before "he circled it", in the 2.10-2.31 s phrase gap); pin VO+4.75 ("Wow!").
- Beat 5: paper 0.0; typewriter 0.1; paper 2.4; pin 3.2.
- Beat 6: paper 0.0; typewriter 0.1; pin 2.85.
- Beat 7: paper 0.0; typewriter 0.9; pin 1.7.
- Beat 8: pins at VO+0.1/0.8/1.5; NO SIGNAL stamps at 3.7/4.1/4.5 ("It never came back").
- Beat 9: paper/stamp pairs at 0.0/1.5, 2.1/3.4, 4.05/5.7 (UNPROVEN x3).
- Beat 10: paper 0.0; typewriter 0.4; stamp 4.9 (UNPROVEN, "proven it").
- Beat 11: paper 0.0; typewriter 0.1; pin 2.2; folder VO+4.0 (after the last word, VO ends 4.37 s); stamp CASE OPEN VO+4.4.
- End card: endsting at endCard start+6.
Volumes: typewriter 0.6, paper 0.8, pin 0.8, stamp 1.0, folder 0.9, endsting 0.7, printer 1.0, tone 1.0 (the last two are quiet in the stored wav via gain_db).

## Levels (ebur128, stored wavs)
- static.wav: -18.2 LUFS, peak -9.8 dBFS; at 0.2 it sits about -32 LUFS effective, roughly 10 dB under the VO.
- printer.wav: raw -11.9 LUFS. gain_db -15 (alimiter 0.9): **-25.9 LUFS**, peak -13.9 dBFS. At volume 1.0 effective -25.9 LUFS, about 4-5 dB under the VO (VO about -21 to -22 LUFS).
- tone.wav: raw -13.8 LUFS, lead 0.3 s trimmed, gain_db -14.5: **-27.4 LUFS**, peak -13.7 dBFS. At volume 1.0 effective -27.4 LUFS, about 6 dB under the VO.
- Both sit in the Ep03 one-shot band (-24 to -29 LUFS). Foley has no detectable leading silence (under 50 ms).
- loopable() static gain is clamped to max(-30.0, ...).

## Notes
- Audio analysed (silencedetect, ebur128, durations), not listened to.
- ep06-narration-preview.mp3 is the VO at each beat's voStartFrame (no SFX or ambience).
- Idempotent: raw mp3s cached in scripts/raw. Re-timing: edit place_sfx and run scripts/build_timeline.py. Re-gain: edit gain_db in lines.json, delete the wav, run gen_audio.py (cached raws, no API calls).

## Task 4 retime (supersedes the cue list and total above)

totalFrames **1980 (66.0 s)**. Stamps now land just after the phrase they punctuate (VO ends from per-frame RMS + silencedetect), and every late stamp's 18 f clip fits its beat.
- extra_gaps: 1 +0.4, 4 +0.1 (was 0.6), 8 +0.78, 9 +0.4, 10 +0.4, 11 +0.24 (was 0.8); trims 2/3/5/6 -0.1, 7 -0.13 (net gap 0.15 / 0.12 s; no VO cut, plan_beats refuses a trim past the gap).
- Beat-local cues: 1 UNSOLVED 224 (was 189); 7 pin 62 (51); 8 NO SIGNAL 147/153/159 (111/123/135); 9 UNPROVEN 50/110/184 (45/102/171); 10 UNPROVEN 163 (147); 11 folder 132 (120), CASE OPEN 137 (132).
- folder.wav's slap is ~1 frame into the clip (measured), so the cover lands on folder cue + 1.

## Fix round 1 retime (supersedes the Task 4 retime totals)

totalFrames **1972 (65.73 s)**. stamp.wav is inaudible after ~3 f, so holds now give only >= 11 f of visual dwell after the last stamp; the rest of the 18 f file is capped and faded by SfxTrack (the build prints these as "capped").
- extra_gaps: 1 +0.19, 4 +0.25, 8 +0.56, 9 +0.17, 10 +0.17, 11 +0.24. Beats 2/3/5/6/7 are back to the 0.25 s gap (no trims).
- Beat-local cues are unchanged from Task 4 (1: 224; 7 pin: 62; 8: 147/153/159; 9: 50/110/184; 10: 163; 11 folder 132, CASE OPEN 137).
