# Ep07 audio report - Amelia Earhart

Voice: Brian (nPczCjzI2devNBz1zQrb), eleven_v4, stability 0.45 / similarity 0.75 / style 0.35 / boost on / speed 1.0. 852 TTS chars. 3 new SFX (ep07/ocean, engine, radio); shared foley reused from public/shared/sfx.
Timeline: gap 0.25, lead-in 0.3, tail 0.4, extra_gaps {1: 0.2, 6: 0.5, 8: 0.2, 9: 0.4, 10: 0.2, 11: 0.8}, end card 90 frames.
Tests: 11 OK (RED first: 3 Built tests errored with no timeline.json; GREEN after build).

**totalFrames 1906 (63.53 s)**, under the 1980 ceiling. No lines cut. VO about -22.3 LUFS mixed.

| Beat | start | frames | VO sec |
|---|---|---|---|
| 1 | 0 | 199 | 5.883 |
| 2 | 199 | 115 | 3.552 |
| 3 | 314 | 130 | 4.083 |
| 4 | 444 | 159 | 5.040 |
| 5 | 603 | 100 | 3.065 |
| 6 | 703 | 207 | 6.139 |
| 7 | 910 | 175 | 5.551 |
| 8 | 1085 | 148 | 4.466 |
| 9 | 1233 | 210 | 6.336 |
| 10 | 1443 | 183 | 5.624 |
| 11 | 1626 | 190 | 4.866 |
| end card | 1816 | 90 | |

(Beats 1/8/10 carry a 0.2 s hold, not in the brief's list: it gives the last stamp the >= 10 frame visual dwell the test requires; no hold exists just to fit a stamp clip.)

## Levels (ebur128, stored wavs)
- ocean.wav (loop bed, 4.4 s, seam crossfade baked in): **-17.4 LUFS**, peak -5.2 dBFS (alimiter 0.8 caps the static gain; Ep06 static landed -18.2). At volume 0.2 it sits about -34 LUFS effective.
- engine.wav: raw -18.3 LUFS, lead 0 (no leading silence, measured under 50 ms), gain_db -8: **-25.4 LUFS**, peak -13.4 dBFS. Volume 1.0.
- radio.wav: raw -33.8 LUFS, lead 0 (no leading silence), gain_db +8 (alimiter 0.9): **-24.9 LUFS**, peak -11.6 dBFS. Volume 1.0.
- loopable() gain clamp max(-30.0, min(60.0, ...)) in place.

## Stamp cues (absolute frames; phrase end from silencedetect -35 dB plus clip end)
| Stamp | Beat | Phrase end frame | Cue | Offset |
|---|---|---|---|---|
| UNSOLVED | 1 | 186 ("never found.") | 188 | +2 |
| NO TRACE | 8 | 1219 ("nothing.") | 1221 | +2 |
| UNPROVEN 1 | 9 | 1317 ("sank.", 2.772 s) | 1318 | +1 |
| UNPROVEN 2 | 9 | 1424 ("remote island.") | 1426 | +2 |
| RULED OUT | 10 | 1612 ("rocks.") | 1614 | +2 |
| folder slap | 11 | 1772 | 1772 | 0 (after the VO, before CASE OPEN) |
| CASE OPEN | 11 | 1772 ("Earhart.") | 1775 | +3 |

Beat 1 title thud stamp at 24 (VO + 0.5 s), not a verdict stamp.

## Ambient beds (timeline.json `ambient`, loop: true)
- shared/sfx/roomtone.wav, frames 0-1906, volume 0.18.
- ep07/sfx/ocean.wav, volume 0.2, on beats 1, 4, 5, 8, 10.

## Other SFX (absolute frames, relative to public/)
- Beat 1: typewriter start+3; paper and engine VO+1.75 s (after the 1.44-1.74 s gap).
- Beat 2: typewriter VO+0.1; paper VO+0.9. Beat 3: typewriter 0.1; paper 1.0; pin 1.86.
- Beat 4: paper 0; typewriter 0.2; engine 1.3 ("took off"); pin 3.3 ("speck").
- Beat 5: paper 0; typewriter 0.15.
- Beat 6: paper 0; radio 1.0 (under "Her voice came through" and the message); typewriter 1.71; pin 4.24 (CANNOT SEE YOU marker).
- Beat 7: typewriter 0.1; paper 1.49; radio 3.6 (2.0 s clip ends inside the beat, under "heard nothing").
- Beat 8: paper 0; typewriter 0.5. Beat 9: paper 0 / 3.39; pin 4.2. Beat 10: paper 0; typewriter 0.3. Beat 11: paper 0; pin 1.0.
- End card: endsting at start+6.
Volumes: typewriter 0.6, paper 0.8, pin 0.8, stamp 1.0, folder 0.9, endsting 0.7, engine 1.0, radio 1.0.

## Notes
- Audio analysed (silencedetect, ebur128, durations), not listened to.
- The stamp clip (18 f) is capped by SfxTrack at beat end for 1/8/9/10 per the controller ruling; at least 10 frames of visual dwell follow every stamp.
- ep07-narration-preview.mp3 is the VO at each beat's voStartFrame (no SFX or ambience).
- Idempotent: raw mp3s cached in scripts/raw. Re-timing: edit place_sfx, run scripts/build_timeline.py. Re-gain: edit gain_db in lines.json, delete the wav, run gen_audio.py.
