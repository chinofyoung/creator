# Task 4 review: Ep06 scenes 7-11, timing fixes, beat 6 fix

Spec verdict: PASS
Quality: 0 Critical, 2 Important, 3 Minor

## Spec checks
- Stamp cues against VO end (absolute frames from timeline.json): beat 1 UNSOLVED 224 (VO end 221.6); beat 8 NO SIGNAL 1319/1325/1331 (VO end 1317.5); beat 9 UNPROVEN 1399/1459/1533 (phrase ends 48.5/108.6/182.4 local, so cues +1.5); beat 10 UNPROVEN 1714 (VO end 1712.3); beat 11 folder slap 1864 (VO end 1863.2), CASE OPEN 1869 (+5.8 f, after the slap). All land just after their phrase. dropScale 1.3 is used for CASE OPEN and the NO SIGNAL stamps.
- Length 1980 f (66.0 s), at the cap and over the 55-62 s target. No VO is cut: every gap is >= 4.5 f, and plan_beats refuses a trim past the gap.
- Folder: the swing runs 107-133 straight through 0.5 with no hold. Beats 10-11 use SLOW_CAMERA.
- Safe area: all stills have type inside y 154-1498 and x <= 950. Stamps clear x 950 by 40 px or more.
- Palette: noir inks plus RED only.
- Aliens: none claimed. Theory 3 is a question. The 2024 study carries "?", "ONE POSSIBLE NATURAL CAUSE" and UNPROVEN. The tag reads "DEMOLISHED 1998".
- WowPrintout keeps its own loop, with no kit MarkerCircle stacked on it.
- Beat 6 "WHY HERE?" fix confirmed in ep06-beat06-f170.png: it sits at y 370-490 and x <= 860, in the empty folder space, clear of the card, tower and source marker. The prior Important is closed.

## Stamp SFX tail, measured
stamp.wav is 0.60 s. RMS per 4096-sample window is -27.5 dB, then -56 dB at 0.085 s, -67 dB at 0.17 s and below -77 dB after that. silencedetect at -50 dB reports silence from 0.150 s (4.5 f) to the end. So the audible stamp is about 3-4 frames long. The implementer is right.

## Findings

### Important
1. **Stamp holds buy nothing audible and cost about 1.1 s that the dialogue gaps need.**
   - Where: `build_timeline.py:117` (extra_gaps 1: +0.4, 8: +0.78, 9: +0.4, 10: +0.4), and the new test "every stamp's 18 f clip fits" in `test_build_timeline.py`.
   - Cause: the test enforces 18 f of room, but only about 5 f are audible. `SfxTrack` (`src/kit/audio.tsx`) already caps a clip at the beat end with a fade, so no new mechanism is needed. Ep04's `endFrame` is not required.
   - Consequence: the stamps sit 0.6 s after the last word (slack 18 f in beats 1, 8, 9, 10) while beats 2, 3, 5 and 6 have a 0.15 s gap and beat 7 has 0.12 s.
   - Fix: replace the 18 f test with a visual dwell of about 10-12 f, covering impact at +0 and settle at +5.
     - Saves about 8 f each in beats 1, 8, 9 and 10, so about 34 f.
     - Spend about 15 f restoring beats 2, 3, 5, 6 and 7 to a gap of 0.25-0.3 s (+3 f each).
     - Optionally spend about 7 f restoring the beat 4 breath to 0.5 s.
     - The total is about 1968 f (65.6 s) with the pacing fixed. Raising the beat 8 hold to 18 f is not needed.
   - A capped 8 f clip fades from frame 0 over its room. The thud is full-volume on frame 0 and inaudible after about 4 f, so the fade cannot be heard.
2. **A string runs through the printout in the beat 11 pull-back.**
   - Where: `scenes/Beat11Unexplained.tsx:48-49, 120-121`. See `ep06-beat11-f112.png` and `f120.png`, about f90-133.
   - What shows: a continuous red string from the printout pin (about 745,493) down through the printout to the sky-sweep pin (about 740,822) and on to the field pin. It grazes the left edge of the red 6EQUJ5 loop and crosses the "!" of "Wow!".
   - The header comment says "no string crosses the red loop". STRING_MAIN ends at the printout from the left, and STRING_BRANCH is [5,3], neither of which should draw the vertical 1-to-3 segment, so the stills and the code disagree. Check which one is stale.
   - Consequence: the signature visual is struck through during the closing hold of the episode, which defeats the "kept clear" design intent.
   - Fix: route the branch to the printout's left or bottom, or drop the sweep link, and re-render the f120 still.

### Minor
1. **The implementer's pacing numbers are mislabelled.**
   - The beat 4 breath after "Wow!" is measured at 11 f (0.37 s). The 0.1 s figure is the extra on top of the 0.25 base, so the breath is not as cut as the report says.
   - Beat 11 holds 0.9 s from the VO end to the end card, and CASE OPEN holds 0.7 s. That is fine, so the "0.24 s hold" concern does not apply.
2. `scenes/Beat10Study.tsx`: the pin head covers the "Y" of "STUDY" on the slip (`ep06-beat10-f180.png`, about 517,853). Move the pin right by about 40 px.
3. `scenes/Beat11Unexplained.tsx:46`: the DEMOLISHED tag is about 32 px after the pull-back, and the caption pill covers the lower edge of the bottom row of prints (`ep06-beat11-f112.png`). It is legible at the 32 px minimum. The cover overdraws the tab top at about f126, which is the known transient and accepted as in Ep04/05.

Audio was not heard. Check by ear in the Task 5 render, especially the beat 2-7 gaps.
