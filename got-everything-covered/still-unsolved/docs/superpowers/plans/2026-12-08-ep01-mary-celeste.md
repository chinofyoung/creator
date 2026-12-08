# Still Unsolved Ep 1 "The Mary Celeste": implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task by task.

**Goal:** Build the first Still Unsolved Short, about 60 seconds, on the Mary Celeste (1872), and deliver it with its script and post copy. This episode also turns the style test into the reusable animated noir kit that Ep 2 onwards will use.

**Architecture:**
- Remotion project at `/Users/chinoyoung/Desktop/Creator/case-files/`. `node_modules` is symlinked to `../weird-history/node_modules`, and Remotion is 4.0.548. Never run npm install.
- The audio and timeline pipeline is copied and adapted from `../weird-history/episodes/ep10-great-stink/scripts/` (gen_audio.py, build_timeline.py, test_build_timeline.py).
- The beat-still renderer is copied from `../weird-history/scripts/render_beat_stills.mjs`.
- The composition pattern is copied from `../weird-history/src/episodes/ep10/`. That means:
  - `timeline.ts` reads `episodes/<ep>/timeline.json`.
  - Captions are phrase segments.
  - SFX use absolute frames.
  - Each entry has its own `volume`.
  - Ambient overruns are capped at the beat end with a 10-frame fade.
  - Guides draw only with `--props guides=true`.
- The look comes from the approved style test: `src/noir/kit.tsx`, `src/noir/scenes.tsx`, and `docs/screenshots/noir-style-{hook,beat}.png`.
- There are no mid-build gates.

**Spec:** `docs/design.md` (approved).

## Global constraints

- **No git:** this is not a git repo, so run no git commands and create no worktrees.
- **Length:** 1080x1920 at 30 fps. Target 55–62 s; up to 66 s is accepted. Don't cut lines.
- **Palette:** the noir inks only:
  - INK `#121417`
  - SLATE `#1c2530`
  - SLATE_MID `#3d4b5a`
  - FOG `#8e9ba6`
  - MANILA `#e6d8b8`
  - MANILA_SHADE `#c8b48a`
  - PHOTO `#efe9dc`
  - RED `#b0261c`

  RED is the only accent. Use it only for string, pins, stamps, marker notes and the caption keyword.
- **Type:**
  - Big Shoulders Stencil 800 for titles and stamps.
  - Special Elite for typewriter labels.
  - Oswald 700 for caption pills, with one red keyword.
  - Permanent Marker for handwritten notes.
  - Exhibit labels are at least 32 px.
- **Safe area:** no type at top y<154, bottom y>1498, or right x>950. The caption pill too must end at x≤950.
- **Evidence prints:** duotone slate halftone illustrations with strong silhouettes. Never photoreal, never real photos, never portraits of real people. Show people as distant silhouettes at most.
- **Voice:** Brian (`nPczCjzI2devNBz1zQrb`), eleven_v4, stability 0.45, similarity 0.75, style 0.35, speaker boost on, speed 1.0. Delivery is hushed and intrigued.
- **API key:** read it from `ELEVENLABS_API_KEY` only and never print it. Turn the sandbox off for network calls and renders. Fonts load from Google, so renders need network access.
- **Never include:** "Unsolved Mysteries" as a title, GoAbroad references, "Why Does That Happen?", Weird History branding, a host, horror, gore, or sensationalism.
- **Accuracy:** stick to the record.
  - Omit the "half-eaten meals" and "warm tea" legends, which come from Conan Doyle's 1884 story.
  - Present theories as theories, and never claim the case is solved.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/`, containing `Ep01 - The Mary Celeste.mp4`, `Script.md` and `Post copy.txt`. Also `out/ep01-preview-small.mp4`.
- **Screenshots:** PNGs go only in `docs/screenshots/`, never in the project root.
- **Facts:**
  - The brigantine Mary Celeste left New York on 7 November 1872 for Genoa, carrying 1,701 barrels of alcohol.
  - Aboard were Captain Benjamin Briggs, his wife Sarah, their two-year-old daughter Sophia, and seven crew: ten people.
  - The Dei Gratia found her on 4 December 1872, drifting between the Azores and Portugal under partial sail.
  - She was seaworthy, with about six months of food and water, and personal belongings were left behind.
  - The lifeboat was missing. The ship's papers, chronometer and sextant were gone. One pump was dismantled, and about 3.5 ft of water was in the hold.
  - The last log slate entry was on 25 November, about six miles off Santa Maria in the Azores. That is nine days before she was found.
  - Theories:
    - Alcohol fumes or leaking barrels made the captain fear an explosion, so everyone took to the lifeboat.
    - A faulty pump or a false reading led them to believe she was sinking.
    - A waterspout or a seaquake.
    - Foul play, for which there was no evidence; the Gibraltar inquiry found none.
  - The lifeboat and the ten people were never found.

## Review focus

1. **The look matches the approved style test,** and every frame now moves with slow, deliberate desk motion.
2. **Accuracy:** no legend is stated as fact, and the theories are hedged.
3. **Caption sync** and the safe area, including the caption pill's right edge.
4. **The kit is reusable,** with clean props, for Ep 2 and Ep 3.
5. **The close lands quietly:** "no one knows", the folder closing, and the CASE OPEN stamp.

---

## Episode script (exact copy)

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | December 1872. A ship is found sailing across the Atlantic. With no one on board. | December, eighteen seventy-two. A ship is found sailing across the Atlantic. With no one on board. | Hook. Desk under the lamp. A small typed line "STILL UNSOLVED · CASE 01". A stencil title "THE SHIP THAT SAILED ITSELF" thuds onto the folder. The ghost-ship print slides in (paper clip), then the UNSOLVED stamp lands. |
| 2 | She was the Mary Celeste, bound from New York to Genoa with a cargo of alcohol. | (same) | The folder tab types "CASE NO. 1872-12 · MARY CELESTE". A route card: a dotted line from NEW YORK to GENOA across a duotone Atlantic map, and a barrel icon stamped "1,701 BARRELS". |
| 3 | On board: Captain Benjamin Briggs, his wife, their two-year-old daughter, and seven crew. | (same) | A typed crew manifest card: "CAPT. B. BRIGGS", "MRS. S. BRIGGS", "SOPHIA, AGE 2", "+ 7 CREW". A red "10" is circled in marker. No portraits. |
| 4 | A passing ship, the Dei Gratia, found her drifting near the Azores. | (same) | Print: two ships in fog, the Dei Gratia in the foreground and the Mary Celeste distant under ragged sail. Label "EXHIBIT A · 4 DEC 1872". |
| 5 | The ship was seaworthy. Six months of food and water. Belongings left behind. | (same) | Three small prints pinned and typed in one by one: a stocked hold ("FOOD & WATER · 6 MONTHS"), a sea chest and clothes ("BELONGINGS · LEFT"), a sound hull ("SEAWORTHY"). |
| 6 | But the lifeboat was gone. And so were all ten people. | (same) | Print of the deck with empty davits and the rail gap. The red marker circles the gap. Caption keyword "LIFEBOAT". |
| 7 | The last log entry was nine days earlier. Nothing unusual. | (same) | The ship's log index card: "25 NOV 1872 · 8 A.M. · 6 MILES OFF SANTA MARIA". A "LAST ENTRY" stamp. Red string draws from the card to the empty-deck print. Marker note "9 DAYS". |
| 8 | Some think fumes from the alcohol made the captain fear an explosion, so everyone fled into the lifeboat. | (same) | Theory card 1, typed "THEORY 1 · FUMES". A small duotone barrel print with faint vapour lines, and a red dotted arrow to a tiny lifeboat. Stamp "UNPROVEN". |
| 9 | Others point to a broken pump and fear of sinking. Or a sudden waterspout. | (same) | Theory cards 2 and 3 slide in: "THEORY 2 · BROKEN PUMP" (a pump with parts laid out) and "THEORY 3 · WATERSPOUT" (a funnel at sea). Both are stamped "UNPROVEN". |
| 10 | The lifeboat was never found. | (same) | Quiet. An empty-sea print at dusk, with a tiny "?" in red marker on the horizon. Held pause. |
| 11 | To this day, no one knows what happened on the Mary Celeste. | (same) | Pull back to the whole folder. Red string links all the exhibits. The folder closes, a "CASE OPEN" stamp thuds on the cover, and the lamp flickers once. |
| — | (end card) | — | Still Unsolved end card (built in Task 3). |

**SFX** (generate the shared foley once into `public/shared/sfx/` for reuse by later episodes; episode-only sounds go in `public/ep01/sfx/`):

| Name | Prompt | Duration | Where |
|---|---|---|---|
| `shared/roomtone` | "quiet rain on a window at night, distant, soft room tone" | 8.0 s, loopable | Under every beat, looped, about 0.18 volume |
| `shared/typewriter` | "old manual typewriter, a short burst of key strikes" | 1.5 s | Typed labels (beats 1, 2, 3, 7) |
| `shared/stamp` | "rubber stamp thud on paper on a wooden desk" | 0.6 s | UNSOLVED, LAST ENTRY, UNPROVEN, CASE OPEN |
| `shared/paper` | "photograph slid across a desk, paper whoosh" | 0.8 s | Print slide-ins |
| `shared/pin` | "push pin pressed into cork, small click" | 0.4 s | Pins and string |
| `shared/folder` | "cardboard folder closing on a desk, soft slap" | 0.8 s | Beat 11 |
| `shared/endsting` | "single low soft piano note with a long reverb tail, mysterious" | 2.5 s | End card |
| `ep01/sea` | "gentle open sea, waves and creaking wooden ship, distant" | 5.0 s | Beats 1, 4, 6, 10 (low, about 0.25) |

Beat 10 has no SFX apart from roomtone and sea.

---

### Task 1: Animated noir kit, Ep 1 evidence art, and a kit sheet

**Files:**
- Modify or split `src/noir/kit.tsx` into `src/kit/`:
  - `inks.ts`
  - `fonts.ts`
  - `desk.tsx` (Desk, LampAndVignette with `flicker`, Grain, Fibres)
  - `paper.tsx` (Folder with `open` 0..1 to animate closing, TabLabel, Sheet, IndexCard, Print, PaperClip, Pin, RedString, Stamp, CoffeeRing, MarkerCircle, MarkerNote)
  - `type.tsx` (Typed, a typewriter reveal by frame; StencilTitle)
  - `Caption.tsx` (CaptionPill, with the right edge clamped to x≤950)
- Keep `src/noir/` re-exporting from `src/kit/`, so the style-test stills still render.
- Create `src/kit/scenes/` for duotone illustrations:
  - Move ShipScene, CabinScene and RailScene there.
  - Add AtlanticRoute, TwoShipsFog, StockedHold, SeaChest, Hull, EmptyDeck, BarrelVapour, PumpParts, Waterspout and EmptySeaDusk.
- Create `src/KitSheet.tsx`. Register it in `src/Root.tsx`, and add to `package.json`: `"still:kit": "remotion still src/index.ts KitSheet docs/screenshots/kit-sheet.png"`.

**Interfaces (produces):**
- `<Print x y w h rot scene={ReactNode} label? clip? pin? enter={0..1} />`: `enter` drives the slide-in and settle.
- `<Stamp x y text rot size progress={0..1} />`: the thud scale-in at progress 0→1.
- `<RedString from={[x,y]} to={[x,y]} progress={0..1} />`: draws itself.
- `<Typed text x y size progress={0..1} />`
- `<StencilTitle lines x y size progress />`
- `<IndexCard x y w h rot title lines[] />`
- `<Folder x y w h open={0..1} />`
- `<LampAndVignette flicker={0..1} />`
- `<CaptionPill text="… [KEY] …" />`: the bracketed keyword is set in red, and the pill is clamped to x≤950.
- Every scene is `<XScene w h />` and renders inside a Print.

Steps:
- [ ] **1.** Refactor the kit, add animation props and build the Ep 1 scenes.
- [ ] **2.** Build the kit sheet: every component and scene at rest, plus the stamp and string at progress 0.5.
- [ ] **3. Verify:**
  - Run typecheck.
  - Render `npm run still:kit` and both style stills (`still:hook`, `still:beat`).
  - View them and iterate until each scene reads at phone size with one clear silhouette.
  - Check that the style stills still look the same as the approved ones, apart from the caption pill fix.
- [ ] **4.** Report.

### Task 2: Ep 1 voice, sound effects and timeline (runs in parallel with Task 1)

**Files:**
- In `episodes/ep01-mary-celeste/`, create:
  - `SCRIPT.md` (verbatim)
  - `lines.json`
  - `scripts/` (gen_audio.py, build_timeline.py and test_build_timeline.py, copied from `../weird-history/episodes/ep10-great-stink/scripts/` and parameterised for this project)
  - `timeline.json`
  - `audio-report.md`
  - `ep01-narration-preview.mp3`
- Output goes to `public/ep01/vo/01–11.wav`, `public/shared/sfx/*.wav` and `public/ep01/sfx/*.wav`.

Steps:
- [ ] Switch the voice and settings to Brian with the values above. Copy the tests and run them RED, then GREEN.
- [ ] Generate the VO and SFX (ElevenLabs sound generation), idempotently, with the sandbox off. Make roomtone loop cleanly, with a short crossfade at the loop point.
- [ ] Build the timeline at gap 0.25 (slightly more air than Weird History) with extra_gaps `{10: 1.0, 11: 0.8}`.
- [ ] Sync the SFX to their words, as absolute frames with paths relative to `public/`. List the ambient beds (roomtone in every beat, sea in beats 1, 4, 6 and 10) separately, with their volumes, in `audio-report.md`.
- [ ] Report the total. If it's under 1650 frames, add holds after beats 6 and 10.

### Task 3: Composition, end card, and scenes 1–6

- Create `src/episodes/ep01/`, containing:
  - `Ep01.tsx`
  - `timeline.ts`
  - `scenes/Beat01Hook.tsx` … `Beat06Lifeboat.tsx`
  - `scenes/parts/`
- Create `src/kit/EndCard.tsx`: a dark desk with a closed folder stencilled "STILL UNSOLVED", the typed line "NEW CASE EVERY WEEK" and "FOLLOW GOT EVERYTHING COVERED", plus the endsting SFX. Use it in Ep01 after beat 11.
- Copy `../weird-history/scripts/render_beat_stills.mjs` to `scripts/`. Register Ep01 in Root and add `"stills:ep01": "node scripts/render_beat_stills.mjs ep01"`.

Rules:
- Build scenes 1–6 with placeholders for 7–11.
- Use absolute SFX frames.
- Loop the roomtone bed across the whole episode at about 0.18. Loop sea within its beats at about 0.25, faded at the beat edges.
- Cap overruns and fade them.
- Split any file over ~350 lines into `parts/`, and don't let a scene import another scene.
- Add a gentle camera drift and push-in on every beat. Slow it in beats 1 and 10.

Verify: typecheck. Run the stills, view beats 1–6 at several frames, and confirm the type stays in the safe area.

### Task 4: Scenes 7–11

- Create `Beat07LastEntry.tsx`, `Beat08Fumes.tsx`, `Beat09Pump.tsx`, `Beat10NeverFound.tsx` and `Beat11NoOneKnows.tsx`, then swap them in.
- Build them and verify them.
- Beat 10 is quiet and still apart from the drift.
- Beat 11 closes the folder and lands CASE OPEN on its last word, then cuts to the end card.

### Task 5: Final render and delivery

- **Render:** add `"render:ep01": "remotion render src/index.ts Ep01 out/ep01-mary-celeste.mp4 --codec=h264"`.
- **Loudness:** two-pass loudnorm to −14 LUFS with a TP target of −1.8.
  - If it falls back to dynamic mode, retarget I upward with `linear=true`. Weird History needed −12.5 to −13.5.
  - Accept −14.6 to −13.5 LUFS and ≤ −1.0 dBTP, measured on the encoded file.
  - Copy the video stream, and cut with `-t` at the exact length.
- **Checks:** run ffprobe. Save 5 final frames as `docs/screenshots/ep01-final-*.png` and view them.
- **Post copy (`Post copy.txt`):**
  - Title: "A Ship Found Sailing With No One On Board #shorts"
  - Description: 2 true sentences, hedged, then "Follow Got Everything Covered for more unsolved mysteries."
  - Hashtags: `#shorts #mystery #unsolved #StillUnsolved #maryceleste #history #didyouknow`
  - A Facebook caption.
- **Deliverables:**
  - The MP4, `Script.md` (copy of SCRIPT.md) and Post copy in the deliverables folder.
  - `render-report.md` in the episode folder.
  - `out/ep01-preview-small.mp4`: 720 wide, CRF ~30, AAC 96k, under 30 MB.
