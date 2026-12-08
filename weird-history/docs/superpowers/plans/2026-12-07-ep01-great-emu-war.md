# Weird History Ep 1 "The Great Emu War": implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task by task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A finished, about-60-second vertical Short of the Great Emu War in the vintage-poster style, narrated by George, delivered to the Creator folder with its script and post copy.

**Architecture:**
- Turn the throwaway `weird-history/` style-test project into the playlist's real Remotion project, with a shared "poster kit" (palette, textures, type, figures) that every episode reuses.
- The episode follows the Season 1 pipeline, which works:
  1. `SCRIPT.md`
  2. a Python script generates the ElevenLabs voice lines and sound effects
  3. a Python script builds `timeline.json` (frame-accurate beats)
  4. a Remotion composition reads the timeline and renders one scene per beat.

**Tech stack:**
- Remotion 4.0.548, React 19, TypeScript.
- `@remotion/google-fonts`: Anton and Oswald.
- Python 3 with the standard library only, plus ffmpeg and ffprobe.
- ElevenLabs API: TTS model `eleven_v4`, and `/v1/sound-generation` for sound effects.

**Spec:** `/Users/chinoyoung/Desktop/Creator/weird-history/docs/design.md`. Read it first.

**Reference implementations to copy patterns from (read, don't import):**
- `/Users/chinoyoung/Desktop/Creator/why-does-that-happen/episodes/ep01-onions/scripts/gen_audio.py`
- `/Users/chinoyoung/Desktop/Creator/why-does-that-happen/episodes/ep01-onions/scripts/build_timeline.py`
- `/Users/chinoyoung/Desktop/Creator/why-does-that-happen/src/components/Captions.tsx`
- `/Users/chinoyoung/Desktop/Creator/why-does-that-happen/src/episodes/ep01/`
- `/Users/chinoyoung/Desktop/Creator/weird-history/src/styles/StylePoster.tsx`: the approved test frame. It defines the look.

## Global constraints

- **Project root:** `/Users/chinoyoung/Desktop/Creator/weird-history/`.
  - Not a git repo. Run NO state-changing git commands and create no worktrees, so there are no commit steps.
  - Never write PNGs to the project root. Stills go in `docs/screenshots/`.
- **Format:** 1080x1920, 30 fps, h264 MP4. Total length 55–62 s.
- **Palette (five inks plus outline):**

  | Ink | Hex |
  |---|---|
  | cream paper | `#f3e6c8` |
  | brick red | `#b8432f` |
  | deep navy | `#1f2f5c` |
  | mustard | `#e3a92b` |
  | khaki | `#8c8a55` |
  | outline (off-black) | `#1b1a17` |

  Take the exact values from `StylePoster.tsx` if they differ, and use those everywhere. No other hues, though tints made with halftone or opacity are fine.
- **Type:** Anton for titles and hooks, Oswald for captions and tags. Load both via `@remotion/google-fonts`.
- **Safe area:** type stays out of the top 8% (y < 154), the bottom 22% (y > 1498) and the right 12% (x > 950). Key action stays out of those zones too where possible.
- **Narrator:** ElevenLabs voice `JBFqnCBsd6RMkjVDRZzb` (George).
  - Model `eleven_v4`.
  - Settings: stability 0.4, similarity_boost 0.75, style 0.5, use_speaker_boost true, speed 1.05.
- **API key:** read only from env var `ELEVENLABS_API_KEY`. Never print, log or write it. Network calls and Remotion renders need the sandbox off; `remotion.config.ts` already falls back to the Puppeteer headless shell.
- **Content:**
  - No gore and no hits shown. Emus are never shown hurt. The comedy is that the emus win.
  - No "Why Does That Happen?" text anywhere, and no GoAbroad references.
  - No host or recurring character.
- **Final deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Season 1/Ep01 - The Great Emu War/`
  - `Ep01 - The Great Emu War.mp4`
  - `Script.md`
  - `Post copy.txt`
  - Intermediates (raw audio, test stills) stay in the project, not in Creator.

## Review focus

1. **Text in the Shorts UI zones.** Captions or titles that drift into the bottom 22% or right 12% get covered on a phone. Every still review runs with `SafeAreaGuide` on.
2. **Captions out of sync with George.** Captions must appear only while that line is spoken and never run on past the line's end. A unit test in Task 3 checks the beat frames; the reviewer checks captions in the beat stills.
3. **Emus reading as generic birds or snakes**, a weak spot from the test frame. Task 2's cast sheet is a hard review gate before any scene work.
4. **A narration take that misreads.** Numbers ("1932", "20,000", "50 kilometres an hour") can be voiced oddly. Task 3 spells numbers in words in the TTS text and keeps the digits in captions.
5. **Running over 62 s or under 55 s.** Task 3's timeline test asserts the total, and Task 6 checks it with ffprobe.

---

## Episode script (exact copy)

Each line is one voice clip, spoken by George. The **Caption** column is what appears on screen. The **TTS text** column is what's sent to ElevenLabs, when it differs from the caption.

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1932, Australia went to war… against birds. | In nineteen thirty-two, Australia went to war... against birds. | Hook. The title card slams in: ribbon "THE ARMY LOST A WAR..." and giant "TO BIRDS", sunburst behind, one emu silhouette crossing. |
| 2 | After World War One, veterans were given farmland in Western Australia to grow wheat. | (same) | Tag "1932 · WESTERN AUSTRALIA" stamps in. A farmer veteran in a slouch hat stands proudly by golden wheat rows under a big sun. |
| 3 | Then twenty thousand emus showed up. And ate it. | (same) | A horizon line fills with emus marching in. A cut to emus munching, wheat stalks vanishing, a smug emu chewing. |
| 4 | So the farmers called the army. The army sent… two soldiers. Two machine guns. And ten thousand bullets. | (same) | Major in front of a sunburst, saluting. Items pop in one by one in a row, poster-style: soldier, soldier, gun, gun, an ammo crate labelled "10,000". |
| 5 | Every time they got close, the emus split into tiny groups and ran in every direction. | (same) | Top-down map-like field. One big emu flock bursts into many small groups racing outward with speed lines. A soldier spins in confusion. |
| 6 | So they put a gun on a truck. The emus could run fifty kilometres an hour, over bumpy fields. The truck… could not. | So they put a gun on a truck. The emus could run fifty kilometres an hour, over bumpy fields. The truck... could not. | The approved test-frame composition, animated. The truck bounces, the gunner flails, and emus stream past it in a diagonal and leave it in dust. |
| 7 | The commander said the birds could face machine guns like tanks. | (same) | A poster panel: an emu drawn heroically like a WWI tank recruitment poster, with the caption plate "LIKE TANKS". |
| 8 | After about a month, the army packed up and went home. | (same) | Truck driving away to the left, small, with soldiers slumped. Calendar pages flip in a corner panel. |
| 9 | Farmers asked for help again. Several times. The army said no. | (same) | Three telegram slips stamp in one after another, each stamped "DENIED" in brick red. |
| 10 | The emus? Still there. Undefeated. | The emus? Still there. Undefeated. | A hero emu on a hilltop at sunset with the sunburst behind and a smug half-lidded look, other emus around. |
| — | (end card) | — | 3 s end card: "WEIRD HISTORY" in Anton over the sunburst, "Follow Got Everything Covered" in Oswald. No voice. |

**Sound effects** (generated with ElevenLabs sound-generation, short and comedic, mixed under the voice):

| Name | Prompt | Duration | Where |
|---|---|---|---|
| `slam` | "deep cinematic drum slam hit" | 1.0 s | title cards, beat 1 |
| `stamp` | "rubber stamp thump on paper" | 0.6 s | date tag (beat 2), DENIED stamps (beat 9) |
| `crowd` | "many large birds running, thumping feet, low drumming boom" | 3.0 s | beats 3 and 5 |
| `truck` | "old 1930s truck engine sputtering over bumpy ground" | 4.0 s | beat 6 |
| `rattle` | "distant comedic machine gun rattle that sputters out" | 1.5 s | beat 6 |
| `whoosh` | "quick cartoon whoosh" | 0.6 s | scattering, beat 5 |
| `ding` | "single bright bell ding" | 1.0 s | end card |

No music in Ep 1. The voice and sound effects carry it, and the music decision is left for later episodes.

---

### Task 1: Turn the project into the episode project and build the poster kit

**Files:**
- Delete:
  - `src/styles/StyleCartoon.tsx`, `src/styles/StyleCutout.tsx`, `src/styles/cartoon/`, `src/styles/cutout/`
  - `src/characters-s1/`, `src/props/`
  - `src/theme.ts`, if nothing left imports it.
- Keep:
  - `src/styles/StylePoster.tsx` (registered as the `StylePoster` still, as reference)
  - `docs/screenshots/style-*.png`
- Create:
  - `src/kit/palette.ts`
  - `src/kit/fonts.ts`
  - `src/kit/Paper.tsx`
  - `src/kit/Halftone.tsx`
  - `src/kit/Sunburst.tsx`
  - `src/kit/TitleCard.tsx`
  - `src/kit/Stamp.tsx`
  - `src/kit/SafeAreaGuide.tsx`
  - `src/KitSheet.tsx`
- Modify:
  - `src/Root.tsx`: remove the two deleted stills and add the `KitSheet` still.
  - `package.json`:
    - set `description` to "Weird History: true weird stories from history, vintage poster style (Got Everything Covered)"
    - drop the `still:cartoon` and `still:cutout` scripts
    - add `"still:kit": "remotion still src/index.ts KitSheet docs/screenshots/kit-sheet.png"`.

**Interfaces (produces):**
- `palette.ts`: `export const ink = { paper, brick, navy, mustard, khaki, outline } as const`, using the hex values in Global constraints. `export const OUTLINE_W = 8`.
- `fonts.ts`: `export const titleFont: string` (Anton) and `export const bodyFont: string` (Oswald, weights 500 and 700).
- `<Paper>{children}</Paper>`: a full-frame cream sheet with grain texture and a thin off-black frame inset 28 px, as in StylePoster. Children render inside.
- `<HalftoneDefs />`: SVG `<defs>` registering patterns `ht-navy`, `ht-brick`, `ht-mustard` and `ht-khaki` (dots on transparent). Scenes use them as `fill="url(#ht-navy)"`.
- `<Sunburst cx cy rays={24} color={ink.navy} altColor={ink.paper} rotateDeg={number} />`, drawn in SVG.
- `<TitleCard ribbon="THE ARMY LOST A WAR..." big="TO BIRDS" enterFrame={number} />`:
  - a brick ribbon with cream Anton text, above a mustard giant word with a brick-and-outline extruded shadow
  - a slam-in spring animation from `enterFrame`
  - stays inside the safe area.
- `<Stamp text="DENIED" color={ink.brick} x y rotateDeg enterFrame />`: a stamp thump animation, scaling from 1.6 to 1 with a small shake.
- `<SafeAreaGuide />`: semi-transparent red overlays on the three unsafe zones. Rendered only when `getInputProps().guides === true`.

- [ ] **Step 1:** Delete the files listed above and update `Root.tsx` and `package.json`.
- [ ] **Step 2:** Build the kit files, lifting the drawing code (grain, misregistration offset, halftone patterns, ribbon, extruded type) out of `StylePoster.tsx` rather than reinventing it.
- [ ] **Step 3:** Build `KitSheet` (1080x1920 still). It shows every kit part on `<Paper>`: the five ink swatches labelled with their hex, the four halftone fills, a sunburst, a `TitleCard` at its settled frame, a "DENIED" stamp and both fonts.
- [ ] **Step 4:** Verify.
  - Run `npm run typecheck`. Expected: exit 0.
  - Run `npm run still:kit -- --props='{"guides":true}'` with the sandbox off. Expected: `docs/screenshots/kit-sheet.png` exists.
  - View the image. The title card sits fully outside the red zones, and the colors match `style-poster.png`.

### Task 2: Figure design pass (emus, soldiers, truck): review gate

**Files:**
- Create:
  - `src/kit/figures/Emu.tsx`
  - `src/kit/figures/Soldier.tsx`
  - `src/kit/figures/Truck.tsx`
  - `src/kit/figures/LewisGun.tsx`
  - `src/CastSheet.tsx`
- Modify:
  - `src/Root.tsx`: add the `CastSheet` still.
  - `package.json`: add `"still:cast": "remotion still src/index.ts CastSheet docs/screenshots/cast-sheet.png"`.

**Interfaces (produces):**
- `<Emu x y scale facing="left"|"right" pose expression cycle />`
  - **pose:** `"run" | "stand" | "peck" | "lookBack" | "heroic"`
  - **expression:** `"neutral" | "smug" | "alert" | "chewing"`
  - **cycle:** a number from 0 to 1 that drives the run and bob loop, so scenes animate it as `(frame / 12) % 1`.
  - `x, y` = foot centre.
- `<Soldier x y scale facing pose expression hat="slouch"|"peaked" />`
  - **pose:** `"stand" | "salute" | "panic" | "gunner" | "slump" | "spin"`
  - **expression:** `"neutral" | "proud" | "shocked" | "gritted" | "glum"`
  - `hat="peaked"` is for the Major.
- `<Truck x y scale facing bounce={number} withGun={boolean} />`: a 1930s flatbed. `bounce` is a 0–1 vertical jolt.
- `<LewisGun x y scale angleDeg />`: tripod, pan magazine and finned barrel jacket.

**Design rules** (these fix the test frame's weak spots):
- **Real emu anatomy, poster-simplified:**
  - A shaggy, drooping mop of dark grey-brown body feathers. Use khaki plus outline with a brick tint; there's no brown ink, so make it from khaki and halftone navy.
  - The neck is shorter than the legs, thick near the body and tapering, with a navy halftone bare-skin patch near the head. Never a uniform tube: no snakes.
  - Small head, a short flat beak and a mustard eye with a strong brow for attitude.
  - Long, thick, backward-bending legs with three-toed feet.
- **Soldiers:** a proper slouch hat (wide brim pinned up on the left side, a puggaree band), a khaki tunic with four pockets, and puttees. Bold simple faces.
- **Room to breathe:** each figure is designed to read at phone size alone. The cast sheet draws each at hero scale and at 25% scale.

- [ ] **Step 1:** Build the four figure components in the poster language (`OUTLINE_W` ink outlines, flat ink fills, halftone shading, a 3–4 px misregistration offset on the fill layer).
- [ ] **Step 2:** Build `CastSheet`. Lay it out as:
  - Row 1: every emu pose, each with a different expression.
  - Row 2: the same poses at 25% scale.
  - Row 3: every soldier pose.
  - Row 4: the truck with the gun at bounce 0 and 0.5, plus the gun alone.
- [ ] **Step 3:** Verify.
  - Run `npm run typecheck`. Expected: exit 0.
  - Run `npm run still:cast` and view the PNG.
  - Iterate until the emus read unmistakably as emus at 25% scale and no neck reads as a snake.
- [ ] **Step 4: Gate.** Stop and report the PNG path. The orchestrator reviews `cast-sheet.png` (and may show it to the user) before Task 4 starts.

### Task 3: Script, voice, sound effects and timeline

**Files:**
- Create:
  - `episodes/ep01-emu-war/SCRIPT.md`: the script table above, verbatim.
  - `episodes/ep01-emu-war/lines.json`
  - `episodes/ep01-emu-war/scripts/gen_audio.py`
  - `episodes/ep01-emu-war/scripts/build_timeline.py`
  - `episodes/ep01-emu-war/scripts/test_build_timeline.py`
  - Output: `public/ep01/vo/NN.wav`, `public/ep01/sfx/<name>.wav`, `episodes/ep01-emu-war/timeline.json`, `episodes/ep01-emu-war/audio-report.md`.

**Interfaces (produces):**
- `lines.json`: `[{ "n": 1, "caption": str, "tts": str, "visual": str }, …]` for beats 1–10, plus the SFX table as `"sfx": [{ "name", "prompt", "duration" }]`.
- `timeline.json`:
  ```
  { fps: 30, width: 1080, height: 1920, totalFrames: int,
    beats: [{ n, caption, vo: "ep01/vo/NN.wav", voDurationSec, startFrame, durationInFrames, voStartFrame, sfx: [{ file, atFrame }] }],
    endCard: { startFrame, durationInFrames } }
  ```
- `build_timeline.py` exposes `plan_beats(vo_durations: list[float], fps=30, lead_in=0.3, gap=0.35, tail=0.4, end_card=3.0) -> dict` (pure, no I/O), plus a `main()` that reads the wavs with ffprobe and writes `timeline.json`.
  - Beat 1 starts at frame 0, with its voice at `lead_in`.
  - Each beat lasts `ceil((vo + gap) * fps)` frames, and the last beat adds `tail`.
  - The end card follows the last beat.

- [ ] **Step 1: Write the failing test** `test_build_timeline.py` (unittest, stdlib):
  - `test_frames_are_contiguous`: for durations `[2.0, 3.0, 4.0]`, each `startFrame` equals the previous `startFrame + durationInFrames`.
  - `test_vo_fits_inside_beat`: for each beat, `voStartFrame + ceil(voDurationSec * 30) <= startFrame + durationInFrames`.
  - `test_end_card_is_three_seconds`: `endCard.durationInFrames == 90` and `endCard.startFrame == beats[-1].startFrame + beats[-1].durationInFrames`.
  - `test_total_frames`: `totalFrames == endCard.startFrame + 90`.
- [ ] **Step 2:** Run `python3 -m unittest episodes/ep01-emu-war/scripts/test_build_timeline.py`. Expected: FAIL (import error).
- [ ] **Step 3:** Implement `plan_beats` and `main()`.
- [ ] **Step 4:** Rerun the test. Expected: 4 tests OK.
- [ ] **Step 5:** Implement `gen_audio.py`, following the Season 1 `gen_audio.py` pattern.
  - One TTS call per line, using the George voice and settings from Global constraints and the `tts` text.
  - One sound-generation call per SFX.
  - Save raw MP3s in `episodes/ep01-emu-war/scripts/raw/`.
  - Convert to 48 kHz stereo WAV, trimming silence but keeping about 0.05 s.
  - Skip any file that already exists, so reruns cost nothing. Log the characters used.
  - Run it with the sandbox off.
- [ ] **Step 6:** Run `build_timeline.py`, and assign the SFX `atFrame` values per the SFX table (`stamp` on beat 2 at its tag-in frame and on beat 9 at three evenly spaced frames).
  - Expected: `totalFrames` is between 1650 and 1860 (55–62 s).
  - If it's over, tighten `gap` to no less than 0.2. If it's still over, report back; don't cut script lines on your own.
- [ ] **Step 7:** Write `audio-report.md` with a table of beats, voice durations and frames, the total length, the characters used, and one line per clip flagging anything odd in the transcript-vs-duration check (for example, a clip much shorter than its word count suggests).

### Task 4: Episode composition, captions, end card and beats 1–5

**Files:**
- Create:
  - `src/episodes/ep01/Ep01.tsx`
  - `src/episodes/ep01/scenes/Beat01Hook.tsx`
  - `src/episodes/ep01/scenes/Beat02Farmland.tsx`
  - `src/episodes/ep01/scenes/Beat03Invasion.tsx`
  - `src/episodes/ep01/scenes/Beat04Army.tsx`
  - `src/episodes/ep01/scenes/Beat05Scatter.tsx`
  - `src/kit/Captions.tsx`
  - `src/kit/EndCard.tsx`
- Modify:
  - `src/Root.tsx`: add the `Ep01` composition, with `durationInFrames` taken from `timeline.json` `totalFrames`.
  - `package.json`: add `"stills:ep01": "node scripts/render_beat_stills.mjs ep01"`, and create `scripts/render_beat_stills.mjs`, which renders the middle frame of each beat and of the end card with `guides:true` to `docs/screenshots/ep01-beatNN.png`.

**Interfaces:**
- **Consumes:** the kit (Task 1), figures (Task 2) and `timeline.json` (Task 3).
- **Produces:**
  - `Ep01` composition id `"Ep01"`.
  - Each scene is `({ beatFrame, durationInFrames }: BeatProps) => JSX`, where `beatFrame` is local frame 0 of that beat.
  - `Ep01` places each scene in a `<Sequence>` at the timeline's `startFrame`, and each voice clip in an `<Audio>` at `voStartFrame`. SFX `<Audio>` play at `atFrame`, at volume 0.6.
- `<Captions lines={{text, startFrame, endFrame}[]} />`:
  - Oswald 700, cream on a navy rounded plate with an off-black outline, max 2 lines, max width 860 px.
  - Bottom edge at y ≤ 1470.
  - Show the caption text in groups of a few words spread across the clip's duration (the Season 1 chunking approach without the per-speaker colours), visible only between the voice start and end.
- `<EndCard enterFrame />`: navy sunburst, "WEIRD HISTORY" in Anton (mustard with a brick extruded shadow), and "Follow Got Everything Covered" in Oswald, cream.

**Motion language (all scenes):**
- Layers enter with springy slides (`spring`, damping ~12).
- Sunbursts rotate at about 6°/s.
- Running figures use `cycle = (frame / 10) % 1`.
- Camera moves are slow push-ins (scale 1 → 1.06 over a beat).
- Cuts happen only on beat boundaries.
- Each beat follows its row in the script table.

- [ ] **Step 1:** Build `Captions`, `EndCard` and `Ep01`, with scenes 6–10 as plain `<Paper>` placeholders that show the beat number.
- [ ] **Step 2:** Build scenes 1–5 as described in the script table.
- [ ] **Step 3:** Verify.
  - Run `npm run typecheck`. Expected: exit 0.
  - Run `npm run stills:ep01` and view the beat 1–5 and end-card stills.
  - Check: every caption and title sits outside the red zones; emus and soldiers read clearly at phone size; there are no overlapping text collisions; and nothing violent is shown.
  - Iterate until all checks pass.

### Task 5: Beats 6–10

**Files:**
- Create:
  - `src/episodes/ep01/scenes/Beat06Truck.tsx`
  - `src/episodes/ep01/scenes/Beat07Tanks.tsx`
  - `src/episodes/ep01/scenes/Beat08Retreat.tsx`
  - `src/episodes/ep01/scenes/Beat09Denied.tsx`
  - `src/episodes/ep01/scenes/Beat10Undefeated.tsx`
- Modify: `src/episodes/ep01/Ep01.tsx`, to swap the placeholders for these scenes.

**Interfaces:** same `BeatProps` and kit as Task 4.

- [ ] **Step 1:** Build scenes 6–10 per the script table.
  - Beat 6 re-stages the approved test-frame composition with the new figures, giving the truck and soldiers room so nothing is cramped.
  - Beat 9 uses `<Stamp>`, timed to the three `stamp` SFX frames.
- [ ] **Step 2:** Verify.
  - Run `npm run typecheck`. Expected: exit 0.
  - Run `npm run stills:ep01` and view beats 6–10.
  - Apply the same checks as Task 4, and iterate until they pass.

### Task 6: Final render and delivery

**Files:**
- Create:
  - `out/ep01-great-emu-war.mp4`
  - `episodes/ep01-emu-war/render-report.md`
  - The deliverables folder (see Global constraints).
- Modify: `package.json`, to add `"render:ep01": "remotion render src/index.ts Ep01 out/ep01-great-emu-war.mp4 --codec=h264"`.

- [ ] **Step 1:** Run `npm run render:ep01` with the sandbox off. Expected: exit 0.
- [ ] **Step 2:** Loudness-normalise to −14 LUFS integrated, true peak −1 dBTP, using ffmpeg `loudnorm` (two-pass) with the video stream copied. Write the result to `out/ep01-great-emu-war-final.mp4`.
- [ ] **Step 3:** Verify with ffprobe.
  - Duration is between 55 and 62 s, the size is 1080x1920 at 30 fps, and the audio is AAC.
  - Extract frames at 2 s, 15 s, 30 s, 45 s and at the last 2 s into `docs/screenshots/ep01-final-*.png`, view them, and confirm they match the beat stills.
- [ ] **Step 4:** Copy the final MP4 to the deliverables folder as `Ep01 - The Great Emu War.mp4`, and copy `SCRIPT.md` there as `Script.md`.
- [ ] **Step 5:** Write `Post copy.txt` in the deliverables folder, in the same layout as Season 1's `Post copy.txt`:
  - YouTube title: "The Army Lost a War… to Birds 🐦 #shorts"
  - Description: 2 short sentences plus "Follow Got Everything Covered for more weird history."
  - Hashtags: `#shorts #history #WeirdHistory #emuwar #australia #funfacts #didyouknow`
  - Facebook Reel caption: one punchy line plus the hashtags.
  - No "#WhyDoesThatHappen".
- [ ] **Step 6:** Write `render-report.md` with the commands run, the final duration and loudness numbers, and any known weak spots.
