# Task 3 report: Ep02 composition, beats 1-6, placeholders 7-11

Status: DONE_WITH_CONCERNS (minor; see the end).

## Files

Created:
- `src/episodes/ep02/Ep02.tsx`: the composition (scenes, end card, VO, SFX, beds, captions, guides). Same structure as Ep01.
- `src/episodes/ep02/timeline.ts`: the typed `episodes/ep02-roanoke/timeline.json` (1974 frames), cue helpers, measured VO segments, caption chunks, SFX lengths.
- `src/episodes/ep02/scenes/`:
  - `Beat01Hook.tsx`
  - `Beat02Roanoke.tsx`
  - `Beat03VirginiaDare.tsx`
  - `Beat04Armada.tsx`
  - `Beat05Deserted.tsx`
  - `Beat06Croatoan.tsx` (also exports `POST_PRINT`, the post print's geometry)
- `src/episodes/ep02/scenes/parts/`:
  - `DeskBase.tsx`: `DeskBase`, `FOLDER` and `CASE_LABEL` ("CASE NO. 1587-08 · ROANOKE")
  - `Placeholder.tsx`: `makePlaceholder(n, text)`
- `src/kit/deskProps.tsx` (new kit file): `FountainPen`, `rotPt` and `printPoint`. These are exact copies of the Ep01 `parts/DeskBase.tsx` helpers, lifted into the kit so Ep02 and Ep03 don't import from ep01. Ep01 is untouched and keeps its own copies.

Changed:
- `src/kit/index.ts`: one appended line, `export * from "./deskProps";`. There is no name clash, because Ep01 imports its own copies by path.
- `src/Root.tsx`: registers `<Composition id="Ep02">`. It is `ep02Timeline.totalFrames` (1974) frames at 30 fps, 1080x1920, with `defaultProps {guides:false}`.
- `package.json`: adds `"stills:ep02": "node scripts/render_beat_stills.mjs ep02"`.
  - The script was already generic. It finds `episodes/ep02-*` and maps `ep02` to composition `Ep02`, so it needed no change.

No other kit file was edited, and nothing in `src/episodes/ep01/` was touched. Every file is under 80 lines. No scene imports another scene; scenes import only the kit, `../timeline` and `./parts/*`.

## Interfaces for Task 4

**Mounting beats**
- `SCENES` in `Ep02.tsx` maps a beat number to a `React.FC<BeatProps>`, where `BeatProps = { beatFrame, durationInFrames }`.
- Beats 7–11 are currently `makePlaceholder(7, ...)` through `makePlaceholder(11, ...)`. To build one, create `scenes/Beat07NoCross.tsx` (and so on), import it, and swap it in.

**Scene shell**
- The shell is the same as in Ep01: `<DeskStage frame={f} duration={d} lamp seed [push drift] [flicker]>`, then `<DeskBase />`, then the props.
- `DeskStage` gives every beat its push-in and drift.
- Use `{...SLOW_CAMERA}` for the quiet close (beat 11), and for beat 10 if you want it, as in Ep01.
- Beat 6 uses `push={0.045}` to close in on the word.
- Keep type inside the camera within x ≤ 915 and 190 ≤ y ≤ 1330 in scene coordinates.

**Folder**
- `FOLDER = { x:46, y:330, w:990, h:1240, rot:-1.2, tabX:40, tabW:640 }` is the same geometry as Ep01.
- Pass its geometry to the kit `Folder` for beat 11's close.

**Geometry**
- `printPoint(printGeom, fx, fy)` now comes from the kit barrel.
- Beat 7's red string can run to the post print with `printPoint(POST_PRINT, CARVED_POST_WORD.x + CARVED_POST_WORD.w/2, CARVED_POST_WORD.y)`. Copy the `POST_PRINT` constant rather than importing the scene file, to keep "no scene imports a scene".
- Beat 8's map can use `OUTER_BANKS_POINTS`. Give the map print an image area at least 600 px wide and pass `routeColor={RED}`.

**Cue helpers** (`timeline.ts`)
- These are the same as Ep01: `sfxLocal`, `sfxLocalAll`, `voLocal`, `voEndFrame`, `chunkLocal(n, i)` and `sectionEnd`.
- The beat-local cues for 7–11 are:

| Beat | Cues (beat-local frame) |
|---|---|
| 7 | typewriter 0, stamp 153 ("no cross"), pin 164 |
| 8 | paper 0, pin 36, paper 70 |
| 9 | paper 0, typewriter 78 |
| 10 | paper 0, stamp 81, paper 100, stamp 145, paper 152, stamp 198 |
| 11 | dig 3, pin 73, folder 135, stamp 159 ("colony") |

**Captions**
- `VO_SEGMENTS` was measured with silencedetect (-35 dB, 0.15 s) on `public/ep02/vo/*.wav`.
- `CAPTION_CHUNKS` covers all 11 beats, and the chunks are validated against the script captions at load. Each beat has one red keyword:
  - Beats 1–6: GONE, ROANOKE ISLAND, VIRGINIA DARE, THREE YEARS, NO BODIES, CROATOAN
  - Beats 7–11 (already chunked and timed): NO CROSS, NEARBY ISLAND, NEVER CAME BACK, CROATOAN PEOPLE, NO ONE KNOWS
- Beat 9's last segment ends at 3.672 s, because the clip's tail is silent.

**Audio**
- `VoiceTrack`, `SfxTrack` (with `SFX_LEN` from ffprobe, including ep02 wind 132, carve 42, storm 90 and dig 44 frames) and `AmbientTrack` are wired straight from timeline.json's `ambient` array. That array holds roomtone at 0.18 over 0–1974, wind at 0.25 in beats 1, 5, 6 and 8, and storm at 0.4 in beat 9.
- Each bed is looped within its range with 10-frame edge fades, via the kit's "extend" volume-curve behaviour.
- No one-shot overruns its beat; the carve clip ends at 967+42 = 1009, before 1017. `SfxTrack` would cap and fade any that did.
- The endsting goes to `EndCard` (local frame 6, volume 0.7) and is left out of `SfxTrack`.

**End card**
- The kit `EndCard` is used unchanged, with `durationInFrames` passed.

## What the beats do

1. **Hook (Ep01 hook layout, slow camera).**
   - The typed line "STILL UNSOLVED · CASE 02" runs from the typewriter cue at frame 3.
   - The stencil title "THE COLONY / THAT VANISHED" (110/140 px) lands its first line on the stamp at 19, on "fifteen ninety".
   - The EmptyPalisade print slides in with a paper clip at 58.
   - The UNSOLVED stamp hits at 139, on "Everyone was gone".
   - The report sheet under the print is pre-typed "FOUND DESERTED .... AUG 1590 / ~115 SETTLERS ..... NEVER FOUND".
2. **Roanoke.**
   - The tab types "CASE NO. 1587-08 · ROANOKE" from frame 3.
   - The OuterBanksMap print (image area 828 px wide, so the tags read at 32 px or more; Roanoke highlighted) slides in and is pinned at 44.
   - The red marker circles Roanoke Island on "Roanoke Island".
   - A slip drops in and is pinned, and types "~115 SETTLERS" on the second typewriter cue (105), on "about 115".
3. **Virginia Dare.**
   - A ruled record card slides in at 3. It is pre-titled "BIRTH RECORD · ROANOKE".
   - On "Virginia Dare" the typewriter cue (35) types "VIRGINIA DARE · B. AUG 1587" and "GRANDDAUGHTER OF J. WHITE".
   - A large CradleQuill print (image area about 728 px wide) slides in with a clip at 74. At that size it reads as a cradle, not a chair. There is no portrait.
4. **Armada.**
   - The ShipDeparting print slides in at 3.
   - The ArmadaHorizon print slides in over it at 69, on "But war with Spain". Its label types "1588 · SPANISH ARMADA" on the typewriter cue (87).
   - A calendar slip (typed "1587 – 1590 / 3 YEARS", slate header with ring holes) drops in and is pinned at 126, on "three years".
5. **Deserted.**
   - The DismantledClearing print, labelled "EXHIBIT A · THE SETTLEMENT", slides in and is pinned at 2.
   - A checklist card under it is pre-titled "SITE CHECK · AUG 1590".
   - It types "BODIES: NONE" at 114, on "No bodies", and "STRUGGLE: NONE" at 138, on "No sign of a fight".
6. **Croatoan.**
   - The CarvedPost close-up print, labelled "EXHIBIT B · THE POST", slides in at 0. The post stays bare through "Carved into a post was a single word".
   - On the carve cue (88; the "Croatoan" VO segment starts at frame 90) the word is cut letter by letter, with whole letters landing through the scrape. The reveal is `progressAt(f, carve, 34)`, so the final N is whole at frame 120 (at f119 its last stroke is still cutting).
   - The lamp leans in slightly after the word completes, and the camera pushes 4.5%.

**Respectful portrayal.** No Native people are depicted in beats 1–6. "CROATOAN" appears only as the carved word and as the map's island tag.

## Verification

- **Typecheck.** `npx tsc --noEmit` reports 0 errors outside `src/longform`.
- **Stills.** `node scripts/render_beat_stills.mjs ep02` (= `npm run stills:ep02`) ran with the sandbox disabled. It rendered the beat 1–6 midpoints plus these extra frames:
  - b1: f20, 40, 100, 150, 178
  - b2: f20, 70, 110, 140, 187
  - b3: f20, 60, 100, 160
  - b4: f20, 90, 125, 140, 165
  - b5: f20, 125, 160, 184
  - b6: f30, 88, 94, 100, 105, 110, 119, 122, 125, 137
- **Re-renders.** After the layout fixes I re-rendered beats 1, 3 and 5 (midpoint and late frames), beat 2 f140, and the beat 6 carve frames. All PNGs are in `docs/screenshots/` as `ep02-beatNN[-fF].png`, and none are in the project root.
- **Safe area.** I viewed the frames above with guides on. Settled type stays inside y 154–1498 and x ≤ 950 in every beat:
  - The beat 1 title's right edge is about 885 settled. With the kit's 1.07x left-origin drop, it peaks at about 942.
  - Beat 2's tab, the map tags and the slip sit at about x 130–640.
  - The Armada label ends at about x 765.
  - The carved word spans about x 170–895.
  - Caption pills end at or before x 940 and above y 1490. Two-line pills such as "A MAN RETURNED / TO HIS COLONY" and "KEPT HIM AWAY / FOR THREE YEARS." fit.
- **Fixes from the review pass:**
  - The beat 1 "THAT VANISHED" line went from 150 to 140 px. At 150 it settled at about 930, which would have crossed 950 during the drop.
  - In beat 3, the cradle print was moved left. It had run off the folder's right edge.
  - In beat 5, the print was shortened and the checklist card moved down. The print had covered the card's title.
  - In beat 2, the marker circle was nudged off the ROANOKE tag.
- **Carve sync.** At f88 the post is bare; this is the carve cue. At f94 "C" is cutting. At f100 the letters read "CR" plus a half-cut O. At f105 it reads "CROA". At f119 the N is on its last stroke. At f122 and f137 the full "CROATOAN" is visible, and at f119 and f122 the CROATOAN caption is still on screen.
  - The first renders used a 45-frame span (completing at about 130). In those, the CROATOAN caption had cleared at 123 before the word finished.
  - I tightened the span to 34, so the word completes at frame 120, while the caption is still up and inside the 42-frame scrape. The full word then holds for about 18 frames to the cut.
- **Not done.** I did not render the MP4 or listen to the mix. The audio wiring is the Ep01 pattern; it passed the typecheck, and the clip lengths were checked with ffprobe.

## Concerns

1. **Mid-cut letters.** While a letter is mid-cut (about 2 frames per letter), CarvedPost briefly shows a partial glyph; a half O reads as a "7" in the f100 still. In motion this reads as carving, and every rest frame shows whole letters. This is the Task 1 design.
2. **Beat 6 hold.** The beat ends 8 frames after the VO, because of the timeline's 0.5 s hold. The complete word therefore holds only about 18 frames, the last ~15 of them without a caption. If the reveal needs more air, the lever is a longer hold for beat 6 in timeline.json, which is an audio-task change.
3. **Beat 2 lower folder.** The lower folder (about y 1150–1330) is empty until the slip drops at frame 95, about 3 s in.
4. **Beat 6 lower folder.** Below the post print, the folder is plain. That is deliberate, to keep focus on the word, but it could take a small prop in polish.
5. **Silent typing.** The calendar slip's text is pre-printed, and the beat 1 report sheet is pre-typed, because those beats have no typewriter cue for them, as in Ep01.
6. **Kit addition.** `src/kit/deskProps.tsx` is new, and `src/kit/index.ts` gained one export line. Both are generic, but they are kit changes; see Files.
