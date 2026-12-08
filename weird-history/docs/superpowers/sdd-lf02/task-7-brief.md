# Weird History Longform 02, "The Newspaper That Found Life on the Moon" (Great Moon Hoax): implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task by task. Steps use checkbox (`- [ ]`) syntax.

**Goal:** An ~8 minute, 16:9 (1920×1080) Weird History video about *The Sun*'s 1835 Moon Hoax. It uses the established poster style with George narrating, and ships with a thumbnail, the script and YouTube copy.

**Architecture:** Same Remotion project and same longform entry point as LF01 (`src/longform/index.ts` → `LongformRoot.tsx`). The widescreen kit in `src/longform/kit/` already exists and is reused as-is: Camera, LongformTitle, ChapterCard, LongformEndCard, Tag, PlainCard, DocStamp, PaperWide, Extruded, frame.ts. LF02 code goes in `src/longform/lf02/`, mirroring `src/longform/lf01/` (LF02.tsx, timeline.ts, beats.ts + chapters/*.ts, scenes/, parts/, Thumb.tsx). New figures go in `src/longform/figures/` under new files. Copy the audio pipeline from `episodes/lf01-poyais/scripts/` (gen_audio.py, build_timeline.py, test_build_timeline.py) to `episodes/lf02-moon-hoax/scripts/`. Copy the LF01 patterns; don't refactor LF01 into a shared framework.

**Tech stack:** Remotion 4.0.548, React 19, TypeScript, Python 3, ElevenLabs API (TTS with alignment, sound generation, music), ffmpeg. Node 22 must be first on PATH (`node -v` ≥ 22; the session default can be Node 10).

**Spec:** `docs/superpowers/specs/2026-12-08-longform-moon-hoax-design.md`. Reference build: `docs/superpowers/plans/2026-12-07-longform01-poyais.md` and its ledger `docs/superpowers/sdd-lf01/progress.md` (rulings and lessons). Style: `docs/design.md`.

## Global constraints

- **No git** (not a repo). No worktrees. Do not edit `src/Root.tsx`, `package.json`, any `src/kit/**` file, any `src/longform/kit/**` file, or anything in `src/longform/lf01/`, `episodes/lf01-poyais/`, `public/lf01/`. The only allowed change to shared longform files is adding `LF02`, `LF02Thumb` and the LF02 cast sheets to `src/longform/LongformRoot.tsx`. Existing `src/longform/figures/*` files may be imported but not changed. New figures go in new files.
- **Frame:** 1920×1080, 30 fps. Total 7:30–9:30. Don't cut script lines to hit a length, and don't pad with filler. If the cut runs under 7:30, the controller adds fact-checked context lines.
- **Palette:** `ink` from `src/kit/palette` only: paper `#f2e6c8`, brick `#b73a2b`, navy `#1d2c4d`, mustard `#e5a52e`, khaki `#9a8f56`, outline `#19151a`, skin `#efc59a`, navy2 `#2b4073`. The Moon world uses navy/navy2 night, mustard light and paper-white newsprint. No new hues. The "blue" unicorn is navy2.
- **Type:** Anton for titles and headlines, Oswald for tags and documents. Newspaper body text is fake lines (greeked bars) except the headlines, which are legible. No burned-in captions. Title-safe x 96–1824, y 54–1026, and this holds *during camera moves too*: no label may clip at the frame edge or overlap a figure at any frame of a pan (LF01 lesson).
- **Voice:** George `JBFqnCBsd6RMkjVDRZzb`, eleven_v4, stability 0.4, similarity 0.75, style 0.5, speaker boost on, speed 1.05.
- **API key:** `ELEVENLABS_API_KEY` comes from env only. Never print it. Sandbox off for network calls and renders.
- **Tone:** wry and deadpan throughout. Nobody died, so there is no sober section. Never mock the readers who believed it. The joke is on the hoax and the newspaper business.
- **Excluded:** no host, no "Why Does That Happen?", no GoAbroad.
- **Deliverables dir:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Longform/02 - Moon Hoax/`. It holds `The Newspaper That Found Life on the Moon.mp4`, `Thumbnail.png` (1280×720), `Script.md` and `YouTube copy.txt`.
- **Screenshots** go only in `docs/screenshots/`, with the prefix `lf02-`.
- **No regressions:** after every task, `npx tsc --noEmit` passes, and two md5s still match the copies the controller saved in `docs/superpowers/sdd-lf02/` before Task 3:
  - the Shorts `CastSheetEp07` still (`cast07.md5`)
  - the `LF01Thumb` still (`lf01thumb.md5`)

## Review focus

1. **Facts:** every claim matches Task 1's `FACTS.md`, and the hedges ("the story goes", "The Sun claimed") stay verbatim. Famous embellishments are presented as legend or dropped, never as fact. This covers the circulation "world record", the Yale professors, the missionary-society story and Herschel's exact words.
2. **The newspaper is the spine:** each of the six articles in Ch 2 opens on its page or headline (dated, legible), then pushes into its vision. The same masthead prop appears in the cold open, Ch 1, Ch 3, Ch 4 and the thumbnail.
3. **It must feel like a film:** every beat has motion (camera drift ≥ 3% scale or a pan). No static frame lasts longer than 4 s. Chapter cards separate the chapters.
4. **Sync:** each beat's visual starts on its VO line, using absolute timeline frames. Word-timed reveals use the ElevenLabs alignment. Nothing drifts by minute 8.
5. **Text and labels during motion:** no clipping or overlap at any frame of a pan, and no label mid-typing in a beat's mid-frame still. The ship over "BRITAIN" at 0:58, "CARIBBEAN SEA" clipped at 1:57 and the "G. M" nameplate typing on at 1:13 were all LF01 misses. Task 5's still script also renders the 15% and 85% frames of every beat.

---

### (Reference) Task 4 — already done; its verify steps apply to you Composition + cold open, title, Chapter 1

**Files:** `src/longform/lf02/{LF02.tsx, timeline.ts, words.json, Placeholder.tsx, beats.ts, chapters/{cold,ch1,ch2,ch3,ch4}.ts, scenes/Cold*.tsx, scenes/Ch1*.tsx, scenes/parts/*}`, `scripts/render_lf02_stills.mjs`. Register `LF02` in LongformRoot, with its duration taken from the timeline.

- [ ] Mirror the LF01 structure. `wordAt`/`voAt` helpers read `alignment` → `words.json`. Each beat's mid-frame is placeholder-safe.
- [ ] `render_lf02_stills.mjs` renders the **15%, 50% and 85%** frames of each beat to `docs/screenshots/lf02-beats/<ID>-{a,b,c}.png`, and accepts a chapter filter. The 15% and 85% frames catch typing-on and pan clipping.
- [ ] **Audio level check (do this now, not at the end):** render the audio only, `npx remotion render src/longform/index.ts LF02 out/lf02-audio-check.wav --codec=wav`, and measure it with ebur128. Set the music bed ducking so that VO-to-music sounds like LF01, and the full raw mix lands between −18 and −16 LUFS. Record the values in the report.
- [ ] Build C.1–C.6, the title, the Ch 1 card and 1.1–1.9. Every beat uses `Camera` or layered motion. Keep scene files to about 350 lines or fewer, and no scene imports another scene.
- [ ] Verify: tsc; stills for C and 1, viewed; both md5 checks.

### Task 7: Chapter 4 scenes + end card (4.1–4.12, E) + thumbnail
- [ ] Build `Ch4*.tsx` and the end card. The final beat 4.12 is a quiet Moon over rooftops, with no creatures. Verify as in Task 4.
- [ ] `LF02Thumb` Still 1280×720: a man-bat with its wings spread beside a `SunPage` headline, with big Anton text "NEW YORK BELIEVED THIS". Use no more than 4 words per line, and it must be readable at 320 px wide. Register it and render to `docs/screenshots/lf02-thumb.png`.


## Controller notes for scene tasks (4–7)
- The script is episodes/lf02-moon-hoax/SCRIPT.md (final; the plan's draft is superseded). The visual column there is the brief for each beat, including letter-suffix beats.
- Audio, timing and alignment: episodes/lf02-moon-hoax/timeline.json (LF01 schema), alignment/*.json, music.json, public/lf02/.
- The music levels in timeline/music.json are placeholders (beds 0.12, stings 0.5). Task 4 sets the real ducking during the audio-level check.
- Figures and props: src/longform/figures/{MoonHoaxPeople,MoonCreatures,MoonPlaces,NewsProps,NYC1835}.tsx. See docs/sdd-lf02/task-3-report.md for signatures and known weaknesses, and docs/screenshots/lf02-cast-{a,b,c}.png for the look.
  - Folded man-bats read weakly when small. Use wings spread, or show them large.
  - Unicorn "turn" is a flat flip. Hide the flip behind a camera move or cut.
- Fact-driven visual rules:
  - The circulation chart must NOT show a hoax-driven spike (3.3, 4.5). Keep the line roughly level and label it as The Sun's own claim.
  - The 3.6 book is "THE CHRISTIAN PHILOSOPHER" (1823), with no population number.
  - The masthead is "THE HERALD".
- No dedicated Bennett or rival-reporter figure exists. Use Reader1835 "gent" with a stern expression, or import LF01's Reporter from src/longform/figures/Regency.tsx.
- Pattern to copy: src/longform/lf01/ (LF01.tsx, timeline.ts, beats.ts, chapters/*.ts, scenes/, parts/, Placeholder.tsx, words.json) and scripts/render_lf01_stills.mjs.
- Task 4 has already built the composition, the timeline helpers, render_lf02_stills.mjs, and the cold open + Ch1. Read docs/superpowers/sdd-lf02/task-4-report.md first: it explains how to add a chapter's scenes and how to make contact sheets. Don't change the audio mix constants (MIX_GAIN, bed levels); those are settled.
- Reader1835 figures facing left render "THE SUN" mirrored. Face readers right, or use figures that hold no paper.
- Herschel has no plain standing pose, so use "read", "smile" or "sigh" where they fit.
