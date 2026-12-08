# Task 4 report: Ep04 scenes 7–11, plus the beat 5 wagon fix

**Status:** DONE_WITH_CONCERNS (minor; listed at the end). No kit files modified. `episodes/` and `public/` untouched. No git, no worktrees, no subagents.

## Files

Created, in `src/episodes/ep04/scenes/`:
- `Beat07Toll.tsx` (73)
- `Beat08Rescue.tsx` (89)
- `Beat09Court.tsx` (84)
- `Beat10Rules.tsx` (105)
- `Beat11Sweet.tsx` (101)
- `parts/Winter.tsx` (169): `DuskSky`, `FrostEdges`, `Thermometer`, `DayCounter`
- `parts/Court.tsx` (83): `CourtWall`, `Easel`, `BombPoster`
- `parts/Drafting.tsx` (165): `OfficeWall`, `DraftingTable`, `SHEET`/`SIG`, `sigPoint`, `Signature`, `WritingHand`, `PanelLabel`, `SturdyTank`

Modified:
- `Ep04.tsx`: imports and maps beats 7–11 to the new scenes. The placeholder import is gone.
- `Beat05Wave.tsx`: the wagon fix (see below).

Deleted:
- `scenes/parts/Placeholder.tsx`. Before deleting it I grepped `src` for `Placeholder` and `placeholderBeat`. The only hits were inside the file itself.

Every file is under 350 lines, and no scene imports another scene. Reuse follows the Task 3 precedent:
- From Ep01 `Backdrop`: `Layer`, `PushIn`, `SkyDefs`, `SkyBands`, `jolt`, `rng`, `W`, `H`.
- From Ep03 `Town`: `Cobbles`.
- From Ep04 `parts/Boston`: `WinterSky`, `FarSkyline`.
- From the kit: `Stamp`, `Gentleman`, `Rescuer`, `Bostonian`, `Courtroom`, `MolassesPool`, and `MolassesDefs`/`MolassesPlate` (imported, not changed).

## Scenes (beat-local frames, cued from the timeline helpers)

**7. Toll** (148 f; no SFX)
- The same street as beats 5 and 6, empty and still: winter sky, far skyline, tenements.
- A `MolassesPool` covers the street. Its surface is at street −24, just over the stoops, so it comes up to the doorsteps.
- The overturned wagon sits half sunk in the pool. No people.
- A paper wash at 0.16 flattens the contrast.
- The scene rises out of dark over f0–22. The only motion is the default slow `PushIn` and the glints drifting on the pool at `phase f/600`.
- A plain paper card, in Oswald and not stamped:
  - "21 LIVES LOST" fades in over f8–40.
  - "~150 INJURED" sits under a thin rule and fades in on segment 2 ("About a hundred and fifty…").
  - The card fades out over the last 30 frames.
  - The card stacks the two parts on two lines; the "·" from the brief is replaced by a short rule.

**8. Rescue** (175 f)
- A cold dusk (navy sky, the tenements dimmed by navy).
- `FrostEdges` (jagged paper ice plus crystals) grows inward as the cold sets in.
- A °F `Thermometer` column sinks from 46° to 33°, just above the marked 32 / FREEZING line, through "In the winter cold, the molasses turned thick as glue."
- Three rescuers wade knee-deep:
  - a sailor at the back
  - a firefighter with a lantern and a faint mustard glow
  - a sailor in front hauling a rope that runs off the right edge
- Each rescuer gets a pool band in front of him at knee height. The rope-hauler's band is 24 local units higher, because his braced boot sits higher.
- Motion is slow, to read as thick as glue: wading phase `f/64`, a slow drift.
- The `DayCounter` ("DAY n") fades in at f14. On "Rescue took days." its number rolls 1→2→3→4, at segment 2 +2, +16 and +30.
- No gags.

**9. Court** (127 f; gavel at f64, stamp at f79)
- Courtroom wall with a wainscot, judge's bench and judge (scale 1.35), an easel with the "BOMB?" poster (a black bomb with a flickering fuse spark).
- The company man is the dealer `Gentleman` in navy2, with the cast sheet's point pose and smug expression.
- Camera:
  - It opens slightly close (1.1×) on the man and the poster.
  - It pulls back to the full room over f44–61.
  - On the gavel (f64), the judge's gavel strikes (`gavel` 0→1 over f57–64), with a small jolt. The poster then drops off the easel (f65–77), revealing the tank `Blueprint` behind it.
  - The camera pushes in on the blueprint (1.32×, f68–77). On the stamp sfx (f79) the kit Blueprint's UNSAFE stamp slams (`stampProgress` over f78–83), with a jolt.
- The man drops to a neutral stand once the gavel moves.

**10. Rules** (185 f; stamp at f130)
- **Wide, f0–69:** the engineer is the dealer `Gentleman` in brick, with spectacles, in the point pose at scale 1.9. He has a pen at his fingertip at a drafting table (khaki A-frame, the plan pinned on, T-square, lamp), in an office with a window.
- **Hard cut at "Now engineers must sign off…" (f70):** close on the plan sheet.
  - The top is a navy2 drawing field with a grid, the header "STORAGE TANK · STRUCTURAL PLAN" and faint dashed construction guides.
  - Below it is a pasted paper approval panel.
  - A brick-sleeved hand with a fountain pen comes in from the lower right (f70–80). It signs a cursive signature over f80–118; the nib follows `sigPoint` and an underline flourish closes it. The hand withdraws before the stamp.
  - The kit `Stamp` "CERTIFIED ENGINEER" (brick on paper) lands on f130 with a jolt.
  - Then `SturdyTank` is drawn on in paper line over f136–179: footing, a doubled thick wall, roof, four heavy stiffening rings, rivet seams, then dimension lines.
  - The new tank is deliberately squat, wider than tall like the real one.

**11. Sweet** (206 f)
- The same North End street in summer: a mustard sky with a brick halftone top and paper dot bands, a low pale sun, a brick far skyline with the steeple, tenements, cobbles, and a mustard multiply wash for warmth.
- Four Bostonians stroll slowly (0.5–0.8 px/f), two each way, sorted by depth.
- From just before "on hot summer days…" (fully in by "the North End still smelled sweet"), seven gentle wavy smell lines rise from the cobbles on a 96-frame cycle. Each is a brick line on a paper halo, fading in and out.
- Slow push-in. No text, no gag.

## Beat 5 wagon fix (Task 3 review)

**Cause:** the tip was keyed to the computed toe, `240 + 190·smooth(progress)` local. That toe is the wave path's last point (k[13]), a sliver only a few px high. The wave's body at wagon-bed height is about 150–200 local units further back, so the wagon tipped while the visible wave was still about 165 px short of it.

**Fix:** contact is now measured from the path's near-ground body front (k[12]: 166 → 226 → 282 over progress 0 / 0.5 / 1), interpolated the same way `MolassesWave` interpolates it. `hit = bodyFront − (WAGON_X − 150·WAGON_S)`.

Numerically, `hit` is 0 through f100, contact is at about f103, and the tip is 0.05 at f105, 0.52 at f115 and 1.0 by f128.

I re-rendered 5:100, 5:106, 5:110 and 5:115:
- At f100 the body is touching the wagon's rear and the wagon is level.
- At f106 the tip has just begun.
- At f115 the wagon is half over.

Contact now comes first. The runners are untouched, still gone by about f108 and far ahead of the toe.

## Tone check

- Beat 7 is still and plain: no people, no stamp, no slam, no SFX, slow fades.
- People appear only as rescuers wading in the still pool (beat 8), in the courtroom (beat 9), as the engineer (beat 10) and as strollers (beat 11). Nobody is in or touched by a wave, and there is no gore.
- The only stamps are the courtroom UNSAFE (beat 9) and the CERTIFIED ENGINEER (beat 10), each on its own sfx.
- Rescuers are straining or stern. Beat 11 is warm and quiet.
- Ink palette only. Molasses uses the kit pool and plate.

## Verification

- `npm run typecheck`: clean, both after the build and after the final iteration.
- `npm run stills:ep04` (sandbox off) rendered all 11 beats plus the end card, plus extra frames, all in `docs/screenshots/ep04-beatNN-fF.png`:

  | Moment | Frames |
  |---|---|
  | Toll card fade in and out | 7:20, 7:30, 7:130 |
  | Wading rescuers, thermometer, day counter (DAY 1 / 3) | 8:40, 8:87 (mid), 8:150 |
  | BOMB? poster | 9:20, 9:30 |
  | Gavel fall and poster drop | 9:63 (mid), 9:66, 9:72 |
  | UNSAFE stamp | 9:90 |
  | Engineer at the table | 10:40 |
  | Signing | 10:92 (mid), 10:100 |
  | CERTIFIED stamp | 10:134 |
  | Tank drawing on | 10:160, 10:180, 10:182 |
  | Summer street and smell lines | 11:60, 11:103 (mid), 11:150, 11:200 |
  | Wagon fix | 5:100, 5:106, 5:110, 5:115 |

- Iteration (3 render rounds):
  - **Beat 7:** the card text overflowed. I resized it (92 px, 700-wide card) and moved the card up into the sky (centre y 340).
  - **Beat 8:**
    - I enlarged the rescuers (0.92 / 1.2 / 1.5).
    - A deep single pool had glints everywhere, so each wader now has a band over a plain molasses plate.
    - The rope-hauler's boot and coil poked out, so his band is deeper and his surface is raised.
    - I added the lantern glow.
  - **Beat 9:** everything was crammed in the lower half with an empty wall above. I rescaled the bench, the man and the poster, added the push-in so UNSAFE reads, and eased the opening zoom so less of the judge is cropped.
  - **Beat 10:** the signature sat behind the caption plate, so I moved the sheet up (panel bottom at 1320). I enlarged the engineer, moved the window, made the tank squatter and added the construction guides.
  - **Beat 11:** the Ep01 `Sun` read as a horseshoe on the mustard sky, so I replaced it with a pale disc. I also made the smell lines bolder and spread out and enlarged the strollers.
- **Safe area:** all type is at y 190–1330 and x < 950:

  | Item | x | y |
  |---|---|---|
  | Toll card | 125–825 | 190–490 |
  | Thermometer | 90–270 | 230–800 |
  | Day counter | 500–900 | 240–480 |
  | BOMB? text | ≤ 880 | — |
  | UNSAFE at push-in | ≤ 890 | — |
  | Blueprint title block at push-in | about 870 | — |
  | Beat 10 header | 125–880 | text top about 200 |
  | CERTIFIED stamp | 198–812 | — |
  | Signature panel | — | ≤ 1320 |

  Only art (frost, tenements, rope, sleeve, cobbles) enters the guide zones.
- **Regression:** `find src/kit src/episodes/ep01 src/episodes/ep02 src/episodes/ep03 episodes public -newer task-3-report.md -type f` returns nothing. No kit or other-episode file was touched, so the Ep01–03 stills cannot have changed and no md5 run was needed. No PNGs are in the project root.

## Concerns

1. **Beat 7 card wording.** It reads "21 LIVES LOST" over "~150 INJURED", with a short rule in place of the "·". The words and numbers are exactly as briefed; only the layout is stacked, for phone legibility.
2. **Beat 8 thermometer.** It starts at 46°F and settles at 33°F. That matches the record: the day was unusually mild, then it got cold. It is a visual, not a claimed reading.
3. **Beat 9 opening.** At 1.1× the judge's head sits in the top guide band for the first ~1.5 s. It is art, not type, and he is fully visible after the pull-back.
4. **Beat 10 signing hand** is scene art drawn in `parts/Drafting.tsx` (a brick sleeve to match the engineer), not the Gentleman's own arm. The wide-to-close-up hard cut at f70 hides the difference.
5. **Beat 10 wide pen.** The pen is a short stroke placed at the dealer point-pose fingertip (local [139, −200]). If `Gentleman`'s point pose ever changes, it will drift.
6. **Beat 11 smell lines** are thin-ish at the smallest phone sizes. They read at full size and in 50% crops. Making them bolder risked looking like "stink lines", which would read as a joke.
