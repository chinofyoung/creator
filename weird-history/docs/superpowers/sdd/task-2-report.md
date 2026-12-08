# Task 2 report: Figure design pass (emus, soldiers, truck), review gate

**Status:** DONE. Stopped at the Step 4 gate, waiting for the orchestrator's review.
**Cast sheet:** `/Users/chinoyoung/Desktop/Creator/weird-history/docs/screenshots/cast-sheet.png`

## What I built

Each figure is a React component that returns an SVG `<g>`, so scenes can put many of them inside one `<svg>`. Every figure takes `x`/`y` as a transform: `translate(x,y) scale(±scale, scale)`, with `facing="left"` mirroring it. The scene must render `<HalftoneDefs/>` once in the same svg document, because the figures use `url(#ht-navy)` and `url(#ht-brick)`.

The poster language is shared through `src/kit/figures/shared.tsx`:
- `Plate`: a flat fill printed off-register, with its ink outline on top.
- `Limb`: a thick inked stroke.
- `strokeFor` / `offFor`: outline width and misregistration offset, worked out in **screen pixels**.
  - Outline is `OUTLINE_W` at scale 1 and shrinks with √scale, never below 2.4 px.
  - Misregistration is 3.5 px at hero scale, never below 1.5 px.
- `ParentScale` context, so a Soldier inside a Truck gets correct line widths.
- Below 0.45 screen scale, fine texture (feather strands, leg scales, plank lines, fins) is dropped so small figures stay clean.

### `<Emu>`: `src/kit/figures/Emu.tsx`

`<Emu x y scale? facing?="left"|"right" pose? expression? cycle? />`
- `x, y`: foot centre.
- `scale`: 1 is about 390 px tall.
- `pose`: `"run" | "stand" | "peck" | "lookBack" | "heroic"`. Default `stand`.
- `expression`: `"neutral" | "smug" | "alert" | "chewing"`. Default `neutral`.
- `cycle`: 0..1. It drives the run stride (two-bone IK, legs half a cycle apart, toes curl in the swing), the body bob, the swing of the feather fringe, the peck dip and the chewing jaw.

Anatomy:
- **Body:** a shaggy feather mop. Khaki, with brick halftone for warmth and navy halftone on the lower skirt. It ends in a hanging fringe of pointed, hair-like locks, with drooping strand lines.
- **Legs:** long and thick. Each has a muscular drumstick top, and the joint always bends **backwards** (the IK picks that solution). They are grey (paper with navy halftone and a navy2 tint), with the far leg in shadow, three-toed feet and scale ticks.
- **Neck:** shorter than the legs. It tapers from 58 to 26, with ragged feather tufts low down. Dark feathers sit low and down the back; a light-blue bare-skin throat patch (paper with navy halftone) sits near the head.
- **Head:** small, with a crest tuft, a pale blue face patch, a short flat grey beak, a mustard eye and a heavy brow.
- **Expressions:**
  - smug: half lid plus smirk
  - alert: wide eye, raised brow and tick marks
  - chewing: squeezed eye, wheat stalk and a moving jaw

### `<Soldier>`: `src/kit/figures/Soldier.tsx`

`<Soldier x y scale? facing? pose? expression? hat?="slouch"|"peaked" />`
- `x, y`: foot centre.
- `scale`: 1 is about 340 px tall.
- `pose`: `"stand" | "salute" | "panic" | "gunner" | "slump" | "spin"`.
- `expression`: `"neutral" | "proud" | "shocked" | "gritted" | "glum"`.
- `facing`: mirrors the figure, which flips the gunner's arms, the salute arm and the pinned brim.

Details:
- **Slouch hat:** wide brim, one side pinned flat against the crown with a mustard Rising Sun badge, and a brick puggaree band.
- **Uniform:** khaki four-pocket tunic with flaps, belt and buckle, buttons and collar badges, flared breeches, banded puttees and boots.
- **`hat="peaked"` (the Major):** a khaki cap with a red staff band, black peak and badge. He also gets a moustache, a Sam Browne strap and a brick belt.
- **Pose extras:** panic adds sweat drops; spin adds swirl lines.

### `<Truck>`: `src/kit/figures/Truck.tsx`

`<Truck x y scale? facing? bounce?={0..1} withGun?={boolean} crew?={ReactNode} />`
- `x, y`: ground centre.
- `scale`: 1 is about 720 px long.
- `facing`: the cab end. Default `right`.
- `bounce`: lifts the sprung body by 28, tips it 3°, hops the front wheel, turns the spokes and adds dust dashes.
- `withGun`: a Lewis gun in the bed, aimed back over the tailgate.

It is a 1930s flatbed with a brick cab and fenders, a navy2 chassis, a mustard plank bed with low sides, a radiator, a headlamp and spoked wheels. A driver (Soldier, gritted) is clipped into the window.

**Addition beyond the brief:** an optional `crew` slot, plus the exported `TRUCK_BED` anchors (`floorY -180`, `x0 -320`, `x1 -28`, `gunnerX -70`).
- Crew are drawn behind the gun and the bed side, in truck-local coordinates, as if the truck faced right.
- Without the slot, a gunner could not stand *behind* the gun.

### `<LewisGun>`: `src/kit/figures/LewisGun.tsx`

`<LewisGun x y scale? angleDeg? />`
- `x, y`: ground point under the tripod.
- `angleDeg`: 0 points right, 90 points up, 180 points left. Past vertical the drawing is mirrored so the pan magazine stays on top.

Parts: navy2 tripod, brick yoke, khaki butt and grip, receiver, fat finned barrel jacket with a nose cone and muzzle, and a flat pan magazine with spokes and a hub. Also exports `LEWIS_PIVOT_H` (118).

### `CastSheet`: `src/CastSheet.tsx`

| Row | Content |
|---|---|
| 1 | All 5 emu poses at hero scale 0.82: run·smug, stand·neutral, peck·chewing, lookBack·alert, heroic·smug |
| 2 | The same poses at 25% of that (0.205) |
| 3 | All 6 soldier poses at 0.74; salute is the Major |
| 4 | Truck at bounce 0 (gritted gunner) and at bounce 0.5 (panicking gunner), the Lewis gun alone at 12°, and a "small mix" at 30% (soldier, gun, emu) |

## Verification

- `npm run typecheck`: exit 0. An extra check with `tsc --noUnusedLocals` is clean in the new files; it only flags the existing unused `Pop` in `StylePoster.tsx`.
- `npm run still:cast` (sandbox disabled): renders `docs/screenshots/cast-sheet.png`.
- I viewed the sheet with Read after every pass, plus zoomed crops of the emu row, the heads, the soldiers and the truck. There were 7 render passes. The main changes:
  1. **First pass:** the legs were short, the far leg was solid blue, the knee knobs looked robotic, and the gunner and gun were hidden behind a tall bed side.
  2. **Legs lengthened:** hip moved from 150 to 188, legs lengthened (L1/L2 from 84/80 to 110/104), body shrunk to 0.9, knee knobs merged into the leg. The bed side was lowered and the gun raised so the gunner reads.
  3. **Neck and hat:** a darker two-tone neck, a wider neck base, and a squarer slouch-hat brim (it read as a "mouse ear" before).
  4. **Leg shape:** drumstick taper, more backward bend, wider stance, and a heroic pose with chest out.
  5. **Peck pose:** less hunched and more readable.
  6. **Heads:** they were black blobs at hero size. Head scaled to 1.4 with interior lines at 55% weight and a grey beak, so the smug and alert eyes now read.
  7. **Layout:** cast-sheet spacing fixes.
- Run-cycle continuity was checked by working through the maths, not by rendering several frames: the foot path is continuous at p = 0.55 and at the wrap, and the bob and sway are periodic.

## Files changed

- Created:
  - `src/kit/figures/shared.tsx`
  - `src/kit/figures/Emu.tsx`
  - `src/kit/figures/Soldier.tsx`
  - `src/kit/figures/Truck.tsx`
  - `src/kit/figures/LewisGun.tsx`
  - `src/CastSheet.tsx`
- Modified:
  - `src/kit/palette.ts`: added `skin: "#efc59a"` and `navy2: "#2b4073"`, per the controller's ruling.
  - `src/Root.tsx`: added the `CastSheet` still.
  - `package.json`: added `still:cast`.
- Output: `docs/screenshots/cast-sheet.png`

## Self-critique of the final sheet

**Strong:**
- The emus now read as emus: a rounded shaggy mop with a hanging hair fringe, on long grey backward-bending legs, with a forward neck. They hold up at 25%: the mop-on-stilts silhouette carries it.
- No neck reads as a snake. Every neck is tapered, two-tone and ragged at the base.
- The smug half-lid and the alert wide eye give the attitude the script needs (beats 3, 7 and 10).
- The soldiers read clearly: slouch hat with pinned brim and puggaree, four pockets, puttees. The Major is distinct.
- The truck and the Lewis gun are bold and period-correct enough for the frame.

**Weaker:**
- **Peck at 25%** is the weakest silhouette: it reads as a hunched blob. It is fine at the munching-cut size (beat 3); avoid it in tiny crowds.
- **Big halftone dots:** the legs and neck use the fixed 10 px navy halftone, which looks dotty ("spotty stockings") at hero scale. That is on-style for the poster, but a reviewer may want a finer pattern for the larger figures. That would mean a new pattern id in `Halftone.tsx` (Task 1's file), so I did not add one.
- **Long necks in two poses:** the lookBack and heroic necks are the longest. Both are still clearly shorter than the legs.
- **Soldier arms** are simple tube limbs with ball hands. That suits the flat poster style but is not illustrative. The gunner's crossed arm is a little awkward when shown standing alone; it reads fine in the truck.

## Concerns

1. **KitSheet swatches overflow.** Adding `skin` and `navy2` to `ink` gives `KitSheet.tsx` (Task 1) 8 swatches at 143 px spacing, which runs past the right edge if `still:kit` is re-rendered. I did not edit Task 1's file; the fix is a one-line spacing change.
2. **A slot beyond the brief.** `crew` on Truck is an optional addition to the brief's props. Task 4 should use it, with `TRUCK_BED`, for the gunner, rather than placing soldiers on top of the gun.
3. **Every scene must render `<HalftoneDefs/>` once** in the same svg document as the figures, because the halftone fills reference ids.
4. **`useId`-based clip-path ids** (one emu body clip and one truck window clip per instance) are stable across frames, but this has only been tested in stills.

## Fix round 1

### What changed

1. **The PECK label covered "LOOKBACK" (Important).** The cause was the peck head sitting so low that the beak tip went about 10 units through the ground line.
   - In `Emu.tsx`, the peck head moved from `[128, -38]` to `[124, -64]`, so the beak tip now stays just above the ground.
   - In `CastSheet.tsx`, the peck emu is shifted 60 px left instead of 50.
   - Nothing crosses the ground line now, and every row-1 label is clear.
2. **The chewing stalk read like a spear (Important).**
   - The long straight rod and the triangle are gone.
   - In their place is a short curved wheat wisp (`M24,3 Q34,-4 36,-20` in head-local units) with three mustard grain ovals. It pokes out of the side of the beak and bends away from the ground.
   - The stalk only draws when `expression="chewing"` and `pose="peck"`. A new internal `stalk` prop on `Head` handles this; the Emu's public props are unchanged.
   - Chewing in any other pose shows only the animated mandible.
3. **Truck `wheelPhase` (controller ruling).**
   - New optional prop `wheelPhase?: number`: 0..1 is one full wheel rotation, wrapped with `((p % 1) + 1) % 1` so it is seamless at 1. It is independent of `bounce`.
   - When the prop is omitted, the old behaviour stays (`bounce * 0.6` radians).
   - Each tyre now has a small mustard valve dot at radius 70 that turns with the spokes. Without it, the 8-fold spokes hide a full turn, so the dot makes rolling readable.
4. **Minor fixes.**
   - Emu `legJoint`: added a `d = Math.max(hypot, 1e-3)` guard before dividing.
   - Soldier boot: removed the `toe` term that depended on `facing`, so mirroring is now a pure flip.

### Commands and output

- `npm run typecheck`: `tsc --noEmit`, exit 0.
- `npm run still:cast` (sandbox off): rendered 1/1 and wrote `docs/screenshots/cast-sheet.png`.
- I viewed the full sheet plus zoomed crops of the emu row, the wheat wisp and the truck wheels.
  - Row-1 labels are all clear.
  - The wisp reads as a small wheat sprig above the ground. Its grain outlines are a little heavy when zoomed in, but fine at normal size.
  - The valve dots show on both tyres.

### Files touched this round

- `src/kit/figures/Emu.tsx`
- `src/kit/figures/Soldier.tsx`
- `src/kit/figures/Truck.tsx`
- `src/CastSheet.tsx`

Nothing under `episodes/` or `public/` was touched.
