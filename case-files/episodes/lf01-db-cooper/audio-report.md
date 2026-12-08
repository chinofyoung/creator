# LF01 audio report (interim, round 2)

- VO: Brian, 62 of 68 beats generated; per-clip integrated loudness -16.1 to -15.9 LUFS. 5.13-5.18 are PENDING a credit decision (ElevenLabs quota exhausted). The timeline currently ends Ch5 at 5.12, then the end card.
- To add them back: with credits available run `python3 scripts/gen_audio.py` (idempotent; generates only the missing VO) then `python3 scripts/build_timeline.py` (picks up every beat whose wav exists, re-adds their SFX and the 5.18 extra gap). Then `python3 -m unittest test_build_timeline`.
- SFX: copied from earlier episodes: stamp, pin, paper, typewriter, folder, endsting, rain (rainloop = faded copy), cabin, windrush, shovel. Synthesised with ffmpeg (no API): cabinhum, jetwhine, windroar, thump, lapping, helicopter, phonering (about -20 to -30 LUFS, 48 kHz, baked 0.4 s fades on the ambiences for tiled seams). Synthetic, not auditioned.
- Music: none. music.json is []; `MUSIC_ON = False` in build_timeline.py; gen_audio.py no longer generates music by default.
