# Ep10 audio report - The Oak Island Money Pit

Voice: Brian (nPczCjzI2devNBz1zQrb), eleven_v4, stability 0.45 / similarity 0.75 / style 0.35 / boost on / speed 1.0. 880 TTS chars, text verbatim from the script table. 3 new SFX (ep10/surf, shovel, flood); shared foley reused from public/shared/sfx.
Timeline: gap 0.25, lead-in 0.3, tail 0.4, end card 90 frames. Extra holds (computed, minimal, keep ~11-12 f dwell after the last stamp): {1: 0.12, 5: 0.12, 9: 0.12, 10: 0.12} approx; beats 11 needs none. No holds to fit the 18 f stamp clip (controller ruling). The brief's {5: 0.4, 9: 0.4, 11: 0.8} was not used.
Tests: RED first (build_timeline missing, import error), then 12 of 12 GREEN (the 11 from Ep08 with the stamp test re-based on measured audible phrase ends and the cap set to 1980, plus one UNPROVEN-1 test).

**totalFrames 1951 (65.03 s)**, under the 1980 cap by 29 frames.

| Beat | start | frames | VO wav sec |
|---|---|---|---|
| 1 | 0 | 243 | 7.408 |
| 2 | 243 | 103 | 3.151 |
| 3 | 346 | 193 | 6.167 |
| 4 | 539 | 185 | 5.903 |
| 5 | 724 | 164 | 5.037 |
| 6 | 888 | 186 | 5.920 |
| 7 | 1074 | 115 | 3.568 |
| 8 | 1189 | 116 | 3.604 |
| 9 | 1305 | 188 | 5.840 |
| 10 | 1493 | 187 | 5.825 |
| 11 | 1680 | 181 | 5.358 |
| end card | 1861 | 90 | |

## Stamp cues (phrase end = voStartFrame + audible end, measured with per-frame RMS > -45 dB on the VO wavs, not the wav duration)
| Cue | Audible end (rel. VO) | Phrase end frame | Cue frame | Offset | Dwell after |
|---|---|---|---|---|---|
| UNSOLVED (b1, "found.") | 220 | 229 | 231 | +2 | 12 f |
| UNVERIFIED (b5, "lost.") | 150 | 874 | 876 | +2 | 12 f |
| UNPROVEN 1 (b9, "below.", quiet run 62-78) | 62 | 1367 | 1369 | +2 | 124 f |
| UNPROVEN 2 (b9, "tides.") | 174 | 1479 | 1481 | +2 | 12 f |
| NO TUNNELS (b10, "tunnels.") | 173 | 1666 | 1668 | +2 | 12 f |
| folder slap (b11) | 159 | 1839 | 1839 | 0 | before CASE OPEN |
| CASE OPEN (b11, "bottom.") | 159 | 1839 | 1842 | +3 | 19 f |

## Ambient beds (timeline.json `ambient`, loop: true)
- shared/sfx/roomtone.wav, frames 0-1951, volume 0.18.
- ep10/sfx/surf.wav (4.4 s loop) volume 0.2 on beats 1, 2, 3, 9, 11.

## One-shot SFX
- shovel: beat 3 frame 351 on "started digging"; beat 6 frame 987 under "dug into". lines.json lead 0, gain_db -7.2.
- flood: beat 7 frame 1134 on "seawater flooded in". lead 0, gain_db -14.
- Paper / typewriter / pin cues are placed at quiet-run boundaries from per-frame RMS; see comments in place_sfx.
- shovel in beat 3 overruns the beat end by 23 f and flood in beat 7 by 5 f; SfxTrack caps/fades at beat end.

## Levels (ebur128 integrated, stored wavs, volume 1.0)
- surf.wav: raw loopable() gain clamp max(-30,min(60,..)): **-18.6 LUFS**, peak -7.4 dBFS (Ep08 static was -18.2).
- shovel.wav: raw -19.3 LUFS, gain_db -7.2, lead 0: **-25.6 LUFS**, peak -11.2 dBFS.
- flood.wav: raw -12.7 LUFS, gain_db -14, lead 0: **-25.8 LUFS**, peak -13.2 dBFS.
- Leading silence 0 ms (<= 50 ms) for both one-shots (verified with silencedetect -45 dB).

## Notes
- Audio analysed, not listened to. ep10-narration-preview.mp3 is the VO at each beat's voStartFrame (61.4 s, no SFX).
- Idempotent: raw mp3s cached in scripts/raw. Re-timing: edit place_sfx, run scripts/build_timeline.py (run with stdin from /dev/null; probe now passes stdin=DEVNULL because ffprobe hung inside a heredoc shell).
