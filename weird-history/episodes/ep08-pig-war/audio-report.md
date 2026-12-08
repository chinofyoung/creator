# Ep08 audio report

Voice: George, eleven_v4, stability 0.4 / similarity 0.75 / style 0.5 / boost on / speed 1.05. 727 TTS chars, 6 SFX generated (oink, bang, coins, drums, ships, toast). slam/stamp/ding/whoosh from ep01 (byte-identical copies).
Timeline: gap 0.2, lead-in 0.3, tail 0.4, extra_gaps {4: 0.5, 11: 0.8}, end card 90 frames.

**totalFrames 1779 (59.30 s)** - inside the 1650-1860 target. No lines cut, no comic holds added.

| Beat | start | frames |
|---|---|---|
| 1 | 0 | 190 |
| 2 | 190 | 168 |
| 3 | 358 | 146 |
| 4 | 504 | 59 |
| 5 | 563 | 119 |
| 6 | 682 | 159 |
| 7 | 841 | 170 |
| 8 | 1011 | 166 |
| 9 | 1177 | 225 |
| 10 | 1402 | 148 |
| 11 | 1550 | 139 |
| end card | 1689 | 90 |

## SFX (absolute frames, word-synced via silencedetect)
slam@2; stamp@202 (beat 2 tag); oink@454 (VO 3.2 s, "eating his potatoes"); bang@520 (VO 0.55 s, "shot it"); coins@581 (VO 0.6 s, "ten dollars"); stamp@649 (VO 2.85 s, "a hundred"); drums@727 (VO 1.5 s, "soldiers landed"); ships@811 (VO 4.3 s, "warships", volume 0.3); beats 7-8 none; toast@1312 (VO 4.5 s, "got along"); stamp@1513 (VO 3.7 s, "went to America"); ding@1648 (VO 3.25 s, after "One pig.", volume 0.5); end card ding@1695.

## Notes
- Overrun: beat 6 ships +60 frames into beat 7, intended ambient; composition caps and fades. Nothing else overruns.
- Entries with a `volume` field: ships (0.3), beat 11 ding (0.5). Composition must honour them.
- Word onsets are estimates from silence gaps, within about 0.1 s.
- Audio analysed, not listened to. ep08-narration-preview.mp3 is VO with 0.2 s gaps (extra holds not baked in).
