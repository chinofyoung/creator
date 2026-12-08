# Ep07 audio report

Voice: George, eleven_v4, stability 0.4 / similarity 0.75 / style 0.5 / boost on / speed 1.05. 725 TTS chars, 5 SFX generated (creak, hoop, burst, rush, wall). slam/stamp/ding/whoosh from ep01; wind/gavel from ep04.
Timeline: gap 0.2, lead-in 0.3, tail 0.4, extra_gaps {7: 0.8}, end card 90 frames.

**totalFrames 1708 (56.93 s)** - inside the 1650-1860 target. No lines cut.

| Beat | start | frames |
|---|---|---|
| 1 | 0 | 154 |
| 2 | 154 | 176 |
| 3 | 330 | 125 |
| 4 | 455 | 165 |
| 5 | 620 | 174 |
| 6 | 794 | 123 |
| 7 | 917 | 88 |
| 8 | 1005 | 184 |
| 9 | 1189 | 135 |
| 10 | 1324 | 97 |
| 11 | 1421 | 197 |
| end card | 1618 | 90 |

## SFX (absolute frames, word-synced via silencedetect)
slam@2; stamp@166 (tag); creak@339 (under "That afternoon"), hoop@390 (VO 2.0 s: "iron hoop slipped"); burst@511 (VO 1.85 s: "it burst"); rush@718 (VO 3.27 s: "swept into the streets"); wall@809 (VO 0.5 s: "knocked down two houses"); beat 7 none; wind@1005 (volume 0.25, beat 8 only, ends 1125); gavel@1253 (VO 2.15 s: "act of God"), stamp@1264 (in the pause after "God"); stamp@1387 (VO 2.1 s: "refunded"); end card ding@1624.
Beat 11 has no SFX.

## Notes
- Overrun: beat 5 rush +44 frames into beat 6, intended (rush covers beats 5-6; wall layers on it at 809). Nothing else overruns.
- Only the wind entry carries a `volume` field (0.25); composition must honour it or apply its own gain.
- Word onsets are estimates from silence gaps; "hoop", "refunded" and "God" are within about 0.1 s.
- Audio analysed, not listened to. ep07-narration-preview.mp3 is VO with 0.2 s gaps (extra holds not baked in).
