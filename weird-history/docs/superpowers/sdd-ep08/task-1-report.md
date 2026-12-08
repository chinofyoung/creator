# Ep08 Task 1 report: 1859 figures and props, plus the cast sheet

**Status:** DONE_WITH_CONCERNS (the concerns are minor; see the end)

## Files

**Created** (all in `src/kit/figures/` unless a path is given):
- `pigwar.tsx`: shared Ep 8 helpers, in the same spirit as `napoleonic.tsx`. This file was not in the brief. It holds the shared 1859 rig, the legs, the head, the flags, the mug and the bats, so those aren't copied into four figure files.
- `Pig.tsx`
- `Settler.tsx`: `Farmer` (Cutlar) and `HbcMan` (Griffin).
- `Soldier1859.tsx`: `Soldier1859` and `Admiral` (Baynes).
- `Warship.tsx`
- `Kaiser.tsx`
- `PigWarProps.tsx`: `IslandMap`, `PotatoPatch`, `Fence`, `Tent`, `Cannon`, `CampTable` and `FramedPortrait`. It also has two extras: `RowBoat` (for beat 6's rowing soldiers) and `FlagPin` (for beat 2's map pins).
- `src/CastSheetEp08.tsx`

**Modified:**
- `src/Root.tsx`: one import, plus `<Still id="CastSheetEp08" …>` after Ep07.
- `package.json`: added `"still:cast08": "remotion still src/index.ts CastSheetEp08 docs/screenshots/cast-sheet-ep08.png"`.

No existing kit file was changed. The new figures import from the kit rather than copying it:
- `Musket`, `Sleeve`, `Bicorne` and `dirOf`/`Facing` from `napoleonic.tsx`.
- `Arm`, `Shoe` and `lerp` from `human.tsx`.
- `HeadShape`, `MedFace`, `ik`, `P` and `smooth` from `medieval.tsx`.
- `Plate`, `Limb`, `strokeFor`, `offFor`, `ParentScale` and `useFigureId` from `shared.tsx`.

`Coach.tsx`'s horse wasn't needed.

## Interfaces

Shared conventions:
- `x,y` is the foot or base centre unless noted.
- `scale` is a number.
- `facing` takes `"left"|"right"`, and also `1|-1`.
- Ink colours only. Add `<HalftoneDefs/>` to the parent svg.

### Pig

```
<Pig x y scale? facing? pose?("stand"|"munch"|"sit"|"smug") phase? laurel? tailStill? />
```

- **Scale:** at 1 the pig is about 230 px nose to tail and about 150 px tall. It reads down to about 0.2.
- **`phase`** (0..1 loop) drives the tail wiggle and the ear flick. In `munch` it also drives the chew and the flying potato crumbs.
- **`tailStill`** (extra prop) freezes the wiggle while the tail stays curled. It's for beat 4's "tail goes still".
- **Look:** a black Berkshire.
  - An outline-ink body with a navy2 sheen.
  - Paper points: four socks, a face blaze and a white tail tip.
  - A pink snout (paper plus brick at 0.42 opacity), pink inner ears and a brick cheek.
  - A big eye with a highlight, and a smile drawn in paper.
  - A fat curly tail that gets thicker at low level of detail.
- **Poses:** `munch` has its eyes shut in bliss with a potato in its mouth. `smug` is half-lidded with its chin up. No pose shows the pig hurt.

### Farmer

```
<Farmer x y scale? facing? pose?("stand"|"glare"|"aim"|"offer") />
```

- Straw hat, paper shirt with rolled sleeves, navy2 suspenders, khaki trousers and a chin-strap beard.
- `glare`: fists on hips, a stern face.
- `aim`: the rifle is raised to the shoulder and held level and slightly up. It's built to read as a clean silhouette.
- `offer`: he holds out a paper "$10" note.

### HbcMan

```
<HbcMan x y scale? facing? pose?("stand"|"armsCrossed"|"toast") />
```

- Tall top hat with a brick band and black mutton chops.
- A cream blanket coat with the HBC stripes at the hem (khaki for green, brick, mustard, navy) and a brick sash.
- Navy trousers.

### Soldier1859

```
<Soldier1859 x y scale? facing? side?("us"|"british") pose?("stand"|"row"|"plantFlag"|"march"|"toast"|"play") phase? />
```

US infantry:
- Navy frock coat with brass buttons.
- Sky-blue trousers drawn in navy2.
- Navy 1858 forage cap (kepi) with a black visor.
- One black shoulder belt and a black waist belt with a brass plate.

Royal Marine:
- Brick coatee with tails and a navy collar.
- A white crossbelt X with a brass plate.
- Tall black shako with a brass plate and a white ball tuft.
- Navy trousers with a brick welt.

Poses:
- `stand`: musket grounded at his side.
- `march`: walk cycle, musket shouldered.
- `row`: seated, with `y` = the boat floor and hips 62 above it. He pulls an oar and leans with `phase`. The boat isn't included.
- `plantFlag`: a flag for his side that ripples with `phase`.
- `toast`: tin mug raised.
- `play`: US swings a baseball bat, British plays a cricket drive. `phase` runs from 0 (wind-up) to 1 (follow-through).

### Admiral

```
<Admiral x y scale? facing? pose?("telescope"|"lower"|"shakeHead") phase? />
```

- `phase` is an extra prop: one shake per loop in `shakeHead`.
- Navy tailcoat, gold epaulettes with fringes, the kit `Bicorne` (cockade off, with a black-and-gold RN cockade added instead), white side whiskers and white trousers with a gold stripe.
- A brass telescope.

### Warship

```
<Warship x y scale? facing? bob? gunsOut?=true smoke?=true sea?=true />
```

- **Anchor:** `x,y` = the waterline at mid-ship. At scale 1 the ship is about 640 px long and about 520 px tall to the main truck.
- **Hull:** black, with a white gun-deck strake and 9 gun ports. Guns run out show as navy2-ringed muzzles. A brick boot-topping runs above the water.
- **Rig:**
  - Three square-rigged masts. Topsails and topgallants are set; the courses are furled "under steam", so the funnel shows.
  - A bowsprit and two jibs.
- **Steam and flags:**
  - A black funnel with a mustard band, and one merged smoke cloud streaming aft.
  - A brick pennant, and a Union flag at the stern.
- **`bob`** (0..1) drives the roll, the heave, the sea ripple and the smoke drift.

### Kaiser

```
<Kaiser x y scale? facing? pose?("stand"|"tap") phase? />
```

- Black Pickelhaube with a brass spike and plate.
- White mutton chops joined to the moustache, with the chin shaved.
- Prussian navy tunic with a brick collar and piping, a mustard sash and an order star.
- Black trousers with a brick stripe.
- `tap`: a finger points down at a map. `phase` drives the tap, and small tap marks show at contact.

### Props

**IslandMap**

```
<IslandMap x y scale? border?(0..1) owner?("us"|"british") labels?=true />
```

- **Anchor:** `x,y` is the **centre** of a 640×540 card.
- **Card contents:** the Vancouver Island coast (west), the Washington coast (east), San Juan and two islets, and a compass rose.
- **Border:** a brick dotted boundary that moves from Rosario Strait (`border` = 0, east of the island) to Haro Strait (`border` = 1, west of it). It wobbles at mid values.
- **Owner:** `owner="us"` fills the island navy.
- **Labels:** these are hidden at screen scale below 0.35.

**PotatoPatch**

```
<PotatoPatch x y scale? rustle?(0..1) phase? potatoes?=true />
```

- About 460 wide, with leaves about 120 high.
- Khaki leaves with paper flowers, a soil ridge and loose potatoes.
- `phase` is the rustle loop; `rustle` sets how hard the leaves shake.

**Fence**

```
<Fence x y scale? width?=420 />
```

A split-rail fence about 160 tall, so it stands taller than the plants.

**Tent**

```
<Tent x y scale? side?("us"|"british") facing? />
```

- US: an A-frame wedge tent with a navy pennant.
- British: a bell tent with a brick pennant.

**Cannon**

```
<Cannon x y scale? facing? />
```

A field gun on a carriage, about 260 long.

**CampTable**

```
<CampTable x y scale? bats? mugs?=true />
```

- A trestle table with a paper cloth and tin mugs.
- `bats` crosses a cricket bat and a baseball bat in front of the table.

**FramedPortrait**

```
<FramedPortrait x y scale? plaque?>{children}</FramedPortrait>
```

- An oval gilt frame with beads, a crest and a hanging cord.
- About 300×368, with `x,y` at the bottom centre.
- Children use portrait-local units, with (0,0) at the bottom centre of the oval opening. They are clipped to the opening.
- `plaque` is optional and adds a text plaque under the frame.

**Extras**

```
<RowBoat x y scale? facing? bob?>{rowers}</RowBoat>
```

- Rowers go at `y={ROWBOAT_FLOOR[1]}` in boat units.
- They're drawn between the far gunwale and the hull, so the hull hides their legs.

```
<FlagPin x y scale? side wave? />
```

`x,y` is the pin point.

## Anchor exports

| Export | Value |
|---|---|
| `PIG_TAIL_ROOT[pose]` | tail root, pig-local |
| `FARMER_MUZZLE` | `[232,-276]` |
| `FARMER_NOTE_AT` | `[104,-196]` |
| `SOLDIER_FLAG_TOP` | `[66,-440]` |
| `ADMIRAL_SCOPE_TIP` | `[112,-284]` |
| `WARSHIP_PORTS` | 9 points, at y = −44 |
| `WARSHIP_QUARTERDECK` | `[-230,-92]` |
| `KAISER_TAP_AT` | `[122,-150]` (put the map here) |
| `MAP_W`, `MAP_H` | 640, 540 |
| `MAP_ISLAND` | `[-10,30]`, map-local from the map centre (for pins and the SETTLED stamp) |
| `PATCH_W` | 460 |
| `ROWBOAT_FLOOR` | `[0,-14]` |
| `PORTRAIT_OPENING` | `{rx:118, ry:150}` |
| `PORTRAIT_SIZE` | |

Shared rig, in `pigwar.tsx` as `RIG`: feet at 0, hips at −140, shoulders at −232, head centre at −270. Scale 1 is about 300 px to the crown.

## Nested-scale pitfall (Ep06)

`FramedPortrait` and `RowBoat` wrap their children in `ParentScale.Provider value={screenScale}`. That way `useScreenScale` in a child figure includes the parent's scale, and the child's outline widths stay correct.

I checked this with a scratch render: the frame at scale 2.6 with the pig inside at 1.15. The pig's lines stay crisp and don't turn into a black blob. At the sheet's scale of 0.6 the inner lines are also normal.

## Verification

- **Typecheck:** `npx tsc --noEmit` is clean.
  - Partway through, I saw a transient error in `src/episodes/ep07/scenes/Beat07Toll.tsx` (missing `./parts/Aftermath`). It wasn't from my files and had cleared by the next run, so another agent was presumably mid-edit there.
- **Ep 8 cast sheet:** `npm run still:cast08` renders `docs/screenshots/cast-sheet-ep08.png` in four rows, as the brief asks:
  1. The pig in all four poses, plus smug with the laurel.
  2. The principals, a civilian and admiral pose strip, and every soldier pose for both sides.
  3. The warship, the Kaiser tapping, the map at border 0.5 with both pins and at border 1 with US ownership, and the patch with its fence.
  4. Both tents, the cannon, the camp table with bats, the rowboat with US rowers, the framed laurel pig, and a 0.22-scale pig as a readability check.
- **How I iterated:** I viewed the sheet, crops of it, and scratch renders of the warship at 1.3 / 0.5 / 0.25 and the farmer's aim pose at 2× (saved in the scratchpad, not the project). Fixes made along the way:
  - **Pig:** legs and socks, head size, ear placement so the face blaze shows, a navy2 edge on the near legs, and laurel leaves laid along the wreath.
  - **Humans:** straightened the bent knees by shortening the rig's thigh and shin.
  - **Warship:** furled the courses so the funnel shows, made the smoke one merged trail, and drew muzzles in the gun ports.
  - **Admiral:** fixed the arm crossing his face on the telescope.
  - **Soldier `play`:** made the cricket bat visible.
  - **Fence:** made it taller than the plants.
- **Result:** the pig reads instantly as a cute black pig at every size tested, and its curly tail and pink snout still read at 0.22. US and British troops are clearly different by colour and silhouette (navy plus kepi versus red plus tall shako plus white X). The ship reads as an 1850s steam-and-sail frigate.
- **Regression:** I re-rendered the Ep01–07 cast sheets to the scratchpad (`/private/tmp/claude-501/s/575397903227/scratchpad/regress/`). All 7 md5s match `docs/screenshots/` on the first render.
- No PNGs were written to the project root. The only project PNG written is `docs/screenshots/cast-sheet-ep08.png`.

## Concerns

1. **Faces:** the human heads use the kit's `HeadShape` and `MedFace`. I replaced the ears with thinner ones, but they still read a little like a dark "bob" at mid scale, the same as other kit figures. The farmer's chin-strap beard is subtle.
2. **Pig head strokes:** the pig's head group is scaled by 1.15 for cuteness, so its outlines are about 15% heavier than the body's. This is barely visible.
3. **Admiral's hat:** the brief says "bicorne", so I used the kit Bicorne worn side to side. Strictly, 1850s RN officers wore it fore and aft.
4. **Smoke:** it's drawn in front of the sails, as a deliberate choice so the steam reads.
5. **Map labels:** these only show at screen scale ≥ 0.35. Below that they'd be unreadable anyway. Scenes add their own captions and tags.
6. **Out-of-brief extras:** `pigwar.tsx`, `RowBoat`, `FlagPin`, and the props `tailStill`, `Admiral.phase`, `Kaiser.phase`/`facing`, `Warship.gunsOut`/`smoke`/`sea`, `CampTable.bats`/`mugs` and `FramedPortrait.plaque`. They're all optional, and the specified interfaces are unchanged.
7. **No git:** the brief said not to use it, so no git was run.
