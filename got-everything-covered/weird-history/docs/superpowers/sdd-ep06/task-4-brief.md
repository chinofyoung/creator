### Task 4: Scenes 7–11

Create `Beat07Whips.tsx`, `Beat08Carriage.tsx`, `Beat09Tame.tsx`, `Beat10Memoirs.tsx` and `Beat11Defeated.tsx`, then swap them in. Verify as in Task 3.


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

## Controller notes from Task 1
- Read docs/superpowers/sdd-ep06/task-1-report.md for the final interfaces and anchor exports (NAPOLEON_HAT_TOP, CARRIAGE_BOX_SEAT, CARRIAGE_POLE_TIP, CARRIAGE_STEP, FARMER_CRATE_AT).
- RabbitSwarm looks thin at 90: for charges, use count ~150-180 or layer two swarms; use `lite` rabbits for far layers.
- Coachman seat placement is correct only with the carriage facing right — keep it facing right.
- Keep Napoleon expression close-ups at scale >= 0.7.
- Audio overruns to cap/fade: b5 hop +30, b7 hop +22, b8 carriage +41, b11 wahwah +14. Hop at ~0.35.

## Controller notes from Task 3
- Kit bug: Napoleon `hatRabbit` outlines scale with Napoleon — at scale >1 it's a black blob. Beat 11: do NOT use hatRabbit; draw a separate Rabbit at the hat seat (see Beat06 in src/episodes/ep06 for HAT_SEAT = [-21,-336] in Napoleon coords for handInCoat; derive for victory pose from kit code).
- Audio is fully handled in Ep06.tsx (caps/fades). Don't touch audio.
- Task 3 review follow-ups for you: (a) add a hop SFX layer under beat 6 at ~frame 739 (ambient ~0.35, capped at beat 6 end with fade) — this small audio addition in Ep06.tsx is allowed; (b) move HAT_SEAT into a shared helper in src/episodes/ep06/scenes/parts/ and use it from both Beat06 and Beat11; (c) charges/streams should use ~150 rabbits.
