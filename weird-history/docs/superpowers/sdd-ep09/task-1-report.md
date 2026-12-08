# Ep09 Task 1 report: Onoda figures, props, cast sheet

**Status:** DONE_WITH_CONCERNS (minor, see Concerns)

## Files

Created:
- `src/kit/figures/Onoda.tsx`: `Onoda`, `Rifle`, `ONODA_SWORD_AT`, type `OnodaPose`
- `src/kit/figures/Suzuki.tsx`: `Suzuki`, type `SuzukiPose`
- `src/kit/figures/Taniguchi.tsx`: `Taniguchi`, type `TaniguchiPose`
- `src/kit/figures/JungleProps.tsx`:
  - `JungleLayer`, `Leaflet`, `Hut`, `PhilippinesMap` (+ `MAP_LUBANG`, `MAP_SIZE`)
  - `Newspaper`, `OrdersCard`, `ShoreMemorial`
  - `Sword`, `SwordShape`, `SWORD_LEN`
- `src/CastSheetEp09.tsx`
- `docs/screenshots/cast-sheet-ep09.png` (md5 f8881be4c8c51a07a1955c5fe25c1541)

Modified (additions only):
- `src/Root.tsx`: import plus `<Still id="CastSheetEp09" …/>` after Ep08.
- `package.json`: `"still:cast09": "remotion still src/index.ts CastSheetEp09 docs/screenshots/cast-sheet-ep09.png"`.

No existing kit file was changed. The new figures import helpers from `shared.tsx`, `human.tsx`, `medieval.tsx`, `napoleonic.tsx` and `pigwar.tsx`: `RIG`, `legRig`, `Head1859`, `Neck1859`, `TrouserLeg`, `armTo`, `dirOf`/`Facing`, `Sleeve`, `Arm`, `Leg`, `Shoe`, `MedFace` and `HeadShape`.

## Interfaces

All figures use the 1859/Londoner rig: feet at y=0, scale 1 is about 300 px to the crown. x,y is the foot or base centre. `facing` takes "left"/"right" or 1/-1. Stroke widths go through `useScreenScale` + `strokeFor`, so they are correct inside a `ParentScale`.

**Onoda**
- Signature: `<Onoda x y scale? facing? age?={0..1} pose? phase? rifle? />`
- Poses: `"salute" | "watch" | "read" | "crumple" | "stand" | "shake" | "handOver"`
- `phase`: drives the "shake" head-shake loop, e.g. `(frame/24)%1`.
- `rifle`: overrides the default, which is to show the rifle in every pose except handOver.
- Pose details:
  - **salute:** flat right hand to the cap brim, rifle slung on the back.
  - **watch:** flat hand shading the eyes, rifle upright at the far side.
  - **read:** orders card (with a brick seal) held in both hands, head bowed.
  - **crumple:** crumpled leaflet in his fist, puzzled frown.
  - **stand:** rifle grounded upright in his hand.
  - **shake:** like stand, with a head shake.
  - **handOver:** a slight 12° bow. He holds the sheathed sword out upright in both hands, hilt up, and there is no rifle. It was drawn level at first, but in profile that read as aiming a rifle, so it is deliberately not level.
- Age effects:
  - The khaki gets a paper halftone overprint whose dot radius grows with `age` (0.4 to 3.5 on an 8-unit grid). This is a real halftone fade, not opacity.
  - Paper patches with stitched edges appear at these thresholds: chest 0.30, front knee 0.45, front sleeve 0.60, belly 0.72, back sleeve 0.80, cap 0.85, back knee 0.90, shoulder 0.95.
  - The tunic hem frays above 0.55, and a button goes missing above 0.70.
  - The hair goes from solid black to paper with shrinking dark dots, which reads as grey at age 1.
- The face is the kit's standard dot-eye face (`MedFace` via `Head1859`), with no exaggerated features. I briefly tried age lines on the face, but they read as tears or whiskers, so I removed them.

**Rifle**
- Signature: `<Rifle butt muzzle w off lod />`, for use in scene code. Onoda draws only the slung or upright placements.

**Suzuki**
- Signature: `<Suzuki x y scale? facing? pose?="walk"|"stand" phase? />`
- Look: paper sunhat with a brick band, mustard shirt with rolled sleeves, navy trousers, brick backpack with a khaki bedroll.
- **walk:** a walk cycle on `phase`, with the front hand pushing forward.
- **stand:** hand on the pack strap.

**Taniguchi**
- Signature: `<Taniguchi x y scale? facing? pose?="read"|"stand" />`
- Look: navy suit, paper shirt, brick tie, spectacles, grey halftone hair, brick book under his back arm.
- **read:** a sheet held up in his front hand, head bowed.

**Props**
- `JungleLayer x y width depth?(0 near navy → .5 navy2 → 1 far khaki) sway?(0..1 loop) scale? seed?`
  - A scalloped halftone canopy mass with broad leaves. Leaves rock about ±4° with `sway`.
  - Clipped to its width.
  - Extra props beyond the brief: `scale` and `seed`.
- `Leaflet x y scale? rot?`: about 90×120 local.
- `Hut x y scale? fire?(false | true | flicker phase number)`: a palm-thatch lean-to, with the fire at +186 local.
- `PhilippinesMap x y scale? highlight?(0..1)`
  - A 520×700 poster card.
  - `highlight` draws a brick ring around Lubang, and the "LUBANG" label fades in above 0.6.
  - `MAP_LUBANG` is exported for the beat-9 dotted line.
- `Newspaper x y scale? headline?="WAR ENDS" rot?`: masthead "THE DAILY NEWS", "AUGUST 1945 · EXTRA".
- `OrdersCard x y scale? rot? sealed?=true`: "ORDERS" heading with a brick wax seal. The "NEVER SURRENDER" stamp is left to the kit `Stamp` in the scene.
- `ShoreMemorial x y width flicker? scale?`
  - Small paper candles with mustard flames and a soft glow, alternating with bunches of brick, paper and mustard flowers.
  - No figures and no weapons.
- `Sword x y scale? rot?`: a sheathed officer's sword, horizontal and centred. `SwordShape` is the nested version.

## Cast sheet

- **Row 1:** four large Onodas at ages 0, 0.33, 0.66 and 1 (1944 to 1974), then all seven poses at age 0 and again at age 1.
- **Row 2:** Suzuki (walk, stand), Taniguchi (read, stand), the hut with fire, and three jungle layers stacked (depth 1, 0.5, 0).
- **Row 3:** the map with Lubang highlighted, the newspaper, the orders card, three leaflets, the shore memorial and the sword.

## Verification

- `npx tsc --noEmit`: clean.
- `npm run still:cast09`: renders to `docs/screenshots/cast-sheet-ep09.png`. I viewed and iterated on it over about 7 renders:
  - The cap was raised off the eyes.
  - The salute and shading hands were changed to a flat blade hand.
  - The handOver was changed from a level sword, which read as aiming a rifle, to an upright one.
  - The age lines on the face were removed.
  - The ears were redrawn and the hair band widened so the greying shows.
  - Final read: Onoda looks plain and calm, and the ageing reads clearly from crisp khaki and black hair to a faded, patched uniform and grey hair.
- Regression: I re-rendered CastSheet and Ep02–Ep08 to `/private/tmp/claude-501/s/575397903227/scratchpad/ep09t1/reg/`. All 8 md5s match `docs/screenshots/` on the first try.
- No PNGs are in the project root.

## Concerns

- **Shared scratchpad overwrite:** early on, I wrote crop files `a.png`, `b.png`, `hero.png` and `poses.png` into the shared scratchpad root (`/private/tmp/claude-501/s/575397903227/scratchpad/`) before switching to the `ep09t1/` subfolder. If another agent had files with those names there, they were overwritten.
- **Sword pose differs from the brief:** in "handOver" the sword is held upright, hilt up, rather than flat across the palms, because a level sword in profile read as a rifle being aimed. If the scene wants the photo-accurate flat offering, it would need a front-facing view.
- **Rifle shape:** the slung rifle's muzzle rises above the shoulder behind the head, and the upright rifle reaches about shoulder height. Both are only carried, never aimed.
- **Map:** the Philippines outlines are simplified poster shapes; Palawan is a thin sliver.
- **Jungle layers:** at depth 1 (khaki), the layer is mostly hidden behind the nearer layers on the cast sheet. In scenes, offset the layers further apart vertically.
- **Outside the brief's list:** the island silhouette at dusk (beat 7) and the calendar pages (beat 6) are not part of this task, and later tasks need to provide them.
