# Task 1 report: animated noir kit, Ep01 evidence art, kit sheet

Status: DONE_WITH_CONCERNS (the concerns are minor; see the end).

## Verification
- `npx tsc --noEmit`: clean.
- I rendered `npm run still:kit`, `still:hook` and `still:beat` and viewed all three. I also viewed the kit sheet scaled to 0.36, which is roughly what a phone shows.
  - All 13 scenes read at phone size, each with one dominant silhouette.
  - RailScene is still the weak one. It is legacy, and EmptyDeck replaces it for Ep01.
- **Style stills:** these match the approved PNGs (I diffed them side by side against copies of the originals). The only differences:
  - The hook caption pill now ends at about x=935, where it used to reach about 995. I measured this from the pixels; the beat pill ends at about x=912.
  - Text in the beat pill is a little smaller, because the sizing rule is now applied consistently.
  - Stamps use weight 800, as the spec says (the style test used 900).
  - Small stamps (LAST ENTRY) have a border of at least 6 px, where it used to be a fixed 8.
- PNGs are only in `docs/screenshots/`: `kit-sheet.png`, `noir-style-hook.png` and `noir-style-beat.png`.

## Files
- `src/kit/`:
  - `inks.ts`
  - `fonts.ts`
  - `anim.ts`
  - `desk.tsx`
  - `paper.tsx`, which re-exports `marks.tsx`
  - `marks.tsx`
  - `type.tsx`
  - `Caption.tsx`
  - `index.ts`
- `src/kit/scenes/`:
  - `tones.tsx`
  - `styletest.tsx` (ShipScene, CabinScene, RailScene, moved here)
  - `ship.tsx`
  - `map.tsx`
  - `hold.tsx`
  - `deck.tsx`
  - `sea.tsx`
  - `cargo.tsx`
  - `index.ts`
- `src/noir/kit.tsx` and `src/noir/scenes.tsx` now only re-export from `src/kit`. NoirHook and NoirBeat are unchanged and still render.
- `src/KitSheet.tsx` (2160x4320) is registered in `src/Root.tsx`.
- `package.json` has `"still:kit"`.

Import everything from `src/kit` (`import { Print, Stamp, ShipScene, ... } from "../../kit"`).

## Animation contract
Every component is a pure function of its props. Callers derive 0..1 values from their own frame and pass them in.

Helpers in `anim.ts`:
- `clamp01`
- `seg(p, a, b)`
- `progressAt(frame, start, durationFrames)`
- `easeOutCubic`, `easeInCubic`, `easeInOutCubic` and `easeOutBack`
- `lerp`
- `slideIn(enter, from)`
- `useSvgId(prefix)`

Every SVG id is now unique to its instance, so the same component or scene can appear many times on one frame.

## Constants (`inks.ts`, `fonts.ts`)
- The inks are exported as `INK`, `SLATE`, `SLATE_MID`, `FOG`, `MANILA`, `MANILA_SHADE`, `PHOTO` and `RED`, using the exact brief values.
- Frame size: `W=1080`, `H=1920`.
- `SAFE = { top: 154, bottom: 1498, right: 950, left: 130 }`.
- `rng(seed)`.
- Fonts:
  - `TYPE` is Special Elite.
  - `TITLE` is Big Shoulders Stencil; use weight 800.
  - `CAPTION` is Oswald; use weight 700.
  - `MARKER` is Permanent Marker.

## Desk (`desk.tsx`)
- `<Desk cx? cy? w? h? />` draws the lamp pool. The default centre is (540, 980).
- `<LampAndVignette cx? cy? flicker={0..1} w? h? />`: at `flicker` 0 the lamp is steady; at 1 it is in the deepest dip. Drive it with a short pulse, for example `flicker = Math.sin(seg(f, a, a+8) * Math.PI)`.
- `<Grain seed? opacity? w? h? />`: change `seed` per frame for live grain.
- `<Fibres w h strength? />`.

## Paper (`paper.tsx`)
**`Folder`:** `<Folder x y w h rot? tabX?=40 tabW? open={0..1} label? cover? children? />`
- `(x, y)` is the top-left of the folder body; the 74 px tab sits above `y`.
- At `open` 1 the folder is open, as in the style test.
- Animate `open` from 1 to 0 and the front cover swings over from the left spine (CSS 3D, rotateY) and lies flat. It is edge-on at 0.5, so don't hold a frame there.
- `cover` renders on the cover's face. A CASE OPEN stamp can be placed in frame coords on top of the folder.

**`TabLabel`:** `<TabLabel text size?=30 progress? />` types the tab label on.

**`Sheet`:** `<Sheet x y w h rot? color? shadow? transform? opacity? />`
- This is plain paper.
- `transform` is prepended before the resting rotation.

**`Print`:** `<Print x y w h rot? scene={<XScene/>} label? labelSize?=34 labelAlign? labelProgress? clip? pin? enter={0..1} from?="right" border?=26 bottom? />`
- `enter` slides the print in from `from` (left, right, bottom or top). It arrives lifted, with a bigger shadow and an extra spin, then settles with a small wobble.
- At `enter` 0 the print is not rendered.
- With `pin`, the pin presses in over `enter` 0.86 to 1.
- `clip` is `true` or `{ x?, rot? }`.
- `pin` is `true` or `{ x?, y? }`.
- `label` is a typed exhibit label in the bottom margin, and makes that margin taller automatically. `labelProgress` types it on.
- Legacy `children`, `footer` and `id` still work.

**`IndexCard`:** `<IndexCard x y w h rot? title lines?=[] size?=38 titleSize?=34 typeProgress={0..1} enter={0..1} from?="left" pin? children? />`
- It has a red rule under the title and blue rules under each line.
- `typeProgress` types the title, then the lines.
- `children` sit on the card in card coords, for example a `Stamp` or a `MarkerCircle` around a "10".

**Other paper components:**
- `<PaperClip x y rot? scale? />`
- `<Pin x y size?=34 progress? />`: pops and presses in.
- `<CoffeeRing x y r opacity? />`
- `<HalftoneScreen w h />`

## Marks (`marks.tsx`; also exported through `paper.tsx`)
- **`RedString`:** `<RedString from={[x,y]} to={[x,y]} progress={0..1} sag?=26 w? h? />`. Pass `pts=[[x,y],...]` instead for a chain. `progress` draws it from the first point. It renders on a W x H layer, so use frame coords.
- **`Stamp`:** `<Stamp x y text rot?=-8 size?=104 progress={0..1} sub? />`
  - It is centred on (x, y).
  - Over `progress` 0 to 0.6 it drops from 2x scale and fades its ink up; it undershoots to 0.94, then settles to 1 by `progress` 1.
  - At 0 it is not rendered.
- **`MarkerCircle`:** `<MarkerCircle x y rx ry? rot?=-6 progress={0..1} strokeWidth?=7 seed? />` is a hand-drawn loop that overshoots its start, drawn over `progress`.
- **`MarkerNote`:** `<MarkerNote text x y size?=96 rot?=-8 progress={0..1} />` wipes on from left to right, for example "9 DAYS" or "?".
- **`MarkerArrow`:** `<MarkerArrow from to bend?=0.18 progress={0..1} dashed? strokeWidth?=6 w? h? />` draws the shaft, then the head pops in. `dashed` gives the red dotted arrow for beat 8.

## Type (`type.tsx`)
**`Typed`:** `<Typed text|lines x? y? size?=34 lh?=1.45 color?=INK progress={0..1} caret?=true rot? style? />`
- It reveals one character at a time.
- The unrevealed text keeps its space, so the layout never jumps.
- A caret shows while `progress` is between 0 and 1.
- It positions itself absolutely when `x` or `y` is given.

**`StencilTitle`:** `<StencilTitle lines={["THE SHIP THAT", { text: "SAILED ITSELF", size: 168 }]} x y size?=120 progress={0..1} color?=MANILA lh?=0.9 width? rot? />`
- Each line thuds in: it drops from 1.3x, undershoots, then settles.
- The lines are staggered, so all of them have landed by `progress` 1.
- It uses weight 800 with the approved text shadow.

## Caption (`Caption.tsx`)
**`CaptionPill`:** `<CaptionPill text="… [KEY] …" y? bottom?=1490 size?=66 enter? maxRight?=950 />`
- The bracketed keyword gets the red tag. Punctuation that touches it ("[Mary Celeste].") is glued on with no space.
- The pill is centred on the frame, so its right edge is ≤ 950 and its left edge ≥ 130.
- Long text shrinks first: a single line can go down to 80%. Then it wraps onto up to 4 balanced lines at 85% or 80% size, and as a last resort it shrinks further.
- Oswald widths are measured in the render browser, and I checked them against rendered pills to within 1%.
- Anchoring: if you pass `y`, the pill's top edge sits there. Otherwise its bottom edge sits at `bottom` (1490), so wrapped pills grow upward and never cross 1498. Task 3 should omit `y`.
- `enter` pops the pill in.
- `layoutCaption(text, size?, maxRight?)` is exported. It is a pure function that returns `{ size, lines, pillMax }`.

## Scenes (`src/kit/scenes`)
Every scene takes `<XScene w? h? drift? />`.
- It fills its box; omit `w` and `h` inside a Print.
- The drawing area is 800x620, scaled to cover the box (`xMidYMid slice`), so prints with an image area near 1.29:1 crop nothing.
- `drift` is an optional 0..1 value that moves fog, water or ropes slowly.

| Scene | Beat | Silhouette |
|---|---|---|
| `ShipScene` | 1 | The approved ghost brigantine in fog (`drift` moves the fog) |
| `CabinScene` | (style test) | The cabin table under the porthole |
| `RailScene` | (style test only) | Superseded by EmptyDeck |
| `AtlanticRoute` | 2 | A duotone North Atlantic: dark coasts on a pale sea, with a graticule, the Azores, a dotted route from NEW YORK to GENOA and typed paper tags (44 units). Extra props: `progress` (0..1) draws the route; `labels` defaults to true. |
| `TwoShipsFog` | 4 | Dei Gratia in full sail as a big foreground silhouette; the Mary Celeste small and pale on the horizon at left, with ragged sails |
| `StockedHold` | 5 | A pyramid of casks seen end-on, backlit by the hatch light shaft |
| `SeaChest` | 5 | An open sea chest with the lid thrown back, a shirt over the edge and boots |
| `Hull` | 5 | The hull side-on, sound and level, with the keel visible through the water |
| `EmptyDeck` | 6 and 7 | Two empty davits curling over a gap in the rail, with slack falls hanging. `EMPTY_DECK_GAP = { x, y, rx, ry }` gives the gap's position as fractions of the scene box, for placing a MarkerCircle. |
| `BarrelVapour` | 8 | One cask with faint vapour curling up into the dark |
| `PumpParts` | 9 | A bilge pump with its brake handle raised; the rod, plunger, valve, bolts and spanner laid out on the deck |
| `Waterspout` | 9 | A funnel from a storm-cloud base to a ring of spray |
| `EmptySeaDusk` | 10 | An empty sea, with the sun half under the horizon and a glitter path. `EMPTY_SEA_HORIZON` is the horizon as a fraction of the scene's height (372/620), for the red "?" marker. |

**Extras:**
- `ShipSilhouette { ragged?, fill?, sail?, rigging? }` is a flat brigantine `<g>`. The waterline is at y=0 and the bow points right.
- `BarrelGlyph { w?, h?, color?=INK }` is a small inked barrel for the beat 2 "1,701 BARRELS" card.
- `LifeboatGlyph { w?, h?, color?=INK }` is the tiny lifeboat for beat 8.
- The tones `D0` to `D6`, plus `HalftoneBands`, `sceneSvg` and `useIds`, are there for future scenes.

## Kit sheet
`docs/screenshots/kit-sheet.png` contains:
- Folders at open=1 (with a clip, a stamp and an exhibit label), at open=0.3 (closing) and at open=0 (with a CASE OPEN stamp).
- An index card with a pin.
- Typed text at progress 0.6, with the caret showing.
- StencilTitle at rest and at progress 0.5.
- The UNPROVEN stamp at progress 1 and 0.5.
- Red string at progress 1 and 0.5, with pins at progress 1 and 0.5.
- MarkerCircle at progress 1 and 0.5.
- The "9 DAYS" MarkerNote.
- A dashed MarkerArrow from the barrel glyph to the lifeboat glyph.
- A paper clip and a coffee ring.
- Four caption pills (one-line, shrunk, 2 lines and 3 lines) inside 1080-wide frames, with the 130 and 950 guides drawn.
- All 13 scenes in labelled prints.

## Concerns
1. **Folder closing:** the front cover rotates in CSS 3D (perspective rotateY). It renders correctly in stills; a quick look at a motion render in Task 3 would be worth doing.
2. **Caption shrinking:** single-line pills shrink to fit the 820 px band, so beats can show slightly different caption sizes; wrapped pills stay at 85% or 80%. The script's long lines (beats 3 and 8) will wrap to 3 lines unless Task 3 splits them into timed chunks, which I recommend.
3. **AtlanticRoute crop:** the map assumes a landscape print. In a tall print the edges are cropped, and New York sits near the left edge.
4. **Map label size:** map labels are 44 units, so they reach 32 px or more only when the image area is at least about 580 px wide.
