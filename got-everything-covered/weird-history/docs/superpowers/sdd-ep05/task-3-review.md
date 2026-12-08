# Task 3 review: Ep05 composition and scenes 1-6

**Spec verdict: PASS**
**Quality verdict: PASS** (one Important fix recommended; it does not block the task)

Findings: 0 Critical, 1 Important, 6 Minor.

## What was checked

- Read the brief, the report and the full diff. Viewed all six beatNN.png stills plus beat02-f100, beat03-f156, beat03-f185, beat04-f131, beat05-f150 and beat06-f60.
- `timeline.json` was cross-checked against the code: 1708 frames (56.9 s), the beat SFX offsets, and the cue frames used in the scenes (`slam` 2, `creak` 102/148, `stamp` 12/127, `tiptoe` 25, `army` 6).
- No kit file appears in the diff (Root.tsx, package.json and ep05 only). The 4 byte-identical Ep01-04 stills are therefore credible.
- Typecheck was not re-run: `timeout` is missing on this machine and the implementer reports it clean.

## Spec compliance, scenes 1-6

- **Beat 1:** ribbon, giant "A BUCKET", sunburst and swinging bucket all match the table. The bucket reads as wood, with staves, iron bands and a rope handle. The two cities are told apart by colour and towers.
- **Beat 2:** split screen with Modena in mustard/navy and Bologna in brick/paper. The towers are correct (slender spire vs. plain brick, one leaning). The tag and the glare across the divider are present.
- **Beat 3:** night with moon, wall, well, two sneaking soldiers and the bucket carried off held high. The faces read at an effective scale of about 0.89.
- **Beat 4:** the "RETURN OUR BUCKET" scroll is lettered word by word and the mustard "NO." stamp slams on the `stamp` SFX. The mustard stamp is outlined, so it is legible on the paper scroll.
- **Beat 5:** many rows of marching Bologna soldiers with brick banners and a spear forest running to the horizon. The "~30,000?" tag is in. No gore.
- **Beat 6:** a small Modena line, with the bucket held up like a standard in the middle. Bologna's host is far off on the right.
- **Constraints:** palette is ink-only, Anton for titles and Oswald for tags. All type is inside the safe area (the stamps sit at y 280-330, city names end at about x 925). There is no "Why Does That Happen?" text, no GoAbroad reference and no host.
- **Weapons:** the spears are decorative or held upright. The battle itself is Task 4.

## Caption sync

- Each beat's `VO_SEGMENTS` count equals its caption phrase count.
- The `segLocal` cues land on the intended phrases:
  - beat 2 "could not stand" at f73
  - beat 4 demand at f43 and "no" at f101
  - beat 5 tag at f107
- Caption wording in the stills matches the script.

## SFX handling

- Absolute `atFrame` values are used correctly.
- `army` and `clash` are in a `Sequence` capped to the end of their beat.
- `cheer` is capped at 14 frames (the beat 7 end) with a 10-frame fade.
- `creak` and `tiptoe` end inside their beats.

## Findings

### Important

1. **Army bed is louder than the one-shots.**
   - `src/episodes/ep05/Ep05.tsx:66` sets `army: 0.7`, but `SFX_VOLUME` (line 61) is 0.6. The brief says ambient SFX play at *reduced* volume, and the army march plays under George's VO in beat 5.
   - Fix: `{ army: 0.3, clash: 0.3 }`, so `clash` stays "quieter" as the SFX table requires. Anything from 0.25 to 0.35 for the army is acceptable. Ep04's 0.8 for waves is a different clip and not a precedent here.

### Minor

1. **Indentation drift in Beat03Steal.**
   - `src/episodes/ep05/scenes/Beat03Steal.tsx:368` has `const leadPose` flush-left.
   - Lines 377-413 (the content inside the zoom `<g>`) are not indented one level.
   - Fix: run prettier or re-indent.
2. **Unused exports.**
   - `src/episodes/ep05/timeline.ts:1050` (`sfxLocalAll`) and `:1125` (`segEndLocal`) have no callers in ep05 yet, so they are dead code today.
   - They mirror the Ep04 API and Tasks 4-5 may use them. Keep them only if a later scene uses them, otherwise delete.
3. **Stale extra stills.**
   - `docs/screenshots/ep05-beat06-f8.png` and `-f60.png` (16:00) predate the final beat06.png (16:01). They still show the mustard ground and the dust haze, while the final scene uses khaki.
   - Re-render or delete them, since the report cites them as the verification frames.
4. **Beat 6 far host reads as red blocks.**
   - In `src/episodes/ep05/scenes/Beat06Few.tsx:639-641` the 2x `SpearForest` rows look like headless red rectangles with khaki dots.
   - It is acceptable as a distant host but is the weakest art in 1-6.
   - Option: draw the rows at 1.3x with more rows. The upper third of the frame is also empty sky (the implementer's concern 3).
5. **Beat 6 `PushIn` is frozen.**
   - `PushIn frame={0}` at `Beat06Few.tsx:629` is a static wrapper, since the zoom is done by the inner `<g>`.
   - Drop the wrapper, or pass `frame={f}`, to remove the misleading hack.
6. **Tiptoe SFX is shorter than the tiptoe.**
   - The `tiptoe` clip is 2 s from f25, so it ends at about f85. The soldiers keep tiptoeing until f112 (`ARRIVE`).
   - Optional: shorten `ARRIVE` to about 85, or accept the silent last second.

## The implementer's 5 concerns

None is Important.

1. **Bucket yank is an 8-frame hop.** It reads as a comic grab in the f151-f158 frames. Fine.
2. **Herald sleeve wedge.** It is a kit artifact, small, and visible only above the scroll. Cosmetic.
3. **Beat 6 empty sky.** See Minor 4. It is intentionally plain and acceptable.
4. **Beat 5 render cost.** About 90 soldiers per frame is fine for stills. Watch the full-render time in the final task. The beat is only 178 frames.
5. **No angry face; glum plus lightning is used.** The glum plus lightning glare sells the rivalry well in beat2-f100.
