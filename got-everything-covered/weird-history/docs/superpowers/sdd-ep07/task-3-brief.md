### Task 3: Composition and scenes 1–6

Create `src/episodes/ep07/` with `Ep07.tsx`, `timeline.ts`, `scenes/Beat01Hook.tsx` … `Beat06Houses.tsx` and `scenes/parts/`. Register it in Root and add `stills:ep07`.

- [ ] Build scenes 1–6 with placeholders for 7–11.
- [ ] Follow the usual rules: absolute SFX, ambient sounds capped and at lower volume (`rush` ~0.8), files over ~350 lines go in parts/, no scene imports another scene, and no person in the wave.
- [ ] Verify and run the regression checks.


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

## Controller notes from Task 2 review
- The timeline's beat 8 wind entry has `volume: 0.25`. Honour it (or map wind to ~0.25), and loop wind.wav (4 s) to cover all of beat 8 (~6.1 s) with a fade-out.
- Beat 5 rush overruns +44 frames into beat 6 on purpose; let it play under beat 6 at reduced volume, then fade.

## Controller notes from Task 1
- Read docs/superpowers/sdd-ep07/task-1-report.md for final interfaces (VatRow bursts/hoopSlips arrays, BeerWave, Georgian houses, Londoner poses, Ledger/Inquest stamps).
- Vat burst staves fly ~400 units each side past burst 0.6: leave room or crop.
- Londoner faces drop out below screen scale 0.45: keep faces that matter >= 0.5.
- Never show a person inside a wave; toll beat (7) uses no figures.
