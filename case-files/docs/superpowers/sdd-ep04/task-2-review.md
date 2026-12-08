# Task 2 review - Ep04 voice, SFX, timeline

Spec verdict: PASS (✅)
Quality verdict: Approved with minor notes
Counts: Critical 0, Important 0, Minor 4

Note: task-2-review-package.md does not exist in sdd-ep04; I reviewed from the brief, report and files directly.

## Spec checks
- Verbatim text: SCRIPT.md, lines.json and timeline.json captions match for all 11 beats (programmatic compare); TTS text matches the script table ("(same)" resolves to the caption).
- Key material: no key-shaped strings in episodes/ep04-flannan-isles, docs, or public/ep04. gen_audio.py:9 reads ELEVENLABS_API_KEY from env only, never printed.
- Voice settings: gen_audio.py:10-11,77 give Brian id, eleven_v4, 0.45/0.75/0.35, speaker boost, speed 1.0.
- Timeline: 1840 frames (<=1980); extra_gaps {7:0.5, 11:0.8} (build_timeline.py:111); ambient roomtone 0.18 over 0-1840; storm 0.25 on beats 1, 5, 8, 9; SFX have absolute frames, public-relative paths and volume on each entry.
- Levels (ebur128): storm -18.5 LUFS (bed ~-20, acceptable); wave -25.6; clock -24.7. All within one-shot band. Leading silence: clock 13 ms, wave sound from t=0, both <=50 ms. lines.json records lead 0.4 / gain_db -5 (clock) and gain_db -15 (wave).
- loopable() change (gen_audio.py:62): clamp lowered to -20 dB so loud beds can be attenuated. Sound, safe: it only widens the lower bound; the alimiter and crossfade are unchanged. Roomtone is not regenerated. Fine.
- SFX placements (silencedetect on VO):
  - Beat 10 wave at +1.9 s (frame 1357): inside the first phrase (0-3.23 s), on "huge wave". Pass. UNPROVEN stamps at +3.0 (after phrase end 3.23 ~ ok) and +7.0.
  - Beat 6 clock at +0.9 s: VO silences at 0.85 / 1.36-1.91 / 3.03-3.53, so "The clock had stopped" begins ~1.91 s. The clock file has ticks at 0.0, 0.8-1.0, 1.1-1.3 s then silence, so placed at +0.9 the last tick lands ~2.1-2.2 s, i.e. right as the phrase begins. Acceptable: the stop happens on "the clock had stopped"; first tick overlaps "empty".
  - Beat 11 CASE OPEN stamp +5.6 s vs VO end 5.654: known, Task 4 will move it.

## Quality findings
- Minor - timeline.json ambient (storm entries at startFrame 1061 and 1235): beats 8 and 9 are adjacent, so two separate storm beds are created. AmbientTrack fades 10 frames at each edge (src/kit/audio.tsx:44, fade={10}), giving a ~0.3 s dip and a loop restart at frame 1235 mid-bed. Consequence: audible pump in the storm between "cliff" and "No bodies". Fix: merge into one entry 1061-1300 in build_timeline.py:97.
- Minor - build_timeline.py:79 (beat 7 pin at +2.4 s, "on hanging"): VO silence 1.88-2.36 means "hanging" falls at roughly +3.0 s; the marker click is ~0.6 s early. Consequence: tick lands on "One was still", not the keyword. Likely corrected when Task 4 syncs the visual.
- Minor - build_timeline.py:75 (clock): the clock's quiet stretch (0.1-0.8 s of file) means the leading 0.4 s cut leaves a ~0.8 s near-silent gap before the first tick, so the "ticking" is sparse (about 4 ticks over 2 s). Consequence: clock reads as a few clicks rather than a continuous tick; placement estimate noted by the author. Not blocking.
- Minor - task-2-report.md:39: a zsh -ic run dumped env vars to tool output. The author says the key was not visible; progress.md already records the safe `printf` loading ruling. No file contains the key. Process note only.
