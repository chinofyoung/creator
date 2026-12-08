# Task 2 report: Ep 2 script, voice, SFX, timeline

Status: DONE_WITH_CONCERNS. Total length is over budget (64.53 s at gap 0.2; target 55-62 s, frames 1650-1860). Controller decision needed.

## Built
- episodes/ep02-eiffel-tower/: SCRIPT.md, lines.json (11 lines + 4 new SFX), scripts/gen_audio.py, build_timeline.py, test_build_timeline.py, timeline.json, audio-report.md
- Ep 1 scripts copied and parameterized with EP_DIR / EPN constants. plan_beats unchanged and place_sfx replaced with Ep 2 placements.
- public/ep02/vo/01-11.wav; public/ep02/sfx/: slam, stamp, ding, whoosh (copied from ep01), paper, chime, train, whistle (generated).
- Nothing under episodes/ep01-emu-war, public/ep01 or src touched.

## TDD
RED: copied test vs empty build_timeline.py -> ImportError (cannot import plan_beats). GREEN: after copy, 4 tests OK. Re-run after final timeline: 4 OK.

## Result
- gap 0.35 (default): 1986 frames = 66.2 s. gap 0.2 (floor): 1936 frames = 64.53 s. Still over 1860 / 62 s.
- Spoken VO alone is about 58.9 s (+0.3 lead, +0.4 tail, +3 s end card = ~62.6 s with zero gaps), so no gap setting can fit. Per brief, lines were not cut. timeline.json is written with gap 0.2.
- Options: raise TTS speed (1.05 -> ~1.15) which breaks the George-settings constraint, trim script lines, or relax the budget to ~65 s.
- Characters used: 832 TTS (SFX generation not char-billed here). No TTS regenerated.

## Timeline (gap 0.2) per-beat VO sec at gap 0.35 run
1 5.86, 2 3.54, 3 4.73, 4 5.56, 5 6.84, 6 5.56, 7 6.34, 8 5.91, 9 2.93, 10 7.07, 11 4.13. All 0.34-0.49 s/word, nothing anomalous; no clip regenerated.

## SFX placement (absolute frames, from beat start)
slam b1 +2; stamp b2 +12; paper b3 +6; stamp b4 at 30% of beat (ministry stamp); stamp b5 at 50% ("7,000 TONS"); chime b8 at 30%; train b8 at 50%; whistle b10 at 50%; whoosh b10 at 80% (hat floating out); ding at end card +6. Beats 6, 7, 9, 11 have no SFX.

## Concerns
- Length over budget (above).
- Line 5 quoting: not auditioned (no listening ability); TTS text keeps literal quote marks, duration 6.84 s for 17 words is normal. Controller/user should listen.
- Ellipsis in line 7 TTS ("official... and") read 6.34 s for 17 words, fine.

## Fix round 1
- build_timeline.py: main default gap changed 0.35 -> 0.2; removed unused `vend` lambda.
- Took a copy of timeline.json, reran `python3 build_timeline.py` -> `totalFrames 1936 sec 64.53`; `diff` against the copy: identical.
- Unit tests rerun: Ran 4 tests, OK.
- audio-report.md: stale 62 s / controller-decision text replaced with the 66 s relaxed cap and accepted 64.53 s total; per-beat heading reworded.
