# Weird History Longform 01 "The Prince of a Country That Didn't Exist" (Poyais): implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task by task. Steps use checkbox (`- [ ]`) syntax.

**Goal:** A ~10 minute, 16:9 (1920×1080) Weird History video about Gregor MacGregor and Poyais, in the established poster style with George narrating, delivered with thumbnail, script and YouTube copy.

**Architecture:** Same Remotion project (`~/Desktop/Creator/weird-history`), but a **separate entry point** `src/longform/index.ts` → `src/longform/LongformRoot.tsx`, so nothing touches `src/Root.tsx` or `package.json` (another session may be finishing Ep08 there). Run with `npx remotion ... src/longform/index.ts <Id>`. Reuse `src/kit/` (palette, fonts, Paper, Halftone, Sunburst, Stamp, figures/shared, human, napoleonic, Gentleman, Lady, Londoner, Courtroom, Ledger, JungleProps, Settler, Warship) by import; never modify kit files used by Shorts. New widescreen kit goes in `src/longform/kit/`, new figures in `src/longform/figures/`, scenes in `src/longform/lf01/`. Audio pipeline copied from `episodes/ep07-london-beer-flood/scripts/` into `episodes/lf01-poyais/scripts/`.

**Tech stack:** Remotion 4.0.548, React 19, TypeScript, Python 3 (audio scripts), ElevenLabs API, ffmpeg.

**Spec:** `docs/superpowers/specs/2026-12-07-longform-poyais-design.md`. Style reference: `docs/design.md`. Tone model for the toll: `docs/superpowers/plans/2026-12-07-ep07-london-beer-flood.md`.

## Global constraints

- **No git** (not a repo). No worktrees. Do not edit `src/Root.tsx`, `package.json`, or any existing `src/kit/**` file. Do not touch `src/episodes/ep08..10` or `episodes/ep08..10`.
- **Frame:** 1920×1080, 30 fps. Total 9–12 min; don't cut script lines to hit a length.
- **Palette:** `ink` from `src/kit/palette` only: paper `#f2e6c8`, brick `#b73a2b`, navy `#1d2c4d`, mustard `#e5a52e`, khaki `#9a8f56`, outline `#19151a`, skin `#efc59a`, navy2 `#2b4073`. Jungle greens = khaki + navy halftone, not new colours.
- **Type:** Anton (titles), Oswald (tags, documents). No burned-in captions. Widescreen title-safe: keep type inside x 96–1824, y 54–1026.
- **Voice:** George `JBFqnCBsd6RMkjVDRZzb`, eleven_v4, stability 0.4, similarity 0.75, style 0.5, speaker boost on, speed 1.05.
- **API key:** `ELEVENLABS_API_KEY` env only; never print it. Sandbox off for network calls and renders.
- **Tone:** wry/deadpan throughout, except Ch 3 beats 3.7–3.12 (illness and toll): sober, no comic SFX, no bodies, no one shown dying; beat 3.10 is a still plain card. Never mock the settlers.
- **Excluded:** no host, no "Why Does That Happen?", no GoAbroad.
- **Deliverables dir:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Longform/01 - Poyais/` with `The Prince of a Country That Didn't Exist.mp4`, `Thumbnail.png` (1280×720), `Script.md`, `YouTube copy.txt`.
- **Screenshots** only in `docs/screenshots/` (prefix `lf01-`).
- **Shorts must not regress:** after any task, `npx tsc --noEmit` passes, and `npm run still:cast07` md5 matches the copy taken before Task 2 (controller snapshots it).



### Task 2: Widescreen longform kit + entry point

**Files:** Create `src/longform/index.ts`, `src/longform/LongformRoot.tsx`, `src/longform/kit/{Camera.tsx,LongformTitle.tsx,ChapterCard.tsx,LongformEndCard.tsx,Tag.tsx,PlainCard.tsx,DocStamp.tsx}`, `src/longform/KitSheetWide.tsx`.

**Interfaces produced:**
- `<Camera from={{x,y,scale}} to={{x,y,scale}} start end ease?>` — wraps children (a 1920×1080 SVG scene, or a larger "world" canvas) and interpolates pan/zoom between frames `start`→`end` (scene-relative). Default ease = in-out cubic.
- `<LongformTitle title ribbon enterFrame />`, `<ChapterCard number word title enterFrame />` (e.g. number "CHAPTER ONE", title "THE SOLDIER"), `<LongformEndCard enterFrame />` ("WEIRD HISTORY" / "Subscribe to Got Everything Covered").
- `<Tag text x y enterFrame />` (Oswald, brick ribbon, like Shorts tags), `<PlainCard lines enterFrame />` (sober paper card, no stamp), `<DocStamp text x y rotate enterFrame />` (rubber stamp).
- `LongformRoot` registers `KitSheetWide` (Still, 1920×1080) now; Task 5 adds `LF01` and `LF01Thumb`.

- [ ] Build; KitSheetWide shows all pieces plus a Camera demo frame. Reuse `Paper`, `HalftoneDefs`, `Sunburst`, `Stamp`, fonts, palette by import (don't modify).
- [ ] Verify: `npx tsc --noEmit`; `npx remotion still src/longform/index.ts KitSheetWide docs/screenshots/lf01-kit-sheet.png`; view it; title type fits within title-safe; Shorts cast07 md5 unchanged.

