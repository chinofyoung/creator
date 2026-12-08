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
### (Reference) Task 5 — already done; its verify steps apply to you Composition, cold open, title, Chapter 1

**Files:** `src/longform/dbc/{DBC.tsx, timeline.ts, words.json, beats.ts, chapters/{cold,ch1,ch2,ch3,ch4,ch5}.ts, Placeholder.tsx, scenes/Cold*.tsx, scenes/Ch1*.tsx, parts/*}` and `scripts/render_lf01_stills.mjs`. Register `DBC` in LongformRoot, with its duration taken from the timeline.

- [ ] Mirror the LF02 structure. The stills script renders the 15%, 50% and 85% frames per beat to `docs/screenshots/lf01-beats/` and makes contact sheets with an ffmpeg tile.
- [ ] Audio level check: render audio only, measure it with ebur128, and set the music ducking so the raw mix lands between −18 and −16 LUFS. Record the values.
- [ ] Build the cold open, the title, the Ch1 card and Ch1.
- [ ] Verify: tsc passes, the contact sheets have been viewed, and the md5 is unchanged.

### Task 7: Chapters 4 and 5, the end card and the thumbnail
- [ ] Build `Ch4*.tsx` and `Ch5*.tsx` and the end card. Keep every suspect hedge tag on screen for the whole line.
- [ ] Make `DBCThumb`: a 1280×720 still with the open aft stairs in the rain, a parachute silhouette, a red stamp "UNSOLVED", and stencil text "WHERE DID HE GO?". Use no more than 4 words per line, and it must read at 320 px wide.
- [ ] Confirm that no Placeholder beats remain. Verify as in Task 5.


## Controller notes for scene tasks (5–7)
- Script: episodes/lf01-db-cooper/SCRIPT.md (visual column = per-beat brief). Timeline: episodes/lf01-db-cooper/timeline.json (LF02 schema), alignment/*.json; no music (music.json = []); rain/room-tone bed + SFX are placed in the timeline already.
- The full ending is now in the timeline: all 68 VO beats including 5.13–5.18, 9:53.6 total. 5.12 is 277 frames.
- Kit: src/longform/kit (see task-2-report.md: prop names differ from weird-history's — LongformTitle tab/subtitle, ChapterCard no `word`, Stamp landFrame, EvidencePrint/MarkerNote top-left anchored, TypedTag/Stamp centred, MarkerNote needs onDark on dark backgrounds; bundle once for stills — ~3 min per un-bundled still).
- Figures: src/longform/figures (see task-3-report.md: scene figures fill an 1100×620 viewBox; paper props centred; nothing reads the frame — scenes drive drift/typing/open values; keep silhouettes mid/long distance; parachute `figure` only on the labelled survival theory; map shots carry an "APPROXIMATE" tag; recentre AftStairs inside square prints).
- Pattern to copy: ~/Desktop/Creator/weird-history/src/longform/lf02/ (LF02.tsx, timeline.ts, beats.ts, chapters/*, scenes, parts, Placeholder, words.json) and ~/Desktop/Creator/weird-history/scripts/render_lf02_stills.mjs — adapt to the noir kit.
- Stamps/verdict marks land after the keyword ends. Hedge tags stay up for their whole line.
- Parallel session: only create files under src/longform/dbc/, src/longform/ (new), scripts/render_lf01_stills.mjs (new); the only existing file you may edit is src/longform/LongformRoot.tsx.
