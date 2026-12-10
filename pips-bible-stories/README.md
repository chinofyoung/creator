# Pip's Bible Stories

A Made-for-Kids channel of gentle Bible stories, built as a layered paper diorama in Remotion. Pip the sparrow reacts and asks questions, and a narrator tells the story. Read the content rules in [CONTENT-RULES.md](CONTENT-RULES.md) before you write or draw anything.

Below, **P** = `pips-bible-stories/bible-stories` (the Remotion project) and **D** = `pips-bible-stories/design` (generators and the piece kit). The repo root is the `creator/` folder.

## Prerequisites

- **Node 22.** On the Mac: `export PATH=$HOME/.nvm/versions/node/v22.22.0/bin:$PATH`. npm workspaces are installed from the repo root (`npm install`).
- **Python 3** (stdlib only). The tests use `unittest`; pytest is not needed.
- **ffmpeg / ffprobe** on PATH, for audio, timeline durations and `check_mix.py`.
- **A browser:**
  - **Google Chrome**, for D's SVG-to-PNG renders. The macOS app is the default; set `CHROME=/path/to/chrome` elsewhere (used by `D/pieces/export.py` and `D/channel-art/render.sh`).
  - **Remotion headless shell.** Remotion's bundled shell crashes on the Mac, so `P/scripts/browser.mjs` uses `$REMOTION_BROWSER_EXECUTABLE`, or else the Puppeteer-cached `chrome-headless-shell` under `~/.cache/puppeteer`. `remotion.config.ts` and the still scripts share it.
- **`ELEVENLABS_API_KEY`**, from the environment only. Never print it, echo it or write it to a file. Network calls and renders may need the sandbox off.

All scripts locate files relative to their own folder, so the repo works from any checkout path (it also syncs to a Windows PC).

## Folder map

```
pips-bible-stories/
  README.md, CONTENT-RULES.md
  design/                     D: the look
    style-frames/             approved style frames (a-paper-diorama*.html = the locked style)
    characters/               pip-sheet.html, human-cast-noah-sheet.html (construction rules)
    generators/               pip-gen.py (official Pip), a-people-gen.py (paper filters), sheet generators
    pieces/                   the piece kit: paper.py, pip.py, people.py, people_props.py, world.py (+ WORLD.md),
                              export.py -> P/public/pieces/*.png + pieces.json; tests test_*.py
    channel-art/              channel-art-gen.py + render.sh: profile, banner, playlist covers,
                              per-episode thumbnail, Short 1 cover and Short hook/brand overlays
  bible-stories/              P: the Remotion project
    src/Root.tsx              composition registry (Ep01, Ep01Short, Ep01Short2, Ep01Short3, sheets)
    src/kit/                  Pip, Piece, Camera, ShouldersUpPerson ... (shared across episodes)
    src/ep01/                 Ep01.tsx, timeline.ts, Audio.tsx, scenes/ (one file per beat + registry.ts),
                              Short.tsx (Short 1), ShortPipAsks.tsx (2), ShortMemoryVerse.tsx (3), shortKit.tsx
    episodes/ep01-in-the-beginning/
      lines.json, shorts-lines.json   the script, one entry per spoken line (WEB quotes marked)
      SCRIPT.md, TEXT-CHECK.md        readable script; WEB check notes
      timeline.json, music.json, short1.json, shorts-timeline.json   generated plans
      alignment/                      ElevenLabs word timings per line
      scripts/                        gen_audio, build_timeline, build_short1, check_mix + tests
    public/                   ep01/{vo,sfx,music}, pieces/, short/ (cover-matched overlays)
    text/web-genesis-1-2.txt  World English Bible source text
    voices/VOICES.md          final voice settings
    scripts/                  render_beat_stills.mjs, render_frames.mjs, render_covers.sh, browser.mjs
    episodes.manifest.json    what the Creator Dashboard renders and delivers
```

## Pipeline (Ep01 commands; run them in this order)

In the commands below, `EP=P/episodes/ep01-in-the-beginning`.

1. **Lines and quote tests.** Write `$EP/lines.json` and `$EP/shorts-lines.json`. Then, in `$EP/scripts`, run:
   `python3 -m unittest test_quotes test_shorts_quotes -v`
   Every quote must be WEB verbatim against `P/text/`.
2. **Pieces.** In `D/pieces`, run `python3 export.py world` (or one group: `pip`, `people`, `people-props`, `sky`, `sun`, ...).
   - Then run `python3 world.py --doc` to rewrite `WORLD.md`.
   - Then run `python3 -m unittest test_pieces_manifest test_people_pieces`.
   - Each group renders into a staging folder and is swapped in only when the export succeeds.
3. **Audio.** In `$EP/scripts`, run `python3 gen_audio.py` (vo, sfx and music), then `python3 gen_audio.py shorts`.
   - The script is idempotent. Use `--redo <ID>` to re-voice a line.
   - Voice settings are recorded in `P/voices/VOICES.md`.
4. **Timelines.** Run these:
   - `python3 build_timeline.py`, which writes `timeline.json`, `music.json` and `shorts-timeline.json`.
   - `python3 build_short1.py`, which writes `short1.json`. Montage sources are segment starts plus offsets, range-guarded.
   - `python3 -m unittest test_build_timeline`.
5. **Scenes and registration.** Write one scene per beat in `P/src/epNN/scenes/` and register it in `scenes/registry.ts`. Register the episode and the 3 Shorts in `P/src/Root.tsx`. Then run `npx tsc --noEmit` in P.
6. **Stills.** These are review stills, not renders.
   - `npm run stills:ep01` runs `render_beat_stills.mjs` for the 15/50/85 % frames of every segment, and writes them to `docs/screenshots/ep01-*`.
   - For Shorts, run `node scripts/render_frames.mjs Ep01Short 0 --pct 15,50,85,100 --out ../../docs/screenshots --prefix ep01-short1`.
   - Look at every still yourself.
7. **Covers and channel art.**
   - `D/channel-art/render.sh` builds the thumbnail, the Short 1 cover, the Short hook/brand/card overlays in `P/public/short/`, and the channel art.
   - `P/scripts/render_covers.sh` builds the Short 2 and Short 3 covers, from frame 0 of each Short with `{"cover": true}`.
8. **Manifest.** Add the episode, with its `shorts[]` and the `mastering` block (linear, −16 LUFS, TP −1.5), to `P/episodes.manifest.json`. Then, from the repo root, run `npm run check:manifests -w dashboard`, which must report 0 problems.
9. **Render.** The user renders the episode and Shorts from the **Creator Dashboard**. Agents do not render MP4s.
10. **Mix check** on the delivered files. `--comp` is required.
    - `python3 check_mix.py "<episode.mp4>" ../timeline.json --comp Ep01`
    - `python3 check_mix.py "<short1.mp4>" ../short1.json --comp Ep01Short`
    - `python3 check_mix.py "<short2.mp4>" ../shorts-timeline.json --plan S2 --comp Ep01Short2`. Short 3 works the same way, with `--plan S3` and `--comp Ep01Short3`.

## Deliverables

The delivery folder is `output/Pip's Bible Stories/Bible Stories/Season N/EpNN - <Title>/`, for example `Ep01 - In the Beginning/`. It holds:

| File | What |
|---|---|
| `<Title>.mp4` (e.g. `In the Beginning.mp4`) | the episode (dashboard render, mastered) |
| `Short 1 - <title>.mp4`, `Short 2 - Pip Asks.mp4`, `Short 3 - Memory Verse.mp4` | the 3 Shorts |
| `Short 1 cover.png`, `Short 2 cover.png`, `Short 3 cover.png` | Short covers; each matches its Short's first frame |
| `Thumbnail.png` | 1280×720 |
| `Script.md` | the final script |
| `YouTube copy.txt` | titles, descriptions, tags for the episode and its Shorts (see CONTENT-RULES.md) |

Channel art lives in `output/Pip's Bible Stories/Channel Art/`. Review stills go only in `docs/screenshots/` at the repo root, with the `epNN-` prefix.

## Starting a new episode (checklist)

1. Write the spec and plan (story beats, Genesis/WEB range, the 3 Shorts) and re-read CONTENT-RULES.md.
2. Copy `P/episodes/ep01-in-the-beginning/` to `epNN-<slug>/`. Keep `scripts/` and delete the generated JSON, alignment and audio. Update the `EP` / `EPN` / `PUB` constants and any per-line overrides in the copied scripts.
3. Add the WEB source text to `P/text/` and point the quote tests at it.
4. Write `lines.json` and `shorts-lines.json`, then run the quote tests.
5. Draw any new pieces in `D/pieces`, then export, rewrite the doc and run the tests (step 2 above).
6. Generate audio, then build the timelines (steps 3–4).
7. Create `P/src/epNN/` (copy the Ep01 structure). Register the compositions in `Root.tsx` and run the typecheck.
8. Render stills and look at them. Check modesty, the sky-before-Day-4 rule, the halo rule, mouths and title-safe.
9. Add the episode's thumbnail, Short 1 cover and hook builders to `channel-art-gen.py`. Run `render.sh` and `render_covers.sh`.
10. Write `Script.md` and `YouTube copy.txt`, and put them in the delivery folder.
11. Add the manifest entry and run `check:manifests` (0 problems).
12. Ask the user to render from the dashboard. Then run `check_mix.py` on every delivered MP4 and schedule the uploads.
