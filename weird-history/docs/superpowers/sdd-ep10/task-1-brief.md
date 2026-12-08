### Task 1: Victorian London figures and props, plus a cast sheet

**Files:**
- Create in `src/kit/figures/`:
  - `Victorian.tsx` (Gentleman1858, MP, Worker, Bazalgette)
  - `Westminster.tsx` (Palace of Westminster with clock tower, chamber interior)
  - `StinkProps.tsx` (StinkRibbon, Thames river, sewer pipe outflow, floating debris, thermometer, curtain, water glass, sewer cross-section, Victorian skyline, bridge)
- Create `src/CastSheetEp10.tsx`.
- Modify `src/Root.tsx`, and add `"still:cast10": "remotion still src/index.ts CastSheetEp10 docs/screenshots/cast-sheet-ep10.png"` to `package.json`.

**Interfaces (produces):**
- `<Gentleman1858 x y scale facing pose("pinch"|"reel"|"relief") />`
- `<MP x y scale facing pose("cough"|"fan"|"gesture"|"vote") />`
- `<Worker x y scale facing pose("hang"|"dig") />`
- `<Bazalgette x y scale facing pose("proud"|"plans") />`
- `<Westminster x y scale />`, `<Chamber x y width />`
- `<StinkRibbon x y scale phase length />`: a looping wavy rise.
- `<Thames x y width height murk={0..1} bubble />`, `<SewerOutflow x y scale flow />`, `<Debris x y kind("boot"|"bottle") bob />`, `<Thermometer x y scale level={0..1} />`, `<Curtain x y scale wet />`, `<WaterGlass x y scale murk />`
- `<SewerCrossSection x y width reveal={0..1} />`: brick tunnels branching under a street strip.
- `<VictorianSkyline x y width modern?: boolean />`, `<Bridge x y width />`

Steps:
- [ ] **1.** Build the figures and props.
- [ ] **2.** Build the cast sheet, in three rows:
  - Row 1: the gentleman, an MP in each pose, a worker, and Bazalgette.
  - Row 2: Westminster, the chamber, the Thames at murk 0 and 1 with debris and the outflow, and stink ribbons.
  - Row 3: the thermometer, curtain, water glass, sewer cross-section at reveal 0.5 and 1, and both skylines.
- [ ] **3. Verify:**
  - Run typecheck.
  - Run `npm run still:cast10`, view it, and iterate until the stink reads, Westminster is recognizable, and the cross-section looks grand.
  - Confirm the Ep 1–9 cast sheets are md5-unchanged.
- [ ] **4.** Report.


## Global constraints

- **Repo:** not a git repo, so run no git commands and create no worktrees.
- **Format:** 1080x1920 at 30 fps. Target 55–62 s; up to 66 s is accepted. Don't cut lines.
- **Palette:** `ink` only: paper `#f2e6c8`, brick `#b73a2b`, navy `#1d2c4d`, mustard `#e5a52e`, khaki `#9a8f56`, outline `#19151a`, skin `#efc59a`, navy2 `#2b4073`.
  - The polluted Thames is khaki with a dense outline-halftone overprint and mustard scum highlights. There is no brown ink.
  - Stink is drawn as wavy khaki/mustard ribbons with outlines (a poster "stink line" motif).
  - MPs wear Victorian black frock coats in outline/navy, with top hats.
- **Type:** Anton for titles, Oswald for captions and tags.
- **Safe area:** no type at top y<154, bottom y>1498 or right x>950.
- **Voice:** George (`JBFqnCBsd6RMkjVDRZzb`), eleven_v4, stability 0.4, similarity 0.75, style 0.5, speaker boost on, speed 1.05.
- **API key:** read it from `ELEVENLABS_API_KEY` only and never print it. Turn the sandbox off for network calls and renders.
- **Never include:** "Why Does That Happen?" text, GoAbroad references or a host.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Season 1/Ep10 - The Great Stink/`, containing `Ep10 - The Great Stink.mp4`, `Script.md` and `Post copy.txt`.
- **Content:**
  - Gross-out comedy with a satisfying engineering payoff.
  - Show no actual excrement. Pollution reads as murky water, bubbles, a floating boot or bottle, and stink lines.
  - Disease is mentioned once (beat 8) without imagery of the sick.
- **Facts:**
  - Summer 1858: London sewage flowed into the Thames, and a heatwave made the stench unbearable.
  - The Houses of Parliament sit on the river. Curtains were soaked in chloride of lime.
  - MPs discussed relocating. Hedge this with "some even talked about".
  - Miasma theory held that bad air caused disease. Cholera actually spreads through contaminated water.
  - Parliament passed funding within weeks. Say "in just weeks" (18 days).
  - Engineer Joseph Bazalgette's system: say "over a thousand miles" of sewers (about 1,100 miles of street sewers plus 82 miles of main intercepting sewers).
  - The system is still in use today.
- **Keep Ep 1–9 working:** run typecheck and the regression stills, and check md5s if any kit file is touched.

## Review focus

1. **The stink reads instantly and is funny,** not disgusting. No excrement.
2. **Parliament (the Palace of Westminster with Big Ben's clock tower) is recognizable** as a poster silhouette.
3. **Regressions.**
4. **Caption sync** and the ≤66 s total.
5. **The final "really bad smell" button lands,** and the payoff sewer cross-section looks impressive.

---

## Episode script (exact copy)

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1858, London smelled so bad, it changed history. | In eighteen fifty-eight, London smelled so bad, it changed history. | Hook. Title slams in: ribbon "LONDON, 1858" and giant "THE GREAT STINK", over a mustard sunburst, with stink ribbons rising from a skyline. A gentleman pinches his nose. |
| 2 | For years, the city's sewage had been flowing straight into the River Thames. | (same) | Tag "1858 · LONDON". A cutaway of pipes from houses pouring murky water into the Thames. A boot and bottles bob past. |
| 3 | Then came a scorching hot summer. And the river started to cook. | (same) | A huge mustard sun glares down. The river bubbles, and stink ribbons thicken and rise. A thermometer climbs. |
| 4 | People called it the Great Stink. | (same) | Big title card "THE GREAT STINK" stamped in brick. Passers-by on a bridge reel, with hankies over their faces. |
| 5 | Right beside the river sat the Houses of Parliament. Lawmakers could barely breathe. | (same) | Palace of Westminster silhouette with the clock tower. Stink ribbons curl in through the windows. Inside, MPs in top hats cough and fan themselves. |
| 6 | They soaked the curtains in chemicals to block the smell. It didn't work. | (same) | Workers hang dripping curtains on the windows. The stink ribbons slip around the edges anyway. A "FAILED" stamp lands. |
| 7 | Some even talked about moving Parliament out of London. | (same) | An MP gestures at a map, with a dotted arrow leading out of the city. Others nod hopefully, holding their noses. |
| 8 | Many feared the smell itself spread disease. The real danger was the dirty water. | (same) | A "BAD AIR?" tag crossed out, then a "DIRTY WATER" tag circled over a close-up of a murky water glass. |
| 9 | So, in just weeks, Parliament approved a massive new sewer system. | (same) | Parliament chamber: hands shoot up and a gavel bangs. An "APPROVED" stamp lands on a rolled plan. |
| 10 | Engineer Joseph Bazalgette built over a thousand miles of sewers under London. | (same) | Bazalgette (mutton-chop whiskers, top hat, plans) stands proudly. A grand cross-section of the city reveals brick tunnels branching beneath the streets, and a "1,000+ MILES" tag. |
| 11 | And they still work today. All thanks to a really bad smell. | (same) | Modern London skyline above the old tunnels. A single tiny stink ribbon puffs up and pops. The gentleman from beat 1 lets go of his nose and smiles. |
| — | (end card) | — | The kit `EndCard`, unchanged. |

**SFX:**

| Name | Source or prompt | Duration | Where |
|---|---|---|---|
| `slam`, `stamp`, `ding`, `whoosh` | Reuse `public/ep01/sfx/` | — | Title, tags, beat 4/6/9 stamps, end card |
| `gavel` | Reuse `public/ep04/sfx/gavel.wav` | — | Beat 9 |
| `pour` | "murky water pouring from a pipe into a river" | 2.0 s | Beat 2 |
| `bubble` | "thick liquid bubbling and gurgling" | 2.5 s | Beat 3 |
| `cough` | "a few Victorian gentlemen coughing and spluttering" | 2.0 s | Beat 5 |
| `drip` | "wet cloth dripping" | 1.5 s | Beat 6 |
| `dig` | "pickaxes and shovels, construction ambience" | 2.5 s | Beat 10 |
| `pop` | "small cartoon bubble pop" | 0.5 s | Beat 11 |

---
