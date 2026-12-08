# Ep07 Task 1 report: Georgian London figures and props, plus a cast sheet

**Status: DONE_WITH_CONCERNS** (the concerns are minor; see the last section)

## Files

New files in `src/kit/figures/`:
- `porter.tsx`: shared porter helpers.
  - Re-exports Ep04's molasses ink as `PorterDefs`, `PorterPlate` and `PorterGloss`.
  - Adds `Foam`: merged paper bubbles with a single inked outline, off-register, with optional inner rings.
  - Adds `foamAlong`, `sampleQ`/`sampleC`, `Droplet` (a porter splash teardrop) and `rnd` (deterministic noise).
- `Brewery.tsx`: `Vat`, `VatRow` and `BreweryFacade`. Also exports `VAT_HEIGHT` and `VAT_HALF_WIDTH`.
- `BeerWave.tsx`: `BeerWave` and `BeerPool`.
- `Georgian.tsx`: `GeorgianHouse`, `PubFront`, `TheatreFacade` and `Plaque`.
- `Londoner.tsx`: `Londoner`. Also exports the `LondonerVariant` and `LondonerPose` types.
- `Ledger.tsx`: `LedgerPage`, `InquestDoc` and `CoinPouch`.

Other new and modified files:
- New: `src/CastSheetEp07.tsx`.
- Modified: `src/Root.tsx`. Added the import and `<Still id="CastSheetEp07" … 1080x1920/>` after Ep06.
- Modified: `package.json`. Added `"still:cast07"` exactly as the brief gives it.
- Modified: `src/kit/figures/MolassesWave.tsx`. This is a purely additive line after the keyframe tables: `export const WAVE_KEYFRAMES = [KA, KM, KB];`. BeerWave uses it to trace the same outline. No behaviour changed, and the Ep04 md5 still matches.

## Interfaces

All components return a `<g>` positioned at its foot or base centre and use ink colours only. The parent svg needs `<HalftoneDefs/>`. Outline width comes from `strokeFor`/`offFor`.

**Brewery**
- `<Vat x y scale hoopSlip={0..1} burst={0..1} />`
  - Size: 300 px wide and about 480 px tall at scale 1. Built from 11 foreshortened khaki and mustard staves, 5 navy iron hoops, and a planked lid with a manway.
  - `hoopSlip`: the top hoop slides about 75 px down, sits loose and tilted, and porter drips and foam seep at the rim from 0.45.
  - `burst` 0..0.42: the staves bow outward and porter jets spurt from the seams, each with a foam tip and a droplet.
  - `burst` 0.42..1: a white and mustard flash, the staves and split hoop halves fly outward, the lid lifts off, and a foaming porter mass and ground surge burst through in front.
- `<VatRow x y scale count=3 bursts={[]} hoopSlips={[]} gantry=true />`: vats 330 apart with a plank gantry and rail along the tops. For the chain reaction, pass staggered `bursts`.
- `<BreweryFacade x y scale sign="HORSE SHOE BREWERY" />`: a brick range with a pedimented centre bay, a mustard horseshoe emblem, a navy sign board, a cart gate, arched windows, a chimney and a roof vent. It is 640 px wide and 620 px tall to the chimney top.

**Flood**
- `<BeerWave x y scale progress height facing />`
  - Same frame and props as `MolassesWave`. It renders that wave unchanged, then adds the beer layers: a thick double paper foam crest along the lip, a foam curtain off the curl, white dashed lacing across the face, foam churn at the toe, and splash droplets and foam flecks ahead.
- `<BeerPool x y width level phase />`: `MolassesPool` plus a broken scum line of foam and small floating foam islands.

**Georgian London**
- `<GeorgianHouse x y scale variant(0|1|2) collapse />`
  - About 200 px wide at scale 1: a plain brick rookery house with six-over-six sashes, a fanlight door, a dormer and chimney stacks.
  - Variant 1 is sooty khaki brick with a shuttered shop. Variant 2 is a lower, two-storey house.
  - `collapse`: a crack appears (0..0.15), then the house tilts and sinks behind a ground clip into a growing rubble heap with beams and bricks, while a dust cloud rises and fades.
- `<PubFront x y scale name="TAVISTOCK ARMS" breach />`
  - A corner pub: a navy timber front with the name in gilt on the fascia, lit small-paned windows, a hanging tankard sign and a lantern. Its side wall recedes to the left.
  - `breach`: cracks appear, then a ragged hole opens in the side wall, bricks tumble, and porter with foam pours through to the street.
- `<TheatreFacade x y scale lights label="THEATRE" />`: a generic stepped deco block (no real theatre's name or logo) with a marquee and 54 bulbs. `lights` lights the bulbs in a chase; above 0.5 the windows light too.
- `<Plaque x y scale glint />`: a round navy plaque reading "ON THIS SITE / BEER FLOOD / 1814". `glint` sweeps a highlight across it and shows a sparkle at mid-sweep. This is an optional extra prop.

**People**
- `<Londoner x y scale facing variant pose phase />`
  - `facing` accepts "left"/"right" or 1/-1. `phase` drives the stroll cycle.
  - Variants:
    - "worker": a brewery hand in shirt sleeves (forearms bare), a navy waistcoat, a long khaki apron, a brick neckerchief and a cap.
    - "woman": a navy2 high-waisted gown, a brick shawl, and a mustard poke bonnet with a brick ribbon.
    - "man": a navy tailcoat with tails, a mustard waistcoat, a cravat, khaki pantaloons, boots, and a tall 1814 top hat.
  - Poses:
    - "stand"
    - "shrug": palms up, shoulders raised, puzzled face.
    - "note": head bowed, writing in a pocket book with a pencil.
    - "stroll"
    - "point"
  - Faces use the kit's neutral `MedFace`, so there is no caricature. At screen scale below 0.45 the face drops to a single eye dot, as all kit figures do.

**Paperwork**
- `<LedgerPage x y scale stamp? stampProgress? />`: an excise ledger with £/s/d columns and hand-written entries. `stamp`: `true` gives "DUTY\nREFUNDED" (two lines); you can also pass a string, using "\n" for line breaks.
- `<InquestDoc x y scale stamp? stampProgress? />`: "INQUEST · ST GILES · OCTOBER 1814" with ruled text, "VERDICT", signatures and a wax seal. `stamp: true` gives "ACT OF GOD".
- `<CoinPouch x y scale />`: a khaki drawstring purse with a £ mark and spilled sovereigns.

## Verification

- `npx tsc --noEmit`: clean.
- `npm run still:cast07` writes `docs/screenshots/cast-sheet-ep07.png`. I viewed it and iterated three times:
  - I reduced the stave flight and made the porter blast burst in front of the staves.
  - The flash now shrinks to nothing instead of turning grey.
  - I made the seam jets bolder and enlarged the foam crest.
  - I moved the lantern off the pub name and fixed the plaque text overflow.
  - I scaled the Londoners up to 0.5 so their faces render, and moved the brewery so its chimney clears a label.
- **Regression:** I re-rendered the Ep01–06 cast sheets to `/private/tmp/claude-501/s/575397903227/scratchpad/ep07t1/reg/`. All six md5s match `docs/screenshots/` on the first render, Ep06 included.
- No PNGs were written to the project root.

## Concerns and notes for later tasks

1. **The beer wave still contains the molasses parts.** BeerWave wraps MolassesWave as specified, so the molasses strands and globs (with mustard beads) are still drawn under the foam curtain and spray. On the sheet the wave clearly reads as beer, thanks to the paper crest, lacing and toe churn, and it looks clearly different from the molasses wave next to it. If review wants a cleaner beer silhouette, BeerWave could draw its own body from `WAVE_KEYFRAMES` and skip the strands and globs.
2. **Vat burst spreads wide.** Past about burst 0.6 the flying staves reach roughly ±400 local units (±200 px at scale 0.5). Scenes should allow for this or crop it. For beat 4's chain reaction, use `VatRow bursts={[…staggered]}`.
3. **Seam jets are small.** At scale 0.5 they read as small dark squirts. They are fine at hero scale.
4. **Woman's "note" pose is subtle.** Her book is half hidden by the shawl and sleeve. The worker's "note" pose (the one beat 3 uses) reads fine.
5. **Theatre marquee text is small** at the sheet's 0.27 scale. Beat 11 should use about 0.5 or more.
6. **Molasses export.** `MolassesWave.tsx` gained one additive export line. It is not a behaviour change, and the Ep04 md5 still matches.
