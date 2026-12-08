# Task 4 report: LF02 composition, cold open, title, Chapter 1

Status: DONE_WITH_CONCERNS (all checks pass; the concerns are minor and listed at the end).

## Files
New, in `src/longform/lf02/`:
- `LF02.tsx`: the composition, copied from LF01.
  - Picture, music, SFX and VO layers, as in LF01.
  - Per-file music levels plus a whole-mix trim (see Audio below).
- `timeline.ts`: LF01's file with the LF02 paths. It has `wordAt`, `voAt`, `segById`, `VO_SPANS` and `TOTAL_FRAMES`.
- `words.json`: built by the new `scripts/build_lf02_words.mjs` (62 beats).
- `Placeholder.tsx`: the LF01 placeholder.
- `beats.ts`: spreads COLD, CH1, CH2, CH3 and CH4.
- `chapters/cold.ts` and `chapters/ch1.ts`: filled in.
- `chapters/ch2.ts`, `ch3.ts` and `ch4.ts`: empty maps. To add a chapter, fill in its file. `beats.ts` needs no edit.
- `scenes/ColdPaper.tsx`: C.1, C.2 and C.6.
- `scenes/ColdMoon.tsx`: C.3, C.4 and C.5.
- `scenes/Ch1Street.tsx`: 1.1 and 1.2.
- `scenes/Ch1Sun.tsx`: 1.3, 1.4, 1.4a and 1.5.
- `scenes/Ch1Herschel.tsx`: 1.6, 1.7, 1.8, 1.8a and 1.9.
- `parts/stage.tsx`: a copy of LF01's (Stage, camAt, lerpF, pop, ramp).
- `parts/nightParts.tsx`:
  - Cobbles, Stars, NightSky and Vignette.
  - WorldOverlay: an HTML layer that moves with the camera, so the kit DocStamp stays pinned to the page while the camera pulls back.
  - SixCentPaper: covers Reader1835's own "THE SUN" paper in the 1833 shot.
  - FlyingSheet.
- `parts/globe.tsx`: an orthographic globe with rough lon/lat continents, plus `project` and `GlobePin`.
- `parts/route.tsx`: DottedRoute and alongRoute, copied from LF01.
- `parts/shop.tsx`: Day's print shop.

Scenes run 105–248 lines, and no scene imports another scene.

Other files:
- New: `scripts/render_lf02_stills.mjs`.
  - Renders the 15%, 50% and 85% frames to `docs/screenshots/lf02-beats/<ID>-{a,b,c}.png`.
  - Accepts a chapter filter (`C 1`), `--only`, `--mid` and `--at ID:frame`.
- Edited: `src/longform/LongformRoot.tsx`. It now registers `LF02`, with its duration from `TOTAL_FRAMES` (14560).

## Audio level check
- Render: `out/lf02-audio-check.wav`, measured with ebur128.
- Music levels: Task 2's placeholder music.json values are overridden in LF02.tsx (`MUSIC_LEVEL`).
  - bed-parlour 0.42 and bed-wonder 0.22. These two files differ a lot in their own loudness (−20.2 and −14.4 LUFS), so each gets its own level.
  - Both sit about 11.7 dB under the VO, which is the same gap as LF01. LF01's bed-wry was −15.8 LUFS at 0.12 against a −22.5 LUFS VO.
  - sting-short 1.0.
  - The beds lift away from VO, as in LF01: BED_LIFT 1.9, DUCK_PAD 20, DUCK_RAMP 18.
- Raw mix at those levels: **−16.0 LUFS integrated**, LRA 2.7 LU, true peak +0.2 dBTP.
  - That is right on the edge of the window, so `MIX_GAIN = 0.89` (−1.0 dB) is applied to the VO, music and SFX alike. It keeps every ratio.
- **Result: −17.1 LUFS integrated, true peak −0.9 dBTP.**
  - I measured this by applying the same linear gain to the check wav with ffmpeg, not by rendering again. It is equivalent because Remotion's volume is a linear gain.
- Windows on the raw render: the Ch 1 card (music lift plus sting) is −18.5 LUFS; the first VO stretch is −16.0.

## Visual review
- Contact sheets (rows = beats; columns = 15%, 50% and 85% frames):
  - `docs/screenshots/lf02-sheet-cold.png` (C.1–C.6 and T)
  - `docs/screenshots/lf02-sheet-ch1a.png` (ch1 card and 1.1–1.4a)
  - `docs/screenshots/lf02-sheet-ch1b.png` (1.5–1.9)
- Every beat has camera drift of at least 4%, or a pan, plus layered motion.
- I made one fix round after viewing the sheets:
  - C.3: the forest panel was reframed.
  - C.5: the readers now all face right, because left-facing readers showed a mirrored "NUS EHT".
  - 1.1: the Tag fades before the push, so it no longer sits on the top hat.
  - 1.3: the collage was re-laid out so no strips overlap.
  - 1.4: the Sun office moved so Day no longer covers its sign.
  - 1.5: the layout changed. The HERALD masthead was clipped at the frame corner.
  - 1.7: the Tag fades before the final push, so it no longer covers the telescope frame.
  - 1.8: a NightSky layer was covering the edge of the portrait.
  - 1.8a and 1.9: the camera now stays inside the world.
- There are no labels mid-typing at 50%. The Tags enter early, and the 1.4a slogan settles by frame 41.

## Fact and visual notes
- 1.5: the circulation line stops at x 0.66 (mid-1835), before the chart prop's August-1835 jump.
- 1.5's rivals are "TRANSCRIPT" and "THE HERALD", both penny papers of 1834–35, drawn with the HeraldMasthead prop.
- The 1833 masthead in 1.2 reads "NEW-YORK, 1833 · PRICE ONE CENT". I didn't add a September 3 date because it isn't in FACTS.md.
- The 1.1 merchant's paper is "MERCANTILE ADVERTISER", a real six-cent paper of the time.
- The 1.3 headline strips are invented, period-style, and clearly illustrative.
- The 1.8 calendar months (June–September 1835) are illustrative.
- The SunPage / SunMasthead prop appears in C.1, C.2, C.6, 1.2, 1.3, 1.4a and 1.8a/1.9 (the unread copy on Herschel's pile).

## Verification
- `npx tsc --noEmit`: passes.
- CastSheetEp07 md5 = eabab0e2ea7bec53eb5cae466968ff42 (**matches**).
- LF01Thumb md5 = f93e0a92f36430d161c23eae13d71176 (**matches**).

## Known weaknesses
1. In 1.7, Herschel is small on the observing stage (about 130 px at the end of the push), because he is drawn to the true scale of the 20-ft reflector. The telescope dominates the shot.
2. The C.1 cobbles are stylised ovals, a bit "egg-crate".
3. Herschel is shown in 1.8, 1.8a and 1.9 holding his own small eyepiece (the "observe" pose). The figure has no plain standing pose.
4. 1.4: the "subscriber" waiting at his door holds a Reader1835 Sun, because the figure always has one. It is small and reads as a lowered paper.
5. C.2: the "life" sparkles on the Moon are subtle.
6. 1.5 has some empty navy at its 15% frame, before the rivals and Day arrive.
7. The −17.1 LUFS figure comes from a scaled measurement, not a second render. It is linear-exact, but a quick re-check in the final mix (Task 8) is cheap.
8. The raw true peak was +0.2 dBTP (now −0.9 with the trim). The final loudnorm pass should still limit it.
