# Ep10 Task 3 report: composition and scenes 1–6

**Status:** DONE_WITH_CONCERNS (minor; listed at the end).

No kit files were touched, and nothing in `src/episodes/ep09/`, `episodes/` or `public/` changed. No git, no worktrees, no subagents.

## Files

Created in `src/episodes/ep10/`. Every file is under 200 lines, and no scene imports another scene.

| File | Lines | What |
|---|---|---|
| `Ep10.tsx` | 115 | The Ep09 pattern: scenes, VO, absolute SFX, a capped-overrun `SfxClip`, end card, captions, guides |
| `timeline.ts` | 139 | Ep09 helpers (`beat`, `voEndFrame`, `sfxLocal`, `voLocal`, `segLocal`, `segEndLocal`, `ramp`, `smooth`) plus Ep10's `VO_SEGMENTS` |
| `scenes/Beat01Hook.tsx` | 66 | |
| `scenes/Beat02Sewage.tsx` | 78 | |
| `scenes/Beat03Heat.tsx` | 56 | |
| `scenes/Beat04Stink.tsx` | 49 | |
| `scenes/Beat05Parliament.tsx` | 95 | |
| `scenes/Beat06Curtains.tsx` | 92 | |
| `scenes/parts/Stink.tsx` | 165 | `StinkTrio`, `HookTitle`, `StinkCard`, `CoughPuffs` |
| `scenes/parts/London.tsx` | 199 | `PaperSky`, `Terrace`, `DrainPipe`, `Embankment`, `GlaringSun`, `HeatShimmer`, `Ladder`, `GothicWindow` |
| `scenes/parts/Placeholder.tsx` | 23 | The Ep03/04 `placeholderBeat(n)`, used for beats 7–11 |

Notes on the parts:
- **`StinkTrio`:** three ribbons on staggered phases with a small sway. It takes `grow`, `rotate` (about the base) and `speed`. Scale is ≥ 0.8 everywhere, per the Task 1 rule.
- **`HookTitle`:** the kit TitleCard look on two lines, with "THE GREAT" at 170 px and "STINK" at 300 px. That way 15 letters are not crushed into the kit's single 880 px line.

Modified:
- `src/Root.tsx`: imports `Ep10` and `ep10Timeline`, and adds `<Composition id="Ep10" …>` (1710 frames, 30 fps, 1080x1920) after Ep09.
- `package.json`: adds `"stills:ep10"` after stills:ep09, and `"render:ep09": "remotion render src/index.ts Ep09 out/ep09-hiroo-onoda.mp4 --codec=h264"` after render:ep08. The JSON is validated.

Cross-episode `parts/` reuse follows existing precedent:
- From Ep01 `Backdrop`: `enter`, `jolt`, `Layer`, `PushIn`, `SkyDefs`, `raysDeg`, `Sun`.
- From Ep05: `InkedStamp`.
- Nothing is imported from Ep08 or Ep09.

## Audio (Ep10.tsx)

- `SFX_VOLUME = 0.6`. `AMBIENT_VOLUME = {}` is kept as an empty map, since Ep10 has no beds. A per-entry `volume` wins (`s.volume ?? …`); no entry has one today.
- `CAPPED = ["pour", "bubble", "cough"]`. Each is cut at its beat end with a 10-frame fade:

  | Clip | Length (ffprobe) | Plays | Beat ends | Overrun capped |
  |---|---|---|---|---|
  | pour | 2.0 s | 250 → 310 | 303 | +7 f |
  | bubble | 2.48 s | 408 → 482 | 447 | +35 f |
  | cough | 2.0 s | 657 → 717 | 694 | +23 f |

- Every other clip ends inside its beat:
  - slam → 32
  - stamp 0.6 s: 175 → 193, 497 → 515, 808 → 826, 1215 → 1233
  - drip → 747
  - gavel → 1236
  - dig → 1413
  - pop → 1564
  - ding → 1656
- Ep09's looped-bed branch was removed because there are no beds.
- Beats 7 and 8 have no SFX.
- An audio-only WAV of frames 240–730, covering all three capped seams, rendered cleanly to `/private/tmp/claude-501/s/575397903227/scratchpad/ep10t3/seam.wav`. I did not listen to it.

## VO_SEGMENTS

Measured with `silencedetect=noise=-35dB:d=0.18`, plus a `d=0.08` pass that found no trailing silence, so every last segment ends at the clip's end. Segment counts equal the caption phrase counts. Three merges are documented in `timeline.ts`:
- **Beat 4** is one phrase. The 0.88–1.115 s pause before "the Great Stink" is merged.
- **Beat 7** has no inner pause.
- **Beat 10** is one phrase. The 1.759–1.947 s breath after "Bazalgette" is merged.

## Scenes (beat-local frames)

Ground and feet sit at y ≤ 1330, above the caption plate.

1. **Hook** (163 f): a turning mustard sunburst behind everything.
   - The `HookTitle` slams in on the slam (f2): ribbon "LONDON, 1858", then "THE GREAT" at f8 and "STINK" at f13, with a jolt.
   - Below, the 1858 `VictorianSkyline` sits on a khaki street. Three rooftop stink trios grow from f18–64.
   - `Gentleman1858` (pinch, 1.6×) springs in from the right.
   - On "London smelled so bad" (f60) a trio rises beside him, leaning into his nose, and he shudders.
   - On "it changed history" (f118) the rooftop trios surge 25% bigger.
2. **Sewage** (140 f): a cut-away street.
   - The stamp tag "1858 · LONDON" (brick, plated) lands at f12.
   - A terrace of 5 houses sits at street y 700, above khaki earth. Five brick `DrainPipe`s run down out of the cellars to two kit `SewerOutflow`s in a brick `Embankment`. The Thames surface is at 1210.
   - On "sewage had been flowing" (f30) the pipe bores fill and the outfalls trickle (flow 0.3).
   - On the pour SFX (f87) they gush (flow 1) and the river goes navy → murky (murk 0.3 → 1).
   - A boot (1.15×) and then a bottle (1.1×) drift in from the right and bob past.
3. **Heat** (144 f):
   - A big `GlaringSun` (brick and mustard poster sun with angry brows, squint and smug grin, pulsing heat rays) drops in.
   - The kit `Thermometer` climbs 0.3 → 1.02 and flares. The sky warms and heat shimmer rises.
   - Two stink trios come off the murky Thames.
   - On "And the river started to cook" (f86) bubbling ramps to full by the bubble SFX (f105), and the trios thicken (scale +0.3, length up to double, faster waves).
   - The gentleman on the left embankment switches from pinch to reel (hankie, hat flying) on the bubble.
4. **Great Stink** (77 f): a stone `Bridge` (1300 wide) over the bubbling murk, in front of the skyline and a mustard sunburst.
   - On the deck: a reeling gentleman, a pinching gentleman and a coughing MP (all 1.3×). Two tall trios climb between them.
   - On "Stink" (stamp f50) the `StinkCard` thumps on (brick plate, paper "THE GREAT" and mustard "STINK", 1.35 → 1) with a jolt.
   - At the same moment the second gentleman turns to reel and the MP switches to fanning.
5. **Parliament** (170 f):
   - **Exterior** (f0–99): kit `Westminster` (1.0×, x 470) on the murky, bubbling Thames under a poster sun, with two stink trios rising up the facade. From f60 the camera pushes in 1.35× on the lit windows.
   - **Cut** at f100, just before "Lawmakers" (f104), with a 4-frame paper flash.
   - **Interior:** the kit `Chamber` (full width) with three MPs (1.3×): cough v0, fan v1, cough v2.
   - Stink comes in two ways: trios curl sideways in through the two outer windows, and two trios seep up off the floor between the MPs.
   - On the cough SFX (f133) the two coughers hop and give off big `CoughPuffs`, and the camera jolts.
6. **Curtains** (154 f): a dark oak-panelled (navy2) Commons wall with a tall `GothicWindow`.
   - Two `Worker`s (hang, 1.05×, puffed cheeks) on stepladders hold the rod. Their `WORKER_GRIP` lands exactly on the rod line.
   - The wet kit `Curtain` (1.6×) unrolls down from the rod with a slap on the drip SFX (f8), then drips steadily.
   - Stink trios are clipped out of the curtain's box, so they seem to slip out from behind both edges from f24. They pass in front of the ladders.
   - On "It didn't work" (f108) they surge, and three more trios spill over the rod and around the top corners.
   - On the stamp (f114) a brick "FAILED" `InkedStamp` lands with a jolt, and a coughing MP (1.25×) springs up into frame from below.

## Verification

- **`npx tsc --noEmit`:** clean for Ep10. The only errors are in `src/longform/lf01/chapters/ch1.ts` (missing `../scenes/Ch1*` modules), from the separate longform project, which Root does not import. I ignored them as instructed; this run did not show the Poyais.tsx error.
- **Stills** (sandbox off), all in `docs/screenshots/`:
  - Every beat's mid-frame, `ep10-beat01..11.png` plus `ep10-endcard.png`. Beats 7–11 show the placeholder; the end card is the kit EndCard.
  - Extra frames: `beat01-f20/f30/f140`, `beat02-f100/f135`, `beat03-f125`, `beat04-f52/f56`, `beat05-f50/f120/f140`, `beat06-f60/f116/f125`.
  - I viewed them all in their final state.
- **Iterations:**
  1. Beat 1: the rooftop ribbons were hidden behind the skyline. They now rise from the rooftops in front of it, and the nose trio leans in toward the gentleman.
  2. Beat 2: the debris entered too late to read. The boot and bottle now enter earlier and faster.
  3. Beat 3: the gentleman grew 1.05 → 1.3, and moved in so his flying hat stays in frame.
  4. Beat 4: the top half was empty until the stamp. I added the sunburst sky, taller ribbons and bigger people, raised the card, and removed the impact ticks that cut through "STINK".
  5. Beat 5 exterior: at 1.08× the Victoria Tower was cropped. It is now 1.0× at x 470, under a poster sun. Three tall trios hid the facade, so there are now two.
  6. Beat 5 interior: four crossed window trios read as noodles. There are now two outer window trios plus two floor trios, and the MPs grew 1.15 → 1.3.
  7. Beat 6: the brick curtain vanished against a brick wall, so the wall is now navy2 panelling. The sneaking ribbons were hidden by the ladders, so they are now clip-masked out of the curtain box, longer and wider-angled, with the workers moved out to x 140/810. FAILED went from size 130 to 120 for slam-frame safety.
- **Safe area** (settled geometry):
  - Hook title: ribbon x 70–928, top y ≈ 200. "STINK" is x ≈ 115–875.
  - Beat 2 tag: x ≈ 175–725, y ≈ 225–355. On the slam frame, at 1.6×, x ≈ 10–890.
  - Beat 4 card: text x ≈ 75–885 even at the 1.35× first frame. The plate settles at x 110–850, y ≈ 200–600.
  - Beat 6 FAILED: plate ≈ 200–750 settled; at 1.6×, x ≈ 40–910.
  - No type below y 1498. Only kit captions sit low.
- **Regression** (Ep09 is excluded because another agent is editing it):
  - Method: I backed up the `ep01..08-beat01.png` refs to `/private/tmp/claude-501/s/575397903227/scratchpad/ep10t3/reg/ref`, ran `render_beat_stills.mjs epNN --only 1`, copied the results to `…/reg/new`, and restored the refs. All 8 refs were verified unchanged after the restore.
  - Results:

    | Still | Reference | Re-render |
    |---|---|---|
    | ep01 | 09e32b12 | same |
    | ep02 | 0dee9de8 | same |
    | ep03 | b4c6d986 | 909120ed |
    | ep04 | 2bbc1973 | same |
    | ep05 | 1b9f2a92 | same |
    | ep06 | f572bc59 | 8ee2f5c6 |
    | ep07 | 340443a7 | same |
    | ep08 | 1ea97b4e | same |

  - The two diffs are exactly the hashes the Ep09 Task 3 report recorded: the known, accepted anti-aliasing cases (Ep06 max 2/255 luma). No new differences.
- No PNGs in the project root.

## Concerns

1. **Beat 5 exterior** has stink ribbons but no person pinching a nose in the same shot. That shot lasts about 3.3 s, and the pairing arrives with the coughing MPs right after the cut. The ribbons come off the visibly murky, bubbling river, so they still read as smell.
2. **Beat 5 window trios** are rotated about 100° so they curl sideways into the room. They read as stink entering, but they are the least clean ribbon use in these beats.
3. **Beat 1 nose trio** leans into the gentleman's coat and face rather than curling around his nose (StinkRibbon only rises straight).
4. **Audio not listened to.** The caps were verified only by code, ffprobe and a clean WAV render.
5. **Beat 4 is busy:** four tall ribbons pass in front of the three passers-by. That is deliberate (gross-out energy), but a reviewer may prefer fewer.

## Fix round 1

Response to `task-3-review.md`. I edited only files in `src/episodes/ep10/`: `parts/Stink.tsx` and `Beat01`, `03`, `04` and `05`.

**`StinkTrio` gained two options:**
- `fade` (px) masks the ribbons from transparent at the base to solid `fade` px up. No pointed root or tail ever shows.
- `puffs` adds a low cluster of outlined khaki and mustard puffs at the base, bubbling up and popping, with stink ticks. The ribbons now visibly come off a surface instead of growing out of it.
- The ribbons still thin to a wisp and puff at the tip, as the kit already draws them.

**I1 and I2, Beat 5 exterior** (the tentacle read and the missing person):
- Both trios now start at the water surface (BASE + 22/26, not +70/80), with `fade={90}` and puffs. They are a little shorter (340/380) and sit at x 330/660.
- I added a foreground brick embankment, bottom-left (top y 1290), with a `Gentleman1858` in the pinch pose (1.15×, x 165). The smell is now paired within the shot.
- Westminster moved to x 500 so the gentleman doesn't hide the Victoria Tower's top or flag.
- Checked at f50 and at the mid-frame: the ribbons read as stink wisps rising off the bubbling murk, not tentacles, and Westminster stays recognisable.

**Same no-root fix in Beat 3:** both river trios now have their base at RIVER + 14, with `fade={80}` and puffs.

**Beat 4 (also the minor):** both trios now start at the bridge deck (DECK + 26, between the passers-by), not in the water under the arches. They are shortened to 550/560 from 760/820, with `fade={70}` and puffs.

**Beat 1 (minor):**
- The nose trio is now a floating wisp drawn in front of the gentleman: base faded, origin (540, 1150), rotate 30, length 300. Its tip and puffs end at his pinching hand and nose.
- The rooftop trios also got `fade={90}`, so their bases no longer look like horns.

**Verification:**
- `npx tsc --noEmit` is clean for Ep10. Only the unrelated `src/longform/lf01/chapters/ch1.ts` missing-module errors remain.
- I re-rendered and viewed `ep10-beat01`, `-beat01-f140`, `-beat03`, `-beat03-f125`, `-beat04`, `-beat04-f56`, `-beat05`, `-beat05-f50`.
- No kit, Ep09, Root or package.json changes were made, so the regression stills were not re-run.
