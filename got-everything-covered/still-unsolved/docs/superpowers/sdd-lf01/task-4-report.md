# LF01 Task 4 report: narration, SFX, music, timeline

Status: BLOCKED (ElevenLabs credit quota exhausted mid-run). Partial: 62 of 68 VO lines done.

## Blocker
Account is on the starter tier: 35,389 of 35,591 credits used, 202 left (quota resets about 2027-01-03, unix 1799137849). VO generation stopped at 5.12 with `quota_exceeded`. Missing VO: 5.13, 5.14, 5.15, 5.16, 5.17, 5.18 (729 TTS chars). SFX (7 sounds, about 92 s of generated audio) and music (3 tracks: 180 s bed, 90 s bed, 3 s sting) also need credits, so none were generated. The credit cost of music is unknown but is likely the largest. Needs: top-up or a plan upgrade; then run `python3 scripts/gen_audio.py` (idempotent, picks up where it stopped), then `python3 scripts/build_timeline.py`, then `python3 -m unittest test_build_timeline`.

## Done
- `scripts/make_lines.py` -> `lines.json`: 68 beats (C.1-C.5, Ch1-5) from SCRIPT.md, 8,133 TTS chars. Numbers spelled out (nineteen seventy-one, two hundred thousand dollars, Flight three-oh-five, row eighteen, eight thirteen, seven twenty-seven, fifty-eight hundred, a hundred and ninety thousand, two thousand one/seven, twenty sixteen/seventeen), "D. B. Cooper", "F.B.I.", "nor-jack". Captions unchanged.
- `scripts/gen_audio.py`: Brian voice and settings verbatim, per-clip -16 LUFS step with alimiter at -1.5 dB (from LF02), `/with-timestamps` alignment to `alignment/<ID>.json`, SFX copy/generate (with baked ambience fades), derived loop copy, music. Network step not yet completed for SFX/music.
- `scripts/build_timeline.py`: five chapter cards (THE FLIGHT, THE JUMP, THE MANHUNT, THE MONEY, THE SUSPECTS), base gap 0.55 s, title 150 f, chapter 120 f, end 180 f, extra gaps C.5 0.5 s, 2.11 (jump) 0.8 s, 2.13 (Reno, empty plane) 0.8 s, 5.18 (final line) 1.2 s. About 91 word-synced SFX placements (stamps land at the end of the keyword; the long ambiences are tiled with 12-frame overlap), music cues: noir bed C.1-1.11, tension bed Ch2, noir bed Ch3-end, stings on T and the five chapter cards. A dry run with the 6 missing clips stubbed at 6 s gave about 581.7 s (9:42); the real total will be a little longer (est. 9:50-10:00), well inside 8:30-11:00. timeline.json and music.json are NOT written yet.
- `scripts/test_build_timeline.py` updated for 5 chapter cards (new test `test_five_chapter_cards`): 18 of 19 pass; the only failure is `test_vo_loudness_target` because 5.13-5.18 wavs are missing.

## VO measured (62 clips)
- Per-clip integrated loudness -16.1 to -15.9 LUFS. VO total 472.1 s for 62 clips. None regenerated (each line generated once).
- Pacing check (not listened): ratio vs median words/s flagged 1.1 (slow, 0.51, a short place-name line with a pause), 2.6 (0.70, staccato list), 2.8 (1.69, a very short line). All look like deliberate pacing rather than glitches; need an ear.

## SFX plan (reuse vs generate)
- Reused (copied into public/lf01/sfx): shared stamp, pin, paper, typewriter, folder, endsting (roomtone also copied, unused: delete); ep05 rain, cabin, windrush; ep10 shovel. cabin and windrush are copied but the timeline uses the generated longer cabinhum/windroar; they can be deleted if unused. `rainloop` = rain with baked fades (derived, ffmpeg only; created).
- To generate (blocked): cabinhum 22 s, jetwhine 15 s, windroar 15 s, thump 2 s, lapping 18 s, helicopter 15 s, phonering 5 s. Shovel is reused from ep10, not regenerated.

## Files
episodes/lf01-db-cooper/{lines.json, alignment/ (62), scripts/*, scripts/vo.log}; public/lf01/vo (62 wavs), public/lf01/sfx (copies above). Not yet: timeline.json, music.json, audio-report.md, music files.

## Round 2 (no ElevenLabs calls)
- 7 SFX synthesised with ffmpeg into public/lf01/sfx: cabinhum 22 s, jetwhine 15 s, windroar 15 s, thump 2 s, lapping 18 s, helicopter 15 s, phonering 6 s (2 s ring / 4 s off). Levels -20 to -30 LUFS, 48 kHz; the ambiences have baked 0.4 s fades so tiled repeats crossfade. Not auditioned.
- Music dropped: music.json = [], MUSIC_ON = False, gen_audio.py default parts are now vo + sfx (SFX step never overwrites an existing wav).
- timeline.json built from the 62 existing VO clips (69 segments, 91 SFX placements, all files exist). 5.13-5.18 left out: Ch5 ends at 5.12 then the end card; the 5.18 extra gap and their SFX are skipped until the VO exists. Re-running gen_audio.py + build_timeline.py adds them back.
- Tests: 19/19 pass (loudness test skips clips that don't exist yet, but requires at least 62).
- audio-report.md written.

## Round 3
- Generated VO 5.13-5.18 only (729 TTS chars, Brian settings, per-clip -16 LUFS, alignment saved). No SFX/music calls. 68/68 clips now exist.
- timeline.json rebuilt: 17807 frames = 593.57 s (9:53.57), inside 8:30-11:00. All SFX placements for 5.13-5.18 now present (stamps on RULED OUT / NOT A MATCH / UNPROVEN / CASE OPEN after the keyword end).
- Diff vs the previous timeline for every segment through 5.12: startFrame identical everywhere, SFX identical; the only change is 5.12 durationFrames 289 -> 277 (it lost its 12-frame end tail now that it is no longer the last beat; 5.13 starts at 16040 = old 5.12 end minus 12... see timeline). Chapters/cards/earlier beats unchanged. The end card and 5.18's 1.2 s extra gap are at the tail.
- Tests: 19/19 pass with 68 clips (loudness test covers all).
