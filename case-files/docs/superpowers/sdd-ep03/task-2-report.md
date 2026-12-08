# Ep03 audio report - The Voynich Manuscript

Voice: Brian (nPczCjzI2devNBz1zQrb), eleven_v4, stability 0.45 / similarity 0.75 / style 0.35 / boost on / speed 1.0. 774 TTS chars. 3 new SFX generated (ep03/pages, scratch, library); shared foley reused from public/shared/sfx (not regenerated).
Timeline: gap 0.25, lead-in 0.3, tail 0.4, extra_gaps {9: 0.5, 11: 0.8}, end card 90 frames. No holds needed.
Tests: RED (tests copied before build_timeline.py existed: ModuleNotFoundError), GREEN after (6 tests OK).

**totalFrames 1745 (58.17 s)**, inside the 55-66 s target. No lines cut.

| Beat | start | frames | voStartFrame | VO sec |
|---|---|---|---|---|
| 1 | 0 | 138 | 9 | 4.044 |
| 2 | 138 | 153 | 138 | 4.841 |
| 3 | 291 | 94 | 291 | 2.872 |
| 4 | 385 | 112 | 385 | 3.458 |
| 5 | 497 | 204 | 497 | 6.528 |
| 6 | 701 | 97 | 701 | 2.954 |
| 7 | 798 | 204 | 798 | 6.542 |
| 8 | 1002 | 101 | 1002 | 3.107 |
| 9 | 1103 | 179 | 1103 | 5.204 |
| 10 | 1282 | 164 | 1282 | 5.185 |
| 11 | 1446 | 209 | 1446 | 5.514 |
| end card | 1655 | 90 | | |

## Ambient beds (timeline.json `ambient`, loop: true)
- shared/sfx/roomtone.wav, frames 0-1745 (whole video incl. end card), volume 0.18.
- ep03/sfx/library.wav (4.4 s: 5.0 s generation with 0.6 s tail-into-head crossfade baked in, loops cleanly), volume 0.2, one entry each for beats 2 (138-291) and 11 (1446-1655).

## SFX (absolute frames, paths relative to public/, per-entry volume)
Offsets from silencedetect (-35 dB, 0.1 s) phrase boundaries in each VO clip; word onsets inside a phrase are estimates (about 0.1-0.2 s). See comments in place_sfx in scripts/build_timeline.py.
- Beat 1: typewriter@3; stamp (title) VO+0.6 s; pages VO+1.9 s (after "old book"); stamp UNSOLVED VO+3.35 s ("can read").
- Beat 2: typewriter VO+0.1; paper VO+1.85 (index card, "book dealer"); pages VO+2.9 ("bought it in 1912").
- Beat 3: paper; typewriter VO+0.9; stamp DATED VO+2.3 ("fourteen-hundreds").
- Beat 4: paper; scratch VO+0.7 ("writing"); pin VO+2.1 (marker circle, "no one recognizes").
- Beat 5: pages+pin at VO+0.05/0.45; paper+pin at 1.66/1.95 ("Star charts"); paper+pin at 3.3/3.6 ("tubes and pools").
- Beat 6: paper; typewriter VO+0.9 (600 DUCATS); pin VO+2.0 (LEGEND?, "fortune").
- Beat 7: paper; typewriter VO+1.4 (Friedman card); stamp FAILED VO+5.8 ("They failed").
- Beat 8: paper; pin VO+1.99 (red string, "like a real language").
- Beat 9: paper/stamp pairs at VO+0.0/1.85, 2.2/3.2, 3.6/5.0 (three theory cards, UNPROVEN).
- Beat 10: paper x3 at VO+0.0/0.8/1.35 (slips pile up); stamp x3 at VO+3.4/4.0/4.6 (REJECTED).
- Beat 11: paper; pin VO+2.5; folder VO+3.3 ("And still"); stamp CASE OPEN VO+5.0 ("single word").
- End card: endsting@1661.
Volumes: typewriter 0.6, paper 0.8, pages 0.8, scratch 0.7, pin 0.8, stamp 1.0, folder 0.9, endsting 0.7.

## Notes
- Overruns (SFX tail past its beat end): none.
- Audio analysed (silencedetect, durations), not listened to.
- Pipeline copied from Ep01 (Ep02 was being built concurrently). gen_audio.py additionally skips any SFX whose wav already exists, so shared foley is never regenerated.
- ep03-narration-preview.mp3 is the VO placed at each beat's voStartFrame (no SFX or ambience).
- Idempotent: raw mp3s cached in scripts/raw. Re-timing: edit place_sfx offsets and run scripts/build_timeline.py.

## Levels (controller note applied)
- loopable() now applies a measured static gain to -20 LUFS before the seam crossfade (ffmpeg loudnorm gates out beds this quiet: the raw library generation was -70 LUFS, ~-56 dBFS peak, so loudnorm alone left it at -70). First library prompt also produced only ~1.5 s of sound followed by near-silence, so it was regenerated with a "steady, continuous, no pauses" prompt (old raw kept as raw/ep03_library.v1.mp3.bak).
- ep03/sfx/library.wav: -21.9 LUFS integrated, peak -4.4 dBFS, 4.4 s, level even across the seam (first/last 0.25 s windows -17.9 / -14.6 dB mean).
- ep03/sfx/pages.wav: raw was -38 LUFS (peak -11.7), now lead 0.15 s trimmed and +9 dB: -28.8 LUFS, peak -1.8 dBFS, leading silence under 50 ms.
- ep03/sfx/scratch.wav: -29.8 LUFS, peak -8.6 dBFS, leading silence 0.1 s only below -45 dB for 44 ms (under threshold), left untouched.
- Shared foley untouched.

## Fix round 1
- pages: gain_db 9 -> 12 (regenerated via gen_audio.py): -26.2 LUFS, peak 0.0 dBFS (alimiter limit 0.9 then 48 kHz resample; sample peak reaches full scale).
- scratch: gain_db 5 added (regenerated via gen_audio.py): -23.9 LUFS, peak -2.7 dBFS.
- library: unchanged, -21.9 LUFS, peak -4.4 dBFS. It was regenerated earlier with a steady/continuous prompt (first take had ~1.5 s of sound then near-silence); old raw backup raw/ep03_library.v1.mp3.bak deleted.
- timeline.json rebuilt, unchanged: 1745 frames (58.17 s). Tests 6/6 OK.
