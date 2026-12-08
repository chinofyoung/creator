# Task 4 report: Ep01 composition, captions, end card, beats 1–5

Status: DONE. Typecheck is clean, the stills are rendered and reviewed, and a short test video renders with audio.

## What I built
- **`Ep01` composition** (`src/episodes/ep01/Ep01.tsx`, registered in `src/Root.tsx`).
  - Its duration, fps and size come from `timeline.json`.
  - Each beat is a `<Sequence>` at `startFrame`. A small `SceneHost` passes each scene its beat-local `beatFrame` and `durationInFrames`.
  - The end card has its own `<Sequence>`.
  - Each VO is an `<Audio>` at `voStartFrame`.
  - Every sfx (all beats plus the end card's ding) is an `<Audio>` at its absolute `atFrame`, at volume 0.6.
  - Captions and `SafeAreaGuide` sit on top of everything, so they draw above Paper's frame.
  - Beats 6–10 are plain `<Paper>` "BEAT N" placeholders (`scenes/Placeholder.tsx`).
- **`src/episodes/ep01/timeline.ts`**:
  - Imports the timeline JSON and types it.
  - Helpers:
    - `beat(n)`
    - `voEndFrame`
    - `sfxLocal(n, name)`: beat-local sfx frames, so scenes cue off the timeline and not hard-coded numbers
    - `voLocal`
    - `segLocal(n, i)`
  - `VO_SEGMENTS`: George's voiced segments for VO 1–5, measured with `ffmpeg silencedetect` (-35 dB, 0.18 s). Every pause falls on caption punctuation.
  - The `BeatProps` type.
- **`src/kit/Captions.tsx`**:
  - Style: Oswald 700, uppercase, cream on a navy rounded plate with a 6 px off-black outline and an off-register shadow. Words with digits print in mustard.
  - Size: max width 860, centred at x 475. The bottom edge is pinned at y 1470 (`CAPTION_BOTTOM`), and a max-height clamp keeps it to 2 lines.
  - Chunking follows the Season 1 approach: a few words per chunk (max 22 characters or 4 words), with a break after punctuation.
  - Timing: when the optional `segments` give one voiced segment per phrase, each phrase's words spread over its own segment, so captions pause where George pauses. Otherwise words spread over the whole line by length.
  - Visibility: only between VO start and VO end. The last chunk ends exactly at the voice end, with no hold-over.
- **`src/kit/EndCard.tsx`**:
  - Navy/navy2 sunburst rotating at 6°/s.
  - "WEIRD / HISTORY" in Anton, mustard with an off-black outline and a brick extruded shadow, springing in one word after the other.
  - "Follow / Got Everything Covered" in Oswald 700, cream on a brick plate, sliding up.
- **`src/episodes/ep01/scenes/parts/Backdrop.tsx`**: shared scene helpers, kept out of the scene files to keep them short.
  - Helpers: rng, `enter` (spring with damping ~12), `raysDeg` (6°/s), `PushIn` (scale 1→1.06 over the beat), `jolt`, `Layer` (full-frame svg).
  - `SkyDefs`: paper-dot halftone patterns and a `silhouette` filter.
  - Drawing parts: `SkyBands`, `Sun`, `Ridge`, `Field`, `WheatStalk`, `SpeedLines`, `Dust`, `PanelFrame`.
- **Scenes 1–5** (motion choices are listed below).
- **`scripts/render_beat_stills.mjs`** and the npm script `stills:ep01`:
  - Bundles once, then renders the middle frame of every beat (`ep01-beatNN.png`) and of the end card (`ep01-endcard.png`), with `{guides:true}`.
  - Uses the same headless-shell fallback as `remotion.config.ts`.
  - Extra flags for review: `--at beat:localFrame` and `--only 2,5`.

## Motion choices per scene
1. **Hook** (`Beat01Hook`).
   - Navy sunburst rotating behind, with halftone sky bands fading into a ridge.
   - A big brick/mustard sun rises with a spring.
   - The kit `TitleCard` ("THE ARMY LOST A WAR..." / "TO BIRDS") enters at the slam sfx frame (local 2). A camera jolt lands when the big word lands.
   - One emu, drawn as a solid ink silhouette (SVG filter over the real `Emu` run cycle), runs left to right across the sun, kicking up dust puffs, and crosses the sun at mid-beat.
   - Push-in on the background only. The title stays out of the push-in so it can't drift into the UI zones.
2. **Farmland** (`Beat02Farmland`).
   - Cream sky with a translucent mustard sunburst and a big sun rising.
   - The "1932 · WESTERN AUSTRALIA" `Stamp` (font size 46) thumps in on the stamp sfx frame (local 12).
   - A proud slouch-hat veteran (scale 1.85) springs in from the left and stands between perspective rows of swaying golden wheat. Six rows are behind him and four in front, covering his boots.
3. **Invasion** (`Beat03Invasion`).
   - The horizon line fills with tiny emu silhouettes, filling in from both edges toward the middle.
   - 84 emus pop over the ridge in a staggered order and run down-left toward camera, growing in scale, with dust from the near ones.
   - 18 frames before "And ate it." (from the VO segments), a comic-panel inset slides up. It is not a hard cut: the motion rules allow cuts only on beat boundaries.
   - In the panel, two pecking/chewing emus flank a hero standing emu chewing in front of a mustard sunburst. Wheat stalks vanish one by one, outward from the hero, with crumb puffs.
4. **Army** (`Beat04Army`).
   - The Major (peaked cap, saluting, proud) springs up onto a khaki parade ground in front of a rotating brick/cream sunburst.
   - A brick display shelf slides up. Items pop in with an overshoot spring and a mustard starburst flash, cued from the VO segments:
     - soldier, soldier on "two soldiers"
     - gun, gun on "Two machine guns"
     - an ammo crate stencilled "10,000 / ROUNDS" on "ten thousand bullets"
5. **Scatter** (`Beat05Scatter`).
   - A top-down campaign map: dashed-edge paddock patches, crop rows, contour rings, a compass rose, and an "EMU MOVEMENTS" legend plate.
   - Before the whoosh (local 15), the flock huddles and the soldier tiptoes in.
   - On the whoosh, seven small groups burst outward along brick dashed arrows (ease-out over 120 frames, then a slow drift), with directional speed lines and dust.
   - The soldier switches to `spin`/shocked, flipping facing every 5 frames with a wobble.

## Verification
- `npm run typecheck`: exit 0, no output.
- `npm run stills:ep01` (sandbox off): all 11 stills render in about 15 s. Extra review frames were rendered with `--at 1:30 --at 3:110 --at 4:250 --at 5:160 --at 5:175`.
- Test render: `npx remotion render src/index.ts Ep01 <scratch>/ep01-head.mp4 --frames=0-120 --scale=0.5` succeeded. ffprobe shows video and audio streams, and volumedetect shows mean -21.5 dB, max -4.6 dB, so VO and sfx are audible.
- **Visual review passes**: every still was viewed with the Read tool, with guides on.
  - Pass 1 found:
    - Beat 2: the stamp touched the frame, and the farmer was too small and lost in uniform wheat.
    - Beat 3: the crowd was too thin and didn't read as a "horizon filling".
    - Beat 4: big empty floor, small items.
    - Beat 5: the north group hid under the legend, and speed lines were missing at the middle frame because the burst ended too early.
  - Pass 2 fixed all of these. The stamp is resized, the farmer is now scale 1.85 with re-spaced wheat rows, the beat 3 crowd is denser with the horizon silhouette row added, beat 4's stage and items are bigger, and beat 5's arrows are re-angled with a longer dash.
  - Pass 3 fixed what pass 2 left: beat 4's left soldier touched the frame (items shifted right), beat 5's speed lines were horizontal-only (now along each group's direction), and beat 5's north group reached the legend late in the beat (re-angled and drift reduced).
- **Checks**:
  - All captions, titles, the stamp, the legend and the end-card type are outside the red zones. Caption plate bottom is 1470. The rightmost type (the "TO BIRDS" S, and "HISTORY") is at x ≤ ~945.
  - Emus read as emus at phone size: shaggy mop, long backward-bending legs.
  - No text collisions.
  - Nothing violent is shown: guns appear only as items on a shelf, and nobody is hurt.

## Stills
`/Users/chinoyoung/Desktop/Creator/weird-history/docs/screenshots/`:
- **Required set**: `ep01-beat01.png` … `ep01-beat10.png` (6–10 are placeholders) and `ep01-endcard.png`.
- **Extra review frames**: `ep01-beat01-f30.png`, `ep01-beat03-f110.png` (munch panel), `ep01-beat04-f250.png` (all five items), `ep01-beat05-f160.png`, `ep01-beat05-f175.png`.

## Files changed
- **Created**:
  - `src/episodes/ep01/Ep01.tsx`
  - `src/episodes/ep01/timeline.ts`
  - `src/episodes/ep01/scenes/Beat01Hook.tsx`
  - `src/episodes/ep01/scenes/Beat02Farmland.tsx`
  - `src/episodes/ep01/scenes/Beat03Invasion.tsx`
  - `src/episodes/ep01/scenes/Beat04Army.tsx`
  - `src/episodes/ep01/scenes/Beat05Scatter.tsx`
  - `src/episodes/ep01/scenes/Placeholder.tsx`
  - `src/episodes/ep01/scenes/parts/Backdrop.tsx`
  - `src/kit/Captions.tsx`
  - `src/kit/EndCard.tsx`
  - `scripts/render_beat_stills.mjs`
- **Modified**:
  - `src/Root.tsx`: `Ep01` composition.
  - `package.json`: `stills:ep01`.
- Nothing in `episodes/` or `public/` was touched. No git commands were run.

## Self-critique
- Beat 1's lower field (below the caption) is plain. It sits in the UI zone, so I left it.
- Beat 3's farthest marchers (scale ~0.11–0.15) read as small dark shapes rather than clearly as emus. The near ones and the silhouette row carry the read.
- Beat 4's middle frame (local 134) shows only the two soldiers. The full row appears from local ~200 (see `ep01-beat04-f250.png`).
- In beat 5, the soldier's legs are briefly crossed by the lower groups' speed lines right after the burst. That reads as chaos, not a bug.
- Some caption chunks break mid-phrase ("FIFTY KILOMETRES AN" / "HOUR…"). This is acceptable under the 22-character rule; a smarter line breaker could avoid it.
- The Stamp kit component's width heuristic only just fits "1932 · WESTERN AUSTRALIA" at font size 46. The text sits slightly left of the box centre.

## Concerns
- `scripts/render_beat_stills.mjs` imports `@remotion/bundler` and `@remotion/renderer`. They are installed as dependencies of `@remotion/cli` but are not declared in `package.json`. Adding them (same 4.0.548 version) would make that explicit; I didn't run `npm install`.
- The Oswald loader (kit `fonts.ts`) logs a "30 network requests" warning on every render. It's harmless. Passing `subsets: ["latin"]` in the kit would quieten it; I left the kit file untouched.
- `VO_SEGMENTS` is measured data for VO 1–5. If those clips are regenerated, re-run silencedetect, or the captions fall back to an even spread (scene cues use `segLocal` with a safe fallback). Beats 6–10 have no segments yet; the task building them may want to add them.
- In beat 3, the script says "a cut to emus munching". I did it as a panel slide-in inside the beat, so cuts stay on beat boundaries.

## Fix round 1

### Changes
1. **Undeclared deps (Important).** Ran `npm install -D --save-exact @remotion/bundler@4.0.548 @remotion/renderer@4.0.548`.
   - `package.json` devDependencies now list both, pinned to `4.0.548`.
   - `package-lock.json` has both under `node_modules/@remotion/...` at 4.0.548.
   - npm printed its usual audit summary; nothing else changed.
2. **Beat 4 crate/gun collision (Important)** in `src/episodes/ep01/scenes/Beat04Army.tsx`, re-spaced the row:
   - Soldiers moved to x 120 and 265 (scale 0.74).
   - Lewis guns moved to x 420 and 590, scale 0.62 → 0.56. Pops are at 430 and 600.
   - Crate moved to x 800, scale 1.05 → 0.9 (body about 701–899, lid about 705–895).
   - The shelf is shortened to top x 880 / bottom x 900, previously 910/930.
   - Each gun ends about 15–20 px before the next item. Under the 1.06 push-in (origin x 475), the crate's right edge stays at about x 927 and the shelf end at about x 929 by beat end, so both stay left of x 950.
   - Checked at local frame 250 (`ep01-beat04-f250.png`) and at the last frame, 268 (`ep01-beat04-f268.png`). All five items are clearly separated, and the second gun's muzzle is fully visible.
3. **Beat 1 silhouette (controller request).**
   - Added `src/episodes/ep01/scenes/parts/EmuSilhouette.tsx`, a bespoke solid-ink emu built for silhouette reading:
     - an upright, thick neck rising forward
     - a small round head with a long flat beak and a tiny cream eye
     - a domed, shaggy, drooping feather mop with ragged locks swept back
     - long two-bone legs with backward-bending ankles, heavy drumsticks and three toes
     - a mid-stride run cycle (`cycle = (frame/10)%1`) with body bob and fringe sway
   - `Beat01Hook` now uses it (scale 0.82) in place of the `Emu` with the `silhouette` filter.
   - I first tried an additive "stride" pose in the kit `Emu`. The kit figure's crest spikes read as ears in silhouette, so I reverted that change completely: `src/kit/figures/Emu.tsx` is unchanged from before this round.
   - Checked at local frames 70, 84 (middle) and 100. It reads unmistakably as an emu crossing the sun.

### Commands and output
- `npm run typecheck`: exit 0, no errors.
- `npm run stills:ep01 -- --at 4:250` (sandbox off): rendered all 11 required stills (frames 84, 255, 407, 607, 831, 1061, 1262, 1382, 1523, 1667, 1774) plus `ep01-beat04-f250.png` (frame 723).
- Extra review renders: `--only 1 --at 1:70 --at 1:100` and `--at 4:268`.
- I viewed `ep01-beat01.png` and `ep01-beat04-f250.png` with guides on, plus the f70/f100/f268 frames. No text in the red zones and no collisions. Captions are unchanged.

### Files changed this round
- `package.json` and `package-lock.json`
- `src/episodes/ep01/scenes/Beat04Army.tsx`
- `src/episodes/ep01/scenes/Beat01Hook.tsx`
- `src/episodes/ep01/scenes/parts/EmuSilhouette.tsx` (new)

Nothing in `episodes/` or `public/` was touched, the placeholders are unchanged, and no git commands were run.
