# Task 2 review (Ep09 voice, SFX, timeline)

**Spec verdict: PASS**
**Quality verdict: PASS**
Findings: Critical 0, Important 0, Minor 2.

## Verified
- Captions and TTS in SCRIPT.md and lines.json match the refreshed brief verbatim, for all 11 lines.
- VO wav durations fit the shorter lines. They run from 2.43 s to 7.31 s, total 54.0 s. The preview mp3 is 56.2 s, which equals the VO plus 10 gaps of 0.2 s. The regenerated beats 1, 2, 3, 4, 6, 8 and 10 have fresh raw mp3 and wav files (16:00), and beats 5, 7, 9 and 11 are unchanged, as their text is unchanged.
- Timeline: fps 30, 1080x1920, totalFrames 1857 (in the 1650-1860 target). The 11 beats and the 90-frame end card chain correctly. Beats 7 and 11 have `sfx: []`. Jungle entries on beats 1, 5, 6 and 8 carry volume 0.3, and no other entry has a volume field.
- The `extra_gaps` argument is `{7: 1.0, 11: 0.8}` and gap is 0.2.
- SFX atFrame values are absolute and the paths are `ep09/sfx/...`. They are word-synced to the brief: beat 3 stamp 415 (VO +1.3 s), paper 506, leaflets 603, pages 841, rustle 1244, beat 10 stamp 1558. Beat 2 has a tag stamp and the end card has a ding at +6.
- slam, stamp, ding and whoosh are byte-identical to public/ep01/sfx (cmp).
- The SFX durations match the brief (4.0, 1.5, 2.0, 2.5, 1.5 s). The 5 extra files (jungle, paper, leaflets, pages, rustle) are present.
- `diff -ru` against ep08 shows only the EP_DIR/EPN constants in both scripts, plus `place_sfx` and the `extra_gaps` argument in build_timeline.py. `plan_beats` and the test file are identical. Tests: 6/6 OK (run with unittest, because pytest is not installed).
- gen_audio.py reads the key only from `ELEVENLABS_API_KEY`, and no secrets were found. Its temp-file-then-`os.replace` writes and `exists` checks are inherited unchanged from ep08.

## Findings
- Minor: episodes/ep09-hiroo-onoda/scripts/build_timeline.py:48. The rustle (1.5 s, about 45 frames) at frame 1244 runs about 14 frames into beat 9, which has no SFX. It is inaudible against the VO. Fix if desired by moving the offset to `v(8, 4.7)`, or by accepting it as is, since the overrun is documented.
- Minor: episodes/ep09-hiroo-onoda/timeline.json (totalFrames). 1857 is only 3 frames under the 1860 target. It is still within the accepted ceiling, so no action is needed. Any later VO regeneration or `extra_gaps` change could tip it over, so keep the VO frozen.

Audio was analysed, not listened to. The word onsets are silence-gap estimates (about 0.1-0.2 s), as the report states.
