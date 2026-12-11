# Ep04 Task 3 report: narration, SFX, music, timeline

- Total: 10511 frames = 350.37 s = 5:50.37. 65 segments. Before breathing gaps: 9654 f = 5:21.80. Voices: Maria Moody / Teddy Twinkle, channel settings (see voices/VOICES.md). Nothing listened to by ear; every VO file was transcribed with ElevenLabs speech-to-text (scribe_v1, results in the scratchpad only).
- extraGaps (30.6 s incl. the 3.0 s kids' answer pause after 12.1): {"1.5": 0.8, "2.1": 1.2, "2.3": 0.4, "2.4": 1.0, "3.2": 0.6, "3.5": 1.0, "3.6": 1.0, "4.1": 0.4, "4.3": 0.4, "4.5": 1.4, "5.1": 0.6, "5.3": 0.6, "6.1": 1.2, "6.3": 0.6, "6.4": 0.6, "7.1": 1.0, "7.3": 0.8, "7.6": 0.8, "8.2": 0.4, "8.3": 0.8, "8.5": 0.8, "8.6": 1.2, "9.1": 0.8, "9.2": 1.0, "9.4": 0.4, "9.5": 0.8, "9.6": 1.2, "10.2": 0.6, "10.3": 1.0, "10.6": 1.0, "11.2": 0.6, "11.4": 1.2, "12.1": 3.0, "12.2": 0.6, "12.3": 0.8}
- Redone takes: 9.4 (STT heard "So no one knew" on all three takes; two redos incl. lineSettings speed 0.85 / stability 0.7, then a 0.15 s pause before "knew"; STT still hears "no one knew", flagged for a human listen). 8.1, 8.3, 8.5 redone with speed 0.85 (3.3-3.4 words/s; eleven_v4 barely slowed them), then comma pauses on 8.3 (0.2 s before "to") and 8.5 (0.2 s before each "and").
- Episode-own SFX (episode.json audio.sfx, public/ep04/sfx/): rain-roof (6 s, steady, -39 LUFS raw; take 1 was near-silent at -70 LUFS and was regenerated), wind-soft (2.5 s, -16.4 LUFS), door-close (1.5 s, -27.9 LUFS), wing-flutter (1 s, -36.8 LUFS), dove-coo (1.5 s, -7.7 LUFS raw, so played at 0.04). No thunder: rain has no energy below 150 Hz above -46 dBFS.

## Per-line timeline
| id | speaker | VO s | startFrame | durationFrames |
|---|---|---|---|---|
| 0.1 | pip | 4.128 | 0 | 143 |
| 0.2 | pip | 4.515 | 143 | 157 |
| T | - |  | 300 | 150 |
| 1.1 | narrator | 4.976 | 450 | 160 |
| 1.2 | pip | 4.135 | 610 | 135 |
| 1.3 | narrator | 5.051 | 745 | 162 |
| 1.4 | pip | 4.45 | 907 | 144 |
| 1.5 | narrator | 8.276 | 1051 | 283 |
| 1.6 | pip | 2.903 | 1334 | 109 |
| 2.1 | narrator | 4.129 | 1443 | 170 |
| 2.2 | pip | 2.014 | 1613 | 71 |
| 2.3 | narrator | 6.724 | 1684 | 224 |
| 2.4 | pip | 1.743 | 1908 | 104 |
| 3.1 | narrator | 3.962 | 2012 | 129 |
| 3.2 | narrator | 3.866 | 2141 | 144 |
| 3.3 | pip | 4.169 | 2285 | 136 |
| 3.4 | narrator | 5.432 | 2421 | 173 |
| 3.5 | pip | 3.997 | 2594 | 160 |
| 3.6 | narrator | 4.795 | 2754 | 195 |
| 4.1 | narrator | 6.147 | 2949 | 207 |
| 4.2 | pip | 4.461 | 3156 | 144 |
| 4.3 | narrator | 5.84 | 3300 | 198 |
| 4.4 | narrator | 5.104 | 3498 | 164 |
| 4.5 | pip | 4.267 | 3662 | 192 |
| 5.1 | pip | 3.179 | 3854 | 124 |
| 5.2 | narrator | 4.841 | 3978 | 156 |
| 5.3 | narrator | 2.877 | 4134 | 126 |
| 6.1 | narrator | 5.954 | 4260 | 225 |
| 6.2 | pip | 2.923 | 4485 | 98 |
| 6.3 | narrator | 7.857 | 4583 | 264 |
| 6.4 | pip | 1.797 | 4847 | 93 |
| 7.1 | narrator | 3.52 | 4940 | 146 |
| 7.2 | narrator | 5.634 | 5086 | 180 |
| 7.3 | pip | 2.209 | 5266 | 101 |
| 7.4 | narrator | 3.709 | 5367 | 122 |
| 7.5 | pip | 2.187 | 5489 | 76 |
| 7.6 | narrator | 3.333 | 5565 | 146 |
| 8.1 | narrator | 3.376 | 5711 | 112 |
| 8.2 | narrator | 5.638 | 5823 | 192 |
| 8.3 | narrator | 4.427 | 6015 | 167 |
| 8.4 | narrator | 4.45 | 6182 | 144 |
| 8.5 | narrator | 5.106 | 6326 | 188 |
| 8.6 | pip | 2.604 | 6514 | 136 |
| 9.1 | narrator | 4.52 | 6650 | 170 |
| 9.2 | narrator | 5.557 | 6820 | 207 |
| 9.3 | pip | 4.353 | 7027 | 141 |
| 9.4 | narrator | 3.153 | 7168 | 117 |
| 9.5 | narrator | 6.75 | 7285 | 237 |
| 9.6 | pip | 3.76 | 7522 | 170 |
| 10.1 | narrator | 6.934 | 7692 | 219 |
| 10.2 | pip | 2.192 | 7911 | 94 |
| 10.3 | narrator | 8.48 | 8005 | 295 |
| 10.4 | narrator | 5.329 | 8300 | 170 |
| 10.5 | narrator | 5.725 | 8470 | 182 |
| 10.6 | pip | 3.304 | 8652 | 140 |
| 10.7 | narrator | 3.805 | 8792 | 136 |
| 11.1 | narrator | 4.389 | 8928 | 142 |
| 11.2 | narrator | 4.257 | 9070 | 156 |
| 11.3 | pip | 3.918 | 9226 | 128 |
| 11.4 | narrator | 4.297 | 9354 | 186 |
| 12.1 | pip | 3.079 | 9540 | 193 |
| 12.2 | narrator | 4.327 | 9733 | 158 |
| 12.3 | narrator | 11.441 | 9891 | 389 |
| E.1 | pip | 2.696 | 10280 | 81 |
| E | - |  | 10361 | 150 |

## SFX
| segment | file | atFrame | frames | volume |
|---|---|---|---|---|
| T | paper-pop.wav | 304 | 24 | 0.3 |
| 1.1 | paper-rustle.wav | 452 | 36 | 0.25 |
| 1.4 | paper-pop.wav | 947 | 24 | 0.3 |
| 1.6 | paper-pop.wav | 1396 | 24 | 0.3 |
| 2.1 | door-close.wav | 1570 | 43 | 0.2 |
| 3.2 | rain-roof.wav | 2141 | 144 | 0.5 |
| 4.5 | rain-roof.wav | 3662 | 144 | 0.5 |
| 7.1 | wind-soft.wav | 5036 | 50 | 0.08 |
| 7.3 | wind-soft.wav | 5326 | 41 | 0.06 |
| 8.3 | wing-flutter.wav | 6151 | 30 | 0.4 |
| 8.6 | dove-coo.wav | 6596 | 45 | 0.04 |
| 9.1 | wing-flutter.wav | 6789 | 30 | 0.4 |
| 9.3 | paper-pop.wav | 7031 | 24 | 0.3 |
| 9.5 | wing-flutter.wav | 7491 | 30 | 0.4 |
| 9.6 | dove-coo.wav | 7638 | 45 | 0.04 |
| 10.2 | paper-pop.wav | 7949 | 24 | 0.3 |
| 12.2 | paper-pop.wav | 9743 | 24 | 0.3 |
| E | page-settle.wav | 10381 | 45 | 0.3 |

Under VO: rain-roof (3.2, 4.5, ~-45 LUFS effective, ~29 dB under the VO), the channel paper pops/rustle, and the first ~0.3 s of each wind cue. In gaps only (never under a voice): door-close, wing-flutter x3, dove-coo x2.

## Music (music.json)

- {'file': 'channel/music/sting-title.mp3', 'startFrame': 300, 'durationFrames': 150, 'volume': 0.12, 'duckUnderVo': True, 'note': 'title sting'}
- {'file': 'channel/music/bed.mp3', 'startFrame': 300, 'durationFrames': 10061, 'volume': 0.1, 'duckUnderVo': True, 'loop': True, 'fadeInFrames': 60, 'fadeOutFrames': 45, 'note': 'warm music-box bed, title to end card'}
- {'file': 'channel/music/end-soft.mp3', 'startFrame': 10361, 'durationFrames': 150, 'volume': 0.1, 'duckUnderVo': True, 'fadeOutFrames': 45, 'note': 'softer end variation'}

## Shorts (shorts-timeline.json)

- S1: 1086 frames = 36.20 s (S1 montage still the Task 1 placeholder; TODO key kept for Task 6)
- S2: 1133 frames = 37.77 s
- S3: 1002 frames = 33.40 s
- S2.1 reuses 5.1 VO; S3.1 reuses 12.3.
- S3.3: speed 0.7 / stability 0.7, pauses before word 3 "all" (0.4 s), word 10 "that" (0.3 s), word 17 "Genesis" (0.5 s); indices confirmed against the real alignment.

## Addendum (controller rulings, 2026-12-11)
- 9.4 reworded to "Then Noah knew that the water was going away." (narration, not a WEB quote); regenerated with channel settings, no overrides or pauses; speech-to-text: exact match. -16.0 LUFS, peak -1.9 dBFS. 9.4 start 7168, 117 frames.
- rain-roof.wav hand-finished: raw 0.3-5.1 s, 0.8 s fade-in, 0.9 s fade-out, 4.8 s (144 frames). The 3.1 rain cue was dropped (a faded file would swell twice across 3.1/3.2); rain now plays once on 3.2 (2141-2285) and once on 4.5 (3662-3806), each with a soft fade in and out. Runtime unchanged: 10511 frames = 5:50.37.
