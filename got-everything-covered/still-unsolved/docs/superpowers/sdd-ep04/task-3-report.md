# Task 3 report: Ep04 composition and scenes 1–6

Status: DONE (a few minor notes for Task 4, listed below).

## Files
New, all under `src/episodes/ep04/`. The pattern is copied from ep03, with nothing imported from ep01–03:
- `Ep04.tsx`: the SCENES map. Beats 1–6 are real scenes. Beats 7–11 use `makePlaceholder(n, what)`. It also has the end card, VoiceTrack, SfxTrack (capped and faded), AmbientTrack, CaptionTrack and SafeAreaGuide. AmbientTrack already uses `loopVolumeCurveBehavior="extend"` internally.
- `timeline.ts`: imports `episodes/ep04-flannan-isles/timeline.json` and shares the ep03 helpers. It also holds:
  - `SFX_LEN`, measured with ffprobe: clock 48 frames, wave 60, storm 132.
  - `VO_SEGMENTS`, measured with silencedetect at -35 dB / 0.15 s. No clip has leading or trailing silence.
  - `CAPTION_CHUNKS`, with one red keyword per beat: VANISHED, FLANNAN ISLES, THREE MEN, LIGHT WAS OUT, STORMS, EMPTY, HANGING, WEST LANDING, NO BODIES, HUGE WAVE, NO ONE KNOWS. They are checked against the script captions by `timeCaptionChunks`.
- `scenes/Beat01Hook.tsx`, `Beat02Flannan.tsx`, `Beat03Keepers.tsx`, `Beat04LightOut.tsx`, `Beat05Relief.tsx`, `Beat06Empty.tsx`
- `scenes/parts/DeskBase.tsx`: `CASE_LABEL`, `FOLDER` (tabW 720 for the longer label), `DeskBase`, `BIG_PRINT` (880x682 image area, which is exactly 800:620, so the scene anchors map exactly via printPoint) and `MAP_PRINT`.
- `scenes/parts/Placeholder.tsx`: `makePlaceholder`.

Edited:
- `src/Root.tsx`: two import lines plus the `Ep04` Composition, sized from the timeline.
- `package.json`: `"stills:ep04": "node scripts/render_beat_stills.mjs ep04"`.

Altogether there are 557 lines and the largest file is 104 lines. No scene imports another scene. Timing comes only from `sfxLocal`/`sfxLocalAll`, so it follows timeline.json, which I did not change. Every beat runs through DeskStage, so each has a camera drift and push-in. Beat 1 uses SLOW_CAMERA and the rest use the default.

## Per-beat notes
1. **Hook:** the Ep03 layout.
   - The typed line "STILL UNSOLVED · CASE 04" types on the typewriter cue at frame 3.
   - The stencil title "THE KEEPERS / WHO VANISHED" lands on the stamp cue at 27.
   - The LighthouseStorm print slides in with a paper clip on the paper cue at 67. Under it, a sheet is pre-typed "3 KEEPERS · EILEAN MÒR · 1900".
   - The UNSOLVED stamp lands on the stamp cue at 141, with dropScale 1.3 and x moved left to 520 in folder coordinates. At rest its right edge is about x 832, and at the peak of the drop about x 900. That keeps it at least 20 px clear of 950 throughout.
   - The title stays inside the frame during its drop (checked at f20).
2. **Folder and map:**
   - The tab types "CASE NO. 1900-12 · FLANNAN ISLES" (typewriter at 3) over the resting storm print.
   - The HebridesMap print slides in on paper (30) and is pinned on the pin cue (60). It is labelled "EXHIBIT A · CHART, 1900".
   - The map's own dashed ring marks Eilean Mòr. There is no red circle, as ruled.
   - A note slip slides in and types "EILEAN MÒR · OUTER HEBRIDES" on the second typewriter cue (90).
3. **Roster:**
   - The index card slides in over the resting map (paper at 0) and types "KEEPERS ON DUTY" (typewriter at 9).
   - The three names then type one by one, each on its own typewriter cue (57, 92, 125). Those cues sit on the spoken names: the VO segments start at 57, 92 and 129.
   - The lines read "JAMES DUCAT · PRINCIPAL", "THOMAS MARSHALL" and "DONALD MACARTHUR · OCCASIONAL". The roles come from the brief's fact list.
   - Names only. No figures and no portraits.
4. **Light out:**
   - The SteamerDarkLight print slides in (paper at 0), labelled "EXHIBIT B · NIGHT, 15 DEC".
   - A tag slip types "15 DEC 1900 / LIGHT NOT LIT" on the typewriter cue at 42, right after "December fifteenth" ends at about frame 38.
5. **Relief:**
   - The ReliefShipSeas print ("EXHIBIT C · HESPERUS") slides in on paper (0).
   - The calendar slip drops in and is pinned on the second paper cue (54). It types "15–26 DEC" and then a big "11 DAYS" on the typewriter cue (60).
   - The storm bed comes from the timeline.
6. **Empty:**
   - The KeepersKitchen print ("EXHIBIT D · KITCHEN, 26 DEC") slides in on paper (0), at the default hands. No time is captioned or typed.
   - The checklist slip types "KEEPERS: NONE" over frames 9–29 and "CLOCK: STOPPED" over 36–54. Both fall inside the single 45-frame typewriter clip.
   - The clock SFX starts at 27.
   - Caption keyword: EMPTY.
7–11. **Placeholders** on the folder: "OILSKINS · HANGING", "WEST LANDING · 110 FT UP", "BODIES: NEVER FOUND", "TWO THEORIES · UNPROVEN" and "BEAM AT DUSK · CASE OPEN".

## Verification
- `npx tsc --noEmit` is clean, apart from the pre-existing errors in src/longform.
- `npm run stills:ep04` was run with the extra frames below. I viewed all of the beat 1–6 stills and spot-checked the placeholders and the end card.
- The caption pills sit inside the guides, ending at x ≤ 950. All type is inside the safe area. "11 DAYS" was first too wide (about x 976), so I shrank it to 80 px; it now ends at about x 900.
- The exhibit labels and tab label are all at least 32 px, and the 32-character tab label fits the 720 tab.

## Stills (docs/screenshots/)
- Mid-beat stills: `ep04-beat01.png` … `ep04-beat11.png` and `ep04-endcard.png`
- Extra frames:
  - `ep04-beat01-f20.png` (title drop)
  - `ep04-beat01-f136.png` and `-f140.png` (stamp mid-drop)
  - `ep04-beat01-f175.png`
  - `ep04-beat02-f40.png`, `ep04-beat02-f145.png`
  - `ep04-beat03-f70.png`, `ep04-beat03-f165.png`
  - `ep04-beat04-f115.png`, `ep04-beat05-f115.png`
  - `ep04-beat06-f60.png`, `ep04-beat06-f170.png`

## SFX and visual sync notes for Task 4
- **Beat 6:** "CLOCK: STOPPED" finishes typing at local 54. The spoken "the clock had stopped" starts at about local 57, and the clock SFX's last tick lands around local 64. So the line lands roughly 3 frames before the phrase. That is acceptable. If you want it exactly on the phrase, add a second typewriter cue at about 796 (local 57) and retime line 2 to start there.
- **Beat 1:** the UNSOLVED stamp at 141 lands near the end of "Scottish island" (the VO ends at about 173). That is fine as it stands.
- Already known and owned by Task 4:
  - Beat 11's CASE OPEN stamp at 1704 lands before the VO end at about 1706.
  - The storm beds for beats 8 and 9 still need merging (1061–1300).
  - Beat 7's pin at 984 is about 0.6 s early for "hanging".
- Beat 3's last typewriter clip ends exactly on the beat end (457+45 = 502). It isn't capped, but it runs right up to the cut.

## Concerns
- The map print's built-in tag "EILEAN MÒR" also appears in the typed note "EILEAN MÒR · OUTER HEBRIDES" in beat 2. That repeat is deliberate, because the brief asks for the note. If it looks redundant, pass `labels={false}` to HebridesMap.
- The UNSOLVED stamp's dropScale (1.3) is smaller than in Ep01–03 (2). That keeps the drop inside x ≤ 950, but the thud reads a little softer.
