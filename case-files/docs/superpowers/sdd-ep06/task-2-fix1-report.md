# Task 2 fix round 1

- printer.wav: gain_db -15 in lines.json, stored -25.9 LUFS (was -11.9), timeline volume 1.0 (was 0.7). Effective -25.9.
- tone.wav: gain_db -14.5, stored -27.4 LUFS (was -13.8), timeline volume 1.0 (was 0.4). Effective -27.4.
- audio-report.md written (episodes/ep06-wow-signal/audio-report.md).
- gen_audio.py loopable(): gain = max(-30.0, min(60.0, ...)).
- Beat 11 folder moved VO+3.5 -> VO+4.0 s (CASE OPEN stamp still VO+4.4).
- Tone comment corrected (starts ~0.1 s before "he circled it").
- Rebuilt via gen_audio.py (cached raws, no API calls) and build_timeline.py. totalFrames 1969. Tests 6 OK.
