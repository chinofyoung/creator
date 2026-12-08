# Ep09 audio report - Kryptos

Voice: Brian (nPczCjzI2devNBz1zQrb), eleven_v4, stability 0.45 / similarity 0.75 / style 0.35 / boost on / speed 1.0. 923 TTS chars. "C.I.A." spelled as letters in beats 1 and 4; "Kryptos" is sent as plain text (unverified by ear: no listening possible; if it reads "KRIP-toss" a phonetic respelling is the fix). Shared foley reused from public/shared/sfx. 3 new SFX (ep09/courtyard, tumbler, drawer).
Timeline: gap 0.25, lead-in 0.3, tail 0.4, end card 90 f. extra_gaps {1: 0.08, 5: 0.17, 9: 0.09, 10: 0.08} (minimal holds for >= 10 f dwell after each beat's last stamp; the brief's {5:0.5, 9:0.4, 11:0.8} would be far over).

**totalFrames 2063 (68.77 s).** Controller ruling: Ep09 cap relaxed from 1980 to 2070 f; 2063 accepted. The VO alone (61.62 s) + 11 x 0.25 s gaps + lead/tail + 90 f end card gives about 2050 f with zero holds, so the cap cannot be met without cutting lines or gaps (both forbidden). 2063 is the closest reachable while keeping >= 10 f stamp dwell. No lines cut, no gap under 0.25 s.

| Beat | start | frames | VO sec |
|---|---|---|---|
| 1 | 0 | 222 | 6.744 |
| 2 | 222 | 156 | 4.921 |
| 3 | 378 | 156 | 4.926 |
| 4 | 534 | 114 | 3.528 |
| 5 | 648 | 128 | 3.814 |
| 6 | 776 | 175 | 5.557 |
| 7 | 951 | 140 | 4.393 |
| 8 | 1091 | 219 | 7.031 |
| 9 | 1310 | 186 | 5.833 |
| 10 | 1496 | 313 | 10.079 |
| 11 | 1809 | 164 | 4.791 |
| end card | 1973 | 90 | |

## Stamp cues (audible phrase end = last frame with per-frame RMS above -45 dBFS in the stored VO wav, exclusive; not wav duration)
| Cue | Phrase end (abs) | Cue frame | Offset | Beat-local | Dwell after (to beat end) |
|---|---|---|---|---|---|
| UNSOLVED (b1, "cracked.") | 210 | 212 | +2 | 212 | 10 f |
| SOLVED 1 (b5, "three.") | 761 | 762 | +1 | 114 | 14 f |
| SOLVED 2 | 761 | 764 | +3 | 116 | 12 f |
| SOLVED 3 | 761 | 766 | +5 | 118 | 10 f |
| UNPROVEN 1 (b9, "location.", local end 90) | 1400 | 1402 | +2 | 92 | 94 f |
| UNPROVEN 2 (b9, "Berlin.", local end 174) | 1484 | 1486 | +2 | 176 | 10 f |
| NOT PUBLIC (b10, "buyer.", local end 301) | 1797 | 1799 | +2 | 303 | 10 f |
| folder slap (b11) | 1951 | 1951 | 0 | 142 | after VO, before CASE OPEN |
| CASE OPEN (b11, "cracked it.") | 1951 | 1954 | +3 | 145 | 19 f |

Note: the SOLVED triple is a rapid triple 2 f apart starting at +1; the third lands at +5 (a distinct triple cannot fit inside +1..+3). The title thud stamp in beat 1 is at frame 24 (not a verdict).
Other cues: tumbler beat 7 frame 986 (local 35, "just ninety-seven"); drawer beat 10 frame 1710 (local 214; moved by Task 4 from 172, which fell on "the code": "The papers were sealed" is voiced 194-232 local, "sealed" ~218-232, and the clip's clunk peaks ~4 f in); BERLIN/CLOCK/NORTHEAST/EAST pins at local 94/128/157/195.

## Ambient (timeline.json `ambient`, loop: true)
- shared/sfx/roomtone.wav, frames 0-2063, volume 0.18.
- ep09/sfx/courtyard.wav volume 0.18 on beats 1, 2, 3, 7, 9.

## Levels (ebur128, stored wavs at volume 1.0 in timeline)
- courtyard.wav (loop bed): **-18.2 LUFS**, peak -3.8 dBFS (gain clamp max(-30,min(60,..)); effective about -33 LUFS at 0.18).
- tumbler.wav: raw -31.5, lead 0.06 s (36 ms leading silence), gain_db +5: **-26.5 LUFS**, peak -1.8 dBFS.
- drawer.wav: lead 0 (starts audible), gain_db -14.3: **-26.5 LUFS**, peak -11.7 dBFS.
- stamp.wav (shared, reference): -30.6 LUFS.

## lines.json one-shots
- ep09/tumbler: lead 0.06, gain_db 5
- ep09/drawer: lead 0, gain_db -14.3

## Tests
RED first (timeline.json missing: 3 errors in the Built class), then run after build: 11 of 11 pass (test_total_within_66s now asserts <= 2070 per the controller ruling). test_last_stamp_has_visual_dwell and test_stamps_after_vo (beats 1, 5, 9, 10, 11) pass.

## Notes
- Audio analysed (RMS, ebur128), not listened to.
- Idempotent: raw mp3s cached in scripts/raw. Re-timing: edit PE/place_sfx, run scripts/build_timeline.py (hold search is automatic).
- ep09-narration-preview.mp3 is the VO at each beat's voStartFrame (no SFX/ambience).
