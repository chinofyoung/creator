# Task 1 report: Ep04 1919 Boston figures, props and cast sheet

**Status:** DONE_WITH_CONCERNS (all minor; listed at the end)

## Files

New, all in `src/kit/figures/` unless a path is given:
- `molasses.tsx` (71 lines): the shared molasses ink. It has `MolassesDefs` (a per-figure dense outline-dot pattern sized in screen px), `MolassesPlate`, `Gloss` (a mustard highlight with a paper glint) and `dripPath`.
- `MolassesTank.tsx` (337)
- `MolassesWave.tsx` (213): `MolassesWave` and `MolassesPool`
- `Boston1919.tsx` (312): `Tenements`, `WoodenBuilding` and `Wagon`. It re-exports `ElevatedRailway`.
- `ElevatedRailway.tsx` (194): split out to keep `Boston1919.tsx` short.
- `Rescuer.tsx` (233)
- `Bostonian.tsx` (163)
- `Courtroom.tsx` (237): `JudgeBench`, `Judge` and `Blueprint`
- `src/CastSheetEp04.tsx` (121)

Modified:
- `src/Root.tsx`: added the `CastSheetEp04` import and `<Still id="CastSheetEp04" .../>`.
- `package.json`: added `still:cast04`, exactly as the brief gives it.

No existing kit file was touched. `shared.tsx`, `human.tsx`, `medieval.tsx`, `palette.ts`, `Halftone.tsx` and `Gentleman.tsx` are unchanged. The new files only import from them.

## Molasses ink (the colour rule)

Molasses is a brick plate with a dense **outline** halftone overprint. The pattern has two dots per cell at radius 0.36 of the spacing, a 7 px screen pitch and a 30° rotation, and covers about 75–80% of the plate. The result reads as dark red-brown. Mustard bands (`Gloss`) give the glossy amber edge, and thin paper dashes give the specular glint.

Each molasses figure registers its own pattern ids (`${id}-mol` and `${id}-molLite`) through `useFigureId`. The pitch is set in screen pixels, so the texture looks the same at any scale. Nothing is added to the shared `HalftoneDefs`.

## Exported API (for later tasks)

All of these are SVG `<g>` components. `x,y` is the foot or base centre. The parent svg needs `<HalftoneDefs/>`, since the figures use `ht-navy`, `ht-brick`, `ht-khaki` and `ht-mustard`. They use only the `ink` palette, the `strokeFor`/`offFor` outlines and the misregistration offset.

```tsx
// MolassesTank.tsx — scale 1 ≈ 450 px wide, 490 px tall to the roof vent; the footing's front edge sits on y
<MolassesTank x y scale?
  leak?: number    // 0..1 drips ooze from seams (10 drips, revealed in order, growing); puddle at the foot from 0.3
  paint?: number   // 0..1 brown coat sweeps left→right with a ragged wet edge, hiding the drips
  roller?: boolean // default true: a vertical roller + pole rides the wet edge while 0<paint<1
  burst?: number   // 0..0.55 rivets pop one by one up the seam (spark + flying rivet);
                   // 0.55..1 the seam splits (bare-steel lips, dark pouring void, crack up the seam) and a gush spreads at the foot
/>
export const TANK_BURST_SEAM_X = 34;          // local x of the failing seam
export const TANK_TOP: [number, number];      // roof apex [0, -530], local (for a gauge / tag)
export const TANK_RADIUS = 210;
// Beat 3: <MolassesTank leak={1} paint={interpolate(f,[a,b],[0,1])} />
// Beat 4: <MolassesTank paint={1} burst={interpolate(f,[a,b],[0,1])} />  (the white flash is the scene's job)

// MolassesWave.tsx — scale 1 ≈ 850 px long; crest 520 px at height 1
<MolassesWave x y scale? progress?: number /* 0 steep peak → 1 plunging curl; streaks/strands/globs animate with it */
  height?: number /* vertical stretch, default 1 */ facing?: "left"|"right" /* travel direction, default right */ />
export const WAVE_CREST = 520;
export const WAVE_TOE: [number, number] = [330, 380];   // front toe x at progress 0 / 1 (local, facing right)
// Beat 5: slide x across the frame and animate progress = (frame / 40) % 1, or 0→1 once.

<MolassesPool x y width level phase? />  // unscaled parent units: x = centre, y = street line (bottom), surface at y - level
// Beat 7: <MolassesPool x={540} y={streetY+4} width={1000} level={34} />  (about doorstep height for Tenements at 0.3)

// Boston1919.tsx
<Tenements x y scale? variant?: 0|1|2 />    // scale 1 ≈ 620 wide, up to 560 tall; 3 attached brick buildings, cornices, awnings, stoops, a fire escape
<ElevatedRailway x y scale? span?: number /* default 900, columns every 220 */
  bend?: number /* 0..1 middle column buckles, girder kinks/sags at x=0 */
  train?: boolean trainX?: number /* car centre, default -span*0.28; it tilts with the deck */ />
export const EL_DECK = { bottom: -300, top: -356, rail: -374 };   // local heights
<WoodenBuilding x y scale? collapse?: number /* 0..1 racks right, sags, past ~0.6 a heap of planks */ />  // ≈340 wide, 400 tall
<Wagon x y scale? facing? tip?: number /* 0..1 rolls onto its side */ />   // ≈330 long; barrels, no horse

// Rescuer.tsx — scale 1 ≈ 330 px tall
<Rescuer x y scale? facing? variant?: "firefighter"|"sailor" pose?: "stand"|"wade"|"pullRope"
  phase?: number /* 0..1; use (frame/48)%1 for slow wading steps or rope heaves */ ropeLength?: number /* default 300 */ />
export const RESCUER_KNEE_Y = -74;  // knee height at scale 1
// Wading knee-deep: draw the Rescuer, then
//   <MolassesPool x={rx} y={groundY + 4} width={...} level={-RESCUER_KNEE_Y * s + 4} />
// The firefighter carries a lantern (stand/wade). The sailor has a rope coil (stand/wade) or hauls a rope running out ahead (pullRope).

// Bostonian.tsx — scale 1 ≈ 300 px tall; built to read at 0.2–0.3
<Bostonian x y scale? facing? variant?: "man"|"woman" pose?: "run"|"stroll"|"stand"
  phase?: number /* run: (frame/14)%1, stroll: (frame/30)%1 */ tint?: "navy"|"khaki"|"brick"|"navy2" />
// Man: overcoat and khaki flat cap. Woman: long belted coat and a navy brimmed hat. The run pose has speed ticks behind it.

// Courtroom.tsx
<JudgeBench x y scale? />                         // ≈560 wide, 300 tall
export const BENCH_TOP = 300;
<Judge x y scale? facing? gavel?: number /* 0 raised → 1 struck on the block; impact lines from 0.9 */ />
// Layer: <JudgeBench x={bx} y={by} scale={s}/> then <Judge x={bx} y={by - BENCH_TOP*s} scale={s} gavel={g}/>
<Blueprint x y scale? stamp?: string|boolean /* true = "UNSAFE" */ stampProgress?: number /* 0..1 slam 1.5×→1× */ title?: string />
// ≈400 × 290 px, bottom-centre anchor.

// Company man and engineer: reuse Ep 2's Gentleman, do not duplicate it.
<Gentleman variant="dealer" tint="navy2" pose="point" expression="smug" />   // company man (as on the sheet)
<Gentleman variant="dealer" tint="brick" ... />                              // engineer (spectacles), e.g. pose="stand"
```

## Tone

- No figure is drawn caught in, or near, the wave. The Bostonians have no "fall" or "caught" pose, only run, stroll and stand.
- No gore anywhere. The collapsed building is only planks, and the wagon has no horse.
- Rescuers are stern or straining, with no comic expressions.
- The courtroom figures are plain. The judge is stern and elderly, and the company man uses the existing smug Gentleman expression.

## Verification

1. `npm run typecheck`: clean (`tsc --noEmit`, no output).
2. `npm run still:cast04` writes `docs/screenshots/cast-sheet-ep04.png`. I iterated over 5 renders:
   - **Pass 1:** the painted coat read as brick-red, the burst split was invisible against the brown paint, the tank footing overlapped its labels, the judge was undersized with the gavel over his head, and there were layout collisions.
   - **Pass 2:** the paint got an extra outline overprint and now reads dark brown. I added viscous strands on the wave lip and a thicker gloss band, made the wave at progress 0 more of a peak, rebuilt the roller, scaled the judge 1.3× internally and set the gavel arc to −62°→50°.
   - **Pass 3:** the burst gap now shows bare navy steel lips, a near-black pouring void with gloss runs and a crack continuing up the seam. It reads clearly.
   - **Passes 4–5:** a longer runner stride and less hip drop.

   Final reads, all checked by eye at full size and in zoomed crops:
   - **Molasses:** dark, glossy and thick on the wave, the pool, the drips, the paint and the burst gush.
   - **Tank:** reads as a riveted steel cylinder with plate courses, a cone roof, a ladder, a railing and a valve pipe.
   - **Elevated railway:** reads as a steel lattice trestle, both straight and bent, with the stopped car tilting.
   - **Runners at 25%:** read as people running away.
   - **Courtroom:** reads as a courtroom (bench, seal, robed judge, gavel and block).
3. md5 regression. I re-rendered the Ep 1–3 cast sheets to the scratchpad and compared them with the committed PNGs:
   ```
   cast-sheet.png        3460566fa57447c8d04e29dc0177bab4  == re-render 3460566fa57447c8d04e29dc0177bab4
   cast-sheet-ep02.png   358295acdd8d33b8c795c34f7e3ce7bd  == re-render 358295acdd8d33b8c795c34f7e3ce7bd
   cast-sheet-ep03.png   0465281617bbef6d59ae032d3c31887d  == re-render 0465281617bbef6d59ae032d3c31887d
   ```
   All three are byte-identical, and the original PNGs were not overwritten.

## Concerns (minor)

1. **Tank proportions.** The real tank was about 90 ft across and 50 ft tall, so wider than tall. Mine is about as tall as it is wide (plus the roof), to look imposing in a 9:16 frame. The blueprint labels say "90 FT" and "50 FT" but its drawing has the same taller proportion. If accuracy matters more, flatten the wall (`T`), or the controller can accept it as poster licence.
2. **Wave progress range.** The difference between progress 0 and 1 is moderate: a peaked lip versus a curl that reaches further and plunges. The motion comes mostly from the curl, the drifting flow streaks, the strands and the globs. Scenes may also want to animate `x` and `height` for drama.
3. **Painted tank rivets** stay visible as paper dots over the brown coat. This is intentional, so it still reads as riveted steel, but it makes the painted wall busy at small scales.
4. **Tiny men's caps.** At 25% the man's flat cap reads a little like a helmet. The figures still read clearly as people running.
5. **Mixed scale units.** `MolassesPool` takes `width` and `level` in parent units with no `scale` prop, as the brief's signature gives it. All the other components scale.

---

## Fix round 1

### 1. MolassesWave: `progress` now changes the shape clearly
The wave now has **three keyframes** instead of two (`src/kit/figures/MolassesWave.tsx`). They share one path structure, and each half of the progress range is smoothstep-interpolated:
- **KA** (progress 0): a low, leaning hump. The crest is about 0.7× height and the toe sits at x 240.
- **KM** (progress 0.5): a tall, steep peak with a forming lip. The crest is 1.0× height and the toe sits at x 330.
- **KB** (progress 1): a towering crest of about 1.12× height, curled far forward (the lip reaches x about 486) into a clear overhang with a hollow barrel beneath. The toe pushes out to x 430.

The strands, globs and drips still follow the lip tip, so they hang and fall off the front as it rolls.

The props are unchanged. `WAVE_TOE` is now `[240, 430]`, its toe x at progress 0 and 1, and the `WAVE_CREST` doc notes that the crest runs from 0.7× to 1.12×. I checked the cast sheet row by eye: the three wave states are clearly distinct.

### 2. Judge face: dignified, no mask
In `src/kit/figures/Courtroom.tsx` I removed the white brow strokes and the heavy spectacle rings. I also replaced `MedFace "stern"`, whose stroke widths read heavy at the judge's 1.3× internal scale, with a small custom face drawn on the skin-ink head:
- small dot eyes and soft brick-halftone cheeks
- thin, gently arched outline brows
- a thin nose and a calm closed mouth
- thin outline spectacles with paper lenses at 30% fill and short temple arms

The white side hair is kept, and the unused `MedFace` import was dropped. I checked a zoomed crop: he now reads as a calm elderly judge.

### Commands and outputs
- `npm run typecheck`: `tsc --noEmit`, clean.
- `npm run still:cast04` (sandbox off) renders `docs/screenshots/cast-sheet-ep04.png`. I viewed it, including zoomed crops of the wave row and the judge.
- Ep 1–3 regression: I re-rendered the three cast sheets to the scratchpad and compared md5s.
  ```
  cast-sheet.png       3460566fa57447c8d04e29dc0177bab4 == 3460566fa57447c8d04e29dc0177bab4
  cast-sheet-ep02.png  358295acdd8d33b8c795c34f7e3ce7bd == 358295acdd8d33b8c795c34f7e3ce7bd
  cast-sheet-ep03.png  0465281617bbef6d59ae032d3c31887d == 0465281617bbef6d59ae032d3c31887d
  ```
  All three are byte-identical.

I touched no other files. `MolassesWave.tsx` is now 227 lines and `Courtroom.tsx` is 254.
