# Task 2 report: Ep08 voice, SFX, timeline

Status: DONE. totalFrames 1779 (59.30 s), inside the 1650-1860 target. No lines cut, no comic holds needed.

Voice: George, eleven_v4, stability 0.4 / similarity 0.75 / style 0.5 / boost on / speed 1.05. 727 TTS chars, 6 SFX generated (oink, bang, coins, drums, ships, toast). slam/stamp/ding/whoosh copied byte-identically from public/ep01/sfx (cmp verified).
Timeline: gap 0.2, lead-in 0.3, tail 0.4, extra_gaps {4: 0.5, 11: 0.8}, end card 90 frames.

Tests: RED = ModuleNotFoundError for build_timeline in a scratch dir without it; GREEN = 6 tests OK in place.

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

## SFX (absolute frames, word-synced via silencedetect, estimates +/- ~0.1 s)
slam@2; stamp@202 (beat 2 tag); oink@430 ("pig eating", VO 2.4 s); bang@520 ("shot it", VO 0.55 s); coins@581 ("ten dollars", VO 0.6 s); stamp@635 ("a hundred", VO 2.4 s); drums@727 ("soldiers landed", VO 1.5 s); ships@811 ("warships", VO 4.3 s, volume 0.3); beats 7-8 none; toast@1312 ("got along", VO 4.5 s); stamp@1513 ("went to America", VO 3.7 s); beat 11 soft ding@1642 after "One pig." (volume 0.5); end card ding@1695.

## Notes
- Overrun: beat 6 ships.wav +60 frames into beat 7 (intended: ambient across 6-7; composition caps/fades). No other SFX overruns.
- Entries with a `volume` field: ships (0.3), beat 11 ding (0.5). Composition must honour it.
- Beat 4 is short (59 frames, ~2 s) because the line is 1.26 s; the 0.5 s extra gap is already included.
- Audio analysed, not listened to. ep08-narration-preview.mp3 is VO with 0.2 s gaps (extra holds not baked in).
- Files: episodes/ep08-pig-war/{SCRIPT.md,lines.json,timeline.json,scripts/,ep08-narration-preview.mp3}; public/ep08/vo/01-11.wav; public/ep08/sfx/. Raw mp3s in scripts/raw.

## Fix round 1
- Beat 5 stamp re-measured (gap 2.76-2.80 s before "a hundred"): v(5, 2.85), atFrame 635 -> 649.
- audio-report.md written in episodes/ep08-pig-war/.
- Minor: oink v(3, 3.2) (atFrame 454); beat 11 ding v(11, 3.25) (atFrame 1648); comment added that VO offsets stay valid as audio is not regenerated.
- Tests 6/6 OK; totalFrames still 1779.
