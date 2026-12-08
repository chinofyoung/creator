# Ep04 audio report - The Flannan Isles Lighthouse

Voice: Brian (nPczCjzI2devNBz1zQrb), eleven_v4, 0.45/0.75/0.35/boost/speed 1.0. 861 TTS chars. 3 new SFX (ep04/storm, wave, clock); shared foley reused, not regenerated.
Timeline: gap 0.25, lead-in 0.3, tail 0.4, extra_gaps {7: 0.5, 11: 0.8}, end card 90 frames. No shrinking needed.
Tests: RED (ModuleNotFoundError, build_timeline.py absent), GREEN (6 tests OK).

**totalFrames 1840 (61.33 s)**, under the 1980 cap and inside 55-66 s. No lines cut.

| Beat | start | frames | voStartFrame | VO sec |
|---|---|---|---|---|
| 1 | 0 | 181 | 9 | 5.457 |
| 2 | 181 | 151 | 181 | 4.753 |
| 3 | 332 | 170 | 332 | 5.406 |
| 4 | 502 | 119 | 502 | 3.7 |
| 5 | 621 | 118 | 621 | 3.661 |
| 6 | 739 | 173 | 739 | 5.512 |
| 7 | 912 | 149 | 912 | 4.208 |
| 8 | 1061 | 174 | 1061 | 5.536 |
| 9 | 1235 | 65 | 1235 | 1.894 |
| 10 | 1300 | 236 | 1300 | 7.593 |
| 11 | 1536 | 214 | 1536 | 5.654 |

## New SFX levels (ebur128 integrated)
- ep04/storm.wav (loop bed, 4.4 s, 0.6 s crossfade): -18.5 LUFS. Raw was louder (-13.9), so loopable() clamp was changed to allow negative static gain (min -20 dB). 1-s windows mean -20.3/-18.8/-21.0/-19.8/-18.4 dB: no silence gaps, even level, no regeneration needed.
- ep04/wave.wav (2.0 s): -25.6 LUFS; raw -11.5, gain_db -15, lead 0 (sound from t=0).
- ep04/clock.wav (2.0 s): -24.7 LUFS; raw -21.0, lead 0.4 (raw silent until 0.408 s), gain_db -5. Leading silence under 50 ms.

## Ambient (timeline.json `ambient`, loop)
- shared/sfx/roomtone.wav, frames 0-1840, volume 0.18.
- ep04/sfx/storm.wav volume 0.25, one entry each for beats 1, 5, 8, 9.

## SFX placements (absolute frames, offsets from silencedetect phrase boundaries; word onsets estimated)
Beat 1 typewriter@3, stamp VO+0.6, paper +1.95, stamp UNSOLVED +4.4. Beat 2 typewriter, paper +1.0, pin +2.0, typewriter +3.0. Beat 3 paper, typewriter +0.3, then typed names at +1.9 / +3.08 / +4.15. Beat 4 paper, typewriter +1.4. Beat 5 paper, paper +1.8, typewriter +2.0. Beat 6 paper, typewriter +0.3, clock +0.9 (on "the clock had stopped"; clock stop point is an estimate). Beat 7 paper, pin +2.4 (HANGING). Beat 8 paper, typewriter +1.3, pin +2.7. Beat 9 paper, typewriter +0.2. Beat 10 paper, wave +1.9 ("a huge wave", vol 0.5), stamp +3.0, paper +3.9, stamp +7.0. Beat 11 paper, pin +2.5, folder +4.0, stamp CASE OPEN +5.6 (VO ends 5.65 s). End card endsting@+6.
Volumes: typewriter 0.6, paper 0.8, pin 0.8, stamp 1.0, folder 0.9, endsting 0.7, wave 0.5, clock 0.8.
Overruns after tuning: none.

## Notes
- Audio analysed, not listened to.
- ELEVENLABS_API_KEY was not in the plain bash env; gen_audio.py was run via an interactive zsh (zsh -ic) which has it. Key never printed or written. (That shell dumped some env vars to the tool output; the key was not among the visible lines.)
- Idempotent: raw mp3s cached in scripts/raw. ep04-narration-preview.mp3 = VO at each voStartFrame, no SFX (56.85 s).
- Beat 9 is only 65 frames (1.9 s VO + gap).
