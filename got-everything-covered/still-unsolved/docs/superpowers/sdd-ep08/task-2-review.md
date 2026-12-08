# Task 2 review (voice, SFX, timeline), Ep08

Spec verdict: PASS, conditional on the fix round updating the length cap (see M1). The failing cap test is expected under the controller ruling and is not counted as a defect in itself.

Counts: Critical 0, Important 0, Minor 5.

## Checks
- Text: SCRIPT.md, lines.json and timeline.json captions and TTS text match the brief script table verbatim for all 11 lines (script-checked, including "W G N T V", "W T T W", "F.C.C.").
- Voice: Brian nPczCjzI2devNBz1zQrb, eleven_v4, stability 0.45, similarity 0.75, style 0.35, boost on, speed 1.0 (scripts/gen_audio.py:11-12).
- Key material: none in any new file (no sk_ patterns, long tokens or emails across episodes/ep08, public/ep08, task-2 docs, scripts/raw). The key is read from the environment only (gen_audio.py:10) and never printed. Raw files are all mp3 audio.
- Levels (ebur128): crtoff -25.3 LUFS (peak -4.9 dBFS), buzz -26.8 LUFS (peak -17.3), both in band, first 50 ms near -31 to -35 dB RMS, no leading silence. tvstatic bed -18.2 LUFS, roomtone -19.9.
- Content: buzz and static are generic prompts ("low electronic video buzz", "CRT static"), with no voice or broadcast imitation.
- Timeline: gap 0.25 (build_timeline.py:main default), holds {1:0.15, 9:0.15, 10:0.15}, SFX at absolute frames, top-level ambient array (roomtone 0..2001 at 0.18, static on beats 1,3,4,6,7 at 0.18). Total 2001, within the relaxed 2010 cap.
- Stamp cues (VO per-frame RMS at 1/30 s, plus silencedetect):
  - UNSOLVED: last audible frame is 200 (abs 210), stamp at 213 (+2 by ceil convention, +3 measured).
  - UNIDENTIFIED: speech decays to -53 dB at frame 119 (abs about 1538), stamp at 1541 (+2/+3).
  - UNPROVEN 1: silence_start 2.0515 s = abs 1613, stamp at 1615 (+2).
  - UNPROVEN 2: last audible frame 153 (abs about 1705), stamp at 1708 (+2/+3).
  - CASE OPEN: VO end 1892 (ceil), stamp at 1895 (+3 by ceil convention, +4 against the last audible frame at -49 dB, which is breath decay). The folder at 1892 comes after the VO and before CASE OPEN.
  - Each stamp keeps at least 10 frames of dwell, and no holds were added to fit stamp clips, per the ruling.
- audio-report.md is complete: voice settings, per-SFX LUFS at played gain, stamp cue table with phrase-end frames, ambient, total.

## Findings
- M1 (Minor) scripts/test_build_timeline.py:59 still asserts totalFrames <= 1980 and fails at 2001. Update it to 2010 in the fix round. Until then the suite is 10/11.
- M2 (Minor) audio-report.md:5-7 ("Tests" and "Decision left to the controller" paragraphs) and the build_timeline.py:113 comment ("Beat 1 +0.13"; the actual hold is 0.15) are stale. After the ruling they will mislead a later reader. Restate the cap as 2010 and the decision as made.
- M3 (Minor) lines.json:ep08/buzz and crtoff record gain_db but no `lead` (brief asks for both). Leading silence is measured at 0, so only the record is missing.
- M4 (Minor) ep08/buzz lands at -26.8 LUFS (mid band). The brief asks for the quiet end for the harsh one-shot, so -28 to -29 would be safer. The buzz is already quiet in the mix, so the consequence is small.
- M5 (Minor) tvstatic.wav is -18.2 LUFS against the "about -20" target (1.8 dB hot). It matches the accepted Ep06 static and sits at 0.18 volume in the mix. The title thud in beat 1 (timeline.json frame 24) reuses stamp.wav mid-VO. This mirrors Ep06 and is not a verdict stamp, but it can sound like a stamp cue.
