# Task 3 report: Ep05 composition and scenes 1–6

**Status:** DONE_WITH_CONCERNS (minor; listed at the end). No kit files modified. `episodes/` and `public/` untouched (Ep06 folders not touched). No git, no worktrees, no subagents.

## Files

Created in `src/episodes/ep05/`:
- `timeline.ts` (133 lines): the Ep04 API (`timeline`, `beat`, `voEndFrame`, `sfxLocal`, `sfxLocalAll`, `voLocal`, `segLocal`, `segEndLocal`, `ramp`, `smooth`, `BeatProps`), importing `episodes/ep05-war-of-the-bucket/timeline.json`, with the measured `VO_SEGMENTS`.
- `Ep05.tsx` (115): the Ep04 pattern (SceneHost per beat, VO at `voStartFrame`, absolute-frame SFX, kit `Captions` with segments, kit `EndCard` unchanged, `SafeAreaGuide`).
  - Ambient beds: `…/army.*` plays at **0.7** and `…/clash.*` at **0.5**, each in a `Sequence` capped at the end of the beat that contains it (army f688 → cap f860; clash f950 → cap f1071).
  - **Cheer cap and fade (beat 7):** any `…/cheer.*` plays at 0.6 in a `Sequence` capped at the end of its beat (f1057 → f1071, 14 frames), with a linear fade to 0 over the last 10 frames (`volume = 0.6 * clamp((len - f) / 10)`). Task 4 does not need to touch the audio layer.
  - All other SFX play at 0.6. Beats 7–11 use `placeholderBeat(n)`.
- `scenes/Beat01Hook.tsx` (65), `Beat02Rivals.tsx` (84), `Beat03Steal.tsx` (111), `Beat04Demand.tsx` (72), `Beat05Army.tsx` (92), `Beat06Few.tsx` (70)
- `scenes/parts/Italy.tsx` (194): `Plain`, `Hills`, `NightSky` (moon, twinkling stars), `SpearForest` (far army as spear/banner rows, scrollable, Bologna or Modena flags), `CityName`, `CreakTicks`, `Swoosh`, `DustHaze`.
- `scenes/parts/Rivals.tsx` (114): `Divider` (zig-zag split seam), `GlareBeams` (two lightning glares meeting in a spark), `InkedStamp` (stamp thump like the kit Stamp, but outlined letters and optional paper plate, so mustard/brick reads on paper or a split background).
- `scenes/parts/Placeholder.tsx` (19)

Modified:
- `src/Root.tsx`: `Ep05` composition (1708 frames, 30 fps, 1080x1920).
- `package.json`: `"stills:ep05"` and the chore `"render:ep04": "remotion render src/index.ts Ep04 out/ep04-molasses-flood.mp4 --codec=h264"`.

Reuse follows precedent: Ep01 `Backdrop` helpers (`enter`, `jolt`, `Layer`, `PushIn`, `SkyDefs`, `raysDeg`, `rng`), Ep03 `Town` (`Cobbles`, `DaySky`). No scene imports another scene. Every file is under 200 lines.

## VO_SEGMENTS (measured)

`ffmpeg -i public/ep05/vo/NN.wav -af silencedetect=noise=-35dB:d=0.18 -f null -`

| Beat | Segments (s) |
|---|---|
| 1 | [0,1.517] [1.85,3.984] [4.558,5.663] |
| 2 | [0,2.067] [2.424,4.488] |
| 3 | [0,0.603] [0.94,3.516] [3.939,6.602] |
| 4 | [0,1.054] [1.378,2.997] [3.572,4.826] |
| 5 | [0,2.888] [3.432,5.725] |
| 6 | [0,2.218] (no pause) |
| 7 | [0,1.362] [1.859,2.888] [3.423,4.391] |
| 8 | [0,2.91] [3.167,4.647] |
| 9 | [0,1.998] [2.489,4.674] |
| 10 | [0,1.289] [1.838,3.474] [3.776,5.34] |
| 11 | [0,1.878] (no pause) |

Each beat's segment count equals its caption phrase count (the chunker breaks on `…` too). No trailing silence ≥0.18 s.

## Scenes (beat-local frames)

1. **Hook** (185 f): navy2/paper sunburst; kit `TitleCard` "TWO CITIES WENT TO WAR OVER..." / "A BUCKET" slams on the slam sfx (f2) with a jolt. Ghirlandina at left, Two Towers at right on a khaki plain. A wooden bucket (scale 1.25) hangs on a long rope from above the frame and swings as a pendulum (±~5°). On the creak (f102) the swing kicks up (amplitude 0.2 → 0.52, decaying) with creak ticks at the rope; on "Over a bucket." (f146) the bucket pops 10% and settles.
2. **Rivals** (141 f): jagged split screen sliding in from both sides. Left: Modena, navy sky with mustard halftone glow, Ghirlandina, mustard ground, "MODENA" in mustard. Right: Bologna, paper sky with brick halftone, Two Towers, brick ground, "BOLOGNA" in brick. A soldier of each city (scale 0.95, glum glare, city banner) faces the divider. "1325 · NORTHERN ITALY" stamps (inked brick on a paper plate) on the stamp sfx (f12). On "And they could not stand each other." (f73) they edge in, tremble, and mustard/brick lightning glares meet in a spinning spark at the seam.
3. **Steal** (205 f): night: navy sky, stars, mustard moon; Bologna's brick wall with an open gate under a navy wash; navy cobbles; the town well. Scene zoomed 1.14 so the soldiers read at ~0.89 effective (base 0.78, sneaky faces). Two Modenese soldiers tiptoe in on the tiptoe sfx (f25 → arrive f112), freeze mid-tiptoe at the well. On the creak (f148) the bucket is yanked off the hook (8-frame arc with a swoosh) to over the lead's head (carryBucket); the empty hook swings with creak ticks; they sneak back left, the bucket held high.
4. **Demand** (151 f): big Bologna herald (scale 2.5) springs up over a pale brick sunburst; his scroll letters itself RETURN / OUR / BUCKET word by word on "Bologna demanded it back." (f43/56/69). A Modenese soldier (1.1, proud) pops up at left on "Modena said no." (f101). Mustard "NO." (inked, size 200, −14°) thumps across the scroll on the stamp sfx (f127) with a jolt; the herald's face drops to glum.
5. **Army** (178 f): seven rows of marching Bologna soldiers (scale 0.2–0.6, every 4th with a brick-cross banner, varied faces) scroll left to right with parallax, over three bands of `SpearForest` running to the horizon and off both edges, with dust haze and the Two Towers far behind. The ground thumps. "~30,000?" stamps (inked brick, paper plate) on "Some say thirty thousand men." (f107).
6. **Few** (73 f): four nervous Modena soldiers (0.74, zoomed 1.26 → 1.12 so effective ~0.83–0.93) on a khaki plain under the Ghirlandina, knees trembling; the middle one holds the bucket aloft like a standard, the left one a Modena banner. Bologna's host fills the right horizon (spear forest at 2×).

Tone: no weapons used in 1–6; the army only marches. Palette is ink only.

## Verification

- `npm run typecheck`: clean.
- `npm run stills:ep05` (sandbox off): all 11 beats + end card (7–11 are placeholders). Viewed every beat 1–6 still plus extra frames (all in `docs/screenshots/ep05-beatNN-fF.png`):
  - Hook swing / creak kick / pop: 1:60, 1:112, 1:150
  - Split-screen stamp and glare: 2:20, 2:100
  - Tiptoe sneak, waiting, bucket unhooked, getaway: 3:60, 3:135, 3:151, 3:152, 3:156, 3:158, 3:185
  - Demand lettering, NO. stamp: 4:75, 4:131, 4:145
  - Army marching, tag: 5:30, 5:150
  - Small nervous line: 6:8, 6:60
- Iteration rounds (3):
  - Beat 2: banners crossed the divider when the soldiers leaned in. Lean reduced (46 → 16 px), soldiers moved outward, glares at eye level. BOLOGNA nudged clear of x 950.
  - Beat 3: the night wash also dimmed the moon (wash now only over the wall band); the figures were small (static 1.14 zoom); the bucket flight arced over the well roof and the lead stood too far away (lead stops at the drum edge, flight 8 f with a low arc); the waiting soldiers now hold a frozen tiptoe instead of a stand pose.
  - Beat 4: herald enlarged 2.15 → 2.5 to fill the frame; the kit Stamp in mustard was low-contrast on the paper scroll, so it's an outlined `InkedStamp`, bigger; the Modena soldier enlarged and banner dropped (it hid behind the scroll).
  - Beat 5: horizon raised and an extra far row plus dust haze added, so less empty sky.
  - Beat 6: dust haze removed (read as a green blob), host enlarged, camera tightened, ground changed from mustard to khaki so the mustard tabards separate.
- **Safe area:** all type sits at y ≥ 154, ≤ 1470 and x < 950 (stamps at y 280/330, city names at y ~560 spanning x ~110–905, scroll text inside the scroll). Only decorative art enters the guide zones.
- **Regression:** originals copied to the scratchpad first, then `npm run stills:epNN -- --only 1` for ep01–ep04. All byte-identical on the first run:

  | Still | Before | After |
  |---|---|---|
  | ep01-beat01.png | 09e32b12240292614496b27a0a8853fe | same |
  | ep02-beat01.png | 0dee9de83f9d9dd5cf55f20f3827a5d6 | same |
  | ep03-beat01.png | b4c6d986a65e513bcc16e648a6c44654 | same |
  | ep04-beat01.png | 2bbc19733cf57d60bc93efccb06369a4 | same |

  `find src/kit -newer task-1-report.md` returns nothing.

## Concerns

1. **Bucket "yank" in beat 3:** the tiptoe/stand poses can't reach, so the lead stands at the drum edge and the bucket hops 8 frames from the hook to overhead with a swoosh. It reads as a comic grab at speed, not a hand on the rope.
2. **Herald pose artifact:** the kit herald's back sleeve shows as a small brick wedge above the scroll's top roller (also visible on the cast sheet). Visible at scale 2.5; harmless.
3. **Beat 6 sky:** the upper third is plain paper sky. That's intentional emptiness, but it's the plainest frame of 1–6.
4. **Beat 5 cost:** about 90 soldiers plus the spear forest per frame; stills render fine, but the full render of beat 5 will be slower than other beats.
5. **Glare expression:** the soldier kit has no "angry" face. Beat 2 uses `glum` plus the lightning glares to sell the hostility.

## Fix round 1

Applied from `task-3-review.md`:
1. **Ambient levels (Important):** `AMBIENT_VOLUME` in `Ep05.tsx` is now `{ army: 0.35, clash: 0.35 }`. Both beds stay capped at the end of their beats. The cheer cap and fade is unchanged.
2. **Cleanup:** removed the unused `sfxLocalAll` and `segEndLocal` from `timeline.ts`. Fixed the indentation drift in `Beat03Steal.tsx`: the `leadPose` line and the children of the zoom `<g>` are re-indented. This was whitespace only.
3. **Stale stills:** deleted `docs/screenshots/ep05-beat06-f8.png` and `ep05-beat06-f60.png`. Nothing else was removed.
4. **Beat 6 camera:** a one-line change, `PushIn frame={0}` → `frame={f}`. It now pushes 1 → 1.06 over the beat, under the existing inner 1.26 → 1.12 ease. The net is a gentle drift rather than a frozen camera.

Root.tsx, package.json, the kit, episodes/ and public/ were not touched. No git.

Verification: `npm run typecheck` is clean. I re-rendered `ep05-beat05.png` and `ep05-beat06.png` and viewed both. They are visually unchanged, and both read at phone size.
