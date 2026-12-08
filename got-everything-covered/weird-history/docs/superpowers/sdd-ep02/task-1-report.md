# Task 1 report: Paris figures and props, plus a cast sheet (gate)

**Status:** done. Stopped at the gate, waiting for user review of the cast sheet.
**Cast sheet:** `/Users/chinoyoung/Desktop/Creator/weird-history/docs/screenshots/cast-sheet-ep02.png`

## What was built

All figures follow the Ep 1 conventions:
- `x, y` is the foot or base centre, plus `scale` and `facing` (mirrored with `scale(±s, s)`).
- Outline width and misregistration come from `strokeFor`/`offFor`, and outline and fill go through `Plate`/`Limb` in `shared.tsx`.
- There is a LOD switch below 0.45 screen scale, and clip ids come from `useFigureId`.
- They need `<HalftoneDefs/>` in the parent svg (they use ht-navy, ht-brick, ht-khaki).
- They use only `ink` colours: the five inks, outline, skin and navy2.

Note: `useFigureStyle` does not exist in `shared.tsx`. I used the helpers that do exist.

### `src/kit/figures/human.tsx` (new shared helper, not in the brief's file list)
These helpers are used only by the three Ep 2 human figures:
- `Arm`: sleeve, cuff, hand, and an optional bare forearm.
- `Hand`: shapes fist, point, open, up, cup and grip.
- `Leg`: trouser limb, optional pinstripes, and a shoe.
- `Shoe`: spat, oxford, tbar or boot.
- `Motion`, `Sparkle`, `useLn`, `add`, `lerp`, `offsetLine`.

It sits on top of `shared.tsx`. `shared.tsx` itself is **unmodified**.

### `Gentleman.tsx`
```
<Gentleman x y scale=1 facing="right"|"left"
  variant="lustig"|"dealer"|"poisson"
  pose="stand"|"tipHat"|"point"|"shush"|"whisper"|"readPaper"|"sit"|"wave"|"hideFace"|"run"
  expression="neutral"|"wink"|"smug"|"eager"|"greedy"|"embarrassed"|"shocked"
  tint="khaki"|"brick"|"navy2"   // dealer jacket
  cane?: boolean                 // default true for lustig; drawn only in poses with a free hand (stand, tipHat, shush, wave)
  chair?: boolean                // "sit": side-on bentwood café chair, default true
  headline?: string              // "readPaper": printed in Anton, auto-split to 2 lines, counter-flipped so it never mirrors
/>
```
Scale 1 is about 340 px tall.

**Lustig:**
- Slim build with a chalk-pinstripe navy suit, peak lapels, a brick tie, a mustard pocket square and a brick boutonniere.
- Two-tone spats, a navy2 fedora with a brick band set at a rakish tilt, and slicked hair.
- A pencil moustache and a black cane with a gold knob.
- The wink adds a mustard sparkle glint.

**Dealers:** a bowler, an open jacket in the tint, and a contrasting waistcoat with a watch chain. Each tint has its own face:
- khaki: ginger mutton chops
- brick: round spectacles
- navy2: a walrus moustache

**Poisson:**
- Round belly, mustard waistcoat with straining buttons, and a khaki check suit.
- Brick bow tie, bowler, a balding head with a fringe, and a curled moustache.
- `hideFace` yanks the bowler down over his eyes with both hands, leaving the blushing wavy mouth visible, plus a sweat drop.

### `Lady.tsx`
```
<Lady x y scale=1 facing pose="stand"|"armsCrossed"|"sit"|"nod" expression="neutral"|"suspicious"|"convinced" chair?: boolean />
```
- **Costume:** a navy2 cloche with a mustard band and brick rosette, a black finger-waved bob, and a brick drop-waist dress with a mustard hip sash and side bow. The skirt is pleated, with a Peter Pan collar, long pearls and T-bar shoes. `stand` carries a navy2 clutch.
- **suspicious:** one brow arched high, the other low and flat, heavy lids, eyes sliding sideways, and pursed lips.
- **convinced:** closed happy eyes and a smile.

### `Gendarme.tsx`
```
<Gendarme x y scale=1 facing pose="stand"|"blowWhistle"|"run" expression="neutral"|"angry"|"shocked" />
```
- **Uniform:** a navy kepi with a brick crown and band, mustard braid and badge, and a black visor. He wears a short navy cape with a collar insignia and navy2 trousers with a brick side stripe, plus a handlebar moustache.
- **blowWhistle:** a mustard whistle, puffed cheeks and sound strokes.
- **run:** the cape flares behind him and he carries the Paris white baton.

### `EiffelTower.tsx`
```
<EiffelTower x y scale=1 rust={0..1} flakePhase={0..1} sign?: string color?: string /* default ink.khaki; ink.mustard for sunset */ />
```
- **Size:** scale 1 is about 1050 px tall with the flag, and 500 px wide at the feet.
- **Structure:** concave splayed legs on paper-stone piers, and the great arch with an ornamental arch girder. The middle legs have a pointed opening between them. The long concave upper shaft has bracing rungs, and its leg gap closes a third of the way up.
- **Platforms and top:** three mustard platforms, with a little-arch frieze under the first. On top are a cabin, a lantern dome and a flagpole with a navy/paper/brick tricolour.
- **Lattice:** X-bracing is clipped to the silhouette, and its cell size never drops below about 11 screen px, so it stays texture rather than mush at small sizes. The right-hand faces have navy halftone shading.
- **rust:** brick halftone blotches revealed in a fixed order, brick streaks below the first platform once rust is above 0.3, and falling flakes animated by `flakePhase`. Flakes are clamped above the ground.
- **sign:** a paper plate with a brick border and Oswald text, hung from the arch.

### `Train.tsx`
```
<Train x y scale=1 facing progress={0..1} passenger?: ReactNode />
export const TRAIN_WINDOW = { cx: -196, top: -262, sill: -150, w: 104 }   // train-local, facing right
```
- **Size:** scale 1 is about 880 px long.
- **Locomotive:** brick cab, navy boiler with mustard bands, a black smokebox and flared funnel, mustard domes, brick driving wheels, and a coupling rod driven by the crank.
- **Carriage:** one navy2 carriage with a mustard trim line, closed windows, and an open window with a mustard sill.
- **progress:** turns the wheels 8 times and runs 6 steam-puff cycles over 0..1.
- **passenger:** drawn behind the carriage wall and clipped to the open window, with ParentScale provided as in Truck. A Gentleman at scale 0.55 placed at `(TRAIN_WINDOW.cx - 16, TRAIN_WINDOW.sill + 84)` shows Lustig waving, as on the cast sheet.

### `CastSheetEp02.tsx`
The layout follows the brief:
- **Row 1:** Lustig in tipHat/wink, shush/smug, whisper/smug and readPaper.
- **Row 2:** dealers in khaki, brick and navy2, then Poisson in point/eager and hideFace/embarrassed.
- **Row 3:** the Lady in armsCrossed/suspicious and nod/convinced, then the Gendarme in blowWhistle/angry and run/shocked.
- **Row 4:**
  - the tower at rust 0 and rust 0.7, at scale 0.42
  - the tower at 0.25 scale with the "NOT FOR SALE" sign
  - the train with Lustig waving
  - a strip of four people at 25%

## Verification

| Check | Command | Result |
|---|---|---|
| Types | `npm run typecheck` (tsc --noEmit) | exit 0 |
| Cast sheet | `npm run still:cast02` (sandbox off) | `docs/screenshots/cast-sheet-ep02.png` rendered and viewed |
| Ep 1 regression | `npm run still:cast` | md5 `3460566fa57447c8d04e29dc0177bab4`, identical to the pre-task baseline (PSNR inf) |
| Ep 1 regression | `npm run stills:ep01 -- --only 6` | `ep01-beat06.png` md5 `b76ce1f7023f5268c7fd0280fadec2a4`, identical to the pre-task baseline |

The baselines were copied to the scratchpad before any change.

I also rendered a throwaway still and then removed its file and its Root entry. It covered the poses not on the sheet:
- dealer, Poisson and Lady `sit`
- Lady `stand` and Gendarme `stand`
- Poisson `run`
- `facing="left"` with the readPaper headline, confirming the text is not mirrored
- the train facing left
- the mustard tower with the sign

## Iterations (self-critique log)

1. **Pass 1, Gentleman only.**
   - The fedora brim hid Lustig's eyes, which killed the wink.
   - The heads were slightly small.
   - In readPaper, the arms were drawn across the newspaper.
   - In tipHat, the hand covered the face.
   - The run arms crossed the chest, and the hideFace hat sat on top of the head.
   - Fixes: hat raised and brim dip reduced, heads enlarged about 6%, arms put behind the paper with only the hands gripping the edges, the hat lifted high and clear, pumping run arms.
2. **Pass 2, full sheet.**
   - Smug and suspicious half-lids read as **sunglasses** on both Lustig and the Lady. They are now a lid arc with a separate pupil.
   - Lustig's moustache and smirk merged into a blob. The moustache is now thinner and the mouth lower.
   - The pearls read as buttons. The strand is now wider.
   - The towers' flags collided with the row-3 labels. I re-spaced the rows.
   - The passenger was invisible in the train window. I re-anchored him.
   - The rust was too faint. The patches are now bolder blotches with bigger flakes.
   - The kepi was too tall. I shortened it.
3. **Pass 3.**
   - Whisper didn't read. I moved the cupped hand to the mouth and added whisper strokes.
   - Poisson's hideFace read as a headless bowler. It is now the hat yanked down over his eyes, with the mouth and blush showing.
   - Flakes could fall below ground. They are now clamped.
4. **Pass 4, hidden poses.**
   - The newspaper headline was tiny. It now splits into two lines of Anton, sized to fit.
   - The Lady's seated skirt was boxy. It now drapes over the knees with a rounded curve.

**Current read:**
- The tower is instantly the Eiffel Tower at 0.42 and at 0.25: the arch, the three mustard platforms, the lattice and the flag.
- Lustig reads as a dapper 1920s con man in a pinstripe suit, fedora, spats and cane. The tipHat wink, with its glint, is the hero pose.
- At 25% the people keep their silhouettes: the fedora and cane, the kepi and cape, the cloche and red dress, and the round bowler man. Faces drop out, as they did in Ep 1.

## Files changed
- New:
  - `src/kit/figures/Gentleman.tsx`
  - `src/kit/figures/Lady.tsx`
  - `src/kit/figures/Gendarme.tsx`
  - `src/kit/figures/EiffelTower.tsx`
  - `src/kit/figures/Train.tsx`
  - `src/kit/figures/human.tsx`
  - `src/CastSheetEp02.tsx`
- Modified:
  - `src/Root.tsx`: added the `CastSheetEp02` Still.
  - `package.json`: added `still:cast02`.
- Rendered: `docs/screenshots/cast-sheet-ep02.png`. `cast-sheet.png` and `ep01-beat06.png` were re-rendered, byte-identical.
- Not touched: `shared.tsx`, all Ep 1 figures and kit files, `episodes/`, `public/`.

## Concerns / notes for the orchestrator
- **Small faces at phone size.** Lustig's features are fine-lined. At scene scale (≥0.8) the wink and smirk read. Below about 0.5 the wink mostly reads through the sparkle glint, which is kept at every scale. Scenes that need the wink should frame him at 0.8 or larger.
- **Side-on seated legs.** The `sit` pose uses the common poster cheat: a front-facing torso with side-on thighs toward `facing`, plus a side-on café chair. It suits table scenes viewed side-on. Set `chair={false}` if the scene draws its own chairs.
- **Train passenger is clipped to the window.** A waving hand cannot reach outside the window frame. It fits inside at the documented anchor.
- **The sign is unreadable at 25%.** "NOT FOR SALE" is illegible at 0.25 tower scale, as expected. Beat 11 should use the tower at about 0.55 or larger, where the sign reads clearly; this was checked in the hidden still.
- **No Paris skyline backdrop.** Beat 2 mentions a Paris skyline, which was not in Task 1's file list, so it is left for the scene task.
- **New helper file.** `human.tsx` was not in the brief's file list but avoids triplicating arm, leg and shoe code.
