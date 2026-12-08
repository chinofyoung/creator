# Ep07 Task 1 review

**Spec verdict: PASS**
**Quality verdict: PASS**

Findings: 0 Critical, 0 Important, 5 Minor.

## Spec compliance

- All brief interfaces are present with the required props (Vat, VatRow, BreweryFacade, BeerWave, BeerPool, GeorgianHouse, PubFront, TheatreFacade, Plaque, Londoner, LedgerPage, CoinPouch, InquestDoc). Optional extras (`glint`, `label`, `sign`, `phase`) are additive.
- Cast sheet rows match the brief.
  - Row 1: vat at rest, hoop slipped, burst 0.36 and 0.55, vat row, facade.
  - Row 2: beer wave at 0, 0.5 and 1, beer pool, with an Ep04 molasses wave and pool beside them for contrast.
  - Row 3: houses whole and collapsed, pub whole and breached, theatre, plaque.
  - Row 4: every pose appears at least once, plus ledger, inquest doc and coin pouch (each shown plain and stamped).
- `still:cast07` in package.json matches the brief exactly. The Root.tsx Still is registered.
- Existing kit files: the only change is the additive export `WAVE_KEYFRAMES` at `MolassesWave.tsx:56`. No behaviour change.
- Ep01-06 sheets: the md5 of `docs/screenshots/cast-sheet.png` (Ep01) and `cast-sheet-ep02..06.png` equal the implementer's fresh renders.
- Palette: no raw hex, rgb, or named colours in the new files. Everything uses `ink`. Stroke widths come from `strokeFor`/`offFor`, and `OUTLINE_W` is respected.
- Conventions: every component returns a `<g>` positioned at the foot or base centre, with scale and facing (BeerWave and Londoner do `scale * dir`). All noise is deterministic through `rnd`, and there is no `Math.random`.
- Tone: no person appears in the wave. The Londoners use the neutral MedFace and are drawn with dignity.

## Visual check of the cast sheet

- **Beer vs molasses:** reads as beer. The paper foam crest, curtain, lacing and toe churn make it clearly different from the Ep04 molasses wave next to it. The pool has a scum line and foam islands.
- **Vats:** read as tall wooden vats with iron hoops. The worker in the vat row gives the scale cue. They are a little barrel-like (bulged staves), but acceptable for the poster style.
- **Other props:** the brick houses, pub front, brewery facade and Georgian period look are good.
- **Londoners:** the worker's shrug arms are bulbous but readable.

## Findings (all Minor)

1. **Minor, dead code.** `Georgian.tsx:187`: `const rot = rnd(i, 85) * 180;` is never read. `tsc --noUnusedLocals` flags it (TS6133). The brick rotation is recomputed in the `.map` below, which also recomputes `bx` via `rnd(i, 83)`.
   - Fix: delete line 187. Better, have the first `.map` return the rotation and position, to remove the double computation.
2. **Minor, unused re-exports.** `porter.tsx:12` re-exports `PorterPlate` and `PorterGloss`, and nothing imports them. `VAT_HEIGHT` and `VAT_HALF_WIDTH` (`Brewery.tsx:39-40`) are also unused for now.
   - Fix: drop the two unused re-exports. Keep the VAT constants only if a later task will use them.
3. **Minor, cast sheet overflow.** The burst 0.55 vat on the sheet (row 1, far right) overflows the frame border and the right edge. Staves reach about x=1050, and a lid floats near the header band. This is only a presentation issue on the sheet, but it matches implementer concern 2 (burst spread of about ±400 local units).
   - Fix: move the burst-0.55 vat about 40 px left in `CastSheetEp07.tsx`, or lower its scale to 0.45. For scenes, crop or allow about ±200 px at scale 0.5.
4. **Minor, implementer concern 1 (molasses parts under the foam).** Not Important. The wave reads as beer, and a few molasses beads and strands remain at the lip. Beat 1 and 5 use it at scale. Watch this in the beat stills. If the strands read as molasses at scale 1, draw a custom body from `WAVE_KEYFRAMES`.
5. **Minor, concerns 3, 4, 5.** The small seam jets, the woman's subtle "note" pose and the small marquee text all matter only at small scale. Beat 3 uses the worker's note pose, which reads fine. Beat 11 should use the theatre at scale 0.5 or more, as the implementer suggests. Concern 2 is covered by finding 3.

None of the implementer's five concerns is Important.
