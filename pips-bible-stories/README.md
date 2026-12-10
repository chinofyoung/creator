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
    pieces/                   the piece kit: paper.py, pip.py, people.py, people_props.py,
                              worldkit.py (shared world pieces: sky, water, land, plants, sun, moon, fish, birds,
                              animals, generic UI plates), episodes/epNN.py (that episode's own pieces),
                              world.py (registry: EPISODES + WORLD.md writer), export.py -> P/public/pieces/*.png
                              + pieces.json; tests test_*.py
    channel-art/              channel-art-gen.py + render.sh: profile, banner, playlist covers,
                              per-episode thumbnail, Short 1 cover and Short hook/brand overlays
  bible-stories/              P: the Remotion project
    scripts/                  the episode-agnostic pipeline (python3 scripts/<x>.py <episode id>, e.g. ep01):
                                pipeline.py        shared planner (segments, mouths, Shorts, word frames)
                                episode.py         loads an episode (episode.json + paths + channel.json)
                                channel.json       channel-wide: voices, TTS model, LUFS/TP, Short size, the
                                                   channel audio library prompts
                                gen_audio.py       VO / SFX / music (idempotent; --dry-run = no network, no key)
                                build_timeline.py  timeline.json, music.json, shorts-timeline.json
                                check_mix.py       mix check on a delivered MP4
                                test_build_timeline.py   planner + config tests
                              and the Node helpers: render_beat_stills.mjs, render_frames.mjs, render_covers.sh,
                              browser.mjs
    audio-state/              channel audio generation state (raw TTS of the channel SFX, music-status.json)
    src/Root.tsx              registry of composition groups: <Ep01Compositions /> + the sheets
    src/Ep01Compositions.tsx  Ep01, Ep01Short, Ep01Short2, Ep01Short3. It sits in src/ on purpose: the dashboard
                              checks that a composition id exists by scanning only src/*.tsx (not subfolders)
    src/kit/                  Pip, Piece, Camera, ShouldersUpPerson ... (shared across episodes)
    src/episode/              the shared episode kit: timeline.ts (loadTimeline), Audio.tsx (EpisodeAudio),
                              sfxCues.ts, anim.ts, stage.tsx, Episode.tsx (EpisodeScenes, TitleSafe),
                              PlaceholderScene.tsx, shortKit.tsx (Reframed, PlanAudio, plan types)
    src/ep01/                 Ep01's bindings and scenes: timeline.ts, Audio.tsx, sfxCues.ts, Ep01.tsx,
                              shortKit.tsx (binds the kit to Ep01), Short.tsx (Short 1), ShortPipAsks.tsx (2),
                              ShortMemoryVerse.tsx (3), scenes/ (one file per beat + registry.ts)
    episodes/ep01-in-the-beginning/
      episode.json            the episode's config: extra gaps, SFX/music cues, Shorts plans, audio prompts, overrides
      lines.json, shorts-lines.json   the script, one entry per spoken line (WEB quotes marked)
      SCRIPT.md, TEXT-CHECK.md        readable script; WEB check notes
      timeline.json, music.json, shorts-timeline.json   generated plans (shorts-timeline.json holds S1, S2, S3)
      alignment/              ElevenLabs word timings per line
      audio-state/            raw TTS for the episode (generation state)
      scripts/                quote tests only (test_quotes.py, test_shorts_quotes.py): they are content
    public/                   channel/{sfx,music} (channel audio library: paper sounds, bed, title sting, end-soft),
                              ep01/{vo,sfx} (this episode's voice and its own sounds), pieces/,
                              short/ (cover-matched overlays)
    text/web-genesis-1-2.txt  World English Bible source text
    voices/VOICES.md          final voice settings
    episodes.manifest.json    what the Creator Dashboard renders and delivers
```

## Pipeline (Ep01 commands; run them in this order)

In the commands below, `EP=P/episodes/ep01-in-the-beginning`, and the Python scripts run from P (`cd P`).

1. **Lines and quote tests.** Write `$EP/lines.json` and `$EP/shorts-lines.json`. Then, in `$EP/scripts`, run:
   `python3 -m unittest test_quotes test_shorts_quotes -v`
   Every quote must be WEB verbatim against `P/text/`.
2. **Pieces.** In `D/pieces`, run `python3 export.py world` (or one group: `pip`, `people`, `people-props`, `sky`, `sun`, ...).
   - Then run `python3 world.py --doc` to rewrite `WORLD.md`.
   - Then run `python3 -m unittest test_pieces_manifest test_people_pieces`.
   - Each group renders into a staging folder and is swapped in only when the export succeeds.
3. **Audio.** Run `python3 scripts/gen_audio.py ep01` (vo, sfx and music), then `python3 scripts/gen_audio.py ep01 shorts`.
   - The script is idempotent. Use `--redo <ID>` to re-voice a line. Add `--dry-run` to list what it would generate (no network, no key).
   - The channel audio library (paper sounds, bed, sting, end-soft) is defined once in `scripts/channel.json` and written to `public/channel/`; the episode's own sounds and prompts are in its `episode.json` `audio` section.
   - Voice settings are recorded in `P/voices/VOICES.md`.
4. **Timelines.** Run these:
   - `python3 scripts/build_timeline.py ep01`, which writes `timeline.json`, `music.json` and `shorts-timeline.json` (plans `S1`, `S2`, `S3`). Pass `episode` or `shorts` to build only one half. Short 1's montage sources are segment starts plus offsets, range-guarded.
   - Tests, in `P/scripts`: `python3 -m unittest test_build_timeline`.
5. **Scenes and registration.** Write one scene per beat in `P/src/epNN/scenes/` and register it in `scenes/registry.ts`. Add `src/EpNNCompositions.tsx` and render it in `P/src/Root.tsx`. Then run `npx tsc --noEmit` in P.
6. **Stills.** These are review stills, not renders.
   - `npm run stills:ep01` runs `render_beat_stills.mjs` for the 15/50/85 % frames of every segment, and writes them to `docs/screenshots/ep01-*` (add `-- --out DIR` to write elsewhere).
   - For Shorts, run `node scripts/render_frames.mjs Ep01Short 0 --pct 15,50,85,100 --out ../../docs/screenshots --prefix ep01-short1` (and `Ep01Short2`, `Ep01Short3`).
   - Look at every still yourself.
7. **Covers and channel art.**
   - `D/channel-art/render.sh` builds the thumbnail, the Short 1 cover, the Short hook/brand/card overlays in `P/public/short/`, and the channel art.
   - `P/scripts/render_covers.sh [ep01|ep02]` (default ep01) builds that episode's Short 2 and Short 3 covers, from frame 0 of each Short with `{"cover": true}`. A new episode adds its case to the script.
8. **Manifest.** Add the episode, with its `shorts[]` and the `mastering` block (linear, −16 LUFS, TP −1.5), to `P/episodes.manifest.json`. Then, from the repo root, run `npm run check:manifests -w dashboard`, which must report 0 problems.
9. **Render.** The user renders the episode and Shorts from the **Creator Dashboard**. Agents do not render MP4s.
10. **Mix check** on the delivered files, from P. `--comp` is required.
    - `python3 scripts/check_mix.py "<episode.mp4>" episodes/ep01-in-the-beginning/timeline.json --comp Ep01`
    - `python3 scripts/check_mix.py "<short1.mp4>" episodes/ep01-in-the-beginning/shorts-timeline.json --plan S1 --comp Ep01Short`
    - Short 2 and Short 3 work the same way, with `--plan S2 --comp Ep01Short2` and `--plan S3 --comp Ep01Short3`.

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

Nothing is copied from Ep01's scripts: the Python pipeline in `P/scripts/` and the TypeScript kit in `P/src/episode/` are shared. An episode is data plus thin bindings.

1. Write the spec and plan (story beats, Genesis/WEB range, the 3 Shorts) and re-read CONTENT-RULES.md.
2. Create `P/episodes/epNN-<slug>/` with `episode.json` and the lines. Use Ep01's `episode.json` as the reference schema:
   - `id`, `public` (its `public/` subfolder), `title`, `memoryVerse`.
   - `episode`: `extraGaps`, `sfx` and `music` cues (anchored to a segment offset or a spoken word).
   - `shorts`: `crossfadeFrames`, `common` cues, and `plans` `S1` (montage), `S2`, `S3`.
   - `audio`: per-line voice settings, seeds, pauses, and the prompts for any sound that is only this episode's. Channel-wide sounds are already in `public/channel/`.
3. Add the WEB source text to `P/text/` and point the quote tests (`epNN-.../scripts/test_quotes.py`, `test_shorts_quotes.py`, content only) at it.
4. Write `lines.json` and `shorts-lines.json`, then run the quote tests. Follow the beat conventions the planner expects:
   - Beat `0` is the cold open, `T` the title card (right after it) and `E` the end; the story beats sit between.
   - Shorts lines use the beat `S2` / `S3` (they must match the keys of `shorts.plans`). Short 1 `S1` is a montage of episode footage: `open` and `close` list episode line ids, and each clip names a segment and offset. A `CARD` segment ends every Short.
5. Draw any new pieces in `D/pieces/episodes/epNN.py` (its `specs_ui()` returns the episode's own pieces) and append the module to `EPISODES` in `D/pieces/world.py`. Then export, rewrite the doc and run the tests (pipeline step 2).
6. Generate audio, then build the timelines (steps 3–4: `gen_audio.py epNN`, `build_timeline.py epNN`, and `python3 -m unittest test_build_timeline` in `P/scripts`).
7. Create `P/src/epNN/` and bind the shared kit, the way `src/ep01/` does:
   - `timeline.ts`: `loadTimeline(timeline.json, music.json, "EpNN")`.
   - `Audio.tsx`: `EpisodeAudio` fed with that timeline and the episode's SFX; `sfxCues.ts` for scene-placed cues (`buildSegmentSfx`; channel sounds live in `channel/sfx`).
   - `EpNN.tsx` (`EpisodeScenes` plus the audio), `scenes/` (one file per beat) and `scenes/registry.ts`.
   - `shortKit.tsx` (bind `Reframed` and `episodeSrc` to this episode, load the `S1`/`S2`/`S3` plans) and the Short compositions.
8. Create `P/src/EpNNCompositions.tsx` (directly in `src/`, so the dashboard check finds the composition ids) and add one line to `Root.tsx`: `<EpNNCompositions />`. Run `npx tsc --noEmit`.
9. Render stills and look at them. Check modesty, the sky-before-Day-4 rule, the halo rule, mouths and title-safe.
10. Add the episode's thumbnail, Short 1 cover and hook builders to `channel-art-gen.py`. Run `render.sh` (or `render.sh epNN` for one episode's art) and `render_covers.sh epNN`.
11. Write `Script.md` and `YouTube copy.txt`, and put them in the delivery folder.
12. Add the manifest entry and run `check:manifests` (0 problems).
13. Ask the user to render from the dashboard. Then run `check_mix.py` on every delivered MP4 and schedule the uploads.
