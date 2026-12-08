### Task 1: Onoda figures and props, plus a cast sheet

**Files:**
- Create in `src/kit/figures/`:
  - `Onoda.tsx`
  - `Suzuki.tsx`
  - `Taniguchi.tsx`
  - `JungleProps.tsx` (jungle layers, leaflet, hut with fire, island map, newspaper, orders card, candles and flowers, sword)
- Create `src/CastSheetEp09.tsx`.
- Modify `src/Root.tsx`, and add `"still:cast09": "remotion still src/index.ts CastSheetEp09 docs/screenshots/cast-sheet-ep09.png"` to `package.json`.

**Interfaces (produces):**
- `<Onoda x y scale facing age={0..1} pose("salute"|"watch"|"read"|"crumple"|"stand"|"shake"|"handOver") />`. `age` fades and patches the uniform and greys the hair. The rifle is only shouldered or held upright.
- `<Suzuki x y scale facing pose("walk"|"stand") />`
- `<Taniguchi x y scale facing pose("read"|"stand") />`
- `<JungleLayer x y width depth sway />`, `<Leaflet x y scale rot />`, `<Hut x y scale fire />`, `<PhilippinesMap x y scale highlight />`, `<Newspaper x y scale headline />`, `<OrdersCard x y scale />`, `<ShoreMemorial x y width flicker />`, `<Sword x y scale />`

Steps:
- [ ] **1.** Build the figures and props.
- [ ] **2.** Build the cast sheet, in three rows:
  - Row 1: Onoda at age 0 and age 1 across his poses.
  - Row 2: Suzuki, Taniguchi, the hut and the jungle layer.
  - Row 3: the map, newspaper, orders card, leaflets, memorial and sword.
- [ ] **3. Verify:**
  - Run typecheck.
  - Run `npm run still:cast09`, view it, and iterate until Onoda is dignified and the aging reads clearly.
  - Confirm the Ep 1–8 cast sheets are md5-unchanged.
- [ ] **4.** Report.


## Global constraints

- **No git:** this is not a git repo, so run no git commands and create no worktrees.
- **Length:** 1080x1920 at 30 fps. Target 55–62 s; up to 66 s is accepted. Don't cut lines.
- **Palette:** `ink` only: paper `#f2e6c8`, brick `#b73a2b`, navy `#1d2c4d`, mustard `#e5a52e`, khaki `#9a8f56`, outline `#19151a`, skin `#efc59a`, navy2 `#2b4073`.
  - Onoda's uniform is khaki, increasingly patched and faded (paper patches) as the years pass.
  - The jungle is navy, navy2 and khaki foliage layers with a halftone canopy.
- **Type:** Anton for titles, Oswald for captions and tags.
- **Safe area:** no type at top y<154, bottom y>1498, or right x>950.
- **Voice:** George (`JBFqnCBsd6RMkjVDRZzb`), eleven_v4, stability 0.4, similarity 0.75, style 0.5, speaker boost on, speed 1.05.
- **API key:** read it from `ELEVENLABS_API_KEY` only and never print it. Turn the sandbox off for network calls and renders.
- **Never include:** "Why Does That Happen?" text, GoAbroad references, or a host.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Season 1/Ep09 - The Soldier Who Kept Fighting/`, containing `Ep09 - The Soldier Who Kept Fighting.mp4`, `Script.md` and `Post copy.txt`.
- **Tone:** this is a strange, wistful story, not a comedy.
  - Onoda is drawn with dignity: no caricature, no national stereotypes, no gags about him.
  - **Beat 7 is sober.** It plainly states that islanders died during his holdout.
    - Show a quiet visual only: the island silhouette at dusk, with a row of small mustard candle flames and flowers on the shore.
    - No weapons, no figures, no SFX, and a held pause.
  - No combat is ever shown. The rifle is only carried, cleaned or handed over, and is never aimed at anyone.
- **Facts:**
  - Onoda was an intelligence officer, sent to Lubang Island in the Philippines in December 1944.
  - His orders included never surrendering.
  - He dismissed leaflets announcing the war's end as propaganda.
  - About thirty islanders were killed during the holdout. Hedge this with "about".
  - In 1974, the young Japanese traveller Norio Suzuki found him.
  - Onoda would surrender only on his commander's order. His former commander, Major Yoshimi Taniguchi, by then a bookseller, flew to Lubang and read him the order on March 9, 1974.
  - Onoda handed over his sword and rifle.
- **Keep Ep 1–8 working:** run typecheck and the regression stills, and check md5s if any kit file is touched.

## Review focus

1. **Tone:** dignified and sober in beat 7. No combat, and no caricature of Onoda or of Filipino islanders.
2. **Passage of time reads clearly:** calendar pages, an aging uniform, and later grey hair.
3. **Regressions.**
4. **Caption sync** and the ≤66 s total.
5. **The final beat lands quietly:** a salute, then the sword handed over.

---

## Episode script (exact copy)

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1974, a Japanese soldier finally surrendered. The war had ended twenty-nine years earlier. | In nineteen seventy-four, a Japanese soldier finally surrendered. The war had ended twenty-nine years earlier. | Hook. Title card: ribbon "HE KEPT FIGHTING FOR" and giant "29 YEARS", over a navy sunburst. Onoda's silhouette stands in jungle fronds with his rifle shouldered. |
| 2 | Hiroo Onoda had been sent to a Philippine island in 1944. | Hiroo Onoda had been sent to a Philippine island in nineteen forty-four. | Tag "1944 · LUBANG ISLAND". A poster map of the Philippines with Lubang circled. Young Onoda, in a crisp khaki uniform and cap, salutes. |
| 3 | His orders: never surrender. | (same) | A sealed orders card stamped "NEVER SURRENDER". Onoda reads it and nods, jaw set. |
| 4 | In 1945, the war ended. But he didn't believe it. | In nineteen forty-five, the war ended. But he didn't believe it. | A newspaper headline "WAR ENDS" flutters across the frame. Deep in the jungle, Onoda keeps watch, unaware. |
| 5 | Leaflets fell from the sky saying the war was over. He thought they were enemy tricks. | (same) | Paper leaflets drift down through the canopy. Onoda picks one up, frowns, and crumples it. A "TRICK?" tag. |
| 6 | So he stayed in the jungle. For years. Then decades. | (same) | Calendar pages fly from 1946 to 1973. His uniform fades and gets patched, and his hair greys. A small hut and a cooking fire. |
| 7 | Tragically, about thirty islanders were killed during his long holdout. | (same) | Quiet. The island silhouette at dusk, with a row of small candle flames and flowers on the shore. No figures. Held pause. |
| 8 | In 1974, a young Japanese traveller went looking for him. And found him. | In nineteen seventy-four, a young Japanese traveller went looking for him. And found him. | Norio Suzuki (backpack, sunhat) pushes through the fronds. Older, patched Onoda steps out. The two face each other. |
| 9 | Onoda still wouldn't surrender. Not unless his commanding officer ordered it. | (same) | Onoda shakes his head, holding his rifle upright at his side. A dotted line from the island back to Japan. |
| 10 | So his old commander, now a bookseller, flew out and read him the order. | (same) | Major Taniguchi (glasses, suit, a book under his arm) reads from a paper. A "ORDER · MARCH 9, 1974" stamp lands. |
| 11 | After twenty-nine years, Hiroo Onoda's war was finally over. | (same) | Onoda salutes, then hands over his sword with both hands. The sunburst softens to a sunrise. |
| — | (end card) | — | The kit `EndCard`, unchanged. |

**SFX:**

| Name | Source or prompt | Duration | Where |
|---|---|---|---|
| `slam`, `stamp`, `ding`, `whoosh` | Reuse `public/ep01/sfx/` | — | Title, tags, beat 3/10 stamps, end card |
| `jungle` | "dense tropical jungle ambience, birds and insects" | 4.0 s | Beats 1, 5, 6, 8 (low, about 0.3) |
| `paper` | "newspaper rustle and page flutter" | 1.5 s | Beat 4 |
| `leaflets` | "many paper leaflets fluttering down" | 2.0 s | Beat 5 |
| `pages` | "calendar pages flipping fast" | 2.5 s | Beat 6 |
| `rustle` | "someone pushing through jungle leaves" | 1.5 s | Beat 8 |

Beats 7 and 11 have no SFX apart from the end-card ding. Beat 7 is silent apart from the voice.

---
