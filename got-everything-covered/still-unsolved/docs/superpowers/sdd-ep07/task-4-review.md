# Task 4 review: Ep07 scenes for beats 7-11 plus finale

Verdict: **SPEC PASS (all items met)**. Findings: **0 Critical, 0 Important, 5 Minor**.

Method: read brief, report and diff; read the stills (beats 7-11 mid frames and landing frames, end card); checked timeline.json and build_timeline.py cues against `VO_SEGMENTS` in `src/episodes/ep07/timeline.ts`; ran `tsc` (only ep08/ep09 errors from other agents, none in ep07 or the kit); counted lines.

## Spec checklist

- ✅ **Scenes swapped in.** Ep07.tsx maps beats 7-11 to the new scenes, the placeholder is deleted and `guides` still defaults to false. EndCard `durationInFrames`, AmbientTrack `extend` (kit/audio.tsx:58) and SfxTrack with `lengthOf`/`sectionEnd` caps are unchanged.
- ✅ **Stamp cues.** Phrase end = beat start + segment end x 30:

  | Stamp | Phrase end | Cue | Offset |
  |---|---|---|---|
  | NO TRACE | 1219 | 1221 | +2 |
  | UNPROVEN 1 | 1316.2 | 1318 | +1.8 |
  | UNPROVEN 2 | 1423.1 | 1426 | +2.9 |
  | RULED OUT | 1611.7 | 1614 | +2.3 |
  | Folder slap | 1772 | 1772, slap at 1773 | +1 |
  | CASE OPEN | 1772 | 1775 | +3 |

  The stamp cues are all in range, and CASE OPEN lands just after "Earhart". Each scene derives its stamp from `sfxLocal`, with `progressAt(f, cue-7, 12)` putting the impact on the cue. The landing stills match (NO TRACE f136, RULED OUT f171/f182, UNPROVEN f189/f209, CASE OPEN f149).
- ✅ **Dwell.** NO TRACE 12 f, RULED OUT 12 f, UNPROVEN 2 17 f, CASE OPEN 41 f. This is in line with the controller ruling, and no holds were added. Total is still 1906.
- ✅ **dropScale and x clearance.** All stamps use `dropScale` 1.3 (CASE OPEN 112 px). Drop and landing stills show every stamp well clear of x 950 (the widest reach is about x 860). No type sits at x>950 anywhere, and the caption pills end at x ≤ 950 in all stills.
- ✅ **Folder close.** Beat 11 draws the cover at open 0.999 from frame 0 and swings it over 26 f (121-147) straight through 0.5. It never holds near 0.5; f134 shows the cover edge-on mid-swing and f147 shows it landed. The slap lands at 147 (cue 146 + 1 frame, clip slap offset). SLOW_CAMERA is used on beats 10 and 11 only.
- ✅ **Safe area.** No type at y<154 or y>1498. The beat 8 tag panel (y 1088-1378) and the beat 7 slip are behind or beside the pill, not past y 1498. The panel and slip bottoms sit above 1498. Built-in tags are off or ≥32 px: LastSlip header is 32 px, the beat 11 exhibits use label-free `labels={false}`/no-ring variants, and the atoll print is label-free.
- ✅ **Ring rule.** The red MarkerCircle in beat 10 is on a print that has no built-in ring (SonarStrip ring is not drawn). Beat 11 turns the map ring and labels off.
- ✅ **Accuracy and fairness.**
  - The 7:42 slip, the 8:43 "LINE 157 337" and "SEARCH ENDS 19 JUL 1937" match the record. There are no invented quotes.
  - Beat 9 uses the same stamp on both cards, and the cards are phrased as questions ("NEAR HOWLAND ISLAND?", "GARDNER ISLAND?"). Nikumaroro is shown as a theory.
  - Beat 10 reads as ruled out. The beat 11 exhibit keeps a RULED OUT stamp so the sonar blob is never shown as the plane.
  - There are no faces or portraits, only small silhouettes, and the tone is sober.
- ✅ **Files and imports.** All files are well under 240 lines (largest, Beat11Unknown, is 106). There are no cross-episode imports. The ep07 files and the kit have no tsc errors.
- ✅ **Task 3 Minors.** Beat 3: slip starts at `paper` = 46 = pin(56) - 10, and the paper SFX is now 360 (local 46), matching the visual. Beat 4: loop starts at `pen + 8` = 107, on "speck".
- ✅ **SFX cue moves (inspected directly).** timeline.json and `build_timeline.py` `place_sfx` agree on all three:
  - Beat 3 paper 360.
  - Beat 7 paper 910 (local 0, as the 8:43 slip slides in).
  - Beat 7 typewriter 958 (local 48, under "she radioed", voiced 44.6-98).
  - The beat 7 radio cue (1018, 60 f) ends at 1078, inside the beat (end 1085), and it fades out under "Then the ship heard nothing" (voiced 118-166).
  - Nothing runs past a beat end.

## Adjudication of the implementer's concerns

1. **Beat 4 pen-tap SFX at 99 vs loop at 107: Minor, agree it is worth fixing.** The pin cue sits in the gap before "a tiny", so the tap is audible about 8 f before the red loop starts. The cleaner fix keeps the tap on the loop: move the cue to `v(4, 3.57)` (= local 107, global 551) in `build_timeline.py` and timeline.json, and change the loop to start at `pen` rather than `pen + 8`. Moving the cue alone would delay the loop to 115, which is too late for "speck". The SFX plays under speech there, but it is a quiet pin, so that is acceptable.
2. **Beat 7 8:43 slip covers the 7:42 slip: accept (Minor note, M2).** The 7:42 clue was fully shown through all of beat 6, and its edges stay visible behind the new slip. The new slip's header ("ITASCA RADIO LOG · 2 JUL 1937") makes the two read as consecutive log entries. A stack that fits above the pill is not possible.
3. **Beat 11 static RULED OUT stamp partly under the caption pill: Minor (M3).**
4. **Beat 9 red keyword RAN OUT OF FUEL: accept.** It is a Task 3 decision and the structure is balanced: identical cards, identical UNPROVEN stamps, and both stamps land on their own phrase ends. Only one keyword per chunk is allowed, and it is the majority view in the record. If you want a neutral keyword, `[Others]` or `[experts]` would also work, but this is not a defect.
5. **ep09 tsc errors: confirmed not Task 4.** `npx tsc --noEmit` reports only the ep08/ep09 placeholders and missing modules. None are in ep07 or the kit.

## Beat 9 mid-frame still: not a bug

`ep07-beat09.png` is frame 105. The second card has `enter = progressAt(f, a2 - 2, 20)`, so it is still sliding in from the left (x<0 at frame 105). Its title and line type in from `a2 + 4` = 106. It is blank only because the middle still catches it on its first frames. The VO cue is the paper SFX at 1335 = local 102, which is exactly where "Others think" begins (3.389 s = 101.7 f). By f130 the card has its title, "GARDNER ISLAND?" and the pinned atoll print (pin cue local 126); by f189 it carries UNPROVEN. Cosmetic option only: nothing to fix.

## Findings

### Critical
None.

### Important
None.

### Minor

- **M1. Beat 4 pen-tap SFX is about 8 f ahead of the loop.** `episodes/ep07-amelia-earhart/scripts/build_timeline.py:69` (`s('pin', v(4, 3.3))`) and the matching timeline.json beat 4 pin (543) vs `src/episodes/ep07/scenes/Beat04Howland.tsx:38` (`pen + 8`).
  Fix: change to `v(4, 3.57)` (543 -> 551) in both files, and set the loop to `progressAt(f, pen, 24)`.
- **M2. Beat 7: two pins crowd the slip corner.** `parts/LastSlip.tsx:25` places its pin at (LAST_SLIP.w - 60, 24), which sits right beside the 7:42 slip's pin (`Beat06Message.tsx` MessageSlip pin at x 790). Both are visible in `ep07-beat07-f170.png` and `ep07-beat08-f10.png`, stacked about 50 px apart.
  Fix (optional): move the LastSlip pin to x = LAST_SLIP.w - 150, or accept it as is.
- **M3. Beat 11 static RULED OUT is clipped by the caption pill in the pulled-back view.** `Beat11Unknown.tsx:99` puts the stamp at `LAST.y + LAST.h - 64`; in `ep07-beat11-f128.png` the pill hides its bottom half and the blob.
  Fix: raise it, for example `y = LAST.y + LAST.h - 140`, and keep the x. It also reads clearly at the f0 close-up already.
- **M4. Beat 10 RULED OUT is somewhat muddy.** `Beat10Sonar.tsx:9-10` (`STAMP = {x: 500, y: BLOB[1] + 80}`): dark red on slate, the "OUT" is crossed by the red marker loop and the lower edge sits on the sonar ticks (see `ep07-beat10-f182.png`). It is legible and the timing is correct, so it is cosmetic.
  Fix (optional): nudge the stamp 20-30 px lower or reduce the loop rx so the loop clears "OUT".
- **M5. Beat 9 keyword balance (optional).** `src/episodes/ep07/timeline.ts:107` marks only `[ran out of fuel]`. Optional neutral alternative: `["Most [experts] think they", "ran out of fuel and sank."]`. No change required.
