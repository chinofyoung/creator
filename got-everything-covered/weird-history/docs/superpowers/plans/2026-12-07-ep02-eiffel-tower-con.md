# Weird History Ep 2 "The Man Who Sold the Eiffel Tower": implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task by task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A finished vertical Short of about 60 seconds about Victor Lustig's 1925 Eiffel Tower con, in the same vintage-poster style and with the same narrator as Ep 1. Deliver it to the Creator folder with its script and post copy.

**Architecture:** Reuse everything Ep 1 built:
- **Kit:** `src/kit/` (palette, Paper, HalftoneDefs, Sunburst, TitleCard, Stamp, Captions, EndCard, SafeAreaGuide).
- **Audio pipeline:** `episodes/ep01-emu-war/scripts/`.
- **Composition pattern:** `src/episodes/ep01/` (`Ep01.tsx`, `timeline.ts` with `VO_SEGMENTS`, one scene per beat).
- **Stills script:** `scripts/render_beat_stills.mjs`.

Ep 2 adds new 1920s Paris figures and props to the kit, then follows the same voice → timeline → scenes → render path.

**Tech stack:** Same as Ep 1: Remotion 4.0.548, React 19, TypeScript, Python 3 (stdlib), ffmpeg/ffprobe, ElevenLabs.

**Spec:** `/Users/chinoyoung/Desktop/Creator/weird-history/docs/design.md`
**Reference plan (completed):** `/Users/chinoyoung/Desktop/Creator/weird-history/docs/superpowers/plans/2026-12-07-ep01-great-emu-war.md`. Its Global constraints apply here unchanged, except the deliverables folder. Its task structure is the pattern to follow.

## Global constraints

Everything in the Ep 1 plan's **Global constraints** section applies verbatim:
- not a git repo, so no git commands and no worktrees
- 1080x1920 at 30 fps, total 55–62 s
- the `ink` palette (paper `#f2e6c8`, brick `#b73a2b`, navy `#1d2c4d`, mustard `#e5a52e`, khaki `#9a8f56`, outline `#19151a`, plus skin `#efc59a` and navy2 `#2b4073`), and no other hues
- Anton for titles, Oswald for captions and tags
- the safe area (top y<154, bottom y>1498, right x>950)
- the George voice and settings
- the API key from the environment only, and the sandbox off for network and renders
- no "Why Does That Happen?" text, no GoAbroad references, no host

These are the Ep 2 specifics:
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Season 1/Ep02 - The Man Who Sold the Eiffel Tower/`, containing `Ep02 - The Man Who Sold the Eiffel Tower.mp4`, `Script.md` and `Post copy.txt`.
- **Content:**
  - Playful heist tone. Lustig is a charming rogue.
  - Don't present unsettled details as fact. Avoid the exact sum paid and the exact number of dealers, since sources differ, and say "a few weeks later"-style vagueness only where the script does.
  - The tower must be recognizably the Eiffel Tower: three tiers, a lattice and arches. Draw it in poster style as an original illustration. It is a public landmark; no logos.
- **Keep Ep 1 working:** `npm run typecheck`, `npm run stills:ep01` and `Ep01` must still render unchanged.

## Review focus

1. **Ep 1 regressions.** Any kit change (Captions, TitleCard, figures) must leave Ep 1's stills identical. Task 1 re-renders two Ep 1 stills and compares them.
2. **The Eiffel Tower reading wrong at phone size.** The tower silhouette is the episode's identity. Task 1's cast sheet gates it.
3. **Quoted lines in captions.** Line 5 is a quotation. The quote marks must render in Oswald and the chunker must keep quotes with their words.
4. **Captions out of sync** and the **55–62 s total**, as in Ep 1.
5. **The bribe beat reading as an endorsement.** Beat 7 is a twist joke; keep it clearly comedic.

---

## Episode script (exact copy)

Each line is one voice clip, spoken by George.

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1925, a man sold the Eiffel Tower. Then he sold it again. | In nineteen twenty-five, a man sold the Eiffel Tower. Then he sold it again. | Hook. The title card slams in: ribbon "HE SOLD THE EIFFEL TOWER..." and giant "TWICE", with a navy sunburst behind the tower silhouette. |
| 2 | His name was Victor Lustig. He was a con man. | (same) | Tag "1925 · PARIS" stamps in. Lustig, dapper in a pinstripe suit, fedora and cane, tips his hat with a wink in front of a Paris skyline. |
| 3 | He read in the paper that the tower was rusting, and cost a fortune to repair. | (same) | Lustig behind an open newspaper. The headline panel reads "TOWER IN NEED OF REPAIRS", and the tower drips rust flakes. |
| 4 | So he forged some government papers, and invited scrap metal dealers to a fancy hotel. | (same) | An official-looking letter gets a wax seal and a "MINISTRY" stamp. Cut to a grand hotel suite with chandeliers; 4–5 dealers in bowler hats sit around a table. |
| 5 | "Paris is selling the tower for scrap," he told them. "Seven thousand tons of iron. Top secret." | "Paris is selling the tower for scrap," he told them. "Seven thousand tons of iron. Top secret." | Lustig at the head of the table, finger to his lips. A blueprint of the tower is unrolled, with "7,000 TONS" stamped across it. Dealers lean in, eyes like coins. |
| 6 | One dealer, André Poisson, wanted it badly. But his wife was suspicious. | One dealer, André Poisson, wanted it badly. But his wife was suspicious. | Poisson, round and eager, grins. His wife, arms crossed, raises one eyebrow beside him. |
| 7 | So Lustig confessed he was a crooked official… and asked for a bribe. Now they believed him. | So Lustig confessed he was a crooked official... and asked for a bribe. Now they believed him. | Lustig leans in and whispers. A small envelope slides across the table. Poisson and his wife look at each other and nod: "Of course!" |
| 8 | Poisson paid for the tower, plus the bribe. And Lustig caught the next train out of town. | (same) | A briefcase stuffed with banknotes snaps shut. A steam train pulls out with Lustig waving from the window, and the tower recedes. |
| 9 | Poisson was too embarrassed to tell the police. | (same) | Poisson alone with a "SOLD" deed that crumbles. He hides his face under his hat. A police poster on the wall stays blank. |
| 10 | So Lustig came back, and tried to sell it again. This time, the police heard. He escaped anyway. | So Lustig came back, and tried to sell it again. This time, the police heard. He escaped anyway. | Lustig returns at a second table, then police whistles and gendarmes burst in, but the chair is empty and spinning. Lustig's hat floats away out of a window. |
| 11 | The Eiffel Tower? Still standing. Still not for sale. | The Eiffel Tower? Still standing. Still not for sale. | The tower stands heroic at sunset with a sunburst, and a small "NOT FOR SALE" sign hangs on its base. |
| — | (end card) | — | The Ep 1 `EndCard`, unchanged. |

**Sound effects** (ElevenLabs sound-generation):

| Name | Prompt | Duration | Where |
|---|---|---|---|
| `slam` | Reuse `public/ep01/sfx/slam.wav` (copy it to `public/ep02/sfx/`). | — | Title, beat 1 |
| `stamp` | Reuse the Ep 1 stamp. | — | Beat 2 tag, beat 4 ministry stamp, beat 5 "7,000 TONS" |
| `ding` | Reuse the Ep 1 ding. | — | End card |
| `paper` | "newspaper rustle and page snap" | 1.0 s | Beat 3 |
| `chime` | "sparkly cash register cha-ching" | 1.2 s | Beat 8, briefcase |
| `train` | "old steam train whistle and chugging departure" | 3.0 s | Beat 8 |
| `whistle` | "french police whistle blasts, comedic" | 1.5 s | Beat 10 |
| `whoosh` | Reuse the Ep 1 whoosh. | — | Beat 10, hat flying out |

No music.

---

### Task 1: Paris figures and props, plus a cast sheet (gate)

**Files:**
- Create in `src/kit/figures/`:
  - `Gentleman.tsx`
  - `Lady.tsx`
  - `Gendarme.tsx`
  - `EiffelTower.tsx`
  - `Train.tsx`
- Create `src/CastSheetEp02.tsx`.
- Modify:
  - `src/Root.tsx`: add the `CastSheetEp02` still.
  - `package.json`: add `"still:cast02": "remotion still src/index.ts CastSheetEp02 docs/screenshots/cast-sheet-ep02.png"`.

**Interfaces (produces):** SVG `<g>` components in the same conventions as the Ep 1 figures. `x, y` is the foot or base centre, plus `scale` and `facing`. They use `useFigureStyle`/`shared.tsx` and need `<HalftoneDefs/>` in the parent svg.
- `<Gentleman x y scale facing variant pose expression />`
  - **variant:** `"lustig"` (slim, pinstripe navy suit, fedora with brick band, thin moustache, cane) | `"dealer"` (bowler hat, waistcoat; `tint` prop `"khaki"|"brick"|"navy2"` for variety) | `"poisson"` (round, bowler, bow tie, eager)
  - **pose:** `"stand" | "tipHat" | "point" | "shush" | "whisper" | "readPaper" | "sit" | "wave" | "hideFace" | "run"`
  - **expression:** `"neutral" | "wink" | "smug" | "eager" | "greedy" | "embarrassed" | "shocked"`
- `<Lady x y scale facing pose("stand"|"armsCrossed"|"sit"|"nod") expression("neutral"|"suspicious"|"convinced") />`: Madame Poisson, in a cloche hat and a 1920s drop-waist dress.
- `<Gendarme x y scale facing pose("stand"|"blowWhistle"|"run") expression("neutral"|"angry"|"shocked") />`: a 1920s French policeman with a kepi and cape.
- `<EiffelTower x y scale rust={0..1} sign?: string />`: base centre at `x, y`.
  - Three tiers, lattice cross-hatching, arches at the base, a flagpole at the top.
  - `rust` adds brick halftone patches and falling flakes.
  - `sign` hangs a small plate on the base (used for "NOT FOR SALE").
- `<Train x y scale facing progress={0..1} />`: a steam locomotive and one carriage with a window slot. Exports `TRAIN_WINDOW` as an anchor for placing a waving figure. `progress` drives the wheels and the steam puffs.

- [ ] **Step 1:** Build the five components in the Ep 1 poster language (`OUTLINE_W` outlines, flat ink fills, halftone shading, misregistration offset), reusing `shared.tsx`.
- [ ] **Step 2:** Build `CastSheetEp02`. Lay it out as:
  - Row 1: Lustig in tipHat, shush, whisper and readPaper.
  - Row 2: three dealers in different tints, Poisson eager and Poisson hideFace.
  - Row 3: the Lady (suspicious, convinced) and the Gendarme (blowWhistle, run).
  - Row 4: the Eiffel Tower at rust 0 and 0.7, and at 25% scale; the train.
- [ ] **Step 3: Verify.**
  - Run `npm run typecheck`. Expected: exit 0.
  - Run `npm run still:cast02` and view the PNG. Iterate until the tower reads instantly as the Eiffel Tower at 25% and Lustig reads as a charming 1920s con man.
  - Ep 1 regression check: run `npm run still:cast` and `npm run stills:ep01 -- --only 6`, and confirm they look unchanged.
- [ ] **Step 4: Gate.** Stop and report. The orchestrator shows the cast sheet to the user before Task 3.

### Task 2: Ep 2 script, voice, sound effects and timeline

**Files:**
- Create `episodes/ep02-eiffel-tower/`, containing:
  - `SCRIPT.md` (the table above, verbatim)
  - `lines.json`
  - `scripts/gen_audio.py`, `scripts/build_timeline.py`, `scripts/test_build_timeline.py`
  - `timeline.json`, `audio-report.md`
- Output: `public/ep02/vo/01–11.wav` and `public/ep02/sfx/*.wav`.

**Approach:**
- Copy the Ep 1 scripts and parameterize them on the episode folder and the `public/epNN` prefix. Don't rewrite them.
- Keep `plan_beats` and its 4 tests identical in behavior.
- Reused SFX are copied from `public/ep01/sfx/`, and only the new ones are generated.
- The same idempotent, temp-file-safe API calls apply.

- [ ] **Step 1:** Copy the tests and run them RED against an empty module, then GREEN once the copied module is in place.
- [ ] **Step 2:** Generate the voice and sound effects with the sandbox off, then build the timeline.
  - Expected `totalFrames` is 1650–1860.
  - If it's over, tighten `gap` to no less than 0.2. If it's still over, report back rather than cutting lines.
- [ ] **Step 3:** Write `audio-report.md` with beats, durations, characters used, and anything odd. Line 5 contains quotes: check that George's read sounds like quoting.

### Task 3: Ep 2 composition and scenes 1–6

**Files:**
- Create `src/episodes/ep02/`, containing:
  - `Ep02.tsx`, `timeline.ts` (with `VO_SEGMENTS` for 1–11 measured by silencedetect, plus the re-measure note)
  - `scenes/Beat01Hook.tsx` … `Beat06Poisson.tsx`
  - `scenes/parts/` as needed; reuse Ep 1 parts by import where generic (Backdrop, for example), and move a part into `src/kit/` only if both episodes need it, without changing how Ep 1 looks.
- Modify:
  - `src/Root.tsx`: add the `Ep02` composition.
  - `package.json`: add `"stills:ep02": "node scripts/render_beat_stills.mjs ep02"`, and make sure the stills script handles `ep02`.

**Interfaces:**
- Same as Ep 1: `BeatProps`, `Sequence`/`Audio` placement, absolute SFX `atFrame`, end-card SFX, captions with the kit `Captions`, and the end card with the kit `EndCard`.
- Beats 7–11 are placeholders in this task.

- [ ] **Step 1:** Build `Ep02.tsx` and `timeline.ts`, and scenes 1–6 per the script table.
- [ ] **Step 2: Verify.**
  - Run `npm run typecheck`.
  - Run `npm run stills:ep02`, view every still, and use the same checks as Ep 1: safe area, phone-size legibility, no collisions, the tower reads, and caption quotes render.
  - Ep 1 regression: `npm run stills:ep01 -- --only 1` is unchanged.

### Task 4: Scenes 7–11

**Files:**
- Create `Beat07Bribe.tsx`, `Beat08Train.tsx`, `Beat09Embarrassed.tsx`, `Beat10Again.tsx` and `Beat11NotForSale.tsx`.
- Modify `Ep02.tsx` to swap in these scenes.

- [ ] **Step 1:** Build scenes 7–11 per the script table. Beat 10's gendarmes are comedic, and no one is hurt.
- [ ] **Step 2: Verify** as in Task 3.

### Task 5: Final render and delivery

**Files:**
- Modify `package.json`: add `"render:ep02": "remotion render src/index.ts Ep02 out/ep02-eiffel-tower-con.mp4 --codec=h264"`.
- Create the deliverables (see Global constraints) and `episodes/ep02-eiffel-tower/render-report.md`.

- [ ] **Step 1:** Render with no guides.
- [ ] **Step 2:** Run two-pass loudnorm to −14 LUFS, with a true peak at or below −1 dBTP as measured on the encoded file.
- [ ] **Step 3:** Verify with ffprobe (55–62 s, 1080x1920 at 30 fps, AAC). Extract 5 frames to `docs/screenshots/ep02-final-*.png` and view them.
- [ ] **Step 4:** Copy the MP4 and `Script.md` to the deliverables folder.
- [ ] **Step 5:** Write `Post copy.txt` in the Ep 1 layout:
  - YouTube title: "He Sold the Eiffel Tower… Twice 🗼 #shorts"
  - Description: 2 true sentences plus "Follow Got Everything Covered for more weird history."
  - Hashtags: `#shorts #history #WeirdHistory #eiffeltower #paris #conman #funfacts #didyouknow`
  - A Facebook caption: one punchy line plus the hashtags.
- [ ] **Step 6:** Write the render report, and also make a compressed copy under 30 MB at `out/ep02-preview-small.mp4` (h264 CRF ~30, AAC 96k) so it can be sent to a phone.
