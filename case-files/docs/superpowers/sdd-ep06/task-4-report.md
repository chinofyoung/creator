# Task 4 report: Ep06 scenes 7–11 and timing fixes

Status: DONE (with concerns, see the end)

## Files

Created, under `src/episodes/ep06/scenes/`:
- `Beat07Sagittarius.tsx`: the SagittariusChart print slides in (paper 0) and its lines draw in. The tag "SAGITTARIUS" types (typewriter 27). The red pin goes into `SAGITTARIUS_POINTS.source`, inside the chart's own dashed ring, on the pin cue at 62 ("Sagittarius").
- `Beat08NeverAgain.tsx`: the chart rests in the folder with its pin still in ("that spot"). Three slips, "SEARCH 1977", "1995" and "2012", slide in. Each is fully in one frame before its pin (pins 3/24/45; slip 1 is already mid-slide at the cut). NO SIGNAL lands as a rapid triple at 147/153/159.
- `Beat09Theories.tsx`: three IndexCards, "THEORY 1 · EARTH INTERFERENCE", "THEORY 2 · NATURAL SOURCE" and "THEORY 3 · A MESSAGE". Their lines are questions: "A SIGNAL FROM THE GROUND?", "SOMETHING IN SPACE?" and "FROM SOMEONE OUT THERE?". Each card is stamped UNPROVEN at 50/110/184. No theory is favoured.
- `Beat10Study.tsx`: SLOW_CAMERA. The chart rests underneath. A slip reads "2024 STUDY / HYDROGEN CLOUD?" plus "ONE POSSIBLE NATURAL CAUSE" (hedged) and is stamped UNPROVEN at 163.
- `Beat11Unexplained.tsx`: SLOW_CAMERA, following the Ep04/05 beat 11 pattern.
  - It opens close (ZOOM 2.0) on the EmptyField print with a "DEMOLISHED 1998" tag (38 px, typed on typewriter cue 3).
  - After "gone now", it pulls back over 44–78 to the whole folder. Six exhibits: BigEarField, WowPrintout (its own loop and "Wow!", no kit marks), SagittariusChart, SkySweep, PrintoutStack and EmptyField.
  - Red string runs from the pin cue at 66: field → stack → chart → Big Ear → printout. A short branch runs field → sweep. The printout's pin is reached only from the left, so no string crosses the 6EQUJ5 loop.
  - The cover swings over 107–133, passing straight through 0.5 with no hold. It lands on the folder slap: the cue is at 132 and the slap sits about 1 frame into folder.wav (measured).
  - CASE OPEN (112 px, dropScale 1.3) lands at 137. The lamp flickers at 145–153.
- `parts/Chart.tsx`: `CHART_PRINT`, `CHART_LABEL` and `CHART_SOURCE`, shared by beats 7, 8 and 10.

Edited:
- `Ep06.tsx`: beats 7–11 swapped in; the placeholder import removed.
- `parts/Placeholder.tsx`: deleted (unused).
- `timeline.ts`: comment now says 1980 frames.
- `Beat01Hook.tsx`: comment only.
- `Beat06Hydrogen.tsx`: the carried-over Important fix (see below).
- `episodes/ep06-wow-signal/scripts/build_timeline.py`:
  - added a `vo_end` helper and the new cues;
  - new extra_gaps, which may now be negative trims;
  - `plan_beats` raises an error if gap + extra < 0, so a trim can never cut into the VO.
- `test_build_timeline.py`: 4 new tests:
  - a trim shortens only the gap;
  - a trim past the gap is refused;
  - the built timeline is ≤1980 frames;
  - every stamp's 18 f clip fits inside its beat.
- `timeline.json`: rebuilt.
- `audio-report.md`: appended a "Task 4 retime" section.

Not touched: src/Root.tsx, package.json, src/kit, ep04 and ep05.

## VO phrase ends measured

I measured per-frame RMS (30 fps windows) on public/ep06/vo/NN.wav and cross-checked it against the silencedetect `VO_SEGMENTS`. All frames are beat-local.
- **Beat 1:** "heard again." ends at local ~220–221. The clip ends at 222.
- **Beat 7:** "Sagittarius" covers about local 57–85.
- **Beat 8:** "It never came back." runs 109–145. The clip ends at 146.
- **Beat 9:**
  - "…from Earth?" ends at 48.5.
  - "…in space?" ends at 108.6.
  - "…out there?" ends at 182.4. The clip ends at 183.
- **Beat 10:** "…proven it." ends at about 160–161. The clip ends at 162.
- **Beat 11:** "…explained." ends at about 130–131. The clip ends at 132.
- **stamp.wav:** the thud is at frame 0 and has fallen below −59 dB by frame 4.
- **folder.wav:** the slap peaks at frame 1.

## Moved cues (beat-local, with absolute frames in brackets)

| Cue | Was | Now |
|---|---|---|
| Beat 1 UNSOLVED | 189 | **224** [224], 2 f after the clip end |
| Beat 7 pin | 51 | **62** [1143], on "Sagittarius" |
| Beat 8 NO SIGNAL ×3 | 111/123/135 | **147/153/159** [1319/1325/1331], end+1, +7, +13 |
| Beat 9 UNPROVEN ×3 | 45/102/171 | **50/110/184** [1399/1459/1533] |
| Beat 10 UNPROVEN | 147 | **163** [1714] |
| Beat 11 folder | 120 | **132** [1864], right at the VO end; the cover lands on the slap at 133 |
| Beat 11 CASE OPEN | 132 | **137** [1869], about 6 f after the last audible word, after the folder slap (Ep04 order) |

Other absolute frames moved because beat lengths changed. Every scene reads its cues through `sfxLocal`, so all visuals follow automatically.

## Holds, trims and the total

**New total: 1980 frames (66.0 s), exactly at the cap.** The end card starts at 1890.

Holds were needed so that each late stamp's 18 f clip fits its beat and the stamp reads on screen:
- beat 1: +0.4 s (242 f)
- beat 8: +0.78 s (177 f; the brief suggested about 0.6, but 0.78 is the minimum for the third stamp's clip to fit)
- beat 9: +0.4 s (202 f)
- beat 10: +0.4 s (181 f)
- beat 11: +0.24 s (158 f; was 0.8, so CASE OPEN now holds about 0.7 s before the end card)

These added about 61 frames over the old plan. Where I trimmed to stay ≤1980 (no VO is cut anywhere):
- **Beats 2, 3, 5 and 6:** −0.1 s each. The post-line gap drops from 0.25 to 0.15 s, giving beats of 148/156/183/176.
- **Beat 7:** −0.13 s. The gap is now 0.12 s, and the beat is 91 f.
- **Beat 4:** the breath after "Wow!" drops from 0.6 to 0.1 s (176 f).
- **Beat 11:** the hold drops from 0.8 to 0.24 s.

The build printed no overruns. Ten unit tests pass.

## Carried-over Important fix (Beat06Hydrogen.tsx)

"WHY HERE?" moved from (330, 1010) to (300, 410), size 96, rot −5. It now sits in the empty folder space between the tab and the print, clear of the card edge, the beam tower and the source marker. See `ep06-beat06-f170.png`: the note sits at about y 410–520 and x ≤ 860.

## Verification

- `npx tsc --noEmit`: no errors outside src/longform.
- `python3 -m unittest test_build_timeline`: 10 OK.
- `npm run stills:ep06` (via `node scripts/render_beat_stills.mjs ep06`): all mid-beat stills and the end card were viewed.
- Extra frames in docs/screenshots/:
  - beat 1: `ep06-beat01-f220/f224/f232`
  - beat 6: `ep06-beat06-f170`
  - beat 7: `ep06-beat07-f30/f64/f85`
  - beat 8: `ep06-beat08-f1/f20/f50/f146/f150/f156/f162/f176`
  - beat 9: `ep06-beat09-f49/f53/f112/f186/f201`
  - beat 10: `ep06-beat10-f60/f166/f180`
  - beat 11: `ep06-beat11-f10/f40/f60/f90/f112/f120/f126/f133/f137/f140/f157`
- **Safe area:** no type sits outside y 154–1498 or x ≤ 950. Caption pills end at about x 930 or less.
- **Stamp clearance** (right edge, at or near the drop):
  - beat 1, f220: about x 910
  - beat 8, stamp 3: about x 870 settled, about 905 during the drop
  - beat 9: about 850
  - beat 10: about 840 settled, about 895 during the drop
  - beat 11 CASE OPEN: about 775 on screen
  - All are at least 40 px clear of x 950.
- **Swing:** at f120 (open ≈ 0.5) the cover is edge-on and invisible. At f126 the cover overdraws the tab top for a few frames, which is the known transient, the same as Ep04/05. At f133 it is shut, and at f137 CASE OPEN lands.
- **Rulings:**
  - No claim of aliens. Theory 3 is a question, stamped UNPROVEN.
  - The 2024 study carries "?" and "ONE POSSIBLE NATURAL CAUSE", plus UNPROVEN.
  - The EmptyField tag reads "DEMOLISHED 1998".
  - No kit MarkerCircle is stacked on the WowPrintout.
  - Captions are unchanged (`CAPTION_CHUNKS`, validated by `timeCaptionChunks`).

## Concerns

- **The total is at the 1980 cap.** Beats 2, 3, 5, 6 and 7 now have only 0.12–0.15 s gaps between lines, and the "Wow!" breath shrank from 0.6 to 0.1 s. Pacing should be checked by ear in the full render. If it feels rushed, the only budget left is shortening a stamp hold (for example, letting the clip's silent tail be capped). Stamp audio is effectively over after about 4 frames.
- **CASE OPEN timing:** it lands at 137, about 0.2 s after the last word, because the folder slap now comes first at 132/133. That is "just after", but 5 f later than the old 132.
- **Beat 8 hold:** the hold is +0.78 s rather than the suggested ~0.6 s, so the third NO SIGNAL stamp's clip fits inside the beat.
- **Beat 11 tag size:** the "DEMOLISHED 1998" tag is 38 px in folder coords. That is 76 px zoomed, but only about 32 px after the pull-back (exhibit-scale, as in Ep04).
- **Continuity at the 7→8 cut:** beat 7's "SAGITTARIUS" tag does not carry into beat 8. Its slips replace it at the cut.
- **Audio not checked:** the full MP4 was not rendered. That is Task 5.

## Fix round 1

This round responds to `task-4-review.md`: 2 Important fixes and 1 Minor.

1. **Pacing (Important), fixed.**
   - `build_timeline.py`: the stamp holds now cover only the visual dwell. Each beat with a stamp keeps at least 11 f on screen after its last stamp.
   - The rest of stamp.wav's 18 f file is capped and faded by SfxTrack. The clip is inaudible after about 3 f, below −56 dB. The build now labels these as "capped at beat end (SfxTrack fades it)" instead of "overrun".
   - New extra_gaps:

     | Beat | Extra | Length |
     |---|---|---|
     | 1 | +0.19 | 235 f, 11 f after UNSOLVED |
     | 4 | +0.25 | 180 f, about 0.5 s breath after "Wow!" |
     | 8 | +0.56 | 170 f, 11 f after the third NO SIGNAL |
     | 9 | +0.17 | 195 f |
     | 10 | +0.17 | 174 f |
     | 11 | +0.24 | 158 f, unchanged |

   - The trims on beats 2/3/5/6/7 are removed. They are back to the 0.25 s gap and the original lengths: 151/159/186/179/95.
   - **New total: 1972 frames (65.73 s).**
   - `test_build_timeline.py`: the "18 f clip fits" test is replaced by `test_last_stamp_has_visual_dwell` (≥ 10 f after the last stamp of each beat). I added `test_stamps_after_vo`: in beats 1, 8, 10 and 11, the last stamp cue is at or after the VO clip end.
2. **String through the printout (Important), checked and the comment fixed.**
   - The code already routed the printout's pin only from the left: main string [5,4,2,0,1], branch [5,3].
   - The struck-through still the review cites was a stale render. `ep06-beat11-f120.png` had not been re-rendered after the string reroute; `f112.png` had.
   - The fresh f112/f120 renders show no string below the printout's pin. The 6EQUJ5 loop and the "Wow!" are clear; the branch stops at the sweep print's top edge.
   - The header comment at lines 45–47 now describes the actual route.
3. **Minor, beat 10 pin, fixed.** The pin moved 90 px right of the slip centre and now sits clear of the "Y" in "STUDY" (`ep06-beat10-f173.png`).

### Cues (beat-local [absolute])

The local frames are unchanged, so every stamp still lands just after its phrase. The absolute frames moved with the beat lengths.

| Cue | Frames |
|---|---|
| Beat 1 UNSOLVED | 224 [224] |
| Beat 7 pin | 62 [1152] |
| Beat 8 NO SIGNAL ×3 | 147/153/159 [1332/1338/1344] |
| Beat 9 UNPROVEN ×3 | 50/110/184 [1405/1465/1539] |
| Beat 10 UNPROVEN | 163 [1713] |
| Beat 11 folder | 132 [1856] (the VO ends at 132; the slap lands at 133) |
| Beat 11 CASE OPEN | 137 [1861] |

### Verification

- tsc: no errors outside src/longform.
- 11 tests OK.
- Re-rendered and viewed:
  - `npm run stills:ep06` (all beats and the end card)
  - beat 1: f224, f234
  - beat 8: f147, f159, f169
  - beat 9: f50, f110, f184, f194
  - beat 10: f163, f173
  - beat 11: f112, f120, f133, f137, f157
- Each stamp is still on screen in the last frames of its beat. The safe area and the stamp clearance are unchanged.
