### Task 3: Composition and scenes 1–6

Create `src/episodes/ep10/`: `Ep10.tsx`, `timeline.ts`, `scenes/Beat01Hook.tsx` … `Beat06Curtains.tsx` and `scenes/parts/`. Register it in Root and add `stills:ep10`.

- [ ] Build scenes 1–6, with placeholders for 7–11.
- [ ] Follow the usual rules: absolute SFX, capped and faded overruns, files over ~350 lines split into `parts/`, and no scene imports another scene.
- [ ] Verify, and run the regression checks.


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

## Controller notes from Task 2 review
- SFX overruns to cap and fade: b2 pour +7, b3 bubble +36, b5 cough +23 frames. Honour any per-entry `volume`.

## Controller notes from Task 1
- Kit interfaces and extras are listed in /Users/chinoyoung/Desktop/Creator/weird-history/docs/superpowers/sdd-ep10/task-1-report.md (exact props; optional MP `variant` 0/1/2 and `phase`; `phase` on Thames/SewerOutflow/Curtain; `scale` on Debris; constants WORKER_GRIP, WESTMINSTER_WINDOWS, WM_CLOCK, CHAMBER_BENCHES, OUTFLOW_DROP, SEWER_MAIN_DEPTH, BRIDGE_DECK).
- Stink ribbons: use at scale ≥ 0.8, in groups of three with staggered phases, always paired with a nose-pinch/cough/reel nearby so they read as smell.
- Debris at scale ≥ 1 so the boot and bottle read. The Bridge is meant for full size.
- SFX overruns from Task 2 audio: b2 pour +7, b3 bubble +36, b5 cough +23 frames — cap at beat end with a 10-frame fade.
