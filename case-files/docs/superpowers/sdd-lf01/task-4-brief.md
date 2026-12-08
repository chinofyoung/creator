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


## Controller notes
- Final script: episodes/lf01-db-cooper/SCRIPT.md (68 VO beats, cold open C.1–C.5, chapters 1–5). Chapter card titles: THE FLIGHT, THE JUMP, THE MANHUNT, THE MONEY, THE SUSPECTS.
- Pipeline to copy: ~/Desktop/Creator/weird-history/episodes/lf02-moon-hoax/scripts/ (gen_audio.py with per-clip −16 LUFS step, build_timeline.py, test_build_timeline.py, make_lines.py if present); output schema = ~/Desktop/Creator/weird-history/episodes/lf02-moon-hoax/timeline.json.
- Expected length ~10:30–10:45. If over 11:00, report — do not cut lines yourself (controller will cut 5.14 first).
- Ep05 short SFX live in public/ep05/sfx (copy, never move/modify).
