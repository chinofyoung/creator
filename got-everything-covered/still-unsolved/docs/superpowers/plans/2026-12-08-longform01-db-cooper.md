# Still Unsolved Longform 01 "D.B. Cooper: The Man Who Jumped": implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan one task at a time. Steps use checkbox (`- [ ]`) syntax.

**Goal:** A widescreen (1920×1080) Still Unsolved deep dive into the 1971 D.B. Cooper hijacking, about 10 minutes long, in the noir case-file style with Brian narrating. It is delivered with a thumbnail, the script and YouTube copy.

**Architecture:** It lives in the case-files Remotion project (`~/Desktop/Creator/case-files`, where node_modules is symlinked to weird-history). It has its own entry point: `src/longform/index.ts` → `src/longform/LongformRoot.tsx`. Run it with `npx remotion <cmd> src/longform/index.ts <Id>`.
- The noir building blocks in `src/kit/` and `src/noir/` are imported read-only: inks, fonts, paper, desk, deskProps, marks, type, anim and audio.
- New widescreen kit pieces go in `src/longform/kit/`, figures and props in `src/longform/figures/`, and the episode in `src/longform/dbc/`.
- Mirror the structure of the proven Weird History longform at `~/Desktop/Creator/weird-history/src/longform/lf02/`: LF02.tsx, timeline.ts, words.json, beats.ts, chapters/*.ts, scenes/, parts/, Thumb.tsx. Copy its pipeline scripts from `~/Desktop/Creator/weird-history/episodes/lf02-moon-hoax/scripts/` and `~/Desktop/Creator/weird-history/scripts/render_lf02_stills.mjs`.

**Tech stack:** Remotion 4.0.548, React 19, TypeScript, Python 3, ElevenLabs (TTS with alignment, sound generation, music), ffmpeg. Use Node 22: `export PATH=$(ls -d ~/.nvm/versions/node/v22*/bin | head -1):$PATH`.

**Spec:** `docs/superpowers/specs/2026-12-08-longform-db-cooper-design.md`. Playlist look and rules: `docs/design.md`. LF02 lessons: `~/Desktop/Creator/weird-history/docs/superpowers/sdd-lf02/progress.md`.

## Global constraints

- **No git, no worktrees.**
- **Parallel session:** another session is building Shorts Ep07–Ep10 in this project. Never edit `src/Root.tsx`, `src/index.ts`, `package.json`, `remotion.config.ts`, any existing file under `src/` (the kit, noir and episodes), or anything in `episodes/ep*`, `public/ep*` or `docs/superpowers/sdd-ep*`. Create new files only, under `src/longform/`, `episodes/lf01-db-cooper/`, `public/lf01/`, `scripts/` (new files only), and `docs/`.
- **Frame:** 1920×1080 at 30 fps. Total length 8:30–11:00.
- **Palette** (from `docs/design.md`):
  - INK #121417, SLATE #1c2530, SLATE_MID #3d4b5a, FOG #8e9ba6, MANILA #e6d8b8, MANILA_SHADE #c8b48a, PHOTO #efe9dc, RED #b0261c.
  - Red is reserved for string, pins, stamps, marker notes and keywords.
  - Use the values exported from `src/kit/inks.ts`. Don't hard-code new hues.
- **Type:**
  - Big Shoulders Stencil (titles, stamps)
  - Special Elite (typed labels)
  - Oswald (tags)
  - Permanent Marker (notes)
  
  Use the font loaders in `src/kit/fonts.ts`. No captions are burned in. Title-safe area is x 96–1824, y 54–1026, and it must hold at every frame of a camera move.
- **Art rules:**
  - Evidence prints are duotone slate halftone with white borders. Never photoreal.
  - Cooper is a stylised noir sketch or silhouette and is never given a detailed face.
  - The flight attendants are shown as figures or silhouettes with no likeness.
- **Voice:** Brian `nPczCjzI2devNBz1zQrb`, eleven_v4, stability 0.45, similarity 0.75, style 0.35, speaker boost on, speed 1.0. Delivery is hushed and intrigued.
- **API key:** `ELEVENLABS_API_KEY` from the environment only. Never print it. Disable the sandbox for network calls and renders.
- **Facts and fairness:**
  - Stick to the record.
  - Mark legends as legends.
  - Never accuse anyone. Suspects appear only as "investigated" or "named by", each with what ruled them out or left them unproven.
  - Name no living private person.
  - Treat Cooper as a criminal but don't glamorise him.
  - No one was hurt on the flight; state that plainly.
- **Shorts must not regress:** after every task, `npx tsc --noEmit` passes (the whole project), and the md5 of `npx remotion still src/index.ts KitSheet <tmp>.png` matches the copy the controller saved in `docs/superpowers/sdd-lf01/kitsheet.md5`.
- **Screenshots** go only in `docs/screenshots/`, with the prefix `lf01-`.

## Review focus

1. **Facts and fairness.** Every claim matches `FACTS.md` and keeps its hedges word for word. The suspects chapter never implies guilt.
2. **The look.** It must read as Still Unsolved from the first frame:
   - a dark desk, lamp light and the manila dossier
   - red used only for marks
   - nothing that looks like Weird History's bright poster style
3. **Film, not a slideshow.** Every beat moves (a drift of at least 3%, a pan, or layered motion). No static frame lasts longer than 4 s. The evidence board builds across the chapters.
4. **Sync.** Every visual starts on its VO line. Stamps and reveals land after the keyword ends (a lesson from the Shorts).
5. **Text during motion.** No clipping, overlap, mirroring or half-typed labels in the 15%, 50% or 85% stills.

---

### Task 1: Research, write and fact-check the script

**Files:** create `episodes/lf01-db-cooper/FACTS.md` and `episodes/lf01-db-cooper/SCRIPT.md`.

- [ ] Research the case from at least two independent sources per claim:
  - FBI.gov "D.B. Cooper Hijacking" and its FBI Vault files
  - Smithsonian
  - HistoryLink
  - Britannica
  - Wikipedia and the sources it cites
  - the Citizen Sleuths tie analysis (2009 to 2011)
  - news coverage of the 2016 closure
  
  The Ep05 short's script, `episodes/ep05-db-cooper/SCRIPT.md`, is a fact-checked starting point. Read it; don't edit it.
- [ ] Write `SCRIPT.md` in the format of `~/Desktop/Creator/weird-history/episodes/lf02-moon-hoax/SCRIPT.md`: tables of ID | Line | Visual, one per chapter. Use beat IDs C.n, 1.n … 5.n. Aim for 1,350–1,600 words of narration (Brian at about 2.5 words a second). Chapter outline:
  - **Cold open (4–6 beats):** the night of 24 Nov 1971, the open stairs, the rain. Then 1980, the money in the sand. "Who was he?"
  - **Ch1 THE FLIGHT:**
    - Northwest Orient Flight 305, Portland to Seattle, Thanksgiving eve.
    - "Dan Cooper", his description and the bourbon and soda.
    - The note to the flight attendant, the briefcase with wires, and the demands: $200,000 in twenties and four parachutes.
    - The calm passengers.
  - **Ch2 THE JUMP:**
    - Landing in Seattle, the money and parachutes delivered, and the passengers released.
    - Takeoff toward Mexico via Reno, with his flight instructions.
    - The flight attendant sent to the cockpit and the aft stairs.
    - About 8:13 pm, the bump.
    - Landing in Reno with the stairs down and no one aboard.
    - What he left behind: the tie, the tie clip, the cigarette butts.
  - **Ch3 THE MANHUNT:**
    - The search area, with soldiers and agents.
    - How "D.B." came from a press mix-up.
    - The serial numbers circulated.
    - Copycat hijackings in 1972 and the "Cooper vane" fitted to 727s.
    - The sketches.
  - **Ch4 THE MONEY:**
    - 1980, Tena Bar on the Columbia: an 8-year-old finds $5,800 in rotted bundles with matching serial numbers.
    - Why the location puzzles experts: river currents, dredging. Hedge this.
    - None of the other money has ever surfaced.
    - The particles found on the tie (Citizen Sleuths).
  - **Ch5 THE SUSPECTS:**
    - The FBI looked at about 800 suspects (check the figure).
    - Two or three widely reported names, each with what ruled them out or left them unproven. Richard McCoy, the copycat hijacker who died in 1974, is the safest; check any others against the fairness rule.
    - The theory that he died in the jump (the FBI's own view) versus the theory that he survived.
    - The FBI ending active investigation in July 2016.
    - Close: "To this day…" and the folder closes.
- [ ] Write `FACTS.md`: a table of claim → verdict (OK / HEDGE / LEGEND) → sources → wording used.
- [ ] Estimate the length as words ÷ 2.5 + 0.5 s per beat + 5 cards × 4 s + title 5 s + end 6 s. It must land between 8:30 and 11:00. Adjust the script until it does.
- [ ] Report the word count, the estimate, the suspects chosen and why each passes the fairness rule, and any claim you couldn't confirm twice.

### Task 2: Entry point, widescreen noir kit, kit sheet

**Files:** `src/longform/{index.ts, LongformRoot.tsx, KitSheetWide.tsx}`, `src/longform/kit/*`.

**Interfaces produced** (mirror `~/Desktop/Creator/weird-history/src/longform/kit/`, re-styled in noir):
- `<Camera from={{x,y,scale}} to={{x,y,scale}} start end ease? />`, or reuse the same API as weird-history's Camera.
- `<DeskWide lamp={0..1} vignette grain>`: the 1920×1080 dark desk with lamp pool and fibre grain.
- `<LongformTitle title subtitle tab enterFrame />`: the stencil title thuds onto a folder and the tab types itself in.
- `<ChapterCard number title enterFrame />`: a manila folder tab "CHAPTER 2" plus a stencil title. Its typewriter label must finish typing before the 50% frame.
- `<LongformEndCard enterFrame />`: "STILL UNSOLVED" with "Subscribe to Got Everything Covered".
- `<EvidencePrint x y w h rot enterFrame>{children}</EvidencePrint>`: a duotone halftone print with a white border, a clip or pin, and a slide-and-settle entrance.
- `<TypedTag text x y enterFrame />`: Special Elite type on a paper slip.
- `<Stamp text x y rot landFrame />`: a red stencil stamp that thuds.
- `<MarkerNote text x y enterFrame />`.
- `<RedString from={[x,y]} to={[x,y]} drawStart drawEnd />`.
- `<Board pins={...} reveal={...} />`: the evidence board the spec describes. It's a cork or slate board with exhibits and string. A `stage` prop (0–5) shows which chapter's exhibits are present.
- `<PlainCard lines enterFrame />`: a sober typed card.

Steps:
- [ ] Before building, save the Shorts KitSheet md5. The controller does this step.
- [ ] Build the kit pieces. Register the `KitSheetWide` still at 1920×1080. Render it to `docs/screenshots/lf01-kit-sheet.png`, view it, and iterate until it clearly reads as the same playlist as `docs/screenshots/noir-style-{hook,beat}.png`.
- [ ] Verify: tsc passes and the Shorts KitSheet md5 is unchanged.

### Task 3: Figures and props + cast sheets (can run alongside Task 4)

**Files:** `src/longform/figures/*.tsx`, `src/longform/figures/CastSheetLF01.tsx` (sheets a and b). Register the cast sheet in LongformRoot.

All of these are duotone noir prints. They can be drawn inside an EvidencePrint or full-frame.
- `<Boeing727 x y scale view("side"|"rear"|"tarmac") stairs={0..1} lights rain />`
- `<AftStairs open={0..1} wind />`
- `<CooperSilhouette pose("seated"|"standing"|"stairs"|"jump") hat raincoat sunglasses />`: never a detailed face.
- `<CompositeSketch x y scale />`: a stylised pencil-sketch card labelled "ARTIST'S SKETCH".
- `<Attendant pose />`: a silhouette.
- `<Briefcase open={0..1} wires />`, `<Note folded={0..1} text />`, `<MoneyBag />`, `<CashBundle rotted={0..1} />`, `<Parachute packed| open />`, `<Ticket text />`, `<ClipOnTie />`
- `<ForestNight width height rain parallax />`, `<ColumbiaRiverbank sand dig />` (Tena Bar), `<SearchTeam />` (distant line of figures), `<MapSWWashington flightPath search marks />` (a typed-label map: Seattle, Portland, Reno direction, Lake Merwin, Ariel, Columbia River), `<FBIMemo text />`, `<NewspaperClip headline />` (the "D.B." mix-up headline is illustrative).
- [ ] Build them, render the sheets to `docs/screenshots/lf01-cast-{a,b}.png`, and view them. Iterate until they read in the noir style and are period-correct (1971: suits, raincoats, a 727 in Northwest Orient-like livery with no real logos).
- [ ] Verify: tsc passes and the md5 is unchanged.

### Task 4: Narration, SFX, music and timeline (after the Task 1 ruling)

**Files:** `episodes/lf01-db-cooper/{lines.json, scripts/*, timeline.json, music.json, alignment/, audio-report.md}` and `public/lf01/{vo,sfx,music}/`.

- [ ] Copy LF02's `gen_audio.py`, `build_timeline.py` and `test_build_timeline.py` (with the per-clip −16 LUFS step) and `make_lines.py` if present.
  - Change the voice settings to Brian.
  - Change the chapters to C/1–5, the prefix to lf01, and the paths to this project.
  - Update the tests for five chapter cards. They must all pass.
- [ ] Generate the VO idempotently, with alignment. Spell out numbers in the TTS text: "nineteen seventy-one", "two hundred thousand dollars". Say "D.B. Cooper" as "D. B. Cooper".
- [ ] Timeline:
  - base gap 0.55 s (measured, noir pacing)
  - chapter cards 120 frames, title 150 frames, end 180 frames
  - extra gaps after the cold open's last beat, after the jump beat (0.8 s), after the Reno-empty-plane beat (0.8 s), and on the final line (1.2 s)
- [ ] SFX: reuse `public/ep05/sfx` and the other `public/ep0*/sfx` (typewriter, stamp, paper, pin, rain) by **copying** them into `public/lf01/sfx`. Generate only what's missing:
  - jet cabin hum
  - jet engine whine on the tarmac
  - wind roar at the open stairs
  - a muffled thump
  - river water lapping
  - shovel in the sand
  - distant helicopter
  - a 1970s phone ring
- [ ] Music via ElevenLabs:
  - (a) a low noir jazz/ambient bed, about 3 minutes, loopable
  - (b) a tension bed for Ch2
  - (c) a short sting
- [ ] Report the total duration (8:30–11:00), the loudness range of the clips, and any lines regenerated.

### Task 5: Composition, cold open, title, Chapter 1

**Files:** `src/longform/dbc/{DBC.tsx, timeline.ts, words.json, beats.ts, chapters/{cold,ch1,ch2,ch3,ch4,ch5}.ts, Placeholder.tsx, scenes/Cold*.tsx, scenes/Ch1*.tsx, parts/*}` and `scripts/render_lf01_stills.mjs`. Register `DBC` in LongformRoot, with its duration taken from the timeline.

- [ ] Mirror the LF02 structure. The stills script renders the 15%, 50% and 85% frames per beat to `docs/screenshots/lf01-beats/` and makes contact sheets with an ffmpeg tile.
- [ ] Audio level check: render audio only, measure it with ebur128, and set the music ducking so the raw mix lands between −18 and −16 LUFS. Record the values.
- [ ] Build the cold open, the title, the Ch1 card and Ch1.
- [ ] Verify: tsc passes, the contact sheets have been viewed, and the md5 is unchanged.

### Task 6: Chapters 2 and 3
- [ ] Build `Ch2*.tsx` and `Ch3*.tsx` and fill `chapters/ch2.ts` and `ch3.ts`. Use the tension bed in Ch2. Time the "8:13 bump" beat and the Reno-empty-plane beat to the word. Verify as in Task 5.

### Task 7: Chapters 4 and 5, the end card and the thumbnail
- [ ] Build `Ch4*.tsx` and `Ch5*.tsx` and the end card. Keep every suspect hedge tag on screen for the whole line.
- [ ] Make `DBCThumb`: a 1280×720 still with the open aft stairs in the rain, a parachute silhouette, a red stamp "UNSOLVED", and stencil text "WHERE DID HE GO?". Use no more than 4 words per line, and it must read at 320 px wide.
- [ ] Confirm that no Placeholder beats remain. Verify as in Task 5.

### Task 8: Render, check and deliver
- [ ] Preflight:
  - Node 22
  - `df -h ~` (stop and report if less than 8 GB is free)
  - check what other remotion processes are running (the parallel session may be rendering; never kill them)
- [ ] Render the audio-only WAV and a muted h264 with `--timeout=120000` and `--concurrency=4`, in the background, then mux them.
- [ ] Run a two-pass loudnorm to −14 LUFS with TP ≤ −1.0, and add `alimiter=limit=0.8` if AAC overshoots. Verify with ebur128.
- [ ] Run blackdetect, freezedetect (over 4 s) and silencedetect (over 3 s), and explain every hit.
- [ ] Grab 15 frames to `docs/screenshots/lf01-final-*.png` and view them.
- [ ] Write `YouTube copy.txt`:
  - title "D.B. Cooper: The Hijacker Who Vanished Into Thin Air", plus 2 alternates
  - a 3-paragraph description with a sources line
  - chapter timestamps from the timeline, starting at 0:00
  - tags
  - a Facebook caption
- [ ] Deliver to `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Still Unsolved/Longform/01 - D.B. Cooper/`:
  - `D.B. Cooper - The Man Who Jumped.mp4`
  - `Thumbnail.png`
  - `Script.md` (clean lines with chapter headings)
  - `YouTube copy.txt`
- [ ] Make `out/lf01-preview-phone.mp4` at 480p, under 28 MB.
