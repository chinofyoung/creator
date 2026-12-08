# Task 3 report: Ep04 composition and scenes 1–6

**Status:** DONE_WITH_CONCERNS (minor; listed at the end). No kit files modified. `episodes/` and `public/` untouched. No git, no worktrees, no subagents.

## Files

Created, in `src/episodes/ep04/`:
- `timeline.ts` (138 lines): the Ep03 API (`timeline`, `beat`, `voEndFrame`, `sfxLocal`, `sfxLocalAll`, `voLocal`, `segLocal`, `segEndLocal`, `BeatProps`), plus `ramp(f, a, b)` (clamped 0..1) and `smooth(t)`. It imports `episodes/ep04-molasses-flood/timeline.json`. `dancePhase` was dropped.
- `Ep04.tsx` (96): the Ep03 pattern (SceneHost per beat, VO at `voStartFrame`, absolute-frame SFX, kit `Captions` with segments, kit `EndCard` unchanged, `SafeAreaGuide`).
  - Ambient beds: any sfx whose file is `…/wave.*` plays at **0.8** and `…/wind.*` at **0.2**, each in a `Sequence` capped at the end of the beat that contains it. All other SFX play at 0.6.
  - Per the timeline, `wave` is at f617 (beat 5, so it is capped at f813) and `wind` is at f1090, the first frame of **beat 8**, not beat 7. The volume and capping rule already covers it, so Task 4 has nothing to add for wind beyond its visuals.
  - Beats 7–11 use `placeholderBeat(n)`.
- `scenes/Beat01Hook.tsx` (58), `Beat02Tank.tsx` (62), `Beat03Paint.tsx` (64), `Beat04Burst.tsx` (116), `Beat05Wave.tsx` (120), `Beat06Crush.tsx` (74)
- `scenes/parts/Boston.tsx` (222):
  - `WinterSky`
  - `Harbor` (navy water band, wave ticks, two steamer silhouettes)
  - `FarSkyline` (navy2 rooftops with the Old North Church steeple)
  - `Flash` (paper white-out)
  - `SpeedStreaks`
  - `FloodSheet` (a `MolassesPool` spanning x0..x1)
  - `Gauge` (dial plus a counter plate)
  - `ClockFace`
- `scenes/parts/Placeholder.tsx` (20)

Modified:
- `src/Root.tsx`: the `Ep04` composition (1873 frames, 30 fps, 1080x1920).
- `package.json`: `"stills:ep04": "node scripts/render_beat_stills.mjs ep04"`.
- `scripts/render_beat_stills.mjs` needed no change. It is already generic: it finds `episodes/ep04-*` and composition `Ep04`.

Reuse follows the Ep03 precedent. The scenes import Ep01's `Backdrop` helpers (`enter`, `jolt`, `Layer`, `PushIn`, `SkyDefs`, `raysDeg`, `rng`) and Ep03's `parts/Town` `Cobbles`. No scene imports another scene. Every file is under 350 lines.

## VO_SEGMENTS (measured)

`ffmpeg -i public/ep04/vo/NN.wav -af silencedetect=noise=-35dB:d=0.18 -f null -`

| Beat | Segments (s) |
|---|---|
| 1 | [0,1.313] [1.584,3.44] [4.004,5.631] |
| 2 | [0,1.022] [1.315,2.19] [2.788,6.598] |
| 3 | [0,1.773] [1.977,4.672] |
| 4 | [0,1.157] [1.478,2.319] |
| 5 | [0,1.371] [1.654,3.42] [3.67,6.523] |
| 6 | [0,4.074] (no pause) |
| 7 | [0,1.699] [2.155,4.127] |
| 8 | [0,1.177] [1.439,3.576] [4.128,5.627] (the 4.811–5.026 pause inside "Rescue took days." is merged) |
| 9 | [0,1.874] [2.338,4.013] |
| 10 | [0,1.928] [2.428,5.946] |
| 11 | [0,1.059] [1.245,2.022] [2.396,3.662] [4.063,6.256] |

Each beat's segment count equals its caption phrase count. No clip has trailing silence of 0.18 s or more. Line 7's extra 0.6 s hold is in the timeline, not the wav.

## Scenes (beat-local frames, cued from the timeline helpers)

1. **Hook** (184 f)
   - A brick and paper sunburst rotates behind the title. The kit `TitleCard` "BOSTON, 1919: A WAVE OF..." / "MOLASSES" slams at the slam sfx (f2), with a jolt.
   - Below: three brick tenements on cobbles.
   - A `MolassesWave` rolls in from the left: x 40→360, scale 1.0→1.14, progress 0.35→1. It rears up (height +0.14) on "A wave of molasses." (seg 2), curling over the tenements. A flood sheet trails behind it.
   - No people.
2. **Tank** (204 f)
   - The "JAN 15, 1919 · NORTH END" stamp lands on the stamp sfx (f12).
   - The riveted tank (scale 1.45) towers on the left over the harbor-side street. Behind it: navy harbor, steamers, the Old North steeple skyline, the elevated railway with a stopped car, and tenements.
   - On "A giant steel tank…" (seg 2 + 6) the gauge springs up on a feed pipe. Its needle sweeps and the counter rolls 0 → **2,300,000 GAL** over seg 2 +14..+76, landing during "two million gallons".
3. **Paint** (147 f)
   - Close on the tank wall (scale 2.6, filling the frame). Drips grow (leak 0.45→1 over f0–40).
   - A pinned paper notice "LEAKS?" (brick Oswald) pops on at f10.
   - On "the company painted it brown" (seg 1 + 4 = f63) `paint` sweeps 0→1 over 66 f. The tank's roller rides the wet edge.
   - The notice is clipped to the right of the wet edge, so it is painted over letter by letter ("AKS?" at f100) and is gone by f129. The wall ends uniformly brown. No gag.
4. **Burst** (76 f)
   - A plain clock face reads twenty to one ("just after noon"). The camera creeps in on the seam (1.02→1.4) with a slight tremble while the rivets go (f4–40, on the rivets sfx).
   - To make the kit's small rivet pops read at phone size, the scene overlays a big mustard spark on each seam rivet as it pops. The overlay uses the same 17-rivet order and timing the tank uses. A thin crack also climbs the seam behind the pops.
   - On "it burst." (seg 1, f44) the seam splits (burst 0.55→1 over f42–56), a paper flash peaks at 0.95 on f45, a hard jolt fires, and the clock is gone after the flash.
   - The gush spreads at the foot.
5. **Wave** (202 f)
   - The wave roars left to right down an empty cobbled street under five-storey tenements:
     - x −380→330
     - scale 1.5→1.66
     - progress 0.3→1
     - a constant low camera rumble
     - speed streaks ahead of the toe
     - the street drowned behind it
   - Four small Bostonian runners (scale 0.42–0.45, paper halo for legibility) start far ahead at x 600–860 and run right at 5 px/f. I checked numerically: every runner stays **at least 534 px ahead of the toe** for as long as it is on screen, and all have left by f108.
   - A parked wagon (no horse) at x 470 is rolled onto its side and shoved along as the toe reaches it (about f60–90), after the runners are long gone.
   - A "~25 FT" measuring rod at x 160 tracks the crest height on "maybe twenty-five feet high,". It is hedged with "~" and is informational, not a stamp.
6. **Crush** (129 f)
   - One wide street, panned. The wave meets a wooden building. On the crash sfx (f12) the building racks and flattens (collapse 0→1 over f12–38). It is drawn over the wave, so it is seen being shoved over, then lies as planks under a molasses sheet.
   - The camera pans right (f34–72) to the elevated railway (scale 1.45). The middle column buckles and the girder kinks (bend 0→1 over f64–90, with a jolt). The stopped train car tilts with the deck.
   - The trestle is drawn in front of the wave, which lowers as it spends itself, so the bend stays readable. Molasses pools around the column bases.
   - No people.

## Tone check

- No person is ever in or touched by the wave. People appear only in beat 5, as far-off runners clearly escaping.
- The wave hits only the street, the wagon, buildings and the trestle. No gore.
- Beats 1–6 have no comic gags, stamps or SFX. The only stamp is the beat 2 date tag, and the only slam is the hook title (the playlist signature).
- Palette is ink only. Molasses is drawn with the Task 1 brick-plus-outline overprint. The flash is paper.

## Verification

- `npm run typecheck`: clean.
- `npm run stills:ep04` (sandbox off): all 11 beats plus the end card (beats 7–11 are placeholders). I viewed every beat 1–6 still. Extra frames viewed, all in `docs/screenshots/ep04-beatNN-fF.png`:

  | Moment | Frames |
  |---|---|
  | Hook wave | 1:20, 1:150 |
  | Stamp and gauge | 2:20, 2:130, 2:195 |
  | Drips, paint sweep, tag painted over | 3:30, 3:80, 3:100, 3:140 |
  | Rivet pops, flash, open burst | 4:12, 4:14, 4:24, 4:26, 4:36, 4:38, 4:45, 4:56, 4:72 |
  | Wave rushing start to end, runners, wagon | 5:0, 5:5, 5:30, 5:45, 5:60, 5:80, 5:100, 5:130, 5:150, 5:192 |
  | Building collapse, trestle bend | 6:20, 6:22, 6:30, 6:36, 6:40, 6:72, 6:90, 6:125 |

- Iteration passes, about five render-and-critique rounds:
  - The first layout left the art small and low, with half the frame empty sky. I rescaled every street scene (street at about y 1260–1300, tenements 1.2–1.36, wave 1.5+) and added the far skyline.
  - **Beat 2:** the railway sat in front of the tank's base. I moved it behind the tank.
  - **Beat 4:** the rivet pops were invisible on the busy painted wall. I added the spark-and-crack overlay and a tighter zoom.
  - **Beat 5:**
    - The wave entered too late. I moved its start x.
    - A runner overlapped the wagon at the moment of impact. That was a tone risk, so I fixed it with faster runners, the wagon moved left and an earlier hit, then checked numerically.
    - Runners blended into the brick facades. I added a paper halo and dropped the brick tint.
    - The ~25 FT label was off-frame. I fixed the rod at x 160.
    - The wave swallowed the frame at the end. I reduced its travel.
  - **Beat 6:** the wave hid the building collapse. The building is now drawn over the wave.
- **Safe area:** all type sits at y 154–1470 and x < 950. The gauge plate's right edge is about x 940 including its shadow; the stamp spans about x 75–875; the ~25 FT label spans about x 56–264. Only decorative art (tank flank, tenements, trestle, cobbles) enters the guide zones. Key art sits above the caption plate.
- **Regression:** I copied the originals to the scratchpad first, then ran `npm run stills:ep01 -- --only 1`, then ep02 and ep03.

  | Still | Before | After |
  |---|---|---|
  | `ep01-beat01.png` | `09e32b12240292614496b27a0a8853fe` | `09e32b12240292614496b27a0a8853fe` |
  | `ep02-beat01.png` | `0dee9de83f9d9dd5cf55f20f3827a5d6` | `0dee9de83f9d9dd5cf55f20f3827a5d6` |
  | `ep03-beat01.png` | `b4c6d986a65e513bcc16e648a6c44654` | `b4c6d986a65e513bcc16e648a6c44654` |

  **Note on Ep03:** the very first Ep03 re-render gave `909120ed…`. I re-rendered three more times and got `b4c6d986…` (the original) each time. A diff of the odd run against the original shows ±1 anti-aliasing differences only, on the edges of the silhouette-filtered gable roofs, at PSNR 86 dB. This is Chrome filter rasterization nondeterminism, not a code change. No Ep03 or kit file was touched, and `find src/kit -newer task-1-report.md` returns nothing. The file on disk now matches the original md5.

## Concerns

1. **Wave scale versus people.** In beat 5 the crest is about 650 px and the runners about 130 px, roughly 5× a person, so about 25–30 ft. It is consistent with "maybe twenty-five feet", but the tenements are drawn at poster scale.
2. **Runners leave early.** They are on screen only for about the first 1.5–3.5 s of beat 5, which is what keeps them safely far ahead. The beat's middle still (f101) shows no people.
3. **Rivet overlay.** The beat 4 overlay duplicates the tank's seam-rivet geometry in scene constants (wall −438/−58, bulge 22, step 24 at this screen size). If `MolassesTank`'s seam layout or `TANK_S` changes, the sparks will drift off the rivets.
4. **Beat 3 tag edge.** The "LEAKS?" notice is clipped on a straight line just right of the tank's slightly ragged wet edge. At phone size it reads as painted over.
5. **Beat 6 pan.** The pan reveals the far skyline through the gap where the wooden building stood. That is intentional, but the gap reads as a large flat navy2 block for a few frames.
6. **Renderer nondeterminism.** Ep03 beat 1 can occasionally differ by sub-pixel anti-aliasing between runs (see Regression). A one-off md5 mismatch there should be re-run before it is treated as a regression.
