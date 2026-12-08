# Task 2 review: Ep08 voice, SFX, timeline

Spec verdict: FAIL (audio-report.md missing; one mandated word-sync is off)
Quality verdict: PASS

## Checked and OK
- SCRIPT.md, lines.json captions and TTS match the brief verbatim (beats 1 and 9 TTS variants correct). No lines cut.
- scripts/ diff vs ep07: only EP_DIR/EPN, SFX placement, extra_gaps {4: 0.5, 11: 0.8}, and the reuse list. plan_beats and test_build_timeline.py are unchanged. 6 tests pass.
- Timeline: beats contiguous 0..1689, end card 1689+90 = 1779 total (in 1650-1860). gap 0.2 and extra_gaps as specified. Every voDurationSec matches the wav.
- slam/stamp/ding/whoosh are byte-identical to ep01. All 11 VO wavs and 10 SFX wavs are present. SFX durations are sane. Paths are relative to public/.
- Secret hygiene: the key is read from ELEVENLABS_API_KEY only, never printed (the error path prints only the response body). gen_audio.py skips existing raw and wav files and writes through .tmp then os.replace.
- Word sync from silencedetect: bang@520 (shot, 0.55 s) ok; coins@581 (ten dollars) ok; drums@727 (soldiers) ok; ships@811 (4.3 s, onset of "warships" after the 4.27 s gap) ok, quiet 0.3; toast@1312 (4.5 s, "got along") ok; beat 10 stamp@1513 (3.7 s, onset of "went" after the 3.67 s gap) ok.

## Findings

### Important
1. timeline.json:61 (beat 5 stamp atFrame 635), source episodes/ep08-pig-war/scripts/build_timeline.py:46 `v(5, 2.4)`. The stamp lands on "wanted", about 0.5 s before "a hundred". VO 05 has a gap at 2.29-2.35 s, then "wanted a hundred" runs continuously to 3.6 s, so "a hundred" starts around 2.8-2.9 s. The brief requires the stamp on "a hundred". Fix: change to `v(5, 2.85)` (atFrame about 648) and regenerate timeline.json. The stamp is 0.6 s and the beat has 119 frames, so there is no overrun.
2. episodes/ep08-pig-war/audio-report.md does not exist. The brief and task list it as a deliverable. Fix: write it with the voice settings, the 727 TTS chars, the 6 SFX generated, the reuse check, and the SFX sync table, then add the note that the audio was analysed and not listened to.

### Minor
3. timeline.json:30 and build_timeline.py:44, oink@430 (v(3, 2.4)). The report says "pig eating", but 2.4 s sits at a gap right after "British", so it lands about 0.6-0.9 s early. The brief does not mandate a word here. Optional fix: `v(3, 3.2)`, or about 3.35 s for "eating".
4. timeline.json:131 and build_timeline.py:51, the beat 11 ding at v(11, 3.05) is about 4 frames before the VO ends (3.21 s), not after "One pig." as the comment says. Fix: `v(11, 3.25)`. This is cosmetic.
5. build_timeline.py:50 hardcodes seconds-offsets as magic numbers, so it was tuned by silencedetect. Add a comment noting the VO wavs are not regenerated, so the offsets stay valid. No action is required.
6. The report says the ships overrun is 60 frames into beat 7. It is fine, provided the composition caps or fades the ships clip at the beat boundary.
