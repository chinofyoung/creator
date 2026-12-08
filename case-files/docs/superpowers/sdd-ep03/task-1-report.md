# Task 1 report: Ep03 (Voynich) evidence art and kit sheet

Status: DONE_WITH_CONCERNS (minor; see the end).

## Files
New:
- `src/kit/scenes/voynich-glyphs.tsx` (170 lines): the invented script (`GLYPHS`, `glyphRow`, `GlyphText`), plus `GlyphLine` and `GLYPH_LINE_WORD`
- `src/kit/scenes/voynich-drawings.tsx` (178 lines): the shared manuscript drawings as `<g>` groups: `PlantDrawing`, `StarWheel`, `PoolsDrawing`, `VellumDefs`. These are internal and not re-exported.
- `src/kit/scenes/voynich-pages.tsx` (169 lines): ManuscriptSpread, ClosedVellumBook, OddPlant, StarChart, PipesPools
- `src/kit/scenes/voynich-objects.tsx` (321 lines): CrownLetter, CodebreakerDesk, FrequencyChart, NewsSlips, LibraryVault, `FREQ_CHART_TOP`, `NEWS_SLIPS`
- `src/KitSheetEp03.tsx` (2160x3360): exports `KitSheetEp03`, `KIT03_W` and `KIT03_H`
- `docs/screenshots/kit-sheet-ep03.png`

Edited:
- `src/Root.tsx`: one import and `<Still id="KitSheetEp03" … />`. No other change.
- `package.json`: adds `"still:kit03"` exactly as the brief gives it. No other change.
- `src/kit/scenes/index.ts`: four appended re-export lines (three `export {…}` and one `export type {…}`). Nothing existing was changed.

I touched nothing in `src/episodes/ep01/` and no other existing `src/kit` file. I ran no git commands and no npm install.

**How to import:** everything comes through the kit barrel, for example `import { GlyphLine, GLYPH_LINE_WORD, ManuscriptSpread } from "../../kit"`.

## Exported scenes and props
All scenes follow the kit convention:
- `SceneProps = { w?, h?, drift? }`.
- The drawing area is 800x620 with `xMidYMid slice`. Omit `w` and `h` inside a Print.
- Every scene is a pure function of its props, so it is deterministic per frame. SVG ids are unique per instance.
- Inks: duotone tones D0 to D6, plus MANILA, MANILA_SHADE and PHOTO for vellum and paper. No RED is used in any scene, and none of the manuscript's green or blue.

| Export | Props | Beat | Silhouette |
|---|---|---|---|
| `ManuscriptSpread` | `SceneProps` | 1 | An open codex on a dark desk. The left page has a glyph block over a plant with tangled roots. The right page has six glyph rows, a small star wheel and a short glyph tail. Gutter shadow, bowed pages. |
| `ClosedVellumBook` | `SceneProps` | 2 | A thick, closed limp-vellum codex at an angle under the lamp. The cover is wavy and creased with a stain, the leaf edges are ruled, and a leather tie thong crosses the fore-edge. |
| `GlyphLine` | `SceneProps & { reveal?: number }` (0..1, default 1) | 4 | A close-up of four rows of big invented handwriting on vellum. `reveal` writes the glyphs on one stroke at a time, row by row; sync it with `ep03/scratch`. |
| `OddPlant` | `SceneProps` | 5a | A vellum page with a fanciful plant: a swollen root bulb with looping, tangled roots, one stalk, three oversized lobed leaves and a cup flower with stiff petals. Glyph blocks sit top-left and top-right. |
| `StarChart` | `SceneProps` (`drift` rotates the wheel up to 6°) | 5b | A circular chart on vellum: an outer band of 16 eight-pointed stars in 12 segments, rim glyph words, and a rayed sun hub. |
| `PipesPools` | `SceneProps` (`drift` bobs the water and heads) | 5c | Two tubs joined by fat, banded, curling tubes, with rippled water and a glyph header. The figures are **only tiny round dots (heads) at the waterline**: no bodies and nothing nude. |
| `CrownLetter` | `SceneProps & { text?: string }` (default `"…600 DUCATS…"`) | 6 | An aged letter at -4° over lines of old cursive scribble (not letters). `text` is typed, faded, at 70 units, in Special Elite. A wax seal with a crown sits bottom-right, in duotone rather than red. Add the "LEGEND?" MarkerNote in the episode. |
| `CodebreakerDesk` | `SceneProps` | 7 | A 1940s desk at night: a banker's lamp with a light cone, a stack of papers, loose sheets, a cup and a pencil, venetian-blind light on the wall, and an empty slatted chair. No person. |
| `FrequencyChart` | `SceneProps & { progress?: number }` (0..1, default 1) | 8 | A hand-drawn bar chart on graph paper. Eight hatched bars fall away in a natural-language-like curve, each with one invented glyph under it. `progress` grows the bars in a stagger, and a dashed trend curve fades in over 0.5 to 1. |
| `NewsSlips` | `SceneProps & { count?: number }` (1..5, default 5) | 10 | Clipped newspaper slips with jagged cut edges, each with a "SOLVED!" headline (Big Shoulders Stencil 800, 76 units) and text bars, piling up on a dark desk. |
| `LibraryVault` | `SceneProps & { label?: string }` (default `"MS 408"`) | 11 | Three rows of archive boxes on steel shelves in a dark vault. One box is pulled forward under a spotlight, with a label plate reading "MS 408" (Special Elite, 48 units). |

**Anchors, as fractions of the scene box, for overlays (like `EMPTY_DECK_GAP`):**
- `GLYPH_LINE_WORD = { x, y, w, h }`: the centre and size of the word to circle in `GlyphLine`. It is the middle word of the second row. Use it for the red `MarkerCircle` and the "?" note. It is verified on the kit sheet; the bottom-right slot shows the circle landing on the word.
- `FREQ_CHART_TOP = { x, y }`: the top centre of the tallest bar, for anchoring the red string from the bars to the glyph print.
- `NEWS_SLIPS = [{ x, y, rot }, …]` (5 entries): the centre and rotation of each slip, for landing REJECTED stamps on them in order.

**Glyph toolkit, also exported:**
- `GLYPHS`: 12 invented glyphs, each `[advance, path]`. Baseline at y=0, x-height about 20, gallows up to -56, tails down to +17.
- `glyphRow(seed, width)`: a deterministic word layout.
  - It hashes the seed.
  - Words are 2 to 6 glyphs. Gallows glyphs fall early in a word and tail glyphs at the end, a deliberate script-like statistic.
  - The last word is shortened to fit, then the gaps are justified (capped).
- `GlyphText`: an SVG `<g>`.
  - Props: `{ x, y, width, rows?, lh?, scale?, seed?, color?, sw?, reveal?, opacity? }`.
  - Reuse it anywhere, for example in a margin or on a card.
  - `sw` is the on-screen stroke width at any scale.
- Types: `GlyphWord` and `GlyphRow`.

## Verification
- **Typecheck:** `npx tsc --noEmit` is clean for every file except `src/longform`, which was ignored as instructed.
- **Kit sheet:** `npm run still:kit03` rendered `docs/screenshots/kit-sheet-ep03.png`. I viewed it at about 0.71 scale (prints about 485 px wide) and cropped the glyph panels at full size. It took four rounds:
  1. **Round 1:**
     - Some glyphs read as Latin letters ("n", "y"), so I replaced them with a looped pedestal and a closed-loop tail.
     - The plant roots were too thin. I thickened them and added more tangles, and enlarged the bulb.
     - The tubes looked like dotted caterpillars, so I switched to butt-cap bands.
     - I removed a stray pour shape.
     - The chair read as a bin, so I redrew it as a slatted chair.
     - I enlarged the lamp shade.
  2. **Round 2:** neighbouring rows started with the same glyphs, which was rng seed correlation. I hashed the seed, and also justified the rows.
  3. **Round 3:** rows held only 2 words with big gaps. I added squeezing of the last word and capped the justification. The rim words of the star chart had vanished, so I widened them.
  4. **Round 4:** I dropped the GlyphLine scale from 2.3 to 2.0 so that rows hold 3 words, and picked the circled word from the middle.
- **Final result:**
  - All 11 scenes read with one clear silhouette at phone scale.
  - GlyphLine reads as a fluent, unfamiliar looping script: gallows loops, "8"-like stacks, joined hooks under bridges and curled tails. It is not Latin.
  - GlyphLine at reveal 0.5 shows exactly the first half written. FrequencyChart at 0.5 shows the staggered growth. NewsSlips at count 3 shows the partial pile.
- **Ep02 md5 check:** I re-rendered `KitSheetEp02` to `docs/screenshots/kit-sheet-ep02-check.png`, which gave `c119e66578047acb396d417cfe037470`. That is identical to the existing `kit-sheet-ep02.png`. I deleted the scratch file. I skipped `kit-sheet.png`, as instructed.
- PNGs are only in `docs/screenshots/`. This task added only `kit-sheet-ep03.png` there.

## Concerns
1. **Glyph resemblance:** a few glyphs inevitably echo real Voynich shapes (the "8", the gallows, the joined-hook pair), and the loop glyph is close to an "o" or "ə". That is the intended "Voynichese-like" feel, but all the paths are our own and none are traced. At small sizes, glyph 6 (the plume) looks a little like a hairpin.
2. **ManuscriptSpread plant:** the plant on the spread's left page is drawn with a non-uniform scale (0.42 by 0.6), so it is a little elongated. That reads fine as a manuscript plant.
3. **Star chart rim words:** the rim words turn upside down at the bottom of the wheel, as they do on real wheel diagrams. That is intentional, but flag it if it looks odd in motion with `drift`.
4. **Anchor placement:** the "?" next to the circled word needs placing above the word (as on the sheet, about 150 units up at a print width of 640), or it collides with the next word. `GLYPH_LINE_WORD` assumes an unrotated scene box with the 800:620 aspect. In a non-matching print the slice crop shifts the fractions, the same caveat as the earlier anchors.
5. **Crown seal colour:** the seal is duotone, not red. The brief reserves RED for stamps and pins. If a red seal is wanted, overlay one in the episode.
