# Ep10 Task 2 review

**Spec verdict: PASS**
**Quality verdict: PASS**

Counts: Critical 0, Important 0, Minor 3.

## Verified
- SCRIPT.md and lines.json captions and TTS text match the brief verbatim (beat 1 TTS "eighteen fifty-eight"). 11 lines, none cut.
- `diff -ru` (raw excluded) of ep08 vs ep10 scripts shows only parameterization:
  - `EP_DIR`/`EPN` constants.
  - `extra_gaps` changed to {6: 0.4, 11: 0.8}.
  - New `place_sfx` data.
  - gavel/ep04 added to the reuse loop.
  - `plan_beats` and `test_build_timeline.py` are unchanged. The 6 tests pass.
- timeline.json:
  - Beats are contiguous. The end card starts at 1620 and lasts 90 frames.
  - totalFrames is 1710 (57.0 s), inside 1650-1860, so no comic holds were needed.
  - Beat durations match the formulas: beat 1 includes the 0.3 s lead-in, beat 6 the +0.4 hold, beat 11 the +0.8 hold and 0.4 tail.
  - SFX frames are absolute, with paths `ep10/sfx/*.wav` relative to public/.
- Files: vo/01-11.wav and all 11 sfx wavs are present. The 6 generated sfx are 2.0, 2.48, 2.0, 1.48, 2.48 and 0.48 s, as specified. slam, stamp, ding and whoosh are `cmp`-identical to ep01, and gavel to ep04. The preview mp3 is 51.96 s.
- SFX word sync (silencedetect on the VO wavs):
  - pour@2.9 s: "straight" onset, inside the 0.82-4.45 s phrase.
  - bubble@3.5 s: "started", after the sentence gap ending at 2.85 s.
  - beat 4 stamp@1.67 s: "Stink", after the 1.58 s gap.
  - drip@0.25 s: "soaked".
  - beat 6 stamp@3.8 s: "didn't", after the 3.06-3.59 s gap.
  - gavel@2.5 s then stamp@2.8 s: "approved".
  - dig@1.95 s: "built", right after the 1.76-1.95 s gap.
  - pop@3.64 s: "smell", just after the 3.51 s gap.
- Secret hygiene: the key is read only from `ELEVENLABS_API_KEY`. There is no print, log or write of it, and a grep of the episode dir and docs finds no key. `gen_audio.py` skips existing raw mp3 and wav files, and writes through `.tmp` plus `os.replace`, so it is idempotent and safe on failure.

## Findings
- Minor: `episodes/ep10-great-stink/scripts/build_timeline.py:48`. The cough is placed at 4.43 s ("barely"). The phrase "could barely breathe" starts at about 4.0 s ("could"). Fix: use `v(5, 4.1)` if the cough should land on the phrase start. It is acceptable as is.
- Minor: `build_timeline.py:46`. The bubble SFX (75 frames) at 408 runs 36 frames into beat 4 (ends at 483), and pour and cough overrun slightly too. They are logged by the script and overlap only quiet VO tails, so nothing to fix. Optionally add `volume` fade, or place bubble about 10 frames earlier.
- Minor: `episodes/ep10-great-stink/audio-report.md:11`. It says "Audio analysed, not listened to". Word onsets are estimates (about 0.1-0.15 s). Fix: spot-check beats 4, 5 and 9 by ear in the render before delivery.
