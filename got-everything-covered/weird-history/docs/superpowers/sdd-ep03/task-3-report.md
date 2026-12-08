# Task 3 report: Ep 3 composition and scenes 1–6

Status: DONE_WITH_CONCERNS (minor; listed at the end). No kit files modified.

## What I built

- `src/episodes/ep03/timeline.ts`: same API as Ep 2 (`timeline`, `beat`, `voEndFrame`, `sfxLocal`, `voLocal`, `segLocal`, `segEndLocal`, `BeatProps`), plus:
  - `sfxLocalAll(n, name)`, for beat 5's two stamps.
  - `dancePhase(frame, offset, period)`, which computes `((frame + offset) / period) % 1`.
  - It imports `episodes/ep03-dancing-plague/timeline.json`. `VO_SEGMENTS` covers beats 1–11 (see below).
- `src/episodes/ep03/Ep03.tsx`: the Ep 2 pattern. It has a `SceneHost` per beat, VO `Audio` at `voStartFrame`, absolute-frame SFX, kit `Captions` with segments, the kit `EndCard`, and `SafeAreaGuide`.
  - Jig handling: any sfx whose file contains `jig` plays at volume 0.25, in a `Sequence` whose `durationInFrames = end of the containing beat - atFrame`, so it can never bleed into the next beat. The three jigs (f24, f203, f905) all end inside their beats anyway.
  - Other SFX play at 0.6, as in Ep 2.
  - Beats 7–11 use `placeholderBeat(n)`.
- `src/Root.tsx`: adds the `Ep03` composition (1942 frames, 30 fps, 1080x1920).
- `package.json`: adds `"stills:ep03": "node scripts/render_beat_stills.mjs ep03"`. `render_beat_stills.mjs` is already generic for any `epNN` (it finds `episodes/ep03-*` and composition `Ep03`), so it needed no change.
- Scenes, in `src/episodes/ep03/scenes/` (86–112 lines each): `Beat01Hook`, `Beat02Troffea`, `Beat03Days`, `Beat04Crowd`, `Beat05Doctors`, `Beat06Stage`.
- Parts, in `scenes/parts/`. No scene imports from another scene.
  - `Town.tsx`:
    - `SilDefs`: navy, navy2 and brick silhouette filters.
    - `Cobbles`: a perspective sett street.
    - `Skyline`: a row of `TimberHouse`s plus an optional `Cathedral`.
    - `DaySky`.
  - `Crowd.tsx`:
    - `crowdRow()`: a seeded perspective row, with a per-dancer random variant, tint, facing, loop offset (0–39 f), loop period (18–23 f) and a shuffled pop-in order.
    - `CrowdDancer`: a spring pop-in from the feet, then its own dance loop. Men and anyone under scale 0.5 use `dazed`, never `weary`.
  - `Placeholder.tsx`.
- Reused, following the Ep 2 precedent:
  - Ep 1's generic `Backdrop` helpers (`enter`, `jolt`, `PushIn`, `Layer`, `SkyDefs`, `Sun`, `raysDeg`, `rng`).
  - `Sweat` from `kit/figures/medieval.tsx`, imported only.

## Motion per scene (beat-local frames)

1. **Hook** (173 f)
   - A mustard/paper sunburst rotates, and the navy silhouette skyline rises in: five houses plus the cathedral's single north spire.
   - The kit `TitleCard` "A WHOLE TOWN COULDN'T STOP..." / "DANCING" slams in at the slam sfx (f2), with a jolt.
   - Six inked-black dancer silhouettes stand on a brick ground. The Troffea silhouette (kerchief) dances from f0. The other five join left to right, 4 f apart, from "a whole town started dancing" (seg 1).
   - Every dancer has its own offset and period.
2. **Troffea** (201 f)
   - The "1518 · STRASBOURG" kit Stamp lands at the stamp sfx (f12).
   - A mustard half-timbered house (scale 0.92) stands beside a khaki one. The navy2 cathedral silhouette sits in the gap, its spire reading clearly. Cobbles in front.
   - On "Frau Troffea" (seg 1 + 34 = f88) the door swings open over 14 f, and she appears in the doorway (`dazed`).
   - On "stepped outside…" (f110) she walks out with the `walk` loop, growing from scale 0.92 to 1.2 as she comes toward camera.
   - On "and began to dance" (seg 2, f154) she starts a stiff jig (24 f loop).
3. **Days** (182 f)
   - A sun/moon wheel turns behind the skyline: one full day per 41 f.
   - The sky snaps between paper (day) and navy with stars (night), with a short dusk so it is never left grey. The cobbles dim slightly at night.
   - The "DAY 1 / DAY 2 / DAY 3" kit Stamp re-thumps each sunrise. DAY 3 lands exactly on the stamp sfx (f82) and stays brick. Night stamps are mustard.
   - After DAY 3 the wheel eases to noon and holds. Troffea's loop slows from 20 to 26 f, and the phase stays continuous across the change.
   - On "And she didn't look like she was having fun" (seg 2) the camera pushes in 1.32x and lifts, so her `weary` face sits mid-frame and her feet stay above the captions.
   - From "She didn't rest" on, three big paper sweat drops flick off her head.
   - The sky wheel stays outside the push-in, so the sun never covers the tag.
4. **Crowd** (162 f)
   - The cathedral square fills row by row, nearest first:
     - Front row (4) from f6, 7 f apart.
     - Near row (7) on "dozens" (seg 1, f30).
     - Mid row (9) at f48.
     - Back row (12) on "By August" (f86).
     - Far row (16, scale 0.24) from f111.
   - Troffea (scale 0.98) stays front centre in a cleared gap.
   - "DOZENS" (navy kit Stamp) lands on "dozens".
   - "HUNDREDS?" (brick, question mark kept) slams at the stamp sfx (f97), with a jolt. An ink strike then draws through "DOZENS" over 5 f, drawn above that stamp and under HUNDREDS?.
5. **Doctors** (177 f)
   - A plaster study: a brick wainscot, plank floor, and a pointed window onto a mustard square where three small figures keep dancing past a navy2 cathedral silhouette.
   - Two physicians at scale 1.6:
     - Brick doctor: `readScroll` with spectacles.
     - Navy2 doctor: `scratchHead` (puzzled) until the first stamp, then `point` (stern), with a pleased 10 f hop on the second stamp.
   - "DIAGNOSIS: HOT BLOOD" (brick) lands at f80, on "hot blood". "CURE: MORE DANCING" (navy) lands at f142, on "More dancing". Each has a jolt.
6. **Stage** (196 f)
   - The bunting stage (scale 1.3) springs up from below at f4, with Troffea and a mustard man dancing on the deck.
   - The drum, fife and bagpipe musicians pop on one by one on "hired musicians" (seg 1). They play on their phase loops.
   - On "and paid strong men" (seg 2 + 10) the held trio rises into the foreground: two StrongMen holding a weary brick-tint woman under the arms, toes dangling. It uses the Task 1 call pattern, with the dancer drawn last.
   - Behind: a navy2 skyline with the spire, and a faint mustard sunburst.

## VO_SEGMENTS (measured)

Command: `ffmpeg -i public/ep03/vo/NN.wav -af silencedetect=noise=-35dB:d=0.18 -f null -` for 01–11.

| Beat | Segments (s) |
|---|---|
| 1 | [0,1.314] [1.6,3.76] [4.11,5.238] |
| 2 | [0,1.442] [1.789,4.697] [5.14,6.489] |
| 3 | [0,1.617] [1.946,2.867] [3.418,5.84] |
| 4 | [0,0.766] [1.001,2.32] [2.86,3.579] [3.85,5.174] |
| 5 | [0,3.33] [3.89,4.351] [4.838,5.675] |
| 6 | [0,1.909] [2.158,3.146] [3.391,6.315] |
| 7 | [0,1.242] |
| 8 | [0,1.566] [1.895,4.078] [4.609,5.754] |
| 9 | [0,0.94] [1.237,3.0] |
| 10 | [0,0.947] [1.488,3.03] [3.508,4.009] [4.337,4.801] [5.318,7.433] |
| 11 | [0,1.489] [1.841,3.242] [3.873,4.773] [4.963,6.23] |

- Every beat's segment count equals its caption phrase count under the kit `endsPhrase`.
- **Beat 5:** the voice has 4 runs, but the caption has only 3 phrases, because a colon is not a phrase end. So the first two runs ("Local doctors made a diagnosis:" + "hot blood.") are merged into [0, 3.33]. The weight spread still starts "HOT" at about 2.5 s, against George's 2.567 s.
- **Beat 8:** the trailing silence after 5.754 s is dropped.
- **Quotes:** a crop of the beat 5 caption at f100 reads `“HOT BLOOD.”`, with curly quotes attached to the words, on its own chunk.

## Verification

- `npm run typecheck`: passes (exit 0, no output).
- `npm run stills:ep03` renders all 11 beats plus the end card (beats 7–11 are placeholders).
- Extra frames rendered with `--at` and viewed:

  | Moment | Frames |
  |---|---|
  | Hook before the others join | 1:30 |
  | Door opening, Troffea in the doorway, stepping out, dancing | 2:95, 2:100 (middle), 2:110, 2:125, 2:170 |
  | Night with the moon, the day counter, DAY 3, push-in on the weary face | 3:30, 3:40, 3:91 (middle), 3:120, 3:150 |
  | Crowd filling | 4:20, 4:60, 4:100 (HUNDREDS? lands), 4:150 |
  | Each doctor stamp | 5:85, 5:100, 5:150, 5:170 |
  | Stage thump, band, held trio | 6:30, 6:80, 6:98 (middle), 6:180 |

- **Passes.** I did 2–3 render and critique passes per scene. The fixes:
  - **Beat 1:** the title and skyline are raised so the dancer heads sit on the brick ground, not on the navy roofs. Dancers enlarged. The spire is kept below the title.
  - **Beat 2:** the right house moved over so the cathedral silhouette shows in the gap. Troffea only appears once the door panel has swung clear.
  - **Beat 3:**
    - The night sky read grey (the dusk blend was too long), so it is now a short dusk with stars.
    - The push-in had hidden her body under the captions, so I added a lift.
    - The sun drifted into the DAY tag under the zoom, so the sky wheel now sits outside the push-in.
    - The sweat drops were detached from her head, so I re-anchored them.
  - **Beat 4:** Troffea enlarged so she isn't lost in the crowd. The stamps were separated so both words read.
  - **Beat 5:** the doctors were enlarged (1.3 to 1.6) and moved closer. The window is smaller and higher, clear of the stamps.
  - **Beat 6:** the stage and band were enlarged and raised, and the trio enlarged.
- **Safe area:**
  - All type sits between y 154 and the caption plate, at x<950. The stamps' right edges are at x 840 or less.
  - Only decorative sunburst, sky, houses, crowd edges and cobbles bleed into the guide zones.
  - Key art stays above the caption plate (about y 1360); only feet touch it in beats 1 and 4.
- **Palette:** ink colours only. The navy night and dim overlays are navy at partial opacity over the ink colours.
- **Regression (md5, before vs after):**

  | Still | Before | After |
  |---|---|---|
  | `ep01-beat01.png` | `09e32b12240292614496b27a0a8853fe` | `09e32b12240292614496b27a0a8853fe` |
  | `ep02-beat01.png` | `0dee9de83f9d9dd5cf55f20f3827a5d6` | `0dee9de83f9d9dd5cf55f20f3827a5d6` |

  Both are identical. Commands: `npm run stills:ep01 -- --only 1` and `npm run stills:ep02 -- --only 1`. The originals were copied to the scratchpad first.

## Files

Created:
- `src/episodes/ep03/Ep03.tsx`, `timeline.ts`
- `src/episodes/ep03/scenes/Beat01Hook.tsx`, `Beat02Troffea.tsx`, `Beat03Days.tsx`, `Beat04Crowd.tsx`, `Beat05Doctors.tsx`, `Beat06Stage.tsx`
- `src/episodes/ep03/scenes/parts/Town.tsx`, `Crowd.tsx`, `Placeholder.tsx`

Modified:
- `src/Root.tsx`
- `package.json`

Not touched: `src/kit/**`, `episodes/`, `public/`, the Ep 1 and Ep 2 sources, and `scripts/render_beat_stills.mjs`.

Stills are in `docs/screenshots/`:
- `ep03-beat01.png` … `ep03-beat11.png`, `ep03-endcard.png`
- `ep03-beat01-f30`, `ep03-beat02-f95/f110/f125/f170`, `ep03-beat03-f30/f40/f120/f150`, `ep03-beat04-f20/f60/f100/f150`, `ep03-beat05-f85/f100/f150/f170`, `ep03-beat06-f30/f80/f180` (all `.png`)

## Concerns

- **Beat 4 timing:** the final timeline puts beat 4's stamp sfx at f97, which is "By August", not on the word "hundreds" (about f125). I synced the "HUNDREDS?" slam to the sound, so it lands about 1 s before George says the word. If preferred, it could move to `segLocal(4,3) + 8`, but then the stamp sound would play early with nothing landing.
- **Beat 1 silhouettes:** the beat 1 skyline is a flat navy silhouette (by design), so the houses read as gabled blocks without timber detail. The dancers are black on brick, and only raised arms cross into the navy.
- **Beat 6 framing:** beat 6 leaves the top third as sunburst sky, and it has no tag, because the brief gives none. Task 4 could use that space if wanted.
- **Beat 2 expression:** Troffea uses `dazed` (wide eyes) while stepping out in beat 2, which reads as bewildered. From beat 3 on she is `weary`.
