### Task 1: 1859 figures and props, plus a cast sheet

**Files:**
- Create in `src/kit/figures/`:
  - `Pig.tsx`
  - `Settler.tsx` (Cutlar the farmer and Griffin the HBC man)
  - `Soldier1859.tsx` (US infantry, Royal Marine, and Baynes as `Admiral`)
  - `Warship.tsx`
  - `Kaiser.tsx`
  - `PigWarProps.tsx` (island map, potato patch, fence, tents, cannon, camp table, framed portrait)
- Create `src/CastSheetEp08.tsx`.
- Modify `src/Root.tsx`, and add `"still:cast08": "remotion still src/index.ts CastSheetEp08 docs/screenshots/cast-sheet-ep08.png"` to `package.json`.

**Interfaces (produces):**
- `<Pig x y scale facing pose("stand"|"munch"|"sit"|"smug") phase laurel?: boolean />`
- `<Farmer x y scale facing pose("stand"|"glare"|"aim"|"offer") />`. The aim pose is a silhouette-friendly rifle raise.
- `<HbcMan x y scale facing pose("stand"|"armsCrossed"|"toast") />`
- `<Soldier1859 x y scale facing side("us"|"british") pose("stand"|"row"|"plantFlag"|"march"|"toast"|"play") phase />`
- `<Admiral x y scale facing pose("telescope"|"lower"|"shakeHead") />`
- `<Warship x y scale facing bob />`: steam-and-sail frigate with gun ports.
- `<Kaiser x y scale pose("stand"|"tap") />`
- `<IslandMap x y scale border={0..1} owner?: "us" />`: the dotted border wobbles with `border`.
- `<PotatoPatch x y scale rustle={0..1} />`, `<Fence x y scale />`, `<Tent x y scale side />`, `<Cannon x y scale />`, `<CampTable x y scale />`, `<FramedPortrait x y scale>{children}</FramedPortrait>`

Steps:
- [ ] **1.** Build the figures and props.
- [ ] **2.** Build the cast sheet, in four rows:
  - Row 1: the pig in every pose, including with the laurel.
  - Row 2: the farmer, the HBC man, a US soldier, a Royal Marine, and the admiral.
  - Row 3: a warship, the Kaiser, the island map at two border states, and the potato patch with fence.
  - Row 4: tents, cannon, camp table, and the framed portrait with the pig in it.
- [ ] **3. Verify:**
  - Run typecheck.
  - Run `npm run still:cast08`, view it, and iterate until the pig is cute and instantly readable, the two sides are distinct, and the ship reads as an 1850s warship.
  - Confirm the Ep 1–7 cast sheets are md5-unchanged.
- [ ] **4.** Report.


## Global constraints

- **No git:** this is not a git repo, so run no git commands and create no worktrees.
- **Length:** 1080x1920 at 30 fps. Target 55–62 s; up to 66 s is accepted. Don't cut lines. If the total is short, add holds on the comic beats.
- **Palette:** `ink` only: paper `#f2e6c8`, brick `#b73a2b`, navy `#1d2c4d`, mustard `#e5a52e`, khaki `#9a8f56`, outline `#19151a`, skin `#efc59a`, navy2 `#2b4073`.
  - US troops wear navy and navy2, with sky-blue trousers drawn as navy2.
  - British wear brick redcoats (Royal Marines) and navy (Royal Navy).
  - The pig is a black Berkshire, drawn in outline ink with paper/skin patches and a pink snout in brick at low opacity.
- **Type:** Anton for titles, Oswald for captions and tags.
- **Safe area:** no type at top y<154, bottom y>1498, or right x>950.
- **Voice:** George (`JBFqnCBsd6RMkjVDRZzb`), eleven_v4, stability 0.4, similarity 0.75, style 0.5, speaker boost on, speed 1.05.
- **API key:** read it from `ELEVENLABS_API_KEY` only and never print it. Turn the sandbox off for network calls and renders.
- **Never include:** "Why Does That Happen?" text, GoAbroad references, or a host.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Season 1/Ep08 - The Pig War/`, containing `Ep08 - The Pig War.mp4`, `Script.md` and `Post copy.txt`.
- **Content:**
  - Comedy of escalation.
  - The pig is shot in beat 4. Show it gently: the farmer's rifle is raised in silhouette, then a "BANG!" card, then a curly tail goes still behind the potato plants. No blood, and never show the shot pig. Beat 11's memorial is affectionate, not morbid.
  - Facts:
    - June 15, 1859. American farmer Lyman Cutlar shot a Hudson's Bay Company pig (owner Charles Griffin) that was eating his potatoes.
    - Cutlar offered $10 and Griffin demanded $100.
    - Captain George Pickett landed US troops, and Britain sent warships.
    - Rear Admiral Baynes refused to engage.
    - A joint occupation followed. The camps were famously cordial and shared holidays and sports.
    - In 1872, Kaiser Wilhelm I's arbitration awarded the islands to the US.
    - The only casualty was the pig.
  - Hedge the troop numbers ("hundreds of troops", "some say").
  - Don't put Baynes's famous quote in quotation marks; it's paraphrased.
- **Keep Ep 1–7 working:** run typecheck and the regression stills, and check md5s if any kit file is touched.

## Review focus

1. **The pig reads instantly** and is cute. The beat 4 handling is gentle.
2. **The two sides are distinguishable** by colour and uniform. Warships read as 1850s steam-and-sail.
3. **Regressions.**
4. **Caption sync** and the ≤66 s total.
5. **The final "One pig." button** lands.

---

## Episode script (exact copy)

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1859, America and Britain almost went to war. Over a pig. | In eighteen fifty-nine, America and Britain almost went to war. Over a pig. | Hook. Title slams in: ribbon "AMERICA VS BRITAIN, OVER..." and giant "A PIG", over a sunburst split navy/brick. A smug pig sits in the middle. |
| 2 | On San Juan Island, between Canada and Washington, both countries claimed the land. | (same) | Tag "1859 · SAN JUAN ISLAND". A poster map: the island between two coastlines, with a wobbly dotted border that keeps redrawing. A US flag pin and a British flag pin stab the island. |
| 3 | One day, an American farmer found a British pig eating his potatoes. | (same) | Farmer Cutlar (straw hat, suspenders) at his fence, glaring. In his potato patch a black pig happily munches, potatoes flying. |
| 4 | So he shot it. | (same) | Silhouette of the raised rifle, then a big brick "BANG!" card, then the potato leaves rustle and a curly tail goes still. Gentle; no pig shown hurt. |
| 5 | He offered ten dollars. The pig's owner wanted a hundred. | (same) | Split: Cutlar holds out a "$10" note; Griffin (top hat, Hudson's Bay coat) crosses his arms. A "$100" stamp lands. |
| 6 | Soon, American soldiers landed on the island. The British sent warships. | (same) | Left: US soldiers row ashore and plant a flag. Right: three British steam-and-sail warships glide in, cannons out. |
| 7 | Before long, hundreds of troops faced five warships and some two thousand men. | (same) | Escalation montage. The US camp grows (tents, cannons). The British fleet multiplies to five ships. Tags tick upward: "461 TROOPS?" and "~2,000 MEN?". |
| 8 | But the British admiral refused to fire. He wasn't starting a war over a pig. | (same) | Admiral Baynes (bicorne, epaulettes) on deck, lowering his telescope and shaking his head. A gunner's lit match is gently blown out. |
| 9 | So both sides stayed… for twelve years. And mostly got along, sharing holidays and sports. | So both sides stayed... for twelve years. And mostly got along, sharing holidays and sports. | Calendar pages fly from 1860 to 1872. The US and British camps toast each other at a shared table; a cricket bat and a baseball bat lie crossed. |
| 10 | In the end, the German Kaiser settled it. The islands went to America. | (same) | Kaiser Wilhelm I (white mutton-chop whiskers, spiked helmet) taps the map. The island turns navy and a "SETTLED · 1872" stamp lands. |
| 11 | Total casualties of the Pig War? One pig. | (same) | A small framed portrait of the pig wearing a tiny laurel wreath, captioned "THE ONLY CASUALTY". A gentle salute. |
| — | (end card) | — | The kit `EndCard`, unchanged. |

**SFX:**

| Name | Source or prompt | Duration | Where |
|---|---|---|---|
| `slam`, `stamp`, `ding`, `whoosh` | Reuse `public/ep01/sfx/` | — | Title, tags, beat 5/10 stamps, end card |
| `oink` | "happy pig oinking and munching" | 1.5 s | Beat 3 |
| `bang` | "single distant old rifle shot, echo" | 1.0 s | Beat 4, on the BANG card |
| `coins` | "a few coins clinking" | 1.0 s | Beat 5 |
| `drums` | "military drum roll and bugle call" | 3.0 s | Beat 6 |
| `ships` | "creaking wooden warship, sails and a ship's bell" | 3.0 s | Beats 6–7 (quiet) |
| `toast` | "friendly crowd laughing and glasses clinking" | 2.5 s | Beat 9 |

---
