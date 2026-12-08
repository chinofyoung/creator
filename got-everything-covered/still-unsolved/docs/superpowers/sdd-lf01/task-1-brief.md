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

