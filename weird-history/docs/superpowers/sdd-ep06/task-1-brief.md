### Task 1: Napoleonic figures, rabbits and props, plus a cast sheet

**Files:**
- Create `src/kit/figures/Napoleon.tsx`, `Berthier.tsx`, `Rabbit.tsx` (with `RabbitSwarm`), `Hunter.tsx` and `Coach.tsx` (carriage, horses, coachman), plus `src/kit/figures/HuntProps.tsx` (crate, treaty scroll, memoir book, farmer).
- Create `src/CastSheetEp06.tsx`.
- Modify `src/Root.tsx` and `package.json` (add `"still:cast06": "remotion still src/index.ts CastSheetEp06 docs/screenshots/cast-sheet-ep06.png"`).

**Interfaces produced:** follow the established conventions: x, y at the foot or base centre, plus scale and facing.
- `<Napoleon x y scale facing pose("stand"|"handInCoat"|"sign"|"point"|"aghast"|"run"|"victory") expression("proud"|"smug"|"shocked"|"glum") />`
- `<Berthier x y scale facing pose("stand"|"tick") />`: plumed bicorne and a clipboard.
- `<Rabbit x y scale facing pose("sit"|"hop"|"run"|"climb"|"smug") phase tint("khaki"|"paper") />`
- `<RabbitSwarm x y width depth count progress seed />`: a deterministic crowd of hopping rabbits flowing in one direction, with per-rabbit phase offsets.
- `<Hunter x y scale facing pose("ready"|"shoulder") />`: muskets always shouldered or held upright, never aimed at rabbits.
- `<Carriage x y scale door={0..1} wheelPhase />`, `<Horse x y scale phase />`, `<Coachman x y scale pose("whip"|"sit") />` (the whip cracks in the air).
- `<RabbitCrate x y scale open={0..1} />`, `<TreatyScroll x y scale />`, `<MemoirBook x y scale open={0..1} />`, `<Farmer x y scale />`

- [ ] **Step 1:** Build the components in the poster language.
- [ ] **Step 2:** Lay out the cast sheet:
  - Row 1: Napoleon in handInCoat, sign, aghast and victory (with a rabbit on his hat).
  - Row 2: rabbits in all poses, in both tints, plus a swarm strip at 30% scale.
  - Row 3: Berthier, a hunter, the carriage with horse and coachman, and the crate both shut and open.
  - Row 4: the treaty scroll, the memoir book, and the farmer.
- [ ] **Step 3: Verify:** run typecheck and `npm run still:cast06`, then view the result and iterate until the rabbits read as a swarm and Napoleon reads as Napoleon. The Ep 1–5 cast sheets must be md5-unchanged (re-render once if Chrome's AA flake hits).
- [ ] **Step 4:** Report. There is no user gate.


## Global constraints

- **Repo:** not a git repo, so no git commands and no worktrees.
- **Format:** 1080x1920 at 30 fps. Target 55–62 s; up to 66 s is accepted. Don't cut lines.
- **Palette:** `ink` only: paper `#f2e6c8`, brick `#b73a2b`, navy `#1d2c4d`, mustard `#e5a52e`, khaki `#9a8f56`, outline `#19151a`, skin `#efc59a`, navy2 `#2b4073`. Rabbits are khaki or paper with outline ink, and pink inner ears use brick at low opacity.
- **Type:** Anton for titles, Oswald for captions and tags.
- **Safe area:** no type at top y<154, bottom y>1498 or right x>950.
- **Voice:** George (`JBFqnCBsd6RMkjVDRZzb`), eleven_v4, stability 0.4, similarity 0.75, style 0.5, speaker boost, speed 1.05.
- **API key:** from `ELEVENLABS_API_KEY` only, never printed. The sandbox is off for network calls and renders.
- **Never include:** "Why Does That Happen?" text, GoAbroad references or a host.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Season 1/Ep06 - Napoleon's Rabbit Attack/`, containing `Ep06 - Napoleon's Rabbit Attack.mp4`, `Script.md` and `Post copy.txt`.
- **Content:**
  - Pure comedy. The rabbits win.
  - No rabbit is ever shot or hurt. Muskets stay shouldered, and whips crack in the air, never on a rabbit.
  - The story comes from General Thiébault's memoirs and is anecdotal. The script hedges it ("some say", "that's how one general told it").
  - Napoleon looks like Napoleon: bicorne hat, grey greatcoat over a uniform, hand in his waistcoat when posing. Draw him as an original poster caricature that is dignified-comic, with no short-joke gags.
- **Keep Ep 1–5 working:** typecheck plus regression stills, with an md5 check if any kit file is touched.

## Review focus

1. **Rabbits read as rabbits** (long ears, round tails, hops) and as a *swarm* at small scale. The cast sheet gates this.
2. **Napoleon is recognizable.**
3. **No rabbit is harmed.**
4. **Regressions** in earlier episodes.
5. **Caption sync** and the ≤66 s total.

## Episode script (exact copy)

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1807, Napoleon Bonaparte was attacked. By rabbits. | In eighteen-oh-seven, Napoleon Bonaparte was attacked. By rabbits. | Hook. The title slams in: ribbon "NAPOLEON WAS ATTACKED BY..." and giant "RABBITS", over a navy sunburst. Napoleon's silhouette stands with a single rabbit at his boot. |
| 2 | He'd just signed a big peace treaty, and wanted to celebrate with a rabbit hunt. | He'd just signed a big peace treaty, and wanted to celebrate with a rabbit hunt. | Tag "1807 · FRANCE". Napoleon signs a scroll marked "TREATY OF TILSIT" with a flourish, then points off toward a meadow. |
| 3 | His chief of staff, Berthier, set it up. Some say three thousand rabbits were rounded up. | His chief of staff, Berthier, set it up. Some say three thousand rabbits were rounded up. | Berthier, plumed hat and clipboard, ticks a list beside stacks of wooden crates with rabbit ears poking out. Tag "~3,000?". |
| 4 | The cages opened. The hunters got ready. | (same) | Hunters in line with muskets shouldered. Napoleon stands proudly at the front. The crate doors drop open. |
| 5 | But the rabbits didn't run away. They ran straight at Napoleon. | (same) | A wave of rabbits pours out of the crates and charges toward the camera and Napoleon. His expression drops. |
| 6 | Hundreds of them, hopping over boots and up his legs. | (same) | Close on Napoleon, with rabbits on his boots, climbing his coat and one on his bicorne. He stays mid-pose, aghast. |
| 7 | The men swung whips. The rabbits kept coming. | (same) | Coachmen crack whips in the air (never touching a rabbit). The rabbit tide keeps flowing in a looping hop cycle. |
| 8 | The Emperor of France retreated… to his carriage. | The Emperor of France retreated... to his carriage. | Napoleon dashes to his carriage and slams the door. Rabbits press against the wheels, and a few hop onto the step. The carriage pulls away. |
| 9 | The problem? Berthier had bought tame rabbits from farmers. They thought Napoleon had food. | The problem? Berthier had bought tame rabbits from farmers. They thought Napoleon had food. | Flashback card: a farmer hands Berthier a crate of fluffy rabbits. A thought bubble above a rabbit shows a carrot, next to Napoleon. |
| 10 | At least, that's how one general told it in his memoirs. | (same) | An old leather book titled "MEMOIRS · GEN. THIÉBAULT" opens, with a small rabbit sketch on the page. |
| 11 | Europe's greatest general. Defeated… by bunnies. | Europe's greatest general. Defeated... by bunnies. | Napoleon in the poster "victory" pose, but a rabbit sits smugly on his bicorne. A "DEFEATED" stamp lands. |
| — | (end card) | — | The kit `EndCard`, unchanged. |

**SFX:**

| Name | Source or prompt | Duration | Where |
|---|---|---|---|
| `slam`, `stamp`, `ding`, `whoosh` | Reuse `public/ep01/sfx/` | — | Title, tags, beat 11 stamp, end card |
| `fanfare` | "short brass hunting horn fanfare" | 2.0 s | Beat 4 |
| `cages` | "wooden cage doors clattering open" | 1.5 s | Beat 4 |
| `hop` | "swarm of many small animals scampering and hopping on grass" | 3.0 s | Beats 5–7 (reduced volume) |
| `whip` | "two whip cracks in the air" | 1.5 s | Beat 7 |
| `carriage` | "carriage door slam then horses galloping away" | 3.0 s | Beat 8 |
| `wahwah` | "comedic sad trombone wah wah" | 2.0 s | Beat 11 |

---
