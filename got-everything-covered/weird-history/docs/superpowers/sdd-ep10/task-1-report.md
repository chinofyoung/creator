# Task 1 report: Ep10 figures, props, cast sheet

**Status:** DONE_WITH_CONCERNS (the concerns are about look and feel only)

## Files
- Created `src/kit/figures/Victorian.tsx`: Gentleman1858, MP, Worker, Bazalgette.
- Created `src/kit/figures/Westminster.tsx`: Westminster, Chamber.
- Created `src/kit/figures/StinkProps.tsx`: StinkRibbon, Thames, SewerOutflow, Debris, Thermometer, Curtain, WaterGlass, SewerCrossSection, VictorianSkyline, Bridge.
- Created `src/CastSheetEp10.tsx`.
- Modified `src/Root.tsx`: added the import and `<Still id="CastSheetEp10" … 1080x1920 />`.
- Modified `package.json`: added `"still:cast10"`, exactly as the brief gives it.
- Output: `docs/screenshots/cast-sheet-ep10.png`.
- I did not modify any existing kit file. I did not touch `src/episodes/ep08/`.

## Exported interfaces
All figures use these conventions:
- Each returns a `<g>`.
- `facing` takes `"left" | "right" | 1 | -1`.
- Outline widths go through `strokeFor` / `useScreenScale`, so `ParentScale` works.
- `<HalftoneDefs/>` must be in the parent svg.
- Stroke-based props that are not scaled take `width` instead of `scale`.

### Victorian.tsx
People are on the Londoner/pigwar rig: feet at y=0, scale 1 ≈ 300 px to the crown, and top hats add about 85 px.
- `Gentleman1858 { x, y, scale?=1, facing?="right", pose?: "pinch"|"reel"|"relief" ="pinch" }`
  - pinch: squeezed eyes, his hand clamped on his nose, and a queasy khaki halftone on his lower face.
  - reel: leans back, a hanky over his face, his hat flying off, his back arm flung out.
  - relief: closed-eye smile, thumb at his lapel.
  - Dress: navy2 frock coat, brick waistcoat, khaki trousers, black top hat.
- `MP { x, y, scale?=1, facing?, pose?: "cough"|"fan"|"gesture"|"vote" ="cough", variant?: 0|1|2 =0, phase?=0 }`
  - Dress: black frock coat (solid navy), navy2 trousers, top hat.
  - variant 0: mutton-chops and a mustard waistcoat. 1: beard and brick. 2: moustache and khaki.
  - `phase` flaps the order paper in "fan".
  - cough draws puffs; vote draws "Aye!" tick marks.
- `Worker { x, y, scale?=1, facing?, pose?: "hang"|"dig" ="hang" }`
  - hang: both hands up at `WORKER_GRIP: [Pt, Pt]` = `[[-30,-356],[34,-360]]` (worker-local), cheeks puffed. Lay a curtain rod through those two points.
  - dig: crouched over a shovel in a clod of earth.
- `Bazalgette { x, y, scale?=1, facing?, pose?: "proud"|"plans" ="proud" }`
  - Walrus moustache and mutton-chops, top hat with a brick band, brick cravat, mustard waistcoat.
  - proud: fist on hip, rolled plan held upright.
  - plans: holds an unrolled sewer plan.
- Also exported: the types `Facing`, `Gentleman1858Pose`, `MPPose`, `WorkerPose`, `BazalgettePose` and the `*Props` types.

### Westminster.tsx
- `Westminster { x, y, scale?=1 }`
  - x,y is the base centre at the riverside terrace.
  - Scale 1 is about 900 px wide; the clock tower is about 630 px tall.
  - Navy2 silhouette with mustard lit Gothic windows. Victoria Tower on the left, the central spire, two pavilions, and the clock tower on the right with a paper and mustard clock face.
  - Other exports, in local units: `WM_LEFT=-460`, `WM_RIGHT=440`, `WESTMINSTER_WINDOWS: Pt[]` (four facade windows where stink ribbons can curl in) and `WM_CLOCK: Pt = [370,-420]`.
- `Chamber { x, y, width }`
  - x,y is the bottom centre. The room is drawn `CHAMBER_H` = 0.95 × width tall, above y.
  - Contents: brick back wall, mustard Gothic windows, the Speaker's canopied chair, khaki bench tiers on both sides, navy2 floor with the red lines, and the Table of the House with the mace.
  - `CHAMBER_BENCHES: Pt[]` gives standing spots as fractions of width.

### StinkProps.tsx
- `StinkRibbon { x, y, scale?=1, phase?=0, length?=300 }`
  - x,y is the base point.
  - A tapering wavy khaki band with a mustard core, an outline and a curl at the tip. The waves travel up as `phase` goes 0→1, which makes it loop.
  - Animate `length` from 0 upward to grow a ribbon. Returns null when `length` is under 4.
- `Thames { x, y, width, height, murk?=0, bubble?: boolean|number, phase?=0 }`
  - x,y is the centre of the surface line; the water fills down to y+height.
  - murk 0: navy2 with paper waves. murk 1: khaki with a dense outline-halftone overprint, outline waves and drifting mustard scum.
  - `bubble`: true, or 0..1 for how hard it is "cooking". Bubbles rise and pop, and domes bloop at the surface.
  - `phase` = frame/30 drives the drift.
- `SewerOutflow { x, y, scale?=1, flow?=1, phase?=0 }`
  - x,y is the pipe-mouth centre in a brick wall.
  - The pour lands `OUTFLOW_DROP` (200 local) lower, so put the river surface at `y + OUTFLOW_DROP*scale`.
- `Debris { x, y, kind?: "boot"|"bottle" ="boot", bob?=0, scale?=1 }`
  - x,y is the waterline. Everything below y+2 is clipped away, so it sits in any water. Draws ripple lines.
- `Thermometer { x, y, scale?=1, level?=0.5 }`
  - x,y is the bottom centre; about 340 px tall at scale 1.
  - Brick mercury on a mustard board. Above level 0.8, brick heat ticks flare out.
- `Curtain { x, y, scale?=1, wet?: boolean|number, phase?=0 }`
  - x,y is the rod centre; about 300×380 at scale 1.
  - Brick drapes on a brass rod. Wet adds a navy soak tint, sheen streaks, a sagging hem and falling drips.
- `WaterGlass { x, y, scale?=1, murk?=1 }`
  - x,y is the bottom centre.
  - Clear navy2, turning murky khaki with the outline overprint, specks and tiny comma-shaped "germs" (cholera is comma-shaped).
- `SewerCrossSection { x, y, width, reveal?=1 }`
  - x,y is the centre of the street surface.
  - Terrace houses and a lamp sit about 0.2 × width above it; the cut ground runs 0.95 × width below.
  - The network: drain shafts → laterals → intercepting sewers → a giant end-on brick egg main, with two tiny Workers inside for scale (nested with `ParentScale`). Navy2 water and paper flow chevrons.
  - `reveal` uncovers the network as a circle growing from the main. `SEWER_MAIN_DEPTH` = 0.56 × width.
- `VictorianSkyline { x, y, width, modern?=false }`
  - x,y is the centre of the ground line.
  - 1858: St Paul's, spires, the clock tower, rooftops with chimneys and paper smoke puffs.
  - modern: adds the Shard, the Gherkin, glass towers and the London Eye, and drops the smoke.
- `Bridge { x, y, width }`
  - Not scaled. x,y is the water line.
  - Khaki stone arches (about one per 190 px), balustrade and mustard lamps.
  - The deck is `BRIDGE_DECK` = 110 px above y; stand people at `y - BRIDGE_DECK`.

## Verification
- `npx tsc --noEmit`: clean.
- `npm run still:cast10` rendered `docs/screenshots/cast-sheet-ep10.png`. I viewed it and went through four rounds of fixes:
  - Raised the top hats.
  - Reworked the reel pose so the hanky reads and the hat flies off.
  - Made the MP coats solid dark navy and dropped the polka-dot trousers.
  - Gave the stink ribbons more waves and less amplitude.
  - Debris now clips at the waterline instead of using a mismatched water patch.
  - Made the sewer bricks and egg main bigger and grander.
  - Fixed the houses overflowing the frame and the window rows running through the pavilions.
  - Fixed label collisions.
- Ep01–09 cast sheets: I re-rendered all nine (`CastSheet`, `CastSheetEp02`…`Ep09`) to the scratchpad and compared md5s against `docs/screenshots/cast-sheet*.png`. All 9 are byte-identical, with no anti-aliasing diffs.

## Concerns
1. **Stink ribbons:** they read as poster stink lines, especially in groups of three. At small sizes the heavy outline can also suggest worms or flames. Scenes should group them in threes, give each its own phase, and pair them with the nose-pinch or cough for an instant read.
2. **Chamber benches:** the tiers read as stepped benches but are a little "staircase"-like. They are mostly background behind the MPs, so that should be fine.
3. **Westminster:** recognisable as a poster silhouette (clock tower, Victoria Tower, central spire, Gothic river front). The clock tower is a little stocky next to the real thing.
4. **Bridge:** on the sheet it is shown at 0.35 inside a `ParentScale` wrapper, so its lines look thin there. Scenes use it unscaled.
5. **Curtain `wet`:** suggests the chloride-of-lime soak with a darker tint, sheen and drips. There is no white chemical residue, because there is no white ink beyond paper.

## Fix round 1

Response to `task-1-review.md`. I edited only `StinkProps.tsx`, `Westminster.tsx` and `CastSheetEp10.tsx`.

- **I1, Debris:**
  - Boot: now navy2 leather with a navy toe cap, a khaki collar and pull loop, a khaki tongue, paper eyelets with criss-cross laces, a black sole with a dashed welt, a heel block and a flapping toe. It floats tilted with the sole above the waterline.
  - Bottle: now a proper silhouette: round body, sloping shoulders, long neck, lip ring, mustard cork, paper label with brick lines, and a paper highlight stripe on the body and neck. It tilts -58° ±10° with `bob`, on top of the existing rocking.
  - Both read clearly at 0.6 on the sheet.
  - Interface unchanged. The scale-1 doc note now says about 130 px.
- **I2, StinkRibbon:**
  - Wider band (W 48, was 32).
  - Gentler waves (amplitude 7→17, one wave per 150 px).
  - Thins steadily to a soft wisp at the top.
  - The mustard core is wider (0.26 W) and drawn at every LOD.
  - Outline weight is now 0.62 × the figure stroke.
  - The tip curl is replaced by the classic cartoon tip: two small puffs drifting off (khaki and mustard, wobbling with `phase`) and three stink ticks.
  - The sheet now shows the ribbons at scale 0.8, and they read as smell.
  - Interface unchanged.
- **M1, Chamber:** added a dark timbered ceiling band with mustard ribs and a hanging lantern, plus faint side-wall lines angling in, so the bench tiers sit inside a room.
- **Verification:**
  - `npx tsc --noEmit` is clean.
  - `npm run still:cast10` re-rendered, and I viewed it (zoomed crops of the ribbons, the river and debris, and the chamber).
  - All Ep01–09 cast sheets were re-rendered to the scratchpad and are md5-identical to `docs/screenshots/cast-sheet*.png`.
- **Remaining note:** the ribbon base is still broad and flat, so a lone ribbon can look slightly horn-like. Groups of three with the puffs and ticks read as stink.
