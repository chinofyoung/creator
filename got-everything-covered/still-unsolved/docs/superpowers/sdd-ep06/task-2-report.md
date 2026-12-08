# Ep06 Task 2 report - voice, SFX, timeline

Voice: Brian, eleven_v4, 0.45/0.75/0.35, boost on, speed 1.0. 879 TTS chars (beat 11 TTS "Wow signal", caption keeps "Wow!"). Key read from env only.
Audio rules: Ep04 does not exist yet, so the Ep03 pipeline with its fix-round rules was used (lead trim, gain_db, static-gain loop bed).
Timeline: gap 0.25, lead-in 0.3, tail 0.4, extra_gaps {4: 0.6, 11: 0.8}, end card 90 frames. No shrinking needed.
**totalFrames 1969 (65.63 s)**, under 1980; inside the accepted 66 s ceiling but over the 62 s target (VO is long: 1 = 7.09 s, 9 = 6.08 s).
Tests: 6/6 OK. No overruns.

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
| end | 1879 | 90 | |

## New SFX (public/ep06/sfx)
- static.wav: 4.4 s loop bed, -18.2 LUFS. First pass was -6.9 LUFS (too hot; loopable() clamp raised only), so loopable() now allows negative gain to target -20 LUFS. No silence gaps (0.5 s windows across the bed all -22.7 to -24.7 dB mean, no silencedetect hits at -45 dB). Used at volume 0.2 on beats 1, 2, 5, 6, 7, 8, 10; shared roomtone 0.18 runs throughout.
- printer.wav: 2.0 s, -11.9 LUFS. Beat 3 at VO+0.15 s, volume 0.7.
- tone.wav: 2.18 s, -13.8 LUFS. Raw had 0.3 s leading silence, trimmed (lead 0.3). Beat 4 at VO+2.2 s ("circled it"), volume 0.4.
Shared foley untouched.

## Placement notes
Offsets from silencedetect phrase boundaries; word-level estimates +/-0.2 s. Beat 4: tone under the circle, pin click at the "Wow!" write (VO+4.75 s). Beat 8: three pins then three NO SIGNAL stamps on "It never came back". Beat 11: folder VO+3.5, CASE OPEN stamp VO+4.4 s (VO ends 4.37 s). Audio analysed, not listened to.
ep06-narration-preview.mp3 = VO at each voStartFrame, no SFX.
