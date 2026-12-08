# Ep 3 audio report

Timeline gap 0.2: totalFrames 1942 = 64.73 s (target 1650-1860, i.e. 55-62 s). OVER by 82 frames (2.7 s). No lines cut.
Spoken VO total 58.64 s; concatenated preview (0.2 s gaps) 60.64 s.

Per-line VO seconds: 1 5.24, 2 6.49, 3 5.84, 4 5.17, 5 5.68, 6 6.32, 7 1.24, 8 6.00, 9 3.00, 10 7.43, 11 6.23.
Beat frames (start/dur): 1 0/173, 2 173/201, 3 374/182, 4 556/162, 5 718/177, 6 895/196, 7 1091/44, 8 1135/187, 9 1322/96, 10 1418/229, 11 1647/205, end card 1852/90.

Listen-check proxies (no ears; silencedetect at -35 dB, 0.25 s):
- Line 7 "It did not help.": 1.24 s, no internal pauses, short and clipped. Deadpan-compatible, still worth an audition. Beat is only 44 frames; slam at +12, sour at +18 within it.
- Line 5: 5.68 s, pauses of ~0.5 s around the quoted "hot blood" and before "The cure?" Natural for a quote; nothing odd. Audition recommended.
- Line 2 (6.49 s) and 10 (7.43 s), the ellipsis lines, carry ~0.35-0.5 s pauses at the ellipses; these two lines and line 11 (6.23 s) are the longest-running. Line 10 has 4 pauses (~0.3-0.5 s).

SFX placement (frames from beat start): b1 slam +2, jig +24; b2 stamp +12, jig +30; b3 stamp 45%; b4 stomp +6, stamp 60%; b5 stamps 45% and 80%; b6 jig +10; b7 slam +12, sour +18; b8 stamp +10, bell 60%; b9 bell +8; b10 whoosh at 35/55/75%; b11 tap 80%; end card ding +6. The timeline schema has no volume field, so "quiet jig" must be handled by Task 3 at render time.
Generated: jig, stomp, sour, bell, tap (ElevenLabs sound-generation). Copied from ep01: slam, stamp, ding, whoosh. TTS chars used: 788.
