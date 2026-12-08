# Task 2 review (Ep06 voice, SFX, timeline)

Spec verdict: PASS
Quality verdict: PASS (no Critical or Important findings)

## Verified
- SCRIPT.md and lines.json match the brief table verbatim. Line 1 TTS is "eighteen-oh-seven". Ellipses in lines 8 and 11: caption uses the unicode ellipsis, TTS uses "...", as in the table.
- build_timeline.py differs from Ep05 only in EP_DIR/EPN, the place_sfx table and extra_gaps ({4: 0.5, 7: 0.4, 8: 0.5, 11: 0.8}, gap 0.2). plan_beats is untouched. test_build_timeline.py is identical. gen_audio.py differs only in EP_DIR/EPN. Tests run: 6 OK.
- gen_audio.py is idempotent (skips existing raw mp3 and wav), writes through .tmp plus os.replace, exits on empty or failed responses, and reads the key from env only, never printing it. No key string found in the episode folder.
- SFX set and durations match the brief: fanfare 2.0, cages 1.48, hop 3.0, whip 1.48, carriage 3.0, wahwah 2.0. slam, stamp, ding and whoosh are byte-identical to ep01 (cmp).
- timeline.json: totalFrames 1654. Beats are contiguous (0, 164, 306, 498, 611, 739, 848, 973, 1091, 1280, 1386) and the end card starts at 1564 for 90 frames, ending at 1654. SFX paths are relative to public/ and atFrame values are absolute.
- Sync, using silencedetect on the VO:
  - Beat 4: cages at +0.1 s and fanfare at +0.6 s, both inside "The cages opened" (0 to 1.17 s).
  - Beat 8: carriage at 2.3 s, on "to his carriage".
  - Beat 5: hop at 2.25 s, on "They ran straight".
  - Beat 7: whip at 0.1 s, hop at 1.9 s.
  - Beat 11: stamp at 4.3 s and wahwah at 4.4 s, after "by" begins at 3.49 s.
  - Beat 3: the tag stamp at 3.6 s is on "three thousand".
  - No SFX fires in a pause before its words.
- The overruns the report flags (beat 5 hop +30, beat 7 hop +22, beat 8 carriage +41, beat 11 wahwah +14) are accepted.
- No stray files outside episodes/ep06-napoleon-rabbits, public/ep06 and the docs folder were found.

## Findings
### Critical
None.
### Important
None.
### Minor
1. timeline.json (beat 11 sfx, at 1515/1518) and build_timeline.py:52. The stamp (4.3 s) and wahwah (4.4 s) land slightly before "bunnies" ends (4.5 s). The brief says "after by bunnies". Fix: use `v(11, 4.5)` for both. The 0.8 s hold leaves room, and the wahwah overrun then grows by about 3 frames, which is harmless.
2. audio-report.md. The preview mp3 does not include the extra_gaps holds. This is stated in the report, so no action is needed. Regenerate it only if a comic-timing preview is wanted.
3. gen_audio.py:27. The HTTPError body is printed (first 200 bytes). This is unlikely to include the key, so it is a note only.
