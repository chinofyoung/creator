### Task 1: Georgian London figures and props, plus a cast sheet

**Files:**
- Create in `src/kit/figures/`:
  - `Brewery.tsx`: facade, vat, vat row
  - `BeerWave.tsx`: wraps MolassesWave/MolassesPool with a foam crest
  - `Georgian.tsx`: brick slum houses, pub front, theatre facade, plaque
  - `Londoner.tsx`: worker, onlooker, stroller
  - `Ledger.tsx`: ledger page, coin pouch, inquest document
- Create `src/CastSheetEp07.tsx`.
- Modify `src/Root.tsx`.
- Modify `package.json`: add `"still:cast07": "remotion still src/index.ts CastSheetEp07 docs/screenshots/cast-sheet-ep07.png"`.

**Interfaces produced** (established conventions):
- `<BreweryFacade x y scale />`
- `<Vat x y scale hoopSlip={0..1} burst={0..1} />`: wooden staves and iron hoops. `hoopSlip` slides the top hoop down. `burst` bows the staves out and explodes them.
- `<BeerWave x y scale progress height facing />` and `<BeerPool x y width level />`
- `<GeorgianHouse x y scale variant collapse={0..1} />`
- `<PubFront x y scale name breach={0..1} />`
- `<TheatreFacade x y scale lights={0..1} />`
- `<Plaque x y scale />`
- `<Londoner x y scale facing variant("worker"|"woman"|"man") pose("stand"|"shrug"|"note"|"stroll"|"point") phase />`: 1814 dress (worker's apron and cap, bonnet and shawl, tailcoat and top hat).
- `<LedgerPage x y scale stamp? />`, `<CoinPouch x y scale />`, `<InquestDoc x y scale stamp? />`

Steps:
- [ ] **1.** Build the components.
- [ ] **2.** Build the cast sheet:
  - Row 1: vat at rest, hoop slipped, bursting; vat row; brewery facade.
  - Row 2: beer wave at 3 progress values; beer pool. Put a molasses wave beside them for contrast.
  - Row 3: Georgian houses whole and collapsed; pub front whole and breached; theatre facade; plaque.
  - Row 4: Londoners in every pose; ledger; inquest doc; coin pouch.
- [ ] **3.** Verify: typecheck; run `npm run still:cast07`, view it, and iterate until the beer reads as beer and the vats read as giant wooden vats; confirm Ep 1–6 cast sheets are md5-unchanged.
- [ ] **4.** Report.


## Global constraints

- **No git:** this is not a git repo, so run no git commands and use no worktrees.
- **Length:** 1080x1920 at 30 fps. Aim for 55–62 s; up to 66 s is accepted. Don't cut lines.
- **Palette:** `ink` only: paper `#f2e6c8`, brick `#b73a2b`, navy `#1d2c4d`, mustard `#e5a52e`, khaki `#9a8f56`, outline `#19151a`, skin `#efc59a`, navy2 `#2b4073`.
  - **Porter beer** is dark: use Ep 4's molasses ink treatment (brick with an outline halftone overprint), plus a **paper-coloured foam crest** and mustard highlights, so it reads as beer and not molasses.
- **Type:** Anton for titles, Oswald for captions and tags.
- **Safe area:** no type at top y<154, bottom y>1498, or right x>950.
- **Voice:** George (`JBFqnCBsd6RMkjVDRZzb`), eleven_v4, stability 0.4, similarity 0.75, style 0.5, speaker boost on, speed 1.05.
- **API key:** read it from `ELEVENLABS_API_KEY` only and never print it. Turn the sandbox off for network calls and renders.
- **Excluded:** no "Why Does That Happen?" text, no GoAbroad references, no host.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Season 1/Ep07 - The London Beer Flood/` containing `Ep07 - The London Beer Flood.mp4`, `Script.md` and `Post copy.txt`.
- **Content and tone (as in Ep 4):**
  - Eight people died. The wry tone stays on the strangeness: a flood of beer, an "act of God", a tax refund. Never joke about the victims.
  - Never depict a person caught in the wave. People appear only as distant onlookers, in the courtroom, and in the modern street.
  - No gore, no bodies, no comic SFX on beats 4–8.
  - Beat 7 is quiet and still, with a plain card, no stamp and no SFX.
  - Beat 8 debunks the "drinking from the gutters" myth. Show it as a faded "MYTH?" illustration, not a celebration.
  - The facts used are well documented:
    - Meux's Horse Shoe Brewery, 17 October 1814; an iron hoop slipped and the vat burst about an hour later.
    - Two houses destroyed and a pub wall (the Tavistock Arms) breached; eight deaths.
    - The inquest returned "act of God", and the brewery recovered its excise duty.
    - The Dominion Theatre now stands on the site.
  - Hedge the wave height with "maybe fifteen feet".
- **Keep Ep 1–6 working:** run typecheck and the regression stills, and check md5s if any kit file is touched.

## Review focus

1. **Tone:** no one is in the wave; beat 7 is respectful; the myth is debunked.
2. **The flood reads as beer** (foam crest, dark porter), distinct from Ep 4's molasses.
3. **Regressions** in Ep 1–6.
4. **Captions** stay in sync, and the total is 66 s or less.
5. **Period look:** Georgian London, with brick slum houses, a brewery with giant wooden vats, and a pub front.

## Episode script (exact copy)

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1814, a London street was flooded. With beer. | In eighteen fourteen, a London street was flooded. With beer. | Hook. The title slams in: ribbon "LONDON, 1814: A FLOOD OF..." and giant "BEER", over a mustard sunburst. Below, a foamy dark wave in poster style curls over Georgian rooftops. |
| 2 | At the Horse Shoe Brewery, giant wooden vats held thousands of barrels of dark porter. | At the Horse Shoe Brewery, giant wooden vats held thousands of barrels of dark porter. | Tag "OCT 17, 1814 · ST GILES". A brewery facade with a "HORSE SHOE BREWERY" sign, then a cutaway of towering wooden vats bound with iron hoops, workers tiny beside them. |
| 3 | That afternoon, an iron hoop slipped off one of the vats. | (same) | Close on a vat. An iron hoop slides down with a clank. A worker glances up, shrugs, and makes a note. |
| 4 | About an hour later, it burst. And it smashed open the vats beside it. | (same) | The staves bow, then explode outward. A chain reaction runs through the neighbouring vats. Foam sprays, and a white flash. |
| 5 | A wave of beer, maybe fifteen feet high, swept into the streets of St Giles. | (same) | The foamy wave bursts through the brewery's back wall and surges left to right down an empty cobbled lane between brick houses. |
| 6 | It knocked down two houses, and crashed through the wall of a pub. | (same) | One house folds and a second collapses. Then a pub front labelled "TAVISTOCK ARMS" has its side wall broken through. No people in frame. |
| 7 | Eight people lost their lives. | (same) | Quiet. The lane is still, flooded ankle-deep with dark beer. A plain paper card reads "8 LIVES LOST". No stamp, no SFX, slow fade. |
| 8 | Later stories claimed crowds drank from the gutters. Historians say there's little proof. | (same) | A faded, sepia-like halftone illustration of people with mugs at a gutter, framed as an old print. A "MYTH?" tag appears and the print fades out. |
| 9 | An inquest called it an act of God. Nobody was to blame. | (same) | A courtroom (Ep 4's Judge and JudgeBench). The gavel falls and a document stamped "ACT OF GOD" slides forward. |
| 10 | And the brewery even got its beer tax refunded. | (same) | The brewery owner (`Gentleman`) receives a ledger page. A "DUTY REFUNDED" stamp lands, and a small coin pouch is handed over. |
| 11 | Today, a theatre stands where the brewery was. Few who pass by know what happened here. | (same) | Evening street with a theatre facade and marquee lights (no real theatre name or logo; a generic "THEATRE"). People stroll past, tiny. A small plaque glints on the wall. |
| — | (end card) | — | The kit `EndCard`, unchanged. |

**SFX** (none comedic):

| Name | Source or prompt | Duration | Where |
|---|---|---|---|
| `slam`, `stamp`, `ding`, `whoosh` | Reuse `public/ep01/sfx/` | — | Title, tags, beat 9/10 stamps, end card |
| `wind`, `gavel` | Reuse `public/ep04/sfx/` | — | Wind quietly under beat 8; gavel on beat 9 |
| `creak` | "huge wooden vat creaking under strain" | 2.0 s | Beat 3 |
| `hoop` | "iron hoop slipping and clanking on wood" | 1.0 s | Beat 3 |
| `burst` | "giant wooden barrel bursting, liquid gushing out" | 3.0 s | Beat 4 |
| `rush` | "rushing flood of foamy liquid through a street, roar" | 4.0 s | Beats 5–6 |
| `wall` | "brick wall and wooden house collapsing" | 2.5 s | Beat 6 |

---
