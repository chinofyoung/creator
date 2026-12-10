# Pip's Bible Stories Ep01 "In the Beginning": implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task by task. Steps use checkbox (`- [ ]`) syntax.

**Goal:** A ~5.5 minute, 16:9 Creation episode (Genesis 1:1–2:3) in the locked paper diorama style, narrated by Maria Moody with Pip the sparrow. It ships with a vertical Short, a thumbnail, the script and YouTube copy, and it builds the reusable kit every later episode uses.

**Architecture:** This is a new Remotion project, `pips-bible-stories/bible-stories/`. Paper pieces are drawn once as SVG with the established paper filters, rendered to transparent PNGs at 2×, and listed in `public/pieces/pieces.json` with pivots. Remotion then moves those images like a puppet show; nothing animates live SVG filters. The audio pipeline copies Weird History LF02's: ElevenLabs with timestamps, `alignment/<ID>.json`, a Python `build_timeline.py` that writes `timeline.json`, and absolute-frame sync. The timeline also gets a per-frame Pip beak track.

**Tech stack:** Remotion 4.0.548, React 19, TypeScript, Python 3 (unittest), ElevenLabs API (`eleven_v4` TTS with timestamps, sound generation, music), ffmpeg, headless Chrome. Node 22 must be first on PATH.

**Spec:** `pips-bible-stories/bible-stories/docs/superpowers/specs/2026-12-10-ep01-in-the-beginning-design.md`. It is at `kids-bible/docs/superpowers/specs/` until Task 1 moves it. Sibling reference build: `got-everything-covered/weird-history/docs/superpowers/plans/2026-12-08-longform02-moon-hoax.md`, with its code in `src/longform/lf02/` and `episodes/lf02-moon-hoax/scripts/`.

In this plan, **P** = `pips-bible-stories/bible-stories` and **D** = `pips-bible-stories/design`, both relative to the repo root `/Users/chinoyoung/Code/creator`.

## Global constraints

- **No state-changing git commands** (commit, branch, stash, etc.), and no worktrees. Ignore any "commit" habit; leave the files in the working tree.
- **Style:** the locked layered paper diorama. Match `D/style-frames/a-paper-diorama.html` and `D/style-frames/a-paper-diorama-people.html`, and use the paper filters verbatim from `D/generators/a-people-gen.py`.
- **Pip:** must match `D/characters/pip-sheet.html` and `D/generators/pip-gen.py`. People follow the construction rules on `D/characters/human-cast-noah-sheet.html` and in `D/generators/noah-sheet-gen.py`.
- **God:** only ever light (glow, rays, light sweeping the page). Never a figure, face or hands.
- **Adam and Eve:** shoulders up only, with no torso piece. Everything below the collarbone is never rendered (it is clipped in the component; see Task 6). Warm brown skin, dark hair, no clothing or coverings.
- **Tone:** calm, warm, unhurried; nothing frightening. The dark "before" is quiet, not ominous. No frantic cutting; no static frame lasts longer than 5 s (a slow drift counts as motion).
- **Pip:** reacts and asks, never speaks for God, never jokes with Scripture, and is never a symbol of God or the Holy Spirit.
- **Text:** the World English Bible. Every quoted line is WEB verbatim. Every story claim (what was made, on which day) follows Genesis 1:1–2:3.
- **Frame:** 1920×1080 at 30 fps. Short: 1080×1920 at 30 fps. Thumbnail: 1280×720.
- **Narrator:** Maria Moody `wGcFBfKz5yUQqhqr0mVy`, `eleven_v4`, starting settings stability 0.55, similarity 0.8, style 0.25, speed 0.92, speaker boost on.
- **Pip voice:** Teddy Twinkle `XjGYkUkzth8BPs29fmcV`, `eleven_v4`, starting settings stability 0.3, similarity 0.75, style 0.6, speed 1.05, speaker boost on.
- **Voice tuning:** Task 3 may tune the voice settings. Final values are recorded in `P/voices/VOICES.md`.
- **API key:** `ELEVENLABS_API_KEY` comes from env only. Never print it. Network calls and renders may need the sandbox disabled.
- **Mix (dialog-first):** no constant ambient bed. Music at most 0.12 and ducked under VO. Paper SFX (rustles, soft pops) clearly below the voice. VO loudness target is -16 LUFS, true peak -1.5.
- **On-screen text:** paper day numbers ("Day 1"–"Day 7"), the title card, the memory-verse card, the end card and the thumbnail text. No burned-in captions. Title-safe area is x 96–1824, y 54–1026, at every frame of every camera move.
- **Screenshots and test stills:** only in `docs/screenshots/` at the repo root, with the prefix `ep01-`. Scratch files go in the session scratchpad.
- **Remotion browser:** copy `got-everything-covered/weird-history/remotion.config.ts` as-is (Puppeteer headless-shell fallback).
- **Deliverables:** to `output/Pip's Bible Stories/Bible Stories/Season 1/Ep01 - In the Beginning/`:
  - `In the Beginning.mp4`
  - `Short.mp4`
  - `Thumbnail.png`
  - `Script.md`
  - `YouTube copy.txt`
- **Checkpoints:** the run stops for the user's approval after Task 2 (the final script) and after Task 6 (the Adam and Eve design). It stops nowhere else.

## Review focus

1. **Adam and Eve exposure during motion.** A camera push or a head tilt must never reveal anything below the collarbone. This is pinned by the clip-in-component design and `test_people_pieces.py` in Task 6, plus the 15/50/85% stills of every Day 6 beat in Task 7.
2. **Scripture drift.** A "WEB verbatim" quote can drift in a rewrite or a TTS spell-out. This is pinned by `test_quotes.py` in Task 2, which checks every `quote` field against `P/text/web-genesis-1-2.txt`.
3. **Pip's beak out of sync or flapping in silence.** This is pinned by the `mouth_track` tests in Task 3: zero outside speech, opening within one frame of the first spoken character, and absolute frames.
4. **Music or SFX competing with the voice after loudnorm.** This is pinned by `check_mix.py` in Task 9. It measures each VO segment against the same window with VO muted, and requires the bed to sit at least 12 dB under.
5. **Blurry or "swimming" paper on camera push-ins.** This is pinned by `test_pieces_manifest.py` in Task 4: every piece is at scale 2, has alpha, has its pivot inside its bounds, and has grain baked in. Task 7 also checks camera zoom ≤ 1.6.

---

### Task 1: Move the project, scaffold Remotion, and register on the dashboard

**Files:**
- Move: `kids-bible/style-frames`, `kids-bible/characters` and `kids-bible/generators` → `D/` (same subfolder names)
- Move: `kids-bible/voices` → `P/voices`
- Move: `kids-bible/docs` → `P/docs`
- Then remove the empty `kids-bible/` folder.
- Modify: path strings inside `P/voices/scripts/gen.py`, `P/voices/scripts/demo.sh` and `D/generators/*` that point at `kids-bible/` or the scratchpad, so they point at the new locations.
- Create: `P/package.json`, `P/tsconfig.json`, `P/remotion.config.ts`, `P/src/index.ts`, `P/src/Root.tsx`, `P/src/Placeholder.tsx`
- Create: `P/episodes.manifest.json`
- Modify: root `package.json`: add `"pips-bible-stories/*"` to `workspaces`
- Modify: `dashboard/creator.config.ts`: add the niche
- Test: `dashboard` vitest suite and `check:manifests`

**Interfaces:**
- Produces:
  - `P/package.json`: name `bible-stories`, dependencies identical in version to weird-history's (`remotion`, `@remotion/cli`, `react`, `react-dom`, `typescript`), and scripts `studio`, `typecheck` (`tsc --noEmit`) and `still:placeholder`.
  - `P/src/Root.tsx`: registers compositions. Later tasks add `Ep01`, `Ep01Short`, `Ep01Thumb`, `PipSheet`, `KitSheet` and `AdamEveSheet` here.
  - Dashboard niche: `{ slug: 'bible-stories', name: "Pip's Bible Stories", channel: "Pip's Bible Stories", tagline: "Pip's Bible Stories · paper diorama Bible stories for kids", glyph: '🐦', contentFolder: "output/Pip's Bible Stories/Bible Stories", project: 'pips-bible-stories/bible-stories' }`
  - Manifest entry: `{ id: 'bible-stories/s1/01', niche: 'bible-stories', season: 1, number: 1, title: 'In the Beginning', composition: 'Ep01', entry: 'src/index.ts', rawOutput: 'out/ep01-in-the-beginning.mp4', deliveredFolder: "output/Pip's Bible Stories/Bible Stories/Season 1/Ep01 - In the Beginning", deliveredFile: 'In the Beginning.mp4', timeline: 'episodes/ep01-in-the-beginning/timeline.json', previewOutput: 'out/ep01-preview-small.mp4', ledger: 'docs/superpowers/sdd-ep01/progress.md' }`. The top-level object is `{ version: 1, project: 'pips-bible-stories/bible-stories', episodes: [...] }`.

- [ ] **Step 1:** Move the folders as listed, using `mv` and no git. Verify `ls kids-bible` fails and `ls D/style-frames D/characters D/generators P/voices P/docs/superpowers/specs` all list files.
- [ ] **Step 2:** Fix the old paths. Running `grep -rn "kids-bible\|scratchpad" D/generators P/voices/scripts` must return nothing that is used at runtime.
- [ ] **Step 3:** Scaffold the Remotion project. `Placeholder` is a 1920×1080 cream (`#F6E7C8`) frame with the text "Pip's Bible Stories". Add the workspace glob and run `npm install` at the repo root.
- [ ] **Step 4:** Verify the scaffold.
  - Run `npm run typecheck -w bible-stories` and `npx remotion still src/index.ts Placeholder ../../docs/screenshots/ep01-placeholder.png` (from `P/`).
  - Expected: tsc exits 0, and the PNG exists at 1920×1080.
- [ ] **Step 5:** Add the dashboard niche and the manifest. Run `npm test -w dashboard` and `npm run check:manifests -w dashboard`.
  - Expected: all existing tests pass, and the manifest check accepts the new project.
  - If something assumes a single channel (a hardcoded `channel` constant used for grouping, or a test that fixes the niche count), fix it minimally and say so in the report.
- [ ] **Step 6:** Start the ledger `P/docs/superpowers/sdd-ep01/progress.md`, using the sibling ledgers' format (task, status, rulings, lessons).

### Task 2: Final script and Bible-text check (CHECKPOINT 1)

**Files:**
- Create: `P/text/web-genesis-1-2.txt`
  - The World English Bible text of Genesis 1:1–2:3, one verse per line, as `1:1 In the beginning, God created the heavens and the earth.`
  - Source it from a public-domain WEB copy (ebible.org's WEB, or a WEB public-domain mirror) and record the source URL at the top as a `#` comment.
- Create: `P/episodes/ep01-in-the-beginning/SCRIPT.md`
- Create: `P/episodes/ep01-in-the-beginning/TEXT-CHECK.md`
- Create: `P/episodes/ep01-in-the-beginning/lines.json`
- Test: `P/episodes/ep01-in-the-beginning/scripts/test_quotes.py`

**Interfaces:**
- Produces `lines.json`: `{ "beats": {"0": "Cold open", "T": "Title", "1": "Before", "2": "Day 1", ..., "9": "Day 7", "10": "Big idea", "11": "Recap", "E": "End"}, "lines": [Line] }`
  - Each `Line` is `{ id: "<beat>.<n>" (e.g. "2.3"), beat: "<beat>", speaker: "narrator" | "pip", caption: str, tts: str, quote: str | null, ref: "Gen 1:3" | null, note: str | null }`.
  - `caption` is the display text.
  - `tts` is what is sent to ElevenLabs (numbers spelled out; may add "…" for pauses, but changes no words).
  - `quote` is the exact WEB substring when the line quotes Scripture, else null.
  - Beat T has no lines.

- [ ] **Step 1: Write `test_quotes.py` (unittest).**
  - `test_every_quote_is_verbatim_web`: for each line with a `quote`, `quote in web_text` (normalize curly and straight quotes and whitespace only).
  - `test_quote_appears_in_caption_and_tts`: `quote` is a substring of `caption`, and of `tts` after the same normalization.
  - `test_ids_unique_and_ordered`
  - `test_speakers_valid`
  - `test_every_beat_0_to_11_and_E_has_a_line`
  - `test_memory_verse`: the beat 11 narrator line quotes exactly `In the beginning, God created the heavens and the earth.`
- [ ] **Step 2:** Run `python3 -m unittest test_quotes -v` from `scripts/`. Expected: FAIL (no `lines.json` yet).
- [ ] **Step 3: Write the final script.**
  - Expand the spec's beat table into lines. Narrator lines are a simple retelling; quotes are WEB verbatim.
  - Target about 700–750 spoken words, aimed at roughly 5.5 minutes at a calm pace.
  - Keep every spec beat. Pip has 1–2 lines per day at most.
  - Write `TEXT-CHECK.md`: for each narrator line, the verse(s) it retells and a one-line note that nothing is added or reordered. Flag anything interpretive, for example "God separated the waters above from the waters below" stays close to the text, without science commentary.
  - `SCRIPT.md` is a readable table: ID, speaker, line, ref.
- [ ] **Step 4:** Run the tests again. Expected: all PASS.
- [ ] **Step 5: CHECKPOINT 1.** The controller shows the user the full `SCRIPT.md`, plus a list of lines that differ from the spec's draft, and waits for approval. Apply any changes and re-run the tests.

### Task 3: Voices, SFX, music and timeline with the Pip beak track (after Checkpoint 1; can run in parallel with Tasks 4–6)

**Files:**
- Create in `P/episodes/ep01-in-the-beginning/scripts/` (copied and adapted from `got-everything-covered/weird-history/episodes/lf02-moon-hoax/scripts/`):
  - `gen_audio.py`
  - `build_timeline.py`
  - `test_build_timeline.py`
- Output: `P/public/ep01/vo/<ID>.wav`, `P/public/ep01/sfx/*.wav`, `P/public/ep01/music/*.mp3`, `P/episodes/ep01-in-the-beginning/alignment/<ID>.json`, `timeline.json`, `music.json`, `audio-report.md`
- Modify: `P/voices/VOICES.md`: record the final settings

**Interfaces:**
- Consumes: `lines.json` (Task 2).
- Produces `timeline.json`, a list of segments `{ id, kind: "vo" | "title" | "end", beat, speaker?, startFrame, durationFrames, audio?, voStartFrame?, voDurationSec?, caption?, mouth?: number[], sfx: [{file, atFrame, volume, durationFrames?}] }`.
  - Frames are absolute, at 30 fps.
  - `mouth` is present only on Pip segments: one value from 0 to 1 per frame, indexed from `voStartFrame`.
- Produces `music.json`: `[{ file, startFrame, durationFrames, volume (≤ 0.12), duckUnderVo: true }]`.
- `build_timeline.py` exposes:
  - `plan_segments(lines, vo_seconds: dict[str, float], fps=30, lead_in=0.3, line_gap=0.35, beat_gap=0.7, title_frames=150, end_hold_frames=150, extra_gaps: dict[str, float] | None = None) -> list[dict]`
  - `mouth_track(alignment: dict, fps: int) -> list[float]`. `alignment` is ElevenLabs' `{characters, character_start_times_seconds, character_end_times_seconds}`.

- [ ] **Step 1: Write `test_build_timeline.py`.**
  - `test_segments_contiguous_and_integer`: each `startFrame` equals the previous `startFrame + durationFrames`.
  - `test_title_follows_beat_0_and_end_is_last`
  - `test_line_gap_vs_beat_gap`: the gap between two lines of the same beat is `round(0.35*30)` frames; between beats it is `round(0.7*30)`.
  - `test_extra_gaps_unknown_id_raises`
  - `test_mouth_zero_in_silence`: frames whose times fall outside every non-space character's start–end are exactly 0.
  - `test_mouth_opens_on_first_character`: the frame containing the first character's start time is > 0.3.
  - `test_mouth_length`: equals `ceil(last_end*fps)+1`.
  - `test_mouth_values_in_unit_range`
  - `test_pip_segments_have_mouth_and_narrator_dont`
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3: Implement `build_timeline.py`.**
  - `mouth_track`: for each frame, if any vowel character is active, use 1.0; for a consonant, 0.5; for a space or punctuation, 0. Then smooth with a 3-frame moving average and clamp to [0, 1].
  - Write `timeline.json` and `music.json` from the real VO durations.
- [ ] **Step 4:** Run the tests. Expected: PASS.
- [ ] **Step 5: Implement `gen_audio.py` and generate the audio.**
  - The speaker chooses the voice and settings.
  - VO uses `with-timestamps`, loudnorm to -16 LUFS / TP -1.5, and trims leading silence to 0.05 s.
  - SFX (ElevenLabs sound generation): soft paper rustle, soft paper pop, gentle light shimmer (Day 1), page settle. All are short and quiet.
  - Music: one gentle, warm, simple acoustic or music-box bed for the episode, plus a short title sting and a softer end variation.
  - The script is idempotent, with `--redo <ID>`.
- [ ] **Step 6: Listen-check.** Report the durations in `audio-report.md`.
  - Tune the voice settings if any line is rushed, flat or shrill, and record the final values in `VOICES.md`.
  - The total VO plus gaps should land between 4:45 and 6:15. If it's outside that range, report it to the controller; don't cut or pad lines.

### Task 4: Paper-piece pipeline and the Pip puppet (can run in parallel with Task 3)

**Files:**
- Create: `D/pieces/paper.py`: the shared filter `<defs>` copied verbatim from `D/generators/a-people-gen.py`, plus the helper `paper_svg(body: str, w: int, h: int) -> str`
- Create: `D/pieces/export.py`: CLI `python3 export.py <group>|all`, which renders each piece to `P/public/pieces/<group>/<name>.png`
- Create: `D/pieces/pip.py`: the Pip piece specs, ported from `D/generators/pip-gen.py`
- Create: `P/public/pieces/pieces.json`
- Create: `D/pieces/test_pieces_manifest.py`
- Create: `P/src/kit/Piece.tsx`, `P/src/kit/pieces.ts`, `P/src/kit/Camera.tsx`, `P/src/kit/Pip.tsx`, `P/src/kit/pipExpressions.ts`, `P/src/sheets/PipSheet.tsx`

**Interfaces:**
- `pieces.json`: `{ "<group>/<name>": { file: "pieces/<group>/<name>.png", w: int, h: int, scale: 2, pivot: [x, y] } }`.
  - `w`, `h` and `pivot` are in PNG pixels.
  - The pivot is where the piece rotates, and where it attaches to its parent.
- `P/src/kit/pieces.ts`: `getPiece(name: string): PieceInfo`. It throws on an unknown name.
- `P/src/kit/Piece.tsx`: `<Piece name: string, x: number, y: number, rotate?: number, scale?: number, opacity?: number, flipX?: boolean />`.
  - It draws the PNG at half its pixel size (scale 2 → 1 on screen), with the pivot placed at (x, y).
- `P/src/kit/Camera.tsx`: `<Camera zoom: number, x: number, y: number>{children}</Camera>`. It applies a scene transform and asserts `zoom ≤ 1.6`.
- `P/src/kit/Pip.tsx`: `<Pip x, y, scale?, view: 'front' | '3q' | 'side' | 'back', expr: 'curious' | 'amazed' | 'giggling' | 'worried' | 'thinking' | 'happy' | 'neutral', mouth?: number (0–1), wingL?: number, wingR?: number, headTilt?: number, scarfAngle?: number, blink?: boolean, flipX?: boolean />`.
  - Parts are composed from pieces named `pip/<view>-<part>`, using pivots from the Pip sheet: the neck (0, -84) in sheet units, the shoulders, the rump and the scarf knot.
- `pipExpressions.ts`: `PIP_EXPR: Record<Expr, { eyes: EyeType, brows: {dy: number, tilt: number}, beakBase: number }>`, matching the six sheet expressions plus a neutral one.

- [ ] **Step 1: Write `test_pieces_manifest.py`.**
  - `test_every_entry_file_exists`
  - `test_scale_is_2`
  - `test_png_has_alpha_and_transparent_corners`: open each PNG with the stdlib `zlib`/`struct` reader, or with Pillow if available; color type must be 6 (RGBA), and the corner pixels must have alpha 0.
  - `test_pivot_inside_bounds`
  - `test_dimensions_match_png`
  - `test_pip_parts_complete`: for each of the 4 views, the pieces body, belly, head, cap, tuft, cheek, eye variants (open, wide, happy, squeeze, half), brows, beak-upper, beak-lower, wing-L, wing-R, tail, feet and scarf all exist. Where a view hides a part (the back view has no face), the manifest marks it `"hidden": true` instead.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3: Implement `paper.py` and `export.py`.**
  - Render with headless Chrome (`--headless=new --default-background-color=00000000 --screenshot`) or a Remotion still, so the PNG is transparent.
  - Grain and edge wobble are baked into the PNG. The piece's drop shadow is baked as well and always falls down and to the right, whatever the piece's later rotation.
- [ ] **Step 4: Port the Pip pieces into `pip.py`.**
  - Each part is a separate piece at scale 2, so Pip renders crisp up to about 500 px tall on screen.
  - Export them and write the manifest entries.
- [ ] **Step 5:** Run the tests. Expected: PASS.
- [ ] **Step 6: Build `Piece`, `Camera`, `Pip`, `pipExpressions` and the `PipSheet` composition.**
  - The sheet re-creates the Pip sheet's turnaround row and expressions row from pieces.
  - Render a still to `docs/screenshots/ep01-pip-puppet-sheet.png`.
  - Compare it by eye against `docs/screenshots/kids-bible-characters/pip-sheet.png`. It should be the same character, the same proportions and the same paper look, and there must be no visible gaps at the joints when the head tilts ±15° or the wings rotate.
  - Also render a 3-second test animation (`PipTest`: wing flap, head tilt, blink, beak flap driven by a sine) to the scratchpad and spot-check 3 frames.
- [ ] **Step 7:** `npm run typecheck` passes.

### Task 5: World pieces kit (after Task 4)

**Files:**
- Create: `D/pieces/world.py`: piece specs by group:
  - `sky`: night void, dawn sky, day sky, clouds ×4, stars, single bright star
  - `light`: glow disc, ray fan, light sweep
  - `water`: still deep water, wave strips ×3, sea plate
  - `land`: far hills, mid hills, near hills, title-card meadow, stream
  - `plants`: grass tufts ×3, flowers ×4, bushes ×2, fruit tree (trunk and canopy separate), sapling, seeds
  - `sun`, `moon`
  - `fish`: ×4 kinds, whale, sea turtle
  - `birds`: dove, small birds ×2 (flap A and B)
  - `animals`: lion cub, lamb, rabbit, elephant, giraffe, each split into body, head and tail/legs where they animate
  - `ui`: day numbers 1–7 as paper cut-outs, title card plate, memory-verse card, end card plate, seven small "day cards" for the recap
- Create: `P/src/sheets/KitSheet.tsx`
- Modify: `D/pieces/test_pieces_manifest.py`: add `test_world_groups_present` (every group above has at least the listed pieces)

**Interfaces:**
- Consumes: `paper.py`, `export.py`, `pieces.json`, `Piece` (Task 4).
- Produces: the piece names `<group>/<name>`, listed in `D/pieces/WORLD.md` (name, size, pivot and intended use). Scene tasks use only names from this list.

- [ ] **Step 1:** Add the test. Run it. Expected: FAIL.
- [ ] **Step 2: Implement `world.py`, reusing shapes from `D/style-frames/a-paper-diorama.html` and `a-paper-diorama-people.html` wherever they exist.**
  - The new subjects are fish, whale, turtle, moon, sea and the UI cards. Design them in the same style: paper grain, hand-cut edges, the warm palette, bead eyes, blush.
  - Text on UI pieces is cut-paper lettering drawn as shapes or a rounded system font, rendered into the PNG.
- [ ] **Step 3:** Export the pieces. Run the tests. Expected: PASS.
- [ ] **Step 4: Render the `KitSheet` still to `docs/screenshots/ep01-kit-sheet.png`.**
  - Every piece is laid out with its name.
  - Also compose a rebuild of the Creation style frame from pieces to `docs/screenshots/ep01-kit-rebuild.png`, and compare it to `docs/screenshots/kids-bible-styles/a-paper-diorama.png`. The match should be close: same palette, depth, grain and shadows.
  - Fix any piece that looks off-style.

### Task 6: Adam and Eve design (CHECKPOINT 2; after Task 4)

**Files:**
- Create: `D/pieces/people.py`
  - Adam and Eve pieces: head (front and 3/4), hair, brows, eye variants, mouth variants (smile, wonder "o", soft closed), blush, neck, shoulders.
  - Arms: upper arm, forearm and hand (open palm, reaching) per side.
  - No torso piece.
- Create: `P/src/kit/ShouldersUpPerson.tsx`, `P/src/sheets/AdamEveSheet.tsx`
- Create: `D/pieces/test_people_pieces.py`

**Interfaces:**
- `<ShouldersUpPerson who: 'adam' | 'eve', x, y, scale?, view: 'front' | '3q', expr: 'wonder' | 'smile' | 'calm', headTilt?: number, armL?: {shoulder: number, elbow: number, hand: 'open' | 'reach'} | null, armR?: same, flipX? />`
  - (x, y) is the base of the neck.
  - The component wraps everything in an SVG/CSS clip whose bottom edge is the collarbone line (`COLLARBONE_Y` from `pieces.json` metadata `people/<who>-shoulders.collarboneY`). Nothing below that line ever renders, whatever the transforms.
  - Arms render only when `armL`/`armR` are non-null, and only the parts above the collarbone line show (raised gestures near the face).

- [ ] **Step 1: Write `test_people_pieces.py`.**
  - `test_no_torso_pieces`: no `people/*` name contains torso, body, chest, robe or tunic.
  - `test_shoulders_have_collarbone_meta`
  - `test_shoulder_piece_bottom_at_or_above_collarbone_plus_8px`: the shoulder piece itself is cut off at the collarbone, so the art stops there.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3: Implement `people.py`.**
  - Follow the human rig rules from the Noah sheet (bead eyes with a highlight, blush, warm olive-brown skin, dark hair, and the shadows-fall-one-way rule).
  - Adam has short dark curly hair and a short beard. Eve has long dark hair that falls over her shoulders.
  - Export the pieces. Run the tests. Expected: PASS.
- [ ] **Step 4: Build `ShouldersUpPerson` and `AdamEveSheet`.**
  - The sheet has two panels:
    - (a) The Day 6 key shot at 1920×1080: Adam and Eve in warm sunrise light among flowers and leaves, animals around them, both shoulders-up behind foliage.
    - (b) A close-up of both faces: wonder, then smile.
  - Render to `docs/screenshots/ep01-adam-eve-design.png`.
  - Also render the key shot at zoom 1.0, 1.3 and 1.6 to confirm the clip holds while the camera pushes in.
- [ ] **Step 5: CHECKPOINT 2.** The controller shows the user the design PNG and waits for approval. Apply any changes.

### Task 7: Composition and scenes, beats 0–5 (cold open, title, Before, Days 1–4)

**Files:**
- Create: `P/src/ep01/Ep01.tsx`, `P/src/ep01/timeline.ts` (typed loader for `timeline.json` and `music.json`), `P/src/ep01/Audio.tsx` (VO, SFX and music with ducking under VO)
- Create the scenes: `P/src/ep01/scenes/B0ColdOpen.tsx`, `TitleCard.tsx`, `B1Before.tsx`, `B2Day1.tsx`, `B3Day2.tsx`, `B4Day3.tsx`, `B5Day4.tsx`
- Create: `P/scripts/render_beat_stills.mjs`
- Modify: `P/src/Root.tsx`: register `Ep01`, with its duration taken from `timeline.json`

**Interfaces:**
- Consumes: `timeline.json`, `music.json` and `mouth` (Task 3); `Piece`, `Camera` and `Pip` (Task 4); the world pieces (Task 5).
- Every scene component's signature is `({ seg, frame }: { seg: Segment, frame: number })`, where `frame` is relative to `seg.startFrame`. The scene mounts inside a `<Sequence from={seg.startFrame}>`.
- A Pip segment drives `<Pip mouth={seg.mouth[frame - (seg.voStartFrame - seg.startFrame)] ?? 0} />`.
- `render_beat_stills.mjs`: `node scripts/render_beat_stills.mjs ep01 [beatPrefix]` renders the 15%, 50% and 85% frames of each segment to `docs/screenshots/ep01-<id>-<pct>.png`.

- [ ] **Step 1:** Build `Ep01`, `timeline.ts` and `Audio.tsx`. Placeholder scenes print the segment id. Run `npm run typecheck`. Then render `node scripts/render_beat_stills.mjs ep01` for a sanity check: every segment produces 3 stills.
- [ ] **Step 2: Build the scenes for beats 0–5 per the spec's beat table.**
  - Pieces drop, slide and spring into place with a soft paper SFX on landing.
  - Day number cards drop in at the start of each day.
  - Light on Day 1 floods from a single point (God shown only as light).
  - Every segment has motion (a camera drift ≥ 3% zoom, a pan, or a piece animation).
  - Pip appears in beats 0, 1, 2 and 3–5 as the spec describes, and lands on a branch in Day 3.
- [ ] **Step 3: Render the stills for beats 0–5 and review them.**
  - Style match with the kit rebuild.
  - Title-safe text at all three percentages.
  - Nothing frightening in beat 1.
  - Pip's beak is open in mid-line Pip stills and closed in narrator stills.
  - Fix and re-render as needed.

### Task 8: Scenes, beats 6–E (Days 5–7, big idea, recap, end card)

**Files:**
- Create: `P/src/ep01/scenes/B6Day5.tsx`, `B7Day6Animals.tsx`, `B8Day6People.tsx`, `B9Day7.tsx`, `B10BigIdea.tsx`, `B11Recap.tsx`, `EndCard.tsx`

**Interfaces:**
- Consumes: the same as Task 7, plus `ShouldersUpPerson` (Task 6).

- [ ] **Step 1: Build the scenes per the spec's beat table.**
  - Day 5: Pip joins a passing flock.
  - Day 6 animals: they arrive layer by layer into the Creation-frame world.
  - Day 6 people: use the approved Adam and Eve key shot, with "very good" landing on a hold.
  - Day 7: the whole world, very still; a slow push-out; Pip curls up asleep.
  - Big idea: Pip looks at itself, then a small heart.
  - Recap: seven day cards fan out, then the Genesis 1:1 memory-verse card.
  - End card: Pip waves, with the "Next time: the very first garden!" tease.
- [ ] **Step 2: Render the stills for beats 6–E and review them.**
  - All the Task 7 checks apply.
  - For every Day 6 people still, Adam and Eve are shoulders-up with the foliage in front. Also render frames at 5% steps through `8.*` segments and check every one.

### Task 9: Thumbnail, Short, final render, mix check and delivery

**Files:**
- Create: `P/src/ep01/Thumb.tsx` (composition `Ep01Thumb`, 1280×720), `P/src/ep01/Short.tsx` (composition `Ep01Short`, 1080×1920, 45–60 s)
- Create: `P/episodes/ep01-in-the-beginning/scripts/check_mix.py`
- Create: the deliverables (see Global constraints)
- Modify: `P/episodes.manifest.json` only if a field needs correcting

**Interfaces:**
- `check_mix.py <video.mp4> <timeline.json>`:
  - For each VO segment, it compares the loudness of the full mix against a render of the same window with VO muted (`Ep01` with `inputProps.muteVo=true`).
  - It exits 1 if any segment's non-VO bed is within 12 dB of the full mix.
  - It also reports the integrated loudness of the whole episode, which must be -16 ±1 LUFS.

- [ ] **Step 1: Build `Ep01Thumb`.**
  - Big amazed Pip beside the paper sun bursting light over the new world.
  - The text "WHO MADE EVERYTHING?" in cut-paper lettering, legible at 320×180.
  - Render to `docs/screenshots/ep01-thumb.png`, and check a 320×180 downscale too.
- [ ] **Step 2: Build `Ep01Short`.**
  - The beat 0 Pip question, then a vertical montage of Days 1–6 under music, then the beat 10 "very good… including you" exchange, then the "Pip's Bible Stories" card.
  - Reuse the existing VO files. Recompose the pieces for vertical, keeping the title-safe area at x 60–1020.
  - Render the stills at 15%, 50% and 85% of the Short and review them.
- [ ] **Step 3: Render and check.**
  - Render `Ep01` to `P/out/ep01-in-the-beginning.mp4`, plus `Ep01` with `muteVo`, `Ep01Short` and `Ep01Thumb`.
  - Run `check_mix.py`. Expected: exit 0.
  - Watch-check: sample one frame every 5 s across the whole episode, and listen to the first 30 s, the Day 1 light moment, Day 6 and the ending.
- [ ] **Step 4: Deliver.**
  - Copy the files to the delivery folder with the exact file names.
  - `Script.md`: the final lines with IDs, speakers and WEB references.
  - `YouTube copy.txt`:
    - title: "In the Beginning | The Creation Story for Kids | Pip's Bible Stories"
    - a description summarizing Genesis 1:1–2:3 for parents, with the memory verse (WEB, with the reference) and a one-line note that it is "Scripture from the World English Bible (public domain)"
    - 10–15 tags
    - the note "Audience: Made for Kids". No calls to comment, no external links.
- [ ] **Step 5:** Update the ledger with a final summary. Run `npm run check:manifests -w dashboard`. Expected: pass, and the delivered folder exists.

### Task 10: Channel art and channel description (after Task 5; added 2026-12-10 at the user's request)

**Files:**
- Create: `P/src/channel/ProfilePic.tsx` (composition `ChannelProfile`, 800×800), `P/src/channel/Banner.tsx` (composition `ChannelBanner`, 2560×1440)
- Deliver to `output/Pip's Bible Stories/Channel Art/`:
  - `profile-youtube-800.png`
  - `banner-youtube-2560x1440.png`
  - `Channel description and upload guide.txt`

**Interfaces:**
- Consumes: `Piece` and `Pip` (Task 4), and the world pieces (Task 5).

- [ ] **Step 1: Build `ChannelProfile`.**
  - Pip, large and happy with the red scarf, on a simple warm paper background (a sunrise disc or a paper circle).
  - It must read as a circle crop at 98×98 px: centre everything inside the inscribed circle, and leave no text.
  - Render it, then check a 98 px circle-cropped downscale.
- [ ] **Step 2: Build `ChannelBanner`.**
  - A paper diorama panorama: sunrise, hills, the fruit tree, animals, the ark far off, and Pip flying.
  - The channel name "Pip's Bible Stories" in cut-paper lettering and a short tagline (for example "Bible stories for kids, told by a little sparrow") sit inside the YouTube safe area: the centred 1546×423 strip, which is x 507–2053, y 508–931.
  - Nothing essential outside that strip.
  - Render it, plus a check image with the 1546×423 safe area and the 2560×423 desktop crop outlined, to `docs/screenshots/ep01-banner-check.png`.
- [ ] **Step 3: Write the channel description.**
  - Warm and parent-facing, about 120–200 words: what the channel is, who Pip is, Bible stories from Genesis to Acts, faithful to Scripture, gentle and calm, and new stories regularly.
  - The channel is Made for Kids, so no "comment below" call.
  - Mention that Scripture quotes come from the World English Bible (public domain).
  - Write the upload guide in the same format as `output/Got Everything Covered/Channel Art/Channel descriptions and upload guide.txt`: upload steps, name, description, about 12 channel keywords, and the first playlist ("In the Beginning") with a one-line playlist description.

### Task 11: Shorts 2 and 3, "Pip Asks" and "Memory Verse" (after Task 9; added 2026-12-10 at the user's request)

The user decided that every episode ships **3 Shorts**:
1. **Story teaser.** This is Task 9's Short; deliver it as `Short 1 - Who Made Everything.mp4`.
2. **Pip Asks.**
3. **Memory Verse.**

All three are 1080×1920 at 30 fps and use the vertical safe zone x 60–1020, y 250–1500. Each has a cover PNG, and each reuses the episode's pieces, puppet, voices and music.

**Files:**
- Create: `P/episodes/ep01-in-the-beginning/shorts-lines.json`, with the same `Line` schema as `lines.json` and ids `S2.n` / `S3.n`.
- Create: `P/episodes/ep01-in-the-beginning/scripts/test_shorts_quotes.py`. It reuses `test_quotes.py`'s checks against `P/text/web-genesis-1-2.txt`.
- Extend `gen_audio.py` and `build_timeline.py` so they also produce `shorts-timeline.json` (S2 and S3 segments, with Pip mouth tracks), reusing the episode's VO where a line is identical.
- Create: `P/src/ep01/ShortPipAsks.tsx` (composition `Ep01ShortPipAsks`) and `P/src/ep01/ShortMemoryVerse.tsx` (composition `Ep01ShortMemoryVerse`).
- Create: cover PNGs, using the same generator and look as `Short cover.png` from `pips-bible-stories/design/channel-art/`.
- Deliver to the Ep01 folder:
  - `Short 2 - Pip Asks.mp4` and `Short 2 cover.png`
  - `Short 3 - Memory Verse.mp4` and `Short 3 cover.png`
  - rename Task 9's outputs to `Short 1 - Who Made Everything.mp4` and `Short cover.png` → `Short 1 cover.png`
- Append the YouTube copy for all three Shorts (title, short description and #Shorts) to `YouTube copy.txt`.

- [ ] **Step 1: Write `shorts-lines.json` and the quote test.** The test should go RED, then GREEN.
  - **S2, Pip Asks (30–45 s):**
    - Pip asks "How was there light before the sun?"
    - The narrator answers simply and faithfully from Gen 1:3–5 and 1:14–16: God made light on day one and the sun on day four. God is the source of light, and the Bible doesn't tell us more, so keep the answer humble.
    - Pip reacts, then the channel tag.
    - Quotes are WEB verbatim; no speculation or science commentary.
  - **S3, Memory Verse (20–30 s):**
    - The narrator reads Genesis 1:1 slowly ("In the beginning, God created the heavens and the earth.").
    - Pip: "Say it with me!"
    - The verse again, slower, with each word appearing on screen as it's spoken (word-timed from the alignment), then the reference "Genesis 1:1".
    - This is the one place on-screen words are used.
- [ ] **Step 2: Generate the audio and build `shorts-timeline.json`.** Extend the timeline tests (contiguous segments, mouth only on Pip) and get them GREEN.
- [ ] **Step 3: Build both compositions.**
  - Render stills at 15%, 50% and 85% to `docs/screenshots/ep01-short2-*.png` and `ep01-short3-*.png`.
  - Check them: safe zone, calm pacing, and verse words in sync with the voice.
- [ ] **Step 4: Render, mix-check and deliver.**
  - Render both Shorts and run `check_mix.py` on each.
  - Make the two covers. Rename the Short 1 files, deliver everything, and append the YouTube copy.
