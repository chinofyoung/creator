# Task 2 report: Ep04 voice, SFX, timeline

Status: DONE. totalFrames 1873 (62.43 s), over the 1860 target by 13 frames, within 1980.

## Files
- episodes/ep04-molasses-flood/: SCRIPT.md, lines.json, scripts/{gen_audio.py,build_timeline.py,test_build_timeline.py}, timeline.json, audio-report.md, ep04-narration-preview.mp3, scripts/raw/*.mp3
- public/ep04/vo/01-11.wav; public/ep04/sfx/{slam,stamp,ding,whoosh (copied), drip,rivets,wave,crash,wind,gavel (generated)}.wav
- No src/, package.json or scripts/ touched. Key read from env only. All writes via temp then rename; no empty files (find -size 0 clean).

## Changes versus Ep03
- Paths/EPN parameterized to ep04; gen_audio copies the 4 ep01 SFX; place_sfx rewritten for the ep04 table (no SFX in beat 7).
- plan_beats gained `extra_gaps=None` ({beat n: seconds}), default behaviour unchanged. main() passes {7: 0.6}.

## TDD
RED (empty build_timeline.py):
```
    from build_timeline import plan_beats
ImportError: cannot import name 'plan_beats' from 'build_timeline' (/Users/chinoyoung/Desktop/Creator/weird-history/episodes/ep04-molasses-flood/scripts/build_timeline.py)


----------------------------------------------------------------------
Ran 1 test in 0.000s

FAILED (errors=1)
```
RED for new tests (plan_beats without extra_gaps):
```
TypeError: plan_beats() got an unexpected keyword argument 'extra_gaps'

----------------------------------------------------------------------
Ran 6 tests in 0.001s

FAILED (errors=2)
```
GREEN:
```
......
----------------------------------------------------------------------
Ran 6 tests in 0.000s

OK
```

## Per-line durations (s)
1 5.63, 2 6.60, 3 4.67, 4 2.32, 5 6.52, 6 4.07, 7 4.13, 8 5.63, 9 4.01, 10 5.95, 11 6.26.
Beat frames start/dur: 1 0/184, 2 184/204, 3 388/147, 4 535/76, 5 611/202, 6 813/129, 7 942/148, 8 1090/175, 9 1265/127, 10 1392/185, 11 1577/206, end card 1783/90.

## Concerns
- 13 frames over the 62 s soft target (accepted limit 66 s).
- Line 7 judged sober from silences (0.46 s pause at sentence break, 0.8 s silence after, no SFX); no ears-on audition done.
- Wind should be rendered very quiet (no volume field in the timeline). Gavel/stamp ordering in beat 9 is a guess for the composition to tune. Whoosh is copied but unused.
See audio-report.md for details.

## Fix round 1
Change: build_timeline.py line 49, beat 9 SFX swapped so the gavel lands at 50% (frame 1329) and the UNSAFE stamp at 62% (frame 1344).
Command: `python3 scripts/build_timeline.py && python3 -m unittest test_build_timeline` (in episodes/ep04-molasses-flood/scripts)
Output: `totalFrames 1873 sec 62.43`; tests `Ran 6 tests ... OK`. timeline.json rebuilt.
