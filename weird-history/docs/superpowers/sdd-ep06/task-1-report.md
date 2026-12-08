# Ep 6, Task 1 report: Napoleonic figures, rabbits, props and cast sheet

**Status:** DONE_WITH_CONCERNS (the concerns are minor: see the end)

## Files

Created:
- `src/kit/figures/napoleonic.tsx`: shared Ep 6 helpers. `Facing`, `dirOf`, `GREY`, `BootLeg`, `Sleeve`, `Bicorne` / `BICORNE_TOP` and `Musket`. Nothing from Ep 1–5 imports it.
- `src/kit/figures/Napoleon.tsx`
- `src/kit/figures/Berthier.tsx`
- `src/kit/figures/Rabbit.tsx` (`Rabbit`, `RabbitSwarm`)
- `src/kit/figures/Hunter.tsx`
- `src/kit/figures/Coach.tsx` (`Carriage`, `Horse`, `Coachman`)
- `src/kit/figures/HuntProps.tsx` (`RabbitCrate`, `TreatyScroll`, `MemoirBook`, `Farmer`)
- `src/CastSheetEp06.tsx`
- `docs/screenshots/cast-sheet-ep06.png` (rendered output)

Modified:
- `src/Root.tsx`: import, plus `<Still id="CastSheetEp06" … 1080x1920 />` after Ep05's.
- `package.json`: `"still:cast06": "remotion still src/index.ts CastSheetEp06 docs/screenshots/cast-sheet-ep06.png"`, verbatim from the brief.

No existing kit file was touched (`shared.tsx`, `human.tsx`, `medieval.tsx`, `Halftone.tsx` and `palette.ts` are only imported).

## Final interfaces

Every figure returns a `<g>`. x,y is the foot or base centre unless noted. Each takes `scale`. **`facing` accepts `"left" | "right" | 1 | -1`.** The existing kit uses `"left" | "right"`, and the dispatch note said `1 | -1`, so both work (`dirOf`). Animation is driven by props only: no `useCurrentFrame`. All colours come from `ink`.

- `Napoleon({ x, y, scale?, facing?, pose?: "stand"|"handInCoat"|"sign"|"point"|"aghast"|"run"|"victory", expression?: "proud"|"smug"|"shocked"|"glum", phase?, hatRabbit? })`
  - Scale 1 ≈ 335 px to the hat crown.
  - `expression` defaults by pose: aghast and run are shocked, victory is smug, the rest are proud.
  - `phase` drives `run` (e.g. `(f/12)%1`).
  - `hatRabbit` draws a smug paper rabbit on the bicorne that moves with the head, for beats 6 and 11.
  - Export `NAPOLEON_HAT_TOP` (local point on the crown) for placing a separate rabbit.
  - `sign` holds a quill only; the scroll is a separate `TreatyScroll`.
- `Berthier({ x, y, scale?, facing?, pose?: "stand"|"tick", phase?, ticks?=3 })`
  - Plumed bicorne, navy marshal's coat, and a clipboard held at the chest.
  - In `tick`, the quill rides the next unticked line and `phase` flicks it. `ticks` (0..5) sets the brick tick marks.
- `Rabbit({ x, y, scale?, facing?, pose?: "sit"|"hop"|"run"|"climb"|"smug", phase?, tint?: "khaki"|"paper", lite? })`
  - Scale 1 ≈ 110 px tall sitting.
  - hop and run: `phase` 0..1 is one full hop (lift arc, body pitch, stretch, swept ears, ground shadow).
  - sit and smug: `phase` twitches the ears. climb: `phase` reaches the paws.
  - The tail is always a paper cotton ball. The inner ear is brick at 0.38 opacity.
- `RabbitSwarm({ x, y, width, depth, count, progress, seed, facing?, rabbitScale?=0.5, hopRate?=7, wrap?=true })`
  - x,y is the centre of the band's front edge. `progress` is distance travelled in band widths, free-running (e.g. `frame/30*0.25`).
  - Seeded with mulberry32. Each rabbit gets a stratified lane, a depth, a speed of 0.8–1.2, a hop-phase offset, a tint (72% khaki) and a gait (25% run, otherwise hop).
  - Rabbits are sorted back to front and back rows are up to 45% smaller.
  - `wrap` gives an endless tide. With `wrap={false}` the rabbits travel past the band edge.
  - Rabbits render in `lite` mode: one filled and stroked path per shape, no misregistration plate, no whiskers or shadow. That is about 10 paths per rabbit.
- `Hunter({ x, y, scale?, facing?, pose?: "ready"|"shoulder", expression?: "neutral"|"startled", variant?: 0|1|2 })`: in `ready` the musket stands upright with its butt on the ground. In `shoulder` it rests on the shoulder, muzzle up and back. It is never levelled.
- `Carriage({ x, y, scale?, facing?, door?=0..1, wheelPhase?, passenger?, pole?=true })`
  - Scale 1 ≈ 500 px long.
  - The door is hinged on its front edge and swings toward the viewer, showing its paper inner face past 90°.
  - The window is a see-through hole (evenodd). `passenger` shows Napoleon's face and bicorne inside.
  - Imperial "N" in a laurel ring on the door. The wheels turn at matched rates.
  - Exports `CARRIAGE_BOX_SEAT`, `CARRIAGE_POLE_TIP` and `CARRIAGE_STEP` (local points).
- `Horse({ x, y, scale?, facing?, phase?, harness?=true })`: a dapple-grey (paper + khaki halftone) trotting horse. Diagonal legs move in pairs, and the body bobs with `phase`.
- `Coachman({ x, y, scale?, facing?, pose?: "whip"|"sit", phase?=0.72, reinsTo? })`
  - x,y is the seat point, so use `CARRIAGE_BOX_SEAT` through the carriage transform.
  - `whip`: the stick goes up, the lash loops back and then snaps up. A mustard crack burst shows above his head for phase 0.55–0.92. The whip only ever cracks in the air.
- `RabbitCrate({ x, y, scale?, open?=0..1, rabbits?=true })`: when shut, ears poke through the lid. When open, the slatted door drops into a ramp and a paper rabbit peeks from the dark doorway.
- `TreatyScroll({ x, y, scale?, signed?=1 })`: "TREATY / OF TILSIT" in Anton and Oswald, with ruled lines, an animatable "N" signature flourish (`signed` 0..1) and a brick wax seal.
- `MemoirBook({ x, y, scale?, open?=0..1 })`
  - Shut, the brick cover reads "MEMOIRS · GEN. THIÉBAULT" in mustard.
  - The cover swings open around the spine. The book recentres so the open spread is centred on x.
  - The right page has a small rabbit sketch.
- `Farmer({ x, y, scale?, facing?, carrying?=false })`: smock, straw hat and neckerchief, with a wide grin. `carrying` holds out a small `RabbitCrate`. Export `FARMER_CRATE_AT`.

## Cast sheet (`docs/screenshots/cast-sheet-ep06.png`)

- Row 1: Napoleon at 0.78 scale in handInCoat (proud), sign (smug), aghast (shocked) and victory (glum, with the hat rabbit).
- Row 2: all 5 rabbit poses in khaki, then all 5 in paper (alternating facing), then a 90-rabbit swarm strip at 30%.
- Row 3: Berthier ticking, two hunters (shouldered and upright), the carriage with door half-open, passenger, horse and the coachman cracking the whip, and the crate shut and open.
- Row 4: the treaty scroll, the memoirs shut and open, and the farmer carrying a crate.

## Verification

- `npx tsc --noEmit`: clean.
- `npm run still:cast06`: renders. I viewed and iterated about 5 times:
  - grey coat halftone made finer
  - hat raised and head enlarged so expressions read at 0.78
  - nose and mouth reworked so he doesn't read as moustached
  - hop foot attached to the body
  - climb pose fixed
  - swarm thinned (stratified lanes, lighter line weight, wider ears)
  - horse head and neck reworked
  - mirrored "N" on the seal fixed
- Rabbits read as rabbits at 0.8 and as a swarm at 30%. Napoleon reads as Napoleon: broadside black bicorne with tricolour cockade, forelock, grey greatcoat over a navy and paper uniform, boots, hand in waistcoat. No short-joke proportions: the legs were lengthened.
- Regression: I re-rendered CastSheet and CastSheetEp02–05 to the scratchpad. All 5 md5s match the existing PNGs on the first render:
  - cast-sheet 3460566f…
  - ep02 358295ac…
  - ep03 04652816…
  - ep04 208a2fd1…
  - ep05 745a4ce2…
- No PNGs in the project root.

## Concerns

1. **The "grey" coat** is paper with a fine navy halftone (a local pattern registered per Napoleon instance, 6-unit spacing). It reads as a light blue-grey, not a flat grey. That is deliberate, to stay ink-only. Say if a darker grey is wanted.
2. **The facing type** accepts both `"left"|"right"` and `1|-1`. Scene authors can use either.
3. **The swarm strip on the sheet** looks scattered in this still, because it is a single frame of wrapping lanes. In motion it should flow as a tide. For a denser charge, raise `count` or `rabbitScale`, or layer two swarms.
4. **Berthier's clipboard** is deliberately anachronistic. It was asked for in the brief.
5. **Faces at small scale:** Napoleon's expressions read at 0.78. Below about 0.45 the LOD drops cheek blush and fine lines, so keep any expression close-ups at 0.7 or larger.
