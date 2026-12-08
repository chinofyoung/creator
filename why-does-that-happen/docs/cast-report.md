# Cast report: "Why Does That Happen?"

Status: DONE_WITH_CONCERNS (minor; see the end)

## Files
Copied from `study-abroad-pilot/` and adapted: `tsconfig.json`, `remotion.config.ts`, `.gitignore`, `src/index.ts`, `src/characters/*`. `package.json` is renamed to `why-does-that-happen`, with new still/render scripts. `npm install` is done. No GoAbroad branding or study-abroad names remain (grep is clean). `voices/` and `season-1-post-copy.html` were not touched.

- `src/theme.ts`: the channel palette. Sky `#5bb8f5` (+ light/pale/deep), sun `#ffc531` (+ light/deep), ink `#0d2a44` (+ soft), leaf `#3fa34d` (+ light/deep), coral `#ff6b57` (+ light/deep) as the single warm accent, and cream. Fonts: Baloo 2 (`displayFont`) and Inter (`bodyFont`) via `@remotion/google-fonts`.
- `src/characters/cast.ts`: `CharacterId = "jess" | "max"` and the look data. Shared `OUTLINE` (ink) is 6px; face features are 5px (`FEATURE_W`).
- `src/characters/poses.ts`: the pose table. `shrug` is new. The expression union is new.
- `src/characters/Character.tsx`: the human rig, heavily reworked. Changes: eyes with whites, irises, lids and lashes; brows drawn on top of hair; new hair, tops and legs; arm/leg length multipliers; a head-scale multiplier; laughing bounce.
- `src/characters/Fern.tsx`: the new plant rig.
- `src/characters/useMouth.ts`: unchanged audio-to-mouth hook. Its thresholds need re-calibrating against this channel's voices.
- `src/CharacterSheet.tsx`, `src/CastVertical.tsx`, `src/Root.tsx`: the two compositions.

## Cast (with the voice-driven changes from the orchestrator)
- **Jess** (formerly Juno; voice "Jessica"). A clearly girlish 10–12-year-old:
  - two big scalloped pigtail puffs with yellow hair ties
  - coral and yellow star clips in side-swept bangs
  - large eyes with lashes, thick expressive brows
  - coral star tee, rolled sky-denim jeans, white/coral sneakers
  - Short body (height 0.84) with a big head (headScale 1.17).
- **Max** (voice "Charlie"). Changed to an older teen, ~15–16:
  - Clearly taller than Jess: about 1.3× in overall height, with longer legs (1.14) and arms (1.12) for a lanky build and a relatively smaller head.
  - swept-up chestnut quiff with sunglasses pushed up
  - open sky-blue overshirt over a cream tee with a sun graphic
  - mustard cargo shorts with white socks and coral high-tops
  - Laid-back and sunny, with no Australian clichés.
- **Fern** (voice "Lily"). A calm, elegant lady-plant:
  - cream pot with a coral rim
  - half-lidded eyes with long lashes and a leaf-green iris
  - slim half-moon reading glasses perched low, so she peers over them
  - a wry one-sided smile
  - a small coral flower tucked among the fronds
  - an upright crown of 5 fronds, with two lighter "arm" fronds that drape over the rim

## Human rig API (unchanged shape)
```tsx
<Character id="jess"|"max" pose expression facing="left"|"right" x y scale?
  mouthOpen? poseProgress? armOverrides? animOffset? shadow? />
```
- **Poses:** `idle | wave | point | walk | think | worried | celebrate | hold | shrug`. They blend from idle by `poseProgress`.
- **Expressions:** `neutral | happy | curious | amazed | confused | laughing | smug | shocked | thinking`. They are table-driven (`faceSpec` in Character.tsx). Each entry sets:
  - brows per eye
  - upper-lid fraction and tilt, plus a lower-lid squint
  - gaze, eye scale and pupil scale
  - sparkle highlights or closed "^ ^" eyes
  - mouth shape, blush, sweat drop
- **Mapping:**
  - Jess: curious, amazed, confused, laughing
  - Max: smug (half lids, one brow up, smirk) and shocked (wide eyes, pinprick pupils, gasp, sweat drop)
  - laughing is shared, with a chuckle bounce
- **Talking:** `mouthOpen > 0.04` swaps closed mouths for an open talking oval. Mouths that are already open stretch instead.
- **Idle:** blinks run through the eyelid, plus breathing.

## Fern rig API
```tsx
<Fern x y            // pot-bottom centre in composition px
  scale?             // 1 ≈ 232px-wide pot, ~470px tall with fronds
  facing?            // "right" (default) | "left"
  expression         // "sleepy" | "explaining" | "unimpressed" | "happy"
  pose?              // "idle" | "explain" (one frond raised, tip curled) | "point" | "shrug" | "stretch"
  poseProgress?      // 0..1 ease from idle into pose
  mouthOpen?         // 0..1 talk (explaining always shows a slightly open mouth)
  yawn?              // 0..1 manual yawn; overrides auto
  autoYawn?          // default true when pose is idle; 48-frame yawn starting at frame 30 of each cycle
  yawnEvery?         // default 150
  animOffset? shadow? />
```
- **Fronds:** each frond is procedural. It is a tapered, scalloped blade along a curved rachis, with an outline and midrib. It is defined by `{angle, length, bend, width, lobes}`.
- **Arm fronds:** they use `armPoses`, and each is mirrored for its side.
- **Idle:** slow sway (4.5s), breathing squash, a slow 10-frame blink, and the flower bobbing.
- **Yawn:** the eyes close, the mouth opens into a tall O, the brows lift, both arm fronds stretch up and the pot stretches slightly.

## Compositions
- `CharacterSheet`: 1920×1080, 30fps, 120 frames. One row per character (7 cells each, labelled pose · expression), plus palette swatches.
  - Jess: idle·curious, point·amazed, think·confused, celebrate·laughing, wave·happy, shrug·neutral, talking
  - Max: idle·smug, point·smug, shrug·shocked, celebrate·laughing, wave·happy, think·thinking, idle·shocked
  - Fern: sleepy, yawn, explain, unimpressed, point, shrug, happy
- `CastVertical`: 1080×1920, 30fps, 120 frames.
  - Sky backdrop with a channel title, plus space top and bottom for captions.
  - Jess (curious) on the left and Max (smug, facing her) on the right.
  - Fern (sleepy) on a yellow side table between them. She yawns over frames ~30–78.
  - Everyone blinks and breathes.

## Verification
- `npx tsc --noEmit` passes.
- Stills rendered and inspected:
  - `docs/screenshots/character-sheet.png` (frame 60)
  - `docs/screenshots/cast-vertical.png` (frame 10)
  - a yawn check at frame 54 (scratchpad)
- Motion: `out/cast-vertical.mp4` (120 frames, h264).
- Iterations after looking at the renders:
  - Max's first swoosh read as a hood or helmet, so it became a one-piece quiff.
  - His shorts read as baggy trousers, then bloomers. They are now knee-length, narrower, with a hem line and a smaller pocket.
  - Fern's crown hid her arm fronds. The crown is now upright with 5 fronds, and the arms are lighter, wider and splayed so point and shrug read.
  - Fern's face is bigger, and her glasses sit lower so the sleepy eyes stay visible.
  - Removed a glasses chain that read as a stray line.
  - Fixed cloud seams and a greyish sun halo.
  - Pulled Jess in from the frame edge.

## Concerns (minor)
1. Fern's "explain" (raised frond) is the weakest pose at sheet scale, because the curled frond sits near the crown. It reads well at the vertical-video size.
2. In the sheet, characters are small (about 0.43 scale) so that Max's height fits each row. Faces are clearer in the vertical still.
3. Bodies stay front-facing with a 3/4 face (inherited rig). Walk is a screen-plane stroll.
4. The `useMouth` thresholds are uncalibrated for the new voices.
