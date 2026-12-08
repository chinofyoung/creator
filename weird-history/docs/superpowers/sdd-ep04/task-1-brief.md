### Task 1: 1919 Boston figures and props, plus a cast sheet

**Files:**
- Create in `src/kit/figures/`:
  - `MolassesTank.tsx`
  - `MolassesWave.tsx`
  - `Boston1919.tsx`: tenement row, elevated railway, wooden building, wagon
  - `Rescuer.tsx`
  - `Bostonian.tsx`
  - `Courtroom.tsx`: judge bench, judge, gavel, blueprint
- Create `src/CastSheetEp04.tsx`.
- Modify `src/Root.tsx`.
- Modify `package.json` to add `"still:cast04": "remotion still src/index.ts CastSheetEp04 docs/screenshots/cast-sheet-ep04.png"`.

**Interfaces produced:** SVG `<g>` components following the established conventions: `x, y` at foot or base centre, plus `scale` and `facing`. They reuse `shared.tsx`, `human.tsx` and `medieval.tsx` helpers where useful.

- `<MolassesTank x y scale leak={0..1} paint={0..1} burst={0..1} />`
  - A riveted steel cylinder.
  - `leak` drives the drips.
  - `paint` sweeps a brown coat (brick + outline overprint) over it.
  - `burst` pops rivets along a seam and splits the wall.
- `<MolassesWave x y scale progress={0..1} height facing />`
  - A glossy dark curling wave in poster style, with a mustard highlight edge and halftone overprint.
  - `progress` animates the crest roll.
  - Also export `<MolassesPool x y width level />` for the still, flooded street.
- `Boston1919.tsx` exports:
  - `<Tenements x y scale variant />`
  - `<ElevatedRailway x y scale span bend={0..1} train? />` (a steel trestle; `bend` buckles a girder)
  - `<WoodenBuilding x y scale collapse={0..1} />`
  - `<Wagon x y scale />`
- `<Rescuer x y scale facing variant("firefighter"|"sailor") pose("stand"|"wade"|"pullRope") phase />`: boots, slicker or navy peacoat, lantern or rope.
- `<Bostonian x y scale facing variant("man"|"woman") pose("run"|"stroll"|"stand") phase />`: 1919 coat and cap, or a long coat and hat. Readable as a tiny distant runner.
- `Courtroom.tsx` exports:
  - `<JudgeBench x y scale />`
  - `<Judge x y scale gavel={0..1} />`
  - `<Blueprint x y scale stamp? />`
- Use the Ep 2 `Gentleman` (dealer variant, not lustig) for the company man and the engineer. Don't duplicate it.

- [ ] **Step 1:** Build the components in the poster language.
- [ ] **Step 2:** Build `CastSheetEp04`:
  - Row 1: the tank at leak / paint / burst, and the wave at 3 progress values.
  - Row 2: tenements, the elevated railway (straight and bent), the wooden building (whole and collapsed), the wagon, and the molasses pool.
  - Row 3: firefighter wade, sailor pullRope, Bostonian runners at 25% scale, and a stroller.
  - Row 4: judge at the bench with gavel, the company man (Gentleman) pointing, and the blueprint stamped "UNSAFE".
- [ ] **Step 3: Verify.**
  - `npm run typecheck`.
  - `npm run still:cast04`, then view it and iterate until the molasses reads as dark glossy molasses and the tank and trestle read as 1919 steel.
  - Ep 1–3 cast sheets are md5-unchanged.
- [ ] **Step 4:** Report. There is no user gate.


## Global constraints

- **Repo:** not a git repo, so no git commands and no worktrees.
- **Format:** 1080x1920 at 30 fps. Target total 55–62 s. Up to 66 s is accepted, as with Ep 2 and Ep 3, and lines are not cut.
- **Palette:** `ink` only: paper `#f2e6c8`, brick `#b73a2b`, navy `#1d2c4d`, mustard `#e5a52e`, khaki `#9a8f56`, outline `#19151a`, skin `#efc59a`, navy2 `#2b4073`.
  - There is no brown ink. Draw **molasses** as brick with a dense `outline` halftone overprint, so it reads as dark brown the way risograph overprinting does. Use mustard highlights for the glossy amber edge.
- **Type:** Anton for titles, Oswald for captions and tags.
- **Safe area:** no type at top y<154, bottom y>1498, or right x>950.
- **Voice:** George (`JBFqnCBsd6RMkjVDRZzb`): eleven_v4, stability 0.4, similarity 0.75, style 0.5, speaker boost, speed 1.05.
- **API key:** read from `ELEVENLABS_API_KEY` only and never print it. The sandbox is off for network calls and renders.
- **Exclusions:** no "Why Does That Happen?" text, no GoAbroad references, no host.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Season 1/Ep04 - The Boston Molasses Flood/`, containing `Ep04 - The Boston Molasses Flood.mp4`, `Script.md` and `Post copy.txt`.
- **Content and tone (this matters most):**
  - People died. The narration stays dry and amazed at the *strangeness* (molasses, a sweet-smelling disaster). It is never jokey about the victims, and nothing is played for laughs after line 4.
  - No comedic SFX and no comic stamps on the disaster beats.
  - **Never depict a person caught in the wave.** The wave hits empty streets, buildings, a wagon and the elevated railway. People appear only as distant figures running, as rescuers, and in the courtroom.
  - No gore and no bodies.
  - Beat 7 states the toll plainly over a quiet, still image.
  - Hedge what is estimated ("maybe twenty-five feet") and what is anecdotal ("locals said"). The toll (21 dead, about 150 injured) is well documented.
  - The "painted it brown" detail comes from court testimony and can be stated.
- **Keep Ep 1–3 working:** run `npm run typecheck` plus the `stills:ep01/02/03` regression, and if any kit file is touched, prove with md5 that the output is unchanged.

## Review focus

1. **Tone.** Nothing reads as mockery of the victims, and no person is shown inside the wave.
2. **The molasses reads as molasses** (dark, glossy, thick) using only palette inks. Task 1's cast sheet gates this, and the controller checks it.
3. **Regressions** to Ep 1–3.
4. **Captions** stay in sync, and the total stays at 66 s or under.
5. **The elevated railway and tank** read as 1919 Boston: a riveted steel tank and a steel trestle.

## Episode script (exact copy)

Each line is one voice clip, spoken by George.

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1919, a wave swept through Boston. A wave of molasses. | In nineteen nineteen, a wave swept through Boston. A wave of molasses. | Hook. The title card slams in: ribbon "BOSTON, 1919: A WAVE OF..." and giant "MOLASSES", over a brick sunburst. Below, a glossy dark wave curls in poster style over a row of brick tenements. |
| 2 | It was January, in the North End. A giant steel tank held over two million gallons of it. | It was January, in the North End. A giant steel tank held over two million gallons of it. | Tag "JAN 15, 1919 · NORTH END" stamps in. A huge riveted tank towers over the harbor-side street and the elevated railway. A gauge reads "2,300,000 GAL". |
| 3 | The tank leaked so badly, the company painted it brown to hide the drips. | (same) | Close on the tank wall, with dark drips oozing from seams. A painter's roller sweeps a brown coat over them. A "LEAKS?" tag gets painted over. |
| 4 | Just after noon, it burst. | (same) | Rivets pop one by one along a seam (pop, pop, pop). The tank wall splits. A white flash. |
| 5 | A wall of molasses, maybe twenty-five feet high, rushed down the street faster than people could run. | A wall of molasses, maybe twenty-five feet high, rushed down the street faster than people could run. | The wave roars left to right down an empty cobbled street. Tiny distant figures run ahead, far away and never caught. Speed lines. |
| 6 | It crushed buildings and bent the steel of the elevated railway. | (same) | The wave slams a wooden building flat. Then a steel trestle girder buckles and bends. A stopped train car sits on the track above. |
| 7 | Twenty-one people died. About a hundred and fifty were hurt. | (same) | Quiet. The street is still, drowned in dark molasses up to the doorsteps. A plain paper card reads "21 LIVES LOST · ~150 INJURED". No stamp, no SFX, slow fade. |
| 8 | In the winter cold, the molasses turned thick as glue. Rescue took days. | In the winter cold, the molasses turned thick as glue. Rescue took days. | Frost on the edges and a thermometer near freezing. Firefighters and sailors in boots wade knee-deep with ropes and lanterns. A day counter ticks. |
| 9 | The company blamed anarchists. The court blamed the tank. | (same) | Courtroom. A company man (suit) points at a "BOMB?" poster. Then the judge's gavel falls, and a blueprint of the tank is stamped "UNSAFE". |
| 10 | The case helped change the rules. Now engineers must sign off that structures are safe. | (same) | An engineer at a drafting table signs a blueprint. A stamp "CERTIFIED ENGINEER" lands. A new, sturdy tank outline is drawn. |
| 11 | And for decades, locals said, on hot summer days… the North End still smelled sweet. | And for decades, locals said, on hot summer days... the North End still smelled sweet. | The same street in summer: warm mustard sunset, people strolling, gentle wavy smell lines rising from the cobbles. |
| — | (end card) | — | The kit `EndCard`, unchanged. |

**Sound effects** (no comedic sounds):

| Name | Source or prompt | Duration | Where |
|---|---|---|---|
| `slam`, `stamp`, `ding`, `whoosh` | Reuse `public/ep01/sfx/` | — | Title, tags, beat 9 and 10 stamps, end card |
| `drip` | "slow thick liquid drips on metal" | 2.0 s | Beat 3 |
| `rivets` | "metal rivets popping like rapid gunfire, then a deep metal groan" | 2.5 s | Beat 4 |
| `wave` | "huge rushing roar of a thick liquid wave, low rumble" | 4.0 s | Beats 5–6 |
| `crash` | "wooden building collapsing and steel girder bending, groaning" | 2.5 s | Beat 6 |
| `wind` | "cold winter wind, quiet and bleak" | 4.0 s | Beats 7–8, very quiet |
| `gavel` | "single courtroom gavel strike" | 1.0 s | Beat 9 |

---
