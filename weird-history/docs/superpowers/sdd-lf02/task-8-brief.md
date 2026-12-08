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

### Task 8: Render, check, deliver
- [ ] Preflight:
  - `node -v` ≥ 22
  - `df -h ~` ≥ 25 GB free (if not, report it; don't delete anything outside `out/lf02*` and this session's scratchpad)
  - no other remotion render running
- [ ] Render the audio-only WAV and the muted h264 separately (`--muted`, `--timeout=120000`, `--concurrency=4`), each in the background, then mux them into `out/lf02-moon-hoax.mp4`.
- [ ] Two-pass loudnorm to −14 LUFS with TP ≤ −1.0 dBTP, and verify the final file with ebur128.
- [ ] Run blackdetect, freezedetect (> 4 s) and silencedetect (> 3 s). Explain every hit against the timeline, or fix and re-render the affected range.
- [ ] Grab 15 frames: the mid-point of every chapter and title, 8 spread points and the end card. Save them as `docs/screenshots/lf02-final-*.png` and view them.
- [ ] Write `YouTube copy.txt`. Main title: "New York Believed There Were Bat-People on the Moon (The Great Moon Hoax)", plus 2 alternates. Include:
  - a description: 3 short true paragraphs and a sources line
  - chapter timestamps from the timeline, starting at 0:00
  - tags
  - a Facebook caption
- [ ] Copy `The Newspaper That Found Life on the Moon.mp4`, `Thumbnail.png`, `Script.md` and `YouTube copy.txt` to the deliverables dir. Make `out/lf02-preview-phone.mp4` at 480p and **under 28 MB**, for phone preview.

## Controller notes
- The final runtime is 14437 frames (8:01.2). Chapters come from episodes/lf02-moon-hoax/timeline.json (kind "chapter"). The final script is episodes/lf02-moon-hoax/SCRIPT.md. Sources are in FACTS.md.
- The audio mix is set so the raw mix is about -17 LUFS. Don't change the mix constants; only the final loudnorm applies.
- LF01 render lessons, from docs/superpowers/sdd-lf01/task-9-report.md:
  - Put Node 22 first.
  - For a frame range, the flag is `--frames=start-end`, not `--frame-range`.
  - A full muted render with `--timeout=120000` worked in one pass.
- The thumbnail is already rendered at docs/screenshots/lf02-thumb.png (1280×720, LF02Thumb). Re-render it at full quality to the deliverables dir as Thumbnail.png.
- YouTube copy format reference: /Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Longform/01 - Poyais/YouTube copy.txt. Keep every description claim within FACTS.md wording and hedges.
- Script.md in the deliverables is a clean copy of the final script: the lines in order with chapter headings, without the visual column and change log (match LF01's Script.md style).
- The deliverables dir doesn't exist yet. Create it.
