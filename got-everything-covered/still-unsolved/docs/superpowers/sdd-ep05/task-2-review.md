# Task 2 review - Ep05 voice, SFX, timeline

Note: task-2-review-package.md does not exist (cat failed); review used brief, report and the files directly.

## Spec verdict: PASS

- Verbatim: captions, TTS text and visuals in lines.json match the brief table for all 11 rows (programmatic compare, 33/33 equal). SCRIPT.md carries the same table.
- Voice settings in scripts/gen_audio.py:10-11: Brian nPczCjzI2devNBz1zQrb, eleven_v4 (line 77), 0.45/0.75/0.35, boost on, speed 1.0. Key read only from ELEVENLABS_API_KEY (line 9), never printed. No key material found in episodes/ep05-db-cooper (pattern scan, raw/ excluded) or in sdd-ep05 docs.
- Timeline: gap 0.25, extra_gaps {6:0.6, 11:0.8} (build_timeline.py:107), totalFrames 1925 (<=1980). SFX are absolute frames, paths relative to public/, per-entry volume.
- Ambient array: roomtone 0.18 over 0-1925; cabin 0.22 at 0-635 (beats 1-4) and 817-991 (beat 6); rain 0.2 at 817-1102 (beats 6-7). Correct.
- Placement: stamps on UNSOLVED (1:186), NO TRACE (7:1057), UNPROVEN x2 (10:1447, 1543), CASE OPEN (11:1792); typewriter on typed labels; windrush on beat 6.

## Spot checks (silencedetect on VO)
- Windrush, beat 6: frame 910 = VO +3.1 s. VO phrase "he lowered the rear stairs" runs 2.73-4.13 s, so windrush lands inside it, about 0.4 s after "lowered" starts. OK.
- NO TRACE stamp, beat 7: frame 1057 = +2.2 s; "no trace" phrase starts 1.91 s after the pause. Lands on "trace". OK.
- CASE OPEN, beat 11: frame 1792; VO ends 7.555 s = frame ~1790.7. Lands 1 frame after the last word. OK (meets "just after"; tight but intended).
- UNPROVEN #2, beat 10: +4.7 s, inside "disappeared" (ends 5.14 s). OK.

## Levels (ebur128, read-only)
- cabin -18.3, rain -18.3 (target -20; +1.7 dB), windrush -25.0 (lead 0; no leading silence at -45 dB), roomtone -19.9, typewriter -19.9. Shared stamp -30.6 and paper -29.2 are outside -24..-29 but pre-existing from Ep3, untouched.
- VO about -22 LUFS. Effective bed levels after volume: cabin -18.3 + 20log(0.22) = about -31.5 LUFS; roomtone about -34.8; combined under beats 1-4 about -29.6 LUFS, roughly 7-8 dB below VO. Rain beat 6-7 about -32.3.
- Cabin bed at "about -18 LUFS" is not itself too loud: the 0.22 volume scales it to about -31.5. It is not a problem as built, but it is closer to the VO than Ep03 (roomtone alone sat about 13 dB under).

## loopable() change (gen_audio.py:62)
`gain = max(-30.0, min(60.0, -20.0 - lufs))` allows attenuation, applied before alimiter and the crossfade. Correct and minimal; roomtone (very quiet raw) behaves as before. Only affects generation of beds that are not already built. No bug found.

## Findings

### Critical
None.

### Important
None.

### Minor
1. build_timeline.py:88-95 / timeline.json ambient: cabin/rain entries start and stop hard at beat boundaries (frames 635, 817, 991, 1102) with no fade fields. If the Task 3 renderer does not fade ambient entries, expect audible pops/steps when the bed cuts in or out. Consequence: possible click at bed edges; confirm renderer fades or add short fades.
2. build_timeline.py:35,36 (windrush vol 0.5) with windrush peak -15 dBFS: effective peak about -21 dBFS and about -31 LUFS, 9 dB under VO and quieter than stamps. For the airstair reveal beat it may read as weak. Consequence: the reveal may under-land; worth a listen, raise toward 0.7-0.8 if so.
3. Cabin at 0.22 under VO in beats 1-4 sits about 7-8 dB below speech (combined with roomtone). Acceptable; consider 0.16-0.18 if listening shows hum masking consonants.
4. audio-report.md / report: beds measure -18.3 LUFS vs -20 target (1.7 dB hot, attributed to the crossfade). Minor drift; documented.
5. Timeline 64.2 s is above the 55-62 s target but inside the accepted 66 s; documented.
6. build_timeline.py:46-47 offsets are phrase-level (silencedetect), word onsets estimated; audio was analysed, not listened to. Final listen in Task 5 should confirm sync.
7. Review package file task-2-review-package.md was never produced.

Counts: Critical 0, Important 0, Minor 7.
