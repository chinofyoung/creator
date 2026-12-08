# Weird History Ep 3 "The Dancing Plague of 1518": implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task by task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A finished vertical Short of about 60 seconds about the 1518 dancing plague in Strasbourg. It uses the same vintage-poster style and narrator as Ep 1 and Ep 2. Deliver it to the Creator folder with its script and post copy.

**Architecture:** Reuse everything Ep 1 and Ep 2 built:
- the kit (`src/kit/`, including `human.tsx` limbs and the quote-aware `Captions`)
- the audio pipeline (`episodes/ep02-eiffel-tower/scripts/`, already parameterized on episode folder and gap)
- the composition pattern (`src/episodes/ep02/`)
- `scripts/render_beat_stills.mjs`

Ep 3 adds medieval Strasbourg figures and props to the kit, then follows the same voice → timeline → scenes → render path.

**Tech stack:** Remotion 4.0.548, React 19, TypeScript, Python 3 (stdlib), ffmpeg/ffprobe, ElevenLabs.

**Spec:** `/Users/chinoyoung/Desktop/Creator/weird-history/docs/design.md`
**Reference plan (completed):** `/Users/chinoyoung/Desktop/Creator/weird-history/docs/superpowers/plans/2026-12-07-ep02-eiffel-tower-con.md`. Its task structure is the pattern to follow.

## Global constraints

- Not a git repo, so no git commands and no worktrees.
- 1080x1920 at 30 fps. Total 55–62 s. The script is written shorter than Ep 2, about 135 words against about 150.
- Use the `ink` palette and no other hues: paper `#f2e6c8`, brick `#b73a2b`, navy `#1d2c4d`, mustard `#e5a52e`, khaki `#9a8f56`, outline `#19151a`, skin `#efc59a`, navy2 `#2b4073`.
- Anton for titles. Oswald for captions and tags.
- Safe area: no type at top y<154, bottom y>1498 or right x>950.
- George voice: `JBFqnCBsd6RMkjVDRZzb`, eleven_v4, stability 0.4, similarity 0.75, style 0.5, speaker boost, speed 1.05.
- The API key comes from `ELEVENLABS_API_KEY` only and is never printed. The sandbox is off for network and renders.
- No "Why Does That Happen?" text, no GoAbroad references, no host.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Season 1/Ep03 - The Dancing Plague of 1518/`, containing `Ep03 - The Dancing Plague of 1518.mp4`, `Script.md` and `Post copy.txt`.
- **Content:**
  - The tone is wry and curious, slightly amazed it happened. These were real people who suffered, so the dancers look weary and dazed, never mocked. Jokes land on the authorities' "cure" and on the mystery.
  - Don't present unsettled details as fact. The number of dancers is uncertain ("some say hundreds"). Deaths are disputed by historians, so leave them out. The cause is unknown.
  - Period look: early-16th-century Alsace, with half-timbered houses and Strasbourg Cathedral's single asymmetric spire. No plague-doctor beak masks, which are 17th century.
- **Keep Ep 1 and Ep 2 working:** `npm run typecheck`, `npm run stills:ep01` and `npm run stills:ep02` must still render unchanged. Prove it with md5 if any kit file is touched.

## Review focus

1. **Ep 1 and Ep 2 regressions** from any kit change.
2. **The dance reading as dance.** At phone size, figures must clearly be dancing (limbs in a bouncy cycle), not flailing or fighting. Task 1's cast sheet gates it.
3. **Tone.** The dancers are weary, not laughed at. Beat 7 "It did not help" is the comic peak, aimed at the cure.
4. **Quoted words in captions.** Line 5 quotes "hot blood". The kit chunker must keep the quotes with their words.
5. **Captions out of sync** and the **55–62 s total**.

---

## Episode script (exact copy)

Each line is one voice clip, spoken by George.

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1518, a whole town started dancing. And couldn't stop. | In fifteen eighteen, a whole town started dancing. And couldn't stop. | Hook. The title card slams in: ribbon "A WHOLE TOWN COULDN'T STOP..." and giant "DANCING", over a mustard sunburst. Below, dancing silhouettes against a half-timbered skyline with the cathedral's single spire. |
| 2 | It began in Strasbourg, when a woman named Frau Troffea stepped outside… and began to dance. | It began in Strasbourg, when a woman named Frau Troffea stepped outside... and began to dance. | Tag "1518 · STRASBOURG" stamps in. A door opens in a half-timbered house, and Troffea (headscarf, apron) steps into the cobbled street and starts a stiff little jig. |
| 3 | She danced for days. She didn't rest. And she didn't look like she was having fun. | (same) | Troffea dancing. Behind her, a sun and moon swing across the sky as a tag counts "DAY 1 → DAY 2 → DAY 3". Her face is weary, with sweat drops. |
| 4 | Within a week, dozens had joined her. By August, some say hundreds. | (same) | The square fills, as dancers pop in row by row. The stamp "DOZENS" is crossed out by "HUNDREDS?" (the question mark is the hedge). |
| 5 | Local doctors made a diagnosis: "hot blood." The cure? More dancing. | Local doctors made a diagnosis: "hot blood." The cure? More dancing. | Two doctors in long robes and scholar caps study a scroll. The stamp "DIAGNOSIS: HOT BLOOD" lands, then "CURE: MORE DANCING". |
| 6 | So the town built a stage, hired musicians, and paid strong men to keep the dancers on their feet. | (same) | A wooden stage with a drummer, a fife player and a bagpiper. Burly men hold weary dancers upright under the arms. |
| 7 | It did not help. | (same) | Comic beat. Everything freezes, then a big brick "DID NOT HELP" stamp slams down. The fife lets out a sour note. |
| 8 | So they banned the music, and sent the dancers to a mountain shrine. In red shoes. | (same) | A crossed-out lute sign reading "NO MUSIC". Then a line of dancers in bright brick-red shoes trudges up a hill toward a small chapel. |
| 9 | By September, the dancing finally stopped. | (same) | A calendar flips to SEPTEMBER. The last dancer slows, sits on a step and exhales. The street is quiet. |
| 10 | What caused it? Historians still argue. Famine, fear… maybe a kind of mass hysteria. | What caused it? Historians still argue. Famine, fear... maybe a kind of mass hysteria. | Three cards flip up in turn: "FAMINE?", "FEAR?", "MASS HYSTERIA?". Two scholars scratch their heads over open books. |
| 11 | Five hundred years later, nobody can explain it. Some parties, you just can't leave. | (same) | Dusk in the empty square. A single red shoe sits on the cobbles. It taps once by itself. |
| — | (end card) | — | The kit `EndCard`, unchanged. |

**Sound effects:**

| Name | Prompt | Duration | Where |
|---|---|---|---|
| `slam`, `stamp`, `ding`, `whoosh` | Reuse from `public/ep01/sfx/` (copy to `public/ep03/sfx/`). | — | title, tags and stamps, end card, card flips |
| `jig` | "lively medieval drum and fife jig, short loop" | 4.0 s | beats 1, 2 and 6, quiet under the voice |
| `stomp` | "crowd of feet stomping on cobblestones, rhythmic" | 3.0 s | beat 4 |
| `sour` | "comedic sour off-key fife note" | 1.2 s | beat 7 |
| `bell` | "single distant church bell toll" | 2.5 s | beats 8 and 9 |
| `tap` | "single wooden shoe tap on stone" | 0.6 s | beat 11 |

No music bed beyond the `jig` stings.

---

### Task 1: Medieval figures and props, plus a cast sheet (gate)

**Files:**
- Create in `src/kit/figures/`:
  - `Dancer.tsx`
  - `Doctor.tsx`
  - `Musician.tsx`
  - `StrongMan.tsx`
  - `MedievalTown.tsx` (houses, cathedral, stage, chapel)
- Create `src/CastSheetEp03.tsx`.
- Modify `src/Root.tsx` to add the still.
- Modify `package.json` to add `"still:cast03": "remotion still src/index.ts CastSheetEp03 docs/screenshots/cast-sheet-ep03.png"`.

**Interfaces (produces):** SVG `<g>` components in the Ep 1/Ep 2 conventions: `x, y` is the foot or base centre, plus `scale` and `facing`. They reuse `shared.tsx` and `human.tsx`, and need `<HalftoneDefs/>` in the parent svg.

- `<Dancer x y scale facing variant pose phase expression shoes? />`
  - `variant`: `"troffea"` (headscarf, apron) | `"woman"` (coif, laced bodice) | `"man"` (cap, tunic, hose). Plus `tint: "khaki"|"brick"|"navy2"|"mustard"` for crowd variety.
  - `pose`: `"dance" | "armsUp" | "held" | "walk" | "sit" | "stand"`. `phase` (0..1) drives a bouncy two-step cycle for `dance` and `walk`.
  - `expression`: `"neutral" | "weary" | "dazed" | "relieved"`.
  - `shoes`: `"red"` paints the shoes brick.
- `<Doctor x y scale facing pose("stand"|"readScroll"|"point"|"scratchHead") />`: long robe and scholar cap.
- `<Musician x y scale facing instrument("drum"|"fife"|"bagpipe") phase />`
- `<StrongMan x y scale facing pose("stand"|"hold") />`: burly. `hold` places the hands at a `STRONGMAN_GRIP` anchor so a `held` Dancer can sit between two of them.
- From `MedievalTown.tsx`:
  - `<TimberHouse x y scale variant door?: 0..1 />` (`door` swings the door open)
  - `<Cathedral x y scale />` (Strasbourg's single asymmetric spire)
  - `<Stage x y scale />`
  - `<HillChapel x y scale />`

- [ ] **Step 1:** Build the components in the established poster language.
- [ ] **Step 2:** Build `CastSheetEp03`:
  - Row 1: Troffea in a 4-frame dance cycle (phase 0, .25, .5, .75), weary.
  - Row 2: woman and man dancers in different tints, a `held` dancer between two StrongMen, and a dancer walking in red shoes.
  - Row 3: Doctor readScroll and scratchHead; Musicians drum, fife and bagpipe.
  - Row 4: TimberHouse (door open), Cathedral, Stage, HillChapel.
- [ ] **Step 3: Verify.**
  - `npm run typecheck` exits 0.
  - Run `npm run still:cast03`, view it, and iterate until the dance reads as dance at phone size and the cathedral reads as a single-spired Gothic cathedral.
  - Ep 1 and Ep 2 regression: md5 of the re-rendered `cast-sheet.png` and `cast-sheet-ep02.png` is unchanged.
- [ ] **Step 4:** Report. (No user gate — the user asked for the episode to be built through to delivery; the controller reviews the cast sheet.)

### Task 2: Ep 3 script, voice, sound effects and timeline (parallel with Task 1)

**Files:**
- Create `episodes/ep03-dancing-plague/`, containing:
  - `SCRIPT.md` (the table above, verbatim)
  - `lines.json`
  - `scripts/` (copied from Ep 2 and parameterized, not rewritten; `plan_beats` and its tests unchanged in behavior)
  - `timeline.json` and `audio-report.md`
- Output: `public/ep03/vo/01–11.wav` and `public/ep03/sfx/*.wav`.

- [ ] **Step 1:** Copy the tests and run RED, then GREEN.
- [ ] **Step 2:** Generate the voice and SFX with the sandbox off, idempotently. Build the timeline at gap 0.2.
  - Expected `totalFrames` is 1650–1860.
  - If it's over, report back. Don't cut lines.
- [ ] **Step 3:** Write `audio-report.md`. Check that line 5's quoted words sound natural, and that line 7 ("It did not help.") lands as a deadpan beat.
- [ ] **Step 4:** Make `ep03-narration-preview.mp3`.

### Task 3: Ep 3 composition and scenes 1–6

**Files:**
- Create `src/episodes/ep03/`, containing:
  - `Ep03.tsx`
  - `timeline.ts` (silencedetect `VO_SEGMENTS`)
  - `scenes/Beat01Hook.tsx` … `Beat06Stage.tsx`
  - `scenes/parts/`
- Factor any file over ~350 lines into `parts/`.
- Modify `src/Root.tsx`, and add `"stills:ep03"` to `package.json`.

- [ ] **Step 1:** Build the composition and scenes 1–6. Beats 7–11 are placeholders. SFX `atFrame` values are absolute composition frames. Drive all dancing with `phase = (frame / N) % 1`, with per-dancer offsets so the crowd isn't in lockstep.
- [ ] **Step 2: Verify.**
  - Run `npm run typecheck` and `npm run stills:ep03`.
  - View every still plus key extra frames.
  - Run the Ep 1 and Ep 2 regression checks.

### Task 4: Scenes 7–11

**Files:**
- Create `Beat07DidNotHelp.tsx`, `Beat08Shrine.tsx`, `Beat09September.tsx`, `Beat10Why.tsx` and `Beat11Mystery.tsx`.
- Modify `Ep03.tsx` to swap in these scenes.

- [ ] **Step 1:** Build scenes 7–11 per the script table.
- [ ] **Step 2: Verify** as in Task 3.

### Task 5: Final render and delivery

**Files:**
- Modify `package.json`: add `"render:ep03": "remotion render src/index.ts Ep03 out/ep03-dancing-plague.mp4 --codec=h264"`.
- Create the deliverables, `episodes/ep03-dancing-plague/render-report.md`, and `out/ep03-preview-small.mp4` (under 30 MB).

- [ ] **Step 1:** Render with no guides.
- [ ] **Step 2:** Two-pass loudnorm to −14 LUFS, true peak ≤ −1 dBTP on the encoded file (TP target −1.8, as in Ep 1/2). Cut with `-t` at the exact composition length.
- [ ] **Step 3:** ffprobe check (55–62 s, 1080x1920 at 30 fps, AAC). Extract 5 frames to `docs/screenshots/ep03-final-*.png` and view them.
- [ ] **Step 4:** Copy the MP4 and `Script.md` to the deliverables folder.
- [ ] **Step 5:** Write `Post copy.txt` in the Ep 1/Ep 2 layout:
  - Title: "A Whole Town Couldn't Stop Dancing 💃 #shorts"
  - Description: 2 true sentences, plus "Follow Got Everything Covered for more weird history."
  - Hashtags: `#shorts #history #WeirdHistory #dancingplague #strasbourg #mystery #funfacts #didyouknow`
  - A Facebook caption.
- [ ] **Step 6:** Write the render report and make the small copy (h264 CRF ~30, AAC 96k).
