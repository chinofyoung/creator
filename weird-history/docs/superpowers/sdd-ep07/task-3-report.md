# Task 3 report: Ep07 composition and scenes 1–6

**Status:** DONE_WITH_CONCERNS (minor, listed at the end).

Scope: no kit files and no Ep06 files touched; nothing in `episodes/` or `public/` changed. No git, no worktrees, no subagents.

## Files

Created in `src/episodes/ep07/`:
- `timeline.ts` (138): the Ep06 API (`timeline`, `beat`, `voEndFrame`, `sfxLocal`, `voLocal`, `segLocal`, `ramp`, `smooth`, `BeatProps`, `Sfx.volume?`) plus `segEndLocal` (as Ep04). Imports `episodes/ep07-london-beer-flood/timeline.json`; holds the measured `VO_SEGMENTS`.
- `Ep07.tsx` (151): Ep06 pattern (SceneHost per beat, VO at `voStartFrame`, SFX at absolute frames, kit `Captions` with segments, kit `EndCard` unchanged, `SafeAreaGuide`). Audio rules:
  - `SFX_VOLUME = 0.6`; `AMBIENT_VOLUME = { rush: 0.8, wind: 0.25 }`; a per-entry `volume` in timeline.json wins (`s.volume ?? …`), so beat 8 wind plays at its own 0.25.
  - `LOOPED = ["wind"]`: wind.wav (4 s) loops in a Sequence capped at the end of the beat it starts in (beat 8, 184 f ≈ 6.1 s), 6-frame fade-in, 20-frame fade-out.
  - `SPILL = { rush: { under: 0.5, len: 120 } }`: rush (4.0 s from 718) plays at 0.8 to the end of beat 5, ducks to 0.5× over 8 frames at the beat-6 boundary, then fades linearly to silence at the clip end (838, i.e. beat 6 local 44). `wall` (809) lands on top of it.
  - `CAPPED` (cap at beat end + 10-frame fade) is wired but empty: no other clip overruns (slam, stamp, creak, hoop, burst, wall, gavel, ding all end inside their beat). Kept for Task 4 retimes.
  - Beat 7 has no SFX in the timeline and none are added.
  - Beats 7–11 use `placeholderBeat(n)`.
- `scenes/Beat01Hook.tsx` (65), `Beat02Brewery.tsx` (71), `Beat03Hoop.tsx` (54), `Beat04Burst.tsx` (74), `Beat05Wave.tsx` (81), `Beat06Houses.tsx` (93).
- `scenes/parts/London.tsx` (236): `LondonSky`, `FarRooftops` (navy2 rooftops + St Giles spire), `Smoke`, `PorterSheet` (wraps kit `BeerPool`), `YardWall` (brick yard wall with coping; `crack`, `open` with a ragged edge), `FlyingBricks`, `VatHouse` (sooty brick interior, arched windows, plank floor), `MeasureRod` ("15 FT?"), `StrainTicks`.
- `scenes/parts/Placeholder.tsx` (23).

Modified:
- `src/Root.tsx`: imports and `<Composition id="Ep07" …>` (1708 frames, 30 fps, 1080x1920) after Ep06.
- `package.json`: `"stills:ep07": "node scripts/render_beat_stills.mjs ep07"`.

Reuse (cross-episode `parts/` imports, as precedent): Ep01 `Backdrop` (`enter`, `jolt`, `Layer`, `PushIn`, `SkyDefs`, `raysDeg`, `rng`), Ep03 `Cobbles`, `ImpactTicks`, Ep04 `Flash`, `ClockFace`, `SpeedStreaks`, Ep05 `InkedStamp`. Kit: `TitleCard`, `Sunburst`, Ep07 figures (`BeerWave`, `VatRow`, `Vat`, `BreweryFacade`, `GeorgianHouse`, `PubFront`, `Londoner`), `WAVE_CREST`, and `ParentScale` (read-only use, so zoomed street groups keep correct outline widths). No scene imports another scene; every file is under 250 lines.

## VO_SEGMENTS (measured)

`ffmpeg -i public/ep07/vo/NN.wav -af silencedetect=noise=-35dB:d=0.18 -f null -`, plus a `d=0.08` pass for trailing silence.

| Beat | Segments (s) | Notes |
|---|---|---|
| 1 | [0,1.364] [1.592,3.31] [3.799,4.615] | |
| 2 | [0,1.381] [1.699,5.65] | |
| 3 | [0,1.003] [1.253,3.942] | |
| 4 | [0,1.333] [1.559,2.35] [2.777,5.052] | "it" (1.559–1.659) and a 0.19 s gap before "burst" merged into segment 2. Trailing silence 5.052–5.280. |
| 5 | [0,1.141] [1.357,3.049] [3.268,5.581] | |
| 6 | [0,1.704] [1.922,3.869] | |
| 7 | [0,1.924] | single phrase |
| 8 | [0,3.118] [3.674,5.925] | |
| 9 | [0,2.431] [2.99,4.281] | |
| 10 | [0,3.008] | single phrase |
| 11 | [0,0.555] [0.755,2.854] [3.501,5.959] | |

Each beat's segment count equals its caption phrase count (kit chunker breaks after , . ? !).

## Scenes (beat-local frames)

1. **Hook** (154 f): mustard/paper sunburst; kit `TitleCard` "LONDON, 1814: A FLOOD OF..." / "BEER" (y 300) slams on the slam sfx (f2) with a jolt. Below, a terrace of five Georgian houses on cobbles, and a `BeerWave` (dark porter, paper foam crest) rolling in from the left and curling over the rooftops; it rears on "With beer." No people.
2. **Brewery** (176 f): stamp "OCT 17, 1814 · ST GILES" (brick, plate) on f12. Street front: overcast sky, far rooftops and spire, smoking chimney, `BreweryFacade` "HORSE SHOE BREWERY" (1.32). On "giant wooden vats…" (f51) the front lifts away upward (cutaway) to reveal the vat house: four towering vats (1.18, cropped at the edges) on the gantry, with tiny workers (0.3 on the gantry, 0.4–0.42 on the floor: one strolling, one writing).
3. **Hoop** (125 f): close on one vat (1.9) with neighbours cropped. Creak (f9): strain ticks and a faint tremble. Hoop (f60): the top hoop slides down over f58–72, clank ticks and a small jolt at f72. Worker (1.05, face visible) stands, shrugs (f78–102), then writes in his pocket book.
4. **Burst** (165 f): clock (top right) sweeps 2:00→3:00 on "About an hour later". Camera starts at 1.5× on the hoopless vat; staves bow and spurt from f16, it explodes on the burst sfx (f56) with a white flash and jolt; camera pulls back; on "And it smashed open…" (f83) the middle vat pops at f88 and the right one at f102, each with a smaller flash and jolt. No people.
5. **Wave** (174 f): empty cobbled lane (street group magnified 1.45×) beside the brewery's tall yard wall, houses on the far side. "A wave of beer": the foam crest rears above the wall; "maybe fifteen feet high" (f41): measuring rod and "15 FT?" label tracking the crest, fading before the burst; a crack climbs the wall from f58. On the rush sfx (f98) the wall bursts (ragged stub, flying bricks, jolt) and the wave surges left to right down the lane with speed streaks, porter pooling behind it. No people.
6. **Houses** (123 f): street magnified 1.2×. Wave enters from the left; on the wall sfx (f15) house 1 folds (f13–41) and house 2 (f24–52), with jolts; porter pools on the rubble. The camera pans right to the "TAVISTOCK ARMS" (1.35); on "and crashed through the wall of a pub" the wave hits its side wall (f62), the breach opens over f60–92 with porter pouring through, and the wave lowers as it spends itself. No people.

Tone: no person is ever in or near a wave; people appear only in beats 2–3 inside the brewery before the burst. Beats 4–6 have no comic SFX or gags.

## Verification

- `npx tsc --noEmit`: clean.
- Stills (sandbox off), all viewed, saved as `docs/screenshots/ep07-beatNN[-fF].png`: beat mids 1–6 plus 1:20, 2:30 (facade), 2:120, 3:30, 3:90, 3:110, 4:40 (bowing), 4:70 (burst), 4:95 (chain flash), 4:130, 5:20, 5:30, 5:70 (rod), 5:110 (wall burst), 5:140, 6:30 (houses folding), 6:60, 6:80, 6:110 (breach).
- Iterations:
  1. Beats 2/3: workers' feet were hidden under the caption plate; floor raised to 1300 in beat 3, beat 2 workers moved onto the floor line beside the vat feet.
  2. Beat 5: the scene sat low with a huge empty sky and the wave barely cleared the wall. Street group now magnified 1.45× about the ground line, wall lowered, wave builds faster and taller before the burst.
  3. Beat 6: same magnification (1.2×); camera end moved so the breached side wall sits at x≈190 and the wave remnant is visible beside it; cobbles moved out of the zoom group to avoid tile seams mid-frame.
  4. Beat 4: final framing tightened (z 1.08→1.14, centre lowered).
- Safe area (all type): title card (kit geometry, ribbon top ≈170, x ≤ 950); date stamp ≈ x 70–885, y ≈ 215–385; "15 FT?" label ≈ x 564–784, top ≥ ~500; "HORSE SHOE BREWERY" sign x ≈ 230–715; "TAVISTOCK ARMS" fascia text x ≈ 515–865 at y ≈ 1060. Nothing at y<154, y>1498 or x>950.
- Audio: a WAV of frames 600–1200 rendered without errors (`--codec=wav`, scratchpad). I did not listen to it; the rush spill and wind loop are verified by code only.
- **Regression:** copied the reference PNGs to the scratchpad, ran `node scripts/render_beat_stills.mjs epNN --only 1` for Ep01–06, copied the results to the scratchpad and restored the references.

  | Still | Reference | Re-render |
  |---|---|---|
  | ep01-beat01 | 09e32b12… | same |
  | ep02-beat01 | 0dee9de8… | same |
  | ep03-beat01 | b4c6d986… | same |
  | ep04-beat01 | 2bbc1973… | **same** (the known AA difference did not reproduce this time) |
  | ep05-beat01 | 1b9f2a92… | same |
  | ep06-beat01 | 8ee2f5c6… | 1st render f572bc59…, **2nd render same** |

  The first Ep06 render differed while another agent was writing Ep06 beat files (Beat07–11 mtimes 16:58–17:03); the re-render matched. `docs/screenshots/epNN-beat01.png` references are unchanged.
- No PNGs in the project root.

## Concerns

1. **Upper sky in beats 5 and 6** (y ≈ 154–450) is plain halftone sky. It is acceptable and matches Ep04's street beats, but a reviewer may want more there.
2. **Beat 6 cobble tiles** repeat every 1080 px (Ep04 precedent); a faint seam passes through mid-frame during the pan and sits at x ≈ 960 at the end.
3. **Beat 5 wall stub** is drawn in front of the wave after the burst, so the wave's back slope is cut by the ragged edge. This reads as the wave pouring out through the gap; drawing it the other way round would hide the break.
4. **Audio not listened to.** Rush at 0.8 → 0.4 under beat 6, wind at 0.25 looping, based on the code and the Ep04 levels.
5. Beat 4's burst debris (kit `Vat` at burst 1) is dense by the end of the beat; the chain reaction reads, but the last ~30 frames are busy.

## Fix round 1

Review: `docs/superpowers/sdd-ep07/task-3-review.md`. Only `src/episodes/ep07/` edited.

- **Important (fixed): the beat 4 backdrop ran out on the left.** `parts/London.tsx` `VatHouse` now takes optional `x0` / `x1` / `top` props, defaulting to -700 / 1800 / -800. The brick wall, its halftone, the courses, the floor (extended 400 px below the frame) and the planks (81 instead of 29) all span that width. Windows repeat every 355 px across it, so the original three at 120 / 475 / 830 sit exactly where they were, and beats 2 and 3 frame the same as before. Re-rendered and viewed beat 4 at f16, f40 and f56 plus `ep07-beat04.png`: the close-up no longer exposes the cream strip on the left.
- **Minor, one-line fixes applied:**
  - `Ep07.tsx`: added a comment naming where `SPILL.rush.len = 120` comes from (rush.wav is 4.000 s per ffprobe; update it if the clip is regenerated). `CAPPED` stays as an empty hook for Task 4.
  - `Beat05Wave.tsx`: `ROD_X` 470 → 330 (screen x ≈ 478). The rod now stands against the wall with its "15 FT?" label in open sky beside the wave crest, not on a rooftop. Checked in `ep07-beat05-f70.png`; label x ≈ 368–588, y ≈ 495, safe.
  - Re-indented the `ParentScale.Provider` / zoom-group children in `Beat05Wave.tsx` and `Beat06Houses.tsx`.
- **Minor, not applied (not one-line fixes):** beat 6 breach interior and wave-remnant artifact (finding 2), beat 5–6 upper sky (finding 4), beat 4 end debris density (finding 5).
- `npx tsc --noEmit` is clean. Also re-rendered `ep07-beat02-f120.png` and `ep07-beat03-f60.png` after the VatHouse change; I did not view them.
