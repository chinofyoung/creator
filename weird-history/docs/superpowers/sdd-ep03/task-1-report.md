# Task 1 report: Ep03 medieval figures, props and cast sheet

**Status:** DONE_WITH_CONCERNS (the concerns are minor and listed at the end)

## Files

New, all in `src/kit/figures/` unless a path is given:
- `medieval.tsx` (263 lines): shared Ep3 helpers. These are `ik`, `HoseLeg` and `shoePath` (shoes in any colour), `MedFace` (8 expressions plus sweat drops), `HeadShape`, `Neck`, and the headwear: `CoifBack`/`CoifFront`, `Kerchief`, `SoftCap`, `HairSides`, `ScholarCap` and `FeatherCap`.
- `Dancer.tsx` (474 lines)
- `StrongMan.tsx` (104 lines)
- `Doctor.tsx` (147 lines)
- `Musician.tsx` (143 lines)
- `MedievalTown.tsx` (248 lines): `TimberHouse`, `Stage` and `HillChapel`. It also re-exports `Cathedral`.
- `Cathedral.tsx` (166 lines): split out to keep `MedievalTown.tsx` short.
- `src/CastSheetEp03.tsx` (129 lines)

Modified:
- `src/Root.tsx`: added `<Still id="CastSheetEp03" .../>`.
- `package.json`: added `still:cast03`, exactly as the brief gives it.

I did not touch any existing kit file. `shared.tsx`, `human.tsx`, `palette.ts` and `Halftone.tsx` are unchanged, and the new files only import from them.

## Exported API (for later tasks)

All of these are SVG `<g>` components. `x,y` is the foot or base centre. The parent svg needs `<HalftoneDefs/>`. They use only the `ink` palette, `OUTLINE_W`-based outlines (`strokeFor`/`offFor`), halftone and the misregistration offset.

```tsx
// Dancer.tsx
<Dancer x y scale? facing?: "left"|"right"
  variant?: "troffea"|"woman"|"man"            // default "woman"
  tint?: "khaki"|"brick"|"navy2"|"mustard"     // crowd colour; Troffea always navy with a brick kerchief and paper apron
  pose?: "dance"|"armsUp"|"held"|"walk"|"sit"|"stand"
  phase?: number                               // 0..1, drives "dance" and "walk"; use (frame / 20) % 1
  expression?: "neutral"|"weary"|"dazed"|"relieved"
  shoes?: "red"                                // brick shoes
  step?: boolean                               // "sit" only: draw the stone step (default true)
/>
export const DANCER_ARMPIT: Pt   // [44, -200]; the grip point on a "held" dancer
// Scale 1 is about 300 px to the head top (about 330 px with an arm raised).
// The dance cycle: phase 0 = hop on the right foot, left knee hiked, right arm high, left hand on hip;
// .25 = knees-out bounce, arms out; .5 = the mirror step; .75 = the bounce.

// StrongMan.tsx
<StrongMan x y scale? facing? pose?: "stand"|"hold" />
export const STRONGMAN_GRIP: Pt  // [116, -200]; his front hand in "hold", scale 1, facing right
export const HELD_SPACING        // 160; dancer-to-strongman foot distance at scale 1
// The held trio. Use the same scale and ground for all three, and draw the Dancer LAST:
<StrongMan x={cx - HELD_SPACING * s} y={gy} scale={s} facing="right" pose="hold" />
<StrongMan x={cx + HELD_SPACING * s} y={gy} scale={s} facing="left"  pose="hold" />
<Dancer    x={cx} y={gy} scale={s} pose="held" variant=... expression="weary" />

// Doctor.tsx
<Doctor x y scale? facing? pose?: "stand"|"readScroll"|"point"|"scratchHead"
  tint?: "brick"|"navy2"  spectacles?: boolean />
// Scale 1 is about 330 px. The expression follows the pose: neutral / stern / stern / puzzled.

// Musician.tsx
<Musician x y scale? facing? instrument?: "drum"|"fife"|"bagpipe" phase?: number />
// Sticks alternate, the fife wiggles, the bag pulses and the foot taps, all on phase.

// MedievalTown.tsx
<TimberHouse x y scale? variant?: 0|1|2 door?: number /* 0..1 */ flip?: boolean />
export const HOUSE_DOOR = { x: -80, width: 124, height: 280 }  // house-local; a scale-1 Dancer fits
//   Troffea in the doorway: <Dancer x={hx + HOUSE_DOOR.x * s} y={hy} scale={s} .../>  (use flip ? -HOUSE_DOOR.x when flipped)
<Cathedral x y scale? />   // scale 1 is about 1180 px tall to the cross and 440 px wide. The spire is on the left (north).
<Stage x y scale? />
export const STAGE_TOP = 120   // performers stand at y - STAGE_TOP * scale
<HillChapel x y scale? />      // includes its own khaki hilltop. The chapel stands 60 px up and is about 300 px tall at scale 1.
export const gothicArch(x0, x1, yb, ys, ya)  // pointed-arch path helper
```

These props go beyond the brief's interface. All are optional with defaults: `Dancer.step`, `Doctor.tint`, `Doctor.spectacles`, `TimberHouse.flip`, and the exported constants `HOUSE_DOOR`, `STAGE_TOP`, `HELD_SPACING` and `DANCER_ARMPIT`.

## Verification

- `npm run typecheck`: exit 0, no output.
- `npm run still:cast03` wrote `docs/screenshots/cast-sheet-ep03.png`. I iterated 4 passes:
  1. On the first pass both arms were up in every frame, which read as "hands up" or cheering. The open hands looked like claws. The weary eyes read as sunglasses.
  2. I made the dance a folk two-step: hand on hip, the other arm flung high, the knee hiked out, a hop on the standing foot, then a knees-out bounce with the arms out, then the mirror. I switched to round mitten hands, raised the held dancer so her toes dangle, and gave the doctor a lower cap. I also fixed label overlaps.
  3. The weary face is now drooping lids over low pupils with up-tilted brows and sweat drops. The StrongMen's strain brows are now effortful rather than angry. The spire got turrets on each ledge, and the scroll is held at its top corners.
  4. I moved the doctor's sleeves off the scroll text.
- **The four checks:**
  - The dance cycle reads as a bouncy jig at hero size and at 27% (the stage crowd).
  - Troffea is distinct: brick polka-dot kerchief, paper apron with a brick stripe, all-navy dress. The crowd wears white coifs and caps in tints.
  - The held dancer hangs between two StrongMen. Her arms drape over their shoulders, their hands are tucked under her arms, and her toes dangle.
  - The cathedral reads as a red-sandstone Gothic west front: three gabled portals, a rose window, a flat south platform and one tall stepped north spire.
- **Ep1/Ep2 regression.** I re-rendered both sheets to the scratchpad and compared md5s:
  - `cast-sheet.png`: `3460566fa57447c8d04e29dc0177bab4` before and after (identical).
  - `cast-sheet-ep02.png`: `358295acdd8d33b8c795c34f7e3ce7bd` before and after (identical).

## Concerns

- On the hand-on-hip frames, a sliver of that arm's outline shows through beside the skirt. It is barely visible at phone size.
- With knee-length skirts, the bounce frames (.25 and .75) mostly read through the dropped body, the spread feet and the arms. The knees-out bend is hidden under the skirt. It still reads as a bounce in motion.
- The StrongMen's gripping hands sit partly behind the dancer, by design, because she is drawn last so her arms can drape over them. The hands read as "tucked under the arms" rather than fully visible.
- The cathedral façade is narrower than the real Strasbourg front, so the spire stays legible in a vertical frame. The spire is a stepped needle with ledge turrets, not a detailed openwork lattice.
- The bagpipe's drones read as plain sticks over the shoulder. They are fine at scene scale.
- `walk` and `sit` treat `facing` as the direction of travel or of the knees. The 4-key walk loop is a trudge, which suits the hill line in beat 8.
