# Task 2 review (Ep04 audio pipeline)

Spec verdict: PASS with one Important ordering issue.
Quality verdict: PASS.

Verified: SCRIPT.md/lines.json match the brief verbatim (line 1 TTS "nineteen nineteen"; line 11 uses "..." in TTS, "…" in caption). Scripts diff vs ep03 is paths, the 4-file ep01 SFX copy, place_sfx, and `extra_gaps` (default None -> {} gives identical output; 6 tests pass, 2 new cover default and single-beat isolation). Key read from env only, never printed or written (grep clean). Downloads and ffmpeg write to temp then os.replace; existence checks give idempotency; no zero-byte or .tmp files. slam/stamp/ding/whoosh are byte-identical to ep01. Generated SFX durations match the brief (rivets/crash 2.48 vs 2.5, API quantization). No comedic SFX; beat 7 has none. timeline.json: beats contiguous 0..1783, end card 1783+90=1873, line 7 is 148 frames (= ceil((4.13+0.2+0.6)*30)), SFX paths are relative to public/, atFrame values absolute. No stray writes outside allowed dirs (src/kit/figures changes belong to Task 1).

## Critical
None.

## Important
1. build_timeline.py:49 (beat 9): stamp is placed at 0.50 and gavel at 0.62 of the beat, so the stamp lands before the gavel. The brief and comment say the gavel falls and then the blueprint is stamped UNSAFE. Fix: swap the percentages (gavel 0.5, stamp 0.62), regenerate timeline.json (beat 9: stamp 1344ish, gavel 1329ish).

## Minor
1. build_timeline.py:48: wave.wav (4.0 s from frame 617) ends near 737, before beat 6 starts at 813, though the brief says beats 5-6. Either loop/extend or accept the quiet gap before crash.
2. gen_audio.py:57-61: ep01 copy uses shutil.copyfile directly (not temp+rename) and `import shutil` is mid-file. Move the import to the top; use copy to .tmp then os.replace.
3. gen_audio.py:23: the error branch prints the first 200 bytes of the response body; harmless but could echo account details. Consider printing only the status code.
4. audio-report/report: line 7 soberness judged from silences only, no listening audition; flag for the controller. Wind has no volume field (accepted).
5. whoosh copied but unused (brief lists it as reusable; fine).
