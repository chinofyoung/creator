# Task 3 report: Ep06 composition and scenes 1–6

Status: DONE

## Files

Created, all under `src/episodes/ep06/`. Nothing is imported from another episode folder.
- `Ep06.tsx`: a copy of the Ep04/Ep05 composition. It has the SCENES map, SceneHost, EndCard (durationInFrames + sting), VoiceTrack, SfxTrack (`sectionEnd`), AmbientTrack (`ambient` from timeline.json, fade 10), CaptionTrack and SafeAreaGuide (`guides` prop, default false). Beats 7–11 use `makePlaceholder`.
- `timeline.ts`: a copy of Ep04's helpers that imports `episodes/ep06-wow-signal/timeline.json`. Its contents:
  - `SFX_LEN` adds printer 60, tone 66 and static 132 frames, measured with ffprobe.
  - `VO_SEGMENTS` was measured with silencedetect (-35 dB, 0.15 s) on all 11 clips.
  - `CAPTION_CHUNKS` for all 11 beats is checked against the script captions by `timeCaptionChunks`. It includes "[Wow!]" in beat 4 and "Wow!" in beat 11.
- `scenes/Beat01Hook.tsx`, `Beat02BigEar.tsx`, `Beat03Ehman.tsx`, `Beat04Wow.tsx`, `Beat05Duration.tsx`, `Beat06Hydrogen.tsx`.
- `scenes/parts/DeskBase.tsx`: the folder labelled "CASE NO. 1977-08 · BIG EAR", plus `BIG_PRINT`.
- `scenes/parts/Placeholder.tsx`: `makePlaceholder`.
- `scenes/parts/Sweep.tsx`: `SWEEP_PRINT` and `SWEEP_LABEL`, shared by beats 5 and 6.

Edited:
- `src/Root.tsx`: imported Ep06 and its timeline, and added `<Composition id="Ep06" … defaultProps={{ guides: false }}/>`.
- `package.json`: `"stills:ep06": "node scripts/render_beat_stills.mjs ep06"`.

timeline.json, the kit, ep04, ep05 and everything under episodes/ were not touched.

Provisional caption keywords (Task 4 may change them):
- beat 1: SIGNAL
- beat 2: BIG EAR
- beat 3: JERRY EHMAN
- beat 4: WOW!
- beat 5: SEVENTY-TWO SECONDS
- beat 6: HYDROGEN
- beat 7: SAGITTARIUS
- beat 8: NEVER CAME BACK
- beat 9: INTERFERENCE
- beat 10: HYDROGEN CLOUD
- beat 11: NEVER BEEN EXPLAINED

## Per-beat notes

1. **Hook**, laid out exactly like Ep04/05.
   - "STILL UNSOLVED · CASE 06" types on the typewriter cue at 3.
   - StencilTitle "THE SIGNAL / FROM SPACE" thuds on the stamp cue at 24.
   - The BigEarNight print slides in with a paper clip on the paper cue at 67, over a sheet typed "BIG EAR · 15 AUG 1977".
   - The UNSOLVED stamp (dropScale 1.3, folder x 520) lands on the stamp cue at 189.
2. **Big Ear.**
   - The tab types "CASE NO. 1977-08 · BIG EAR" on typewriter cue 3. The hook's night print rests underneath.
   - The BigEarField print ("EXHIBIT A · BIG EAR, OHIO", pinned) slides in on the paper cue at 27, as "Big Ear" is spoken.
   - The card "BIG EAR · OHIO STATE UNIV." types on typewriter cue 52.
3. **Ehman.**
   - The PrintoutStack print ("EXHIBIT B · PRINTOUTS, AUG 1977") slides in on paper cue 0, with the printer under it at 4.
   - The tag "J. EHMAN / VOLUNTEER ASTRONOMER" types on typewriter cue 34, during "volunteer astronomer Jerry Ehman".
   - There is no portrait and no figure.
4. **Wow.** This uses a close-up print slot, 1000x840 with a 948x742 image area, labelled "EXHIBIT C · PRINTOUT, 15 AUG 1977".
   - The print slides in on paper cue 0, and "6EQUJ5" is readable from about f24.
   - The built-in red loop draws over f71–107, starting with the "he circled it" pill (f69), just after the tone at 66.
   - The built-in "Wow!" writes over f128–144 and finishes as "Wow!" is spoken (VO 142–165), with the pin cue at 142 acting as the pen tap.
   - No kit MarkerCircle or MarkerNote is used.
   - The rightmost printout character sits at about x 880 and the "Wow!" at about x 600–700, both well inside x 950.
5. **Duration.**
   - The red-ruled card slides in on paper cue 0 and types "DURATION · 72 SECONDS" on typewriter cue 3. The card carries the "72", which SkySweep lacks.
   - Beat 4's marked printout rests underneath, so the folder is never empty.
   - The SkySweep print ("EXHIBIT D · BEAM SWEEP") slides in on paper cue 72 ("exactly as long as Big Ear…") and is pinned at 96.
   - From 96 to the end of the beat, `sweep` animates 0.06→0.96: the source crosses the fixed beam and the inset trace draws its rise and fall.
6. **Hydrogen.**
   - The sweep print rests in the folder.
   - The card types "1420 MHz" (120 px) and then "HYDROGEN LINE" (60 px) on typewriter cue 3, finishing at about f49, before "hydrogen" is spoken (~f60–73).
   - The card is pinned on pin cue 86, the start of "a channel some scientists…".
   - The red MarkerNote "WHY HERE?" writes over f88–110. Its right edge is at about x 880.

Beats 7–11 are placeholders (desk, folder and a typed "BEAT NN · TO BUILD" sheet).

## Stills (docs/screenshots/)

- Mid-beat, with guides: `ep06-beat01.png` … `ep06-beat11.png` and `ep06-endcard.png`.
- Extra frames:
  - `ep06-beat01-f16.png`, `ep06-beat01-f20.png`: title drop
  - `ep06-beat01-f184.png`, `ep06-beat01-f186.png`: stamp drop
  - `ep06-beat01-f225.png`
  - `ep06-beat02-f130.png`
  - `ep06-beat03-f130.png`
  - `ep06-beat04-f60.png`: column only
  - `ep06-beat04-f90.png`: loop mid-draw
  - `ep06-beat04-f136.png`: "Wow!" mid-write
  - `ep06-beat04-f155.png`: WOW! pill
  - `ep06-beat04-f175.png`: final
  - `ep06-beat05-f40.png`, `ep06-beat05-f84.png`, `ep06-beat05-f160.png`
  - `ep06-beat06-f40.png`, `ep06-beat06-f170.png`

Checked by eye:
- All type sits inside the safe area (y 154–1498, x ≤ 950).
- Every caption pill ends at x ≤ 950. The widest is "VOLUNTEER ASTRONOMER / JERRY EHMAN", ending at about x 880.
- The UNSOLVED stamp's right edge stays at about x 890–910 during the drop (f184/f186), at least 40 px clear of x 950.
- The title stays in frame during its drop (f16/f20), with its left edge at about x 70.
- The printout characters and the "Wow!" stay at x ≤ 950 at this placement.

## SFX/visual sync issues for Task 4

All beat-local frames below come from timeline.json and the measured VO segments. I did not change any timing; every visual follows its cue.

- **Beat 1 UNSOLVED stamp at 189: lands mid-phrase.** "It has never been heard again." runs from f171 to f222 (VO start 9 + 5.406–7.085 s). The stamp lands at "…heard". To land just after the phrase, move it to about 224–226 (the beat ends at 230). The scene reads it via `sfxLocal(1,"stamp",1)`, so the visual follows automatically.
- **Beat 8 NO SIGNAL stamps at 1302/1314/1326 (local 111/123/135): all mid-phrase.** "It never came back." runs from local 109 to 146 and the beat ends at 154. The stamps fall inside the phrase. Retiming them after 146 leaves only 8 frames for three stamps, so Task 4 needs a decision. Either stamp 1 and 2 land during "again and again" (seg 1 ends at local 92) and the third lands just after 146, or the beat needs more tail.
- **Beat 9 UNPROVEN stamps at 1390/1447/1516 (local 45/102/171): each lands before its question ends.**
  - "…from Earth?" ends at local 48.5. The stamp is 3–4 frames early, which is borderline.
  - "…in space?" ends at local 108.6. The stamp is about 7 frames early.
  - "…out there?" ends at local 182.4. The stamp is about 11 frames early; the beat ends at 190.
  - Suggested: about 50, 110 and 184.
- **Beat 10 UNPROVEN stamp at 1682 (local 147): mid-phrase.** "But no one has proven it." ends at local 161.3 and the beat ends at 169. Suggested: about 163.
- **Beat 11 CASE OPEN stamp at 1836 (local 132): OK.** The VO ends at local 131.2, so the stamp lands just after the last word. The folder cue at 1824 (local 120) falls during "explained", which is acceptable for the close.
- Beats 2–6 have no sync issues. Beat 4's pin cue (142) coincides with the spoken "Wow!", and the note finishes on it. Beat 5's typewriter (3) finishes typing "72 SECONDS" just before the words; acceptable.

## Concerns

- Beat 4's caption "[Wow!]" is a 0.75 s segment. The WOW! pill holds until f173, and the beat ends at 191, so the printout holds about 0.6 s with no pill. That is fine as a breath.
- In beat 6, "WHY HERE?" sits partly over the slate print and partly over the card's lower edge. It is readable, but Task 4 may want to nudge it.
- The beat 5 sweep print and the beat 4 close-up print extend to x about 970/1040 at the frame edge. That is artwork only, not type; the labels are left-aligned.
- Beats 7–11 caption keywords are provisional.
- Beat 8 needs a timing decision (see above). Its three stamps cannot all land after "It never came back." within the current beat length.
