# Task 3 report: Ep06 composition and scenes 1–6

**Status:** DONE_WITH_CONCERNS. The concerns are minor and listed at the end.

Scope notes: I modified no kit files, and I did not touch `episodes/` or `public/`. No git, no worktrees, no subagents.

## Files

Created in `src/episodes/ep06/`:
- `timeline.ts` (134 lines): the Ep05 API (`timeline`, `beat`, `voEndFrame`, `sfxLocal`, `voLocal`, `segLocal`, `ramp`, `smooth`, `BeatProps`). It imports `episodes/ep06-napoleon-rabbits/timeline.json` and holds the measured `VO_SEGMENTS`. `Sfx` gains an optional `volume?: number`.
- `Ep06.tsx` (112): the Ep05 pattern. Each beat gets a SceneHost. VO plays at `voStartFrame` and SFX at absolute frames. It uses the kit `Captions` with segments, the kit `EndCard` unchanged, and `SafeAreaGuide`.
  - **Volumes:** a per-entry `volume` in timeline.json wins (`s.volume ?? default`). Otherwise `hop` is ambient at **0.35** and everything else plays at 0.6.
  - **Cap and fade:** `CAPPED = ["hop", "carriage", "wahwah"]`. Each of these plays in a `Sequence` capped at the end of the beat that contains it, with a linear fade to 0 over the last 10 frames. That covers b5 hop +30, b7 hop +22, b8 carriage +41 and b11 wahwah +14. Task 4 does not need to touch the audio layer.
  - Beats 7–11 use `placeholderBeat(n)`.
- `scenes/Beat01Hook.tsx` (69), `Beat02Treaty.tsx` (80), `Beat03Berthier.tsx` (91), `Beat04Cages.tsx` (68), `Beat05Charge.tsx` (87), `Beat06Climb.tsx` (120).
- `scenes/parts/Meadow.tsx` (142): `Treeline`, `Tufts`, `CampTable`, `NameTag` (an Oswald label on an inked paper plate that pops in) and `Notes` (rising music notes).
- `scenes/parts/Charge.tsx` (97): `chargeRabbits(spec, f)` and `RabbitList`.
  - It is a deterministic perspective charge. Rabbits emerge from crate doors and can loiter, sitting with ears twitching. They then hop or run toward a target band and grow with depth (`yFar/yNear → sFar/sNear`).
  - Output is sorted back to front, so a scene can split it around a figure. Rabbits below scale 0.45 render as `lite`.
- `scenes/parts/Placeholder.tsx` (23).

Modified:
- `src/Root.tsx`: the `Ep06` composition (1654 frames, 30 fps, 1080x1920).
- `package.json`: added `"stills:ep06"` and `"render:ep05": "remotion render src/index.ts Ep05 out/ep05-war-of-the-bucket.mp4 --codec=h264"`.

Reuse follows precedent:
- Ep01 `Backdrop`: `enter`, `jolt`, `Layer`, `PushIn`, `SkyDefs` (including its `silhouette` filter), `SkyBands`, `Sun` and `raysDeg`.
- Ep05 `Italy`: `Plain`, `Hills` and `Swoosh`.
- Ep05 `Rivals`: `InkedStamp`.

No scene imports another scene, and every file is under 150 lines.

## VO_SEGMENTS (measured)

Command: `ffmpeg -i public/ep06/vo/NN.wav -af silencedetect=noise=-35dB:d=0.18 -f null -`

| Beat | Segments (s) | Notes |
|---|---|---|
| 1 | [0,1.245] [1.504,3.374] [3.968,4.954] | |
| 2 | [0,2.097] [2.302,4.53] | |
| 3 | [0,1.119] [1.313,1.896] [1.996,2.606] [3.219,6.198] | There are 4 phrases but only one -35 dB pause. A finer pass (`-30dB:d=0.08`) split the first run at the 1.119–1.313 and 1.896–1.996 gaps. |
| 4 | [0,1.174] [1.696,3.042] | |
| 5 | [0,1.742] [2.22,4.043] | |
| 6 | [0,0.891] [1.27,3.428] | |
| 7 | [0,1.464] [1.914,3.3] | Trailing silence 3.300–3.555. |
| 8 | [0,1.96] [2.321,3.231] | |
| 9 | [0,0.609] [1.154,3.824] [4.344,6.071] | |
| 10 | [0,0.585] [0.812,3.329] | |
| 11 | [0,1.681] [2.291,2.946] [3.493,4.5] | A 0.19 s dip between "by" and "bunnies" is merged into the last segment. |

Every beat's segment count equals its caption phrase count.

## Scenes (beat-local frames)

1. **Hook** (164 f): navy and paper sunburst. The kit `TitleCard` ("NAPOLEON WAS ATTACKED BY..." / "RABBITS", y 250) slams in on the slam sfx (f2) with a jolt.
   - Below it, Napoleon stands in solid outline-ink silhouette (handInCoat, 1.95) against a big mustard and halftone poster sun, on a grassy rise.
   - One paper rabbit (1.2) sits at his boot, ears twitching. On "By rabbits." (f128) it hops in against the boot and turns smug.
2. **Treaty** (142 f): summer meadow with a poster sun and treeline. Stamp "1807 · FRANCE" on f12.
   - Napoleon (1.9, sign pose, smug, facing left) signs the `TreatyScroll` (1.12) propped on a brick-clothed campaign table. The signature flourish writes over f14–56.
   - On "and wanted to celebrate…" (f69) he turns right into the point pose (proud) with a swoosh. A khaki rabbit pops out of a grass tuft in the meadow he's pointing at.
3. **Berthier** (192 f): Berthier (2.0, tick pose) works his clipboard, and the ticks fill 0→5 across the beat.
   - A six-crate pyramid (0.72, ears poking through every lid) drops in crate by crate.
   - Name tag "BERTHIER / CHIEF OF STAFF" pops on "Berthier," (f39).
   - On "Some say three thousand…" (f97), four rows of far crates (43 crates) drop in back to the horizon, and "~3,000?" stamps (inked brick, plate) on f108.
4. **Cages** (113 f): Napoleon front left (1.5, handInCoat, proud).
   - A line of six hunters (0.85) stands behind with **muskets shouldered the whole time**. On "The hunters got ready." (f51) they snap to attention, a hop rippling down the line.
   - Three foreground crates (0.78) drop their doors open one after another from the cages sfx (f3), with a paper rabbit peeking out of each.
   - Music notes rise on the fanfare (f18).
5. **Charge** (128 f): Napoleon foreground left (1.5, handInCoat).
   - **"didn't run away"** (f0–44): 70 rabbits trickle out of five open crates and sit around them, ears twitching.
   - **"They ran straight at Napoleon."** (f67): the loiterers charge at him and the camera. A fresh stream of 110 keeps pouring from the crates, growing from 0.26 to about 1.05 scale and running out of the bottom of the frame. Rabbits pass behind or in front of him by depth.
   - His face drops proud → shocked (f75) with a small jolt and tremble. He keeps the pose.
6. **Climb** (109 f): close-up. Napoleon is at 2.45 (handInCoat, shocked, sweat drops), frozen mid-pose and trembling, in front of a pale mustard sunburst.
   - Two `RabbitSwarm`s flow past behind him (90 + 26), and a near swarm (22, 1.15) flows in front.
   - Big boot-hoppers (1.05) bound over his boots every 13–14 frames.
   - From "up his legs" (f38), four climbers (1.0, climb pose) work their way up his boots and greatcoat.
   - At f68 a paper rabbit leaps from his shoulder onto the bicorne and sits smugly.

Content rules:
- No rabbit is touched, falls or is hurt. Rabbits only hop, run, sit or climb.
- No weapon is ever levelled.
- Napoleon is never shrunk or played for height: his scale is 1.5–2.45 in every shot.
- Expression close-ups are at ≥1.3, well over the 0.7 floor.
- Palette is ink only.

## Verification

- `npx tsc --noEmit`: clean.
- `npm run stills:ep06` (sandbox off): all 11 beats plus the end card render. Beats 7–11 are placeholders.
- I viewed every beat 1–6 still plus these extra frames, all saved as `docs/screenshots/ep06-beatNN[-fF].png`:
  - 1:20 and 1:150
  - 2:40 (signing) and 2:120 (pointing, rabbit)
  - 3:50 (name tag) and 3:170 (far crates, stamp)
  - 4:12 and 4:30 (doors dropping) and 4:90
  - 5:20 and 5:40 (loitering), 5:95 and 5:110 (charge)
  - 6:20, 6:73 (hat leap) and 6:90
- I iterated over 3 rounds:
  1. All scenes sat too low, leaving empty skies and action under the caption and Shorts UI. I raised every ground to about y 1300 and horizons to 560–800, and enlarged the figures.
  2. Beat 2: Napoleon pointed into the scroll. I moved the table left of him: he signs facing left, then turns right to point at the meadow rabbit.
  3. Beat 4: the crates were hidden behind the hunters and Napoleon. Crates now sit in the foreground with the hunters behind them. The hunters no longer start with upright "ready" muskets: they stay shouldered and snap to attention. I added a sun to fill the sky.
  4. Beat 6: the kit `hatRabbit` rendered as a black blob at close-up scale (see concern 1). The hat rabbit is now drawn separately at the computed seat point. I also enlarged the climbers.
- **Safe area:** all type is at y ≥ 170, ≤ 1470 and x < 950:
  - TitleCard: ribbon top at about 170, big word x 70–950 (kit geometry).
  - Stamps: 1807 · FRANCE spans x 182–768 at y 300. ~3,000? spans about x 350–935 at y 330.
  - Name tag: x 134–466, y about 500–620.
  - Only decorative art enters the guide zones.
- **Regression:** I copied the originals to the scratchpad first, then ran `node scripts/render_beat_stills.mjs epNN --only 1` for Ep01–05:

  | Still | Reference | Re-render |
  |---|---|---|
  | ep01-beat01 | 09e32b12… | same |
  | ep02-beat01 | 0dee9de8… | same |
  | ep03-beat01 | b4c6d986… | same |
  | ep04-beat01 | 2bbc1973… | **33928d44… on both renders** |
  | ep05-beat01 | 1b9f2a92… | same |

  The Ep04 difference is antialiasing only:
  - Max channel delta is 7/255.
  - Only a few one-pixel slivers differ, on diagonal lines at the far right frame edge (x ≈ 1020–1050).
  - None of my changes reach Ep04: I modified no kit or ep04 files. `src/kit/figures/MolassesWave.tsx` (used by Ep04 beat 1) was last modified at 16:27 by Ep07 Task 1 (an additive `WAVE_KEYFRAMES` export).
  - I restored the original reference PNG, so `docs/screenshots/ep04-beat01.png` is unchanged.
- No PNGs in the project root.

## Concerns

1. **Kit bug: hatRabbit at close-up scale.** `Napoleon`'s `hatRabbit` nests a `Rabbit` inside the scaled head through `ParentScale`. `strokeFor(screen, local)` divides by the rabbit's local scale only, not by the parent transform, so outlines come out about parentScale times too thick. That is invisible at 0.78 (the cast sheet) and a solid black blob at 2.7.
   - Beat 6 works around it with a separate `Rabbit` at the computed seat. `HAT_SEAT = [-21, -336]` is Napoleon-local for handInCoat, with scale `0.7 × 1.12 × NS` and a -6° tilt.
   - **Beat 11 (Task 4) should do the same, or keep Napoleon at ≤ ~1.0 when using `hatRabbit`.** The `RabbitCrate` peeking rabbit has the same nesting, but it is harmless at crate scales ≤ 0.8.
2. **Ep04 beat01 md5 differs** (AA-level, details above). It is not caused by this task, but the controller may want to re-baseline or check it against the Ep07 kit edit.
3. **Hop level:** the brief says hop at about 0.5, and the controller notes say about 0.35. I used **0.35**, a single constant in `AMBIENT_VOLUME`.
4. **Beat 3 sky:** the upper sky (y 154–470) is plain until the "~3,000?" stamp lands at f108.
5. **Render cost:** beat 5 draws up to about 180 rabbits per frame, and beat 6 about 140 plus figures. Stills render fine, but the full render of beats 5–6 will be slower than other beats.
