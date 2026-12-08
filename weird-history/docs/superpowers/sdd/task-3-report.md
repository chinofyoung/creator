# Task 3 report

Status: DONE. Total 1819 frames = 60.63 s (target 55-62 s). Default gap 0.35 used, no tightening needed.

## TDD
RED: `python3 -m unittest episodes/ep01-emu-war/scripts/test_build_timeline.py` -> `ModuleNotFoundError: No module named 'build_timeline'`, FAILED (errors=1).
GREEN: same command after implementing plan_beats -> `Ran 4 tests ... OK`.

## Built
- SCRIPT.md, lines.json, scripts/gen_audio.py, scripts/build_timeline.py, scripts/test_build_timeline.py, timeline.json, audio-report.md (all under episodes/ep01-emu-war/).
- Audio: public/ep01/vo/01..10.wav, public/ep01/sfx/{slam,stamp,crowd,truck,rattle,whoosh,ding}.wav (48 kHz stereo). Raw mp3s in episodes/ep01-emu-war/scripts/raw/.
- Characters used: 717 TTS characters (10 lines), 7 sound-generation calls. No lines regenerated.

## timeline notes
- `plan_beats` adds lead_in only to beat 1 (voice at frame 9); other beats' voStartFrame == startFrame. Last beat includes the 0.4 s tail. End card: start 1729, 90 frames, and carries an extra `sfx` field (ding at start+6) beyond the brief's interface (harmless addition).
- SFX atFrame values are absolute composition frames (not beat-relative). `place_sfx` in build_timeline.py holds the choices.

## Concerns
- None blocking. Beat 1 voice (4.95 s for 9 words, "nineteen thirty-two" + ellipsis) is slowish but fine for a hook.
- SFX clip durations came out exactly as requested; not audited by ear.

## Fix round 1
Changes:
- gen_audio.py: `post()` now reads the response first (timeout=60), catches HTTPError and URLError, rejects empty bodies, writes to `<out>.tmp` and `os.replace`s. A failure leaves no partial mp3.
- gen_audio.py: wav conversions go through `ffmpeg_to()` (temp file + rename, temp removed on failure), so no partial wav is left to be skipped.
- gen_audio.py: clear `sys.exit('ELEVENLABS_API_KEY not set')` instead of a KeyError (key is never printed).
- build_timeline.py: the SFX existence check now includes endCard.sfx and raises SystemExit with the file name instead of `assert`.

Verification (no API calls, no audio regenerated):
- `python3 episodes/ep01-emu-war/scripts/gen_audio.py` -> `TTS chars this run 0`, no vo/sfx lines (no-op). No leftover .tmp files.
- `python3 -m unittest episodes/ep01-emu-war/scripts/test_build_timeline.py` -> Ran 4 tests, OK.
- `python3 episodes/ep01-emu-war/scripts/build_timeline.py` -> totalFrames 1819 sec 60.63; `diff` against pre-fix copy of timeline.json: IDENTICAL.
