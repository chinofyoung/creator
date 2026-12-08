# Task 2 report (Ep06 voice, SFX, timeline)

Status: DONE, with a length concern.
- Scripts copied from Ep05 and parameterized (EP_DIR, EPN='ep06', new SFX table in place_sfx). Tests unchanged: RED (build_timeline absent, import error), then GREEN (6 tests OK).
- Generated VO 01-11 and SFX fanfare/cages/hop/whip/carriage/wahwah (idempotent, tmp+rename, no empty files) into public/ep06/vo and public/ep06/sfx; slam/stamp/ding/whoosh copied from ep01. Key never printed.
- timeline.json at gap 0.2, extra_gaps {11: 0.4}: totalFrames 1600 (53.33 s). This is 50 frames below the 1650 target; no lines cut. Raising gap to ~0.3 would get about 1633; extra holds would be needed to reach 1650.
- SFX placed at absolute frames from silencedetect timings (details in audio-report.md): cages/fanfare on "The cages opened", carriage slam on "to his carriage", stamp + wahwah right after "by bunnies".
- Overruns past beat end (composition should cap/fade): beat 5 hop +30, beat 7 hop +34, beat 8 carriage +56, beat 11 wahwah +26 (into end card). Hop at reduced volume.
- Files: episodes/ep06-napoleon-rabbits/{SCRIPT.md, lines.json, scripts/, timeline.json, audio-report.md, ep06-narration-preview.mp3 (0.2 s gaps, 48.9 s)}.
- Audio was analysed, not listened to.

## Addendum (controller ruling: comic holds)
extra_gaps set to {4: 0.5, 7: 0.4, 8: 0.5, 11: 0.8}, gap 0.2. Tests OK. totalFrames 1654 (55.13 s), meeting the 1650 minimum; no beat 5 hold added. SFX re-placed via the same word-synced offsets. Overruns now: beat 5 hop +30, beat 7 hop +22, beat 8 carriage +41, beat 11 wahwah +14 (into end card). See audio-report.md.
