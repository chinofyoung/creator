# Ep09 audio report

Voice: George, eleven_v4, stability 0.4 / similarity 0.75 / style 0.5 / boost on / speed 1.05. 880 TTS chars, 5 SFX generated (jungle 4.0 s, paper 1.5 s, leaflets 2.0 s, pages 2.5 s, rustle 1.5 s). slam/stamp/ding/whoosh copied byte-identically from ep01.
Timeline: gap 0.2, lead-in 0.3, tail 0.4, extra_gaps {7: 1.0, 11: 0.8}, end card 90 frames.

**totalFrames 2076 (69.2 s)** - OVER the 1650-1860 target and over the 1980 accepted ceiling by 96 frames. No lines cut (rule). The VO itself is 61.8 s of speech before gaps; the pipeline gap/extra_gaps were fixed by the brief, so the lines need trimming or a speed change upstream to fit.

| Beat | start | frames |
|---|---|---|
| 1 | 0 | 249 |
| 2 | 249 | 196 |
| 3 | 445 | 146 |
| 4 | 591 | 184 |
| 5 | 775 | 174 |
| 6 | 949 | 162 |
| 7 | 1111 | 177 |
| 8 | 1288 | 191 |
| 9 | 1479 | 157 |
| 10 | 1636 | 170 |
| 11 | 1806 | 180 |
| end card | 1986 | 90 |

## SFX (absolute frames, word-synced via silencedetect)
See timeline.json for exact values. slam@2 (title); jungle (volume 0.3) at the start of beats 1, 5, 6, 8; stamp on beat 2 tag (+12); stamp on "never surrender" (VO 1.4 s); paper on "the war ended" (VO 1.75 s); leaflets on "Leaflets fell" (VO 0.05 s); pages on "For years" (VO 2.6 s); rustle on "found him" (VO 5.4 s); stamp on "read him the order" (VO 4.75 s); end card ding at +6.
Beats 7, 9 and 11 have no SFX (beat 7 silent apart from the voice).

## Notes
- Overruns (frames): beat 8 rustle +16 (runs into beat 9). No other SFX overruns.
- Only the jungle entries carry a `volume` field (0.3).
- Word onsets are estimates from silence gaps, within about 0.1-0.2 s.
- Audio analysed, not listened to. ep09-narration-preview.mp3 is VO with 0.2 s gaps (extra holds not baked in).

## Follow-up 1
Script tightened by the coordinator; SCRIPT.md and lines.json updated verbatim from the refreshed brief. Deleted and regenerated vo 01, 02, 03, 04, 06, 08, 10 only (487 TTS chars). Beats 5, 7, 9, 11 audio unchanged.
extra_gaps kept at {7: 1.0, 11: 0.8} (total under 1980). Tests 6/6 pass.
**totalFrames 1857 (61.9 s)** - inside target. All SFX re-synced: stamp b3 on "never surrender" (VO +1.3 s), paper b4 +1.7 s, pages b6 +2.2 s, rustle b8 +4.8 s, stamp b10 +4.2 s. Overrun: beat 8 rustle +14 frames into beat 9.
Superseded: the totals and table above (2076 frames) reflect the first script; current figures are in episodes/ep09-hiroo-onoda/audio-report.md.
