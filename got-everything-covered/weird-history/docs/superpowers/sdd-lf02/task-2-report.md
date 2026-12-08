# LF02 Task 2 report: narration, SFX, music, timeline

Status: DONE_WITH_CONCERNS (audio unheard; see concerns).

- Total duration: 14560 frames = 485.33 s = 8:05 (inside 7:30-9:30). 68 segments: 62 VO, title, 4 chapter cards, end card.
- Tests: `python3 -m unittest test_build_timeline` = 18/18 OK (the 17 LF01 tests unchanged apart from prefix, plus `test_vo_loudness_target`). RED first (no wavs: failed), then a first loudnorm attempt measured C.4 at -20.2 LUFS (failed), then green.
- VO: 62 lines from SCRIPT.md via `scripts/make_lines.py` (-> lines.json), George settings verbatim, `/with-timestamps`, alignment in `alignment/<ID>.json`. 6,408 TTS chars, each line generated once, none regenerated. Years spelled out ("eighteen thirty-five", "eighteen thirties", "August twenty-fifth"), "Dr" -> "Doctor"; captions unchanged.
- Loudness: per-clip integrated -16.2 to -15.9 LUFS (all within the ±1 target), max true peak -1.3 dBFS.
  Deviation from brief: single-pass `loudnorm` undershoots short clips (-20.2 LUFS) and two-pass linear `loudnorm` still gave -17.2 on C.4 because of the TP limit. `gen_audio.py` `trim_wav` now does gain to -16 LUFS, an `alimiter` at -1.5 dB, re-measure and correct (up to 3 rounds). The trim step is unchanged, so alignment offsets are valid.
- Timeline: base gap 0.5 s; cards title 150 f, chapter 120 f, end 180 f; extra gaps C.4 0.6, C.6 0.4, 1.9 0.6, 2.10 0.5, 2.17 0.4, 2.19 0.6, 4.12 1.0. Schema identical to LF01 (`sfx[]`, `caption`, `label`). 60 SFX placements, absolute frames, word-synced via alignment (stamps on "true"/"journal"/"man-bat"/"hoax", fire on "burned", and so on). Every file referenced exists.
- SFX reused (copied from public/lf01/sfx into public/lf02/sfx): stamp, whoosh, crowd, press, pages, quill, slam, ding, seawaves, ship. Generated new (ElevenLabs): newsboys (8 s), crank (5 s), fire (5 s), night (15 s), tavern (10 s), wonder (3 s celesta twinkle, extra). Waves reused from LF01 `seawaves` instead of regenerating.
- Music (public/lf02/music): bed-parlour (150 s, loopable wry 1830s parlour), bed-wonder (90 s, music box/celesta), sting-short (3.06 s). `music.json`: parlour C.1 to 2.5, wonder 2.5 to end of 2.16, parlour 2.17 to end card, stings on title and the four chapter cards. Levels 0.12 beds / 0.5 stings are placeholders; ducking is Task 4.
- Overrun notes (informational): ambiences with `until` run across the next beat on purpose (night C.1->C.2, newsboys 1.4->1.4a and 3.1->3.2, night 4.1->4.2, ship 1.8->1.8a). Natural tails spill into the following beat: wonder C.2/2.8 (~2 s), fire 2.18 (+41 f), quill 4.1 (+18 f), pages 4.10 (+7 f).
- TTS sanity (check_vo.py flagged C.3, C.4, 2.8, 2.14): alignment shows these are deliberate pauses (staccato list "Forests. Seas. Herds of animals. Unicorns."; sentence-final pauses), not glitches. Not listened to.

Concerns: nothing auditioned (VO, SFX or music), so any odd read of "Vespertilio-homo" (2.14), or SFX quality (newsboys must be wordless, tavern murmur), needs an ear in review. Beat 2.10 (smoke) and a few others carry no SFX by choice.
Files: episodes/lf02-moon-hoax/{lines.json,timeline.json,music.json,alignment/,scripts/,audio-report.md not separate: this file}; public/lf02/{vo,sfx,music}.
