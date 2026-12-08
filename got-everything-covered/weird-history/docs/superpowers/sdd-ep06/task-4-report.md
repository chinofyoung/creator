# Task 4 report: Ep06 scenes 7–11

**Status:** DONE_WITH_CONCERNS. The concerns are minor and listed at the end.

Scope notes:
- I edited only `src/episodes/ep06/`. No kit, Root, package.json, `episodes/` or `public/` changes.
- No git, no worktrees, no subagents.

## Files

Created in `src/episodes/ep06/scenes/`:
- `Beat07Whips.tsx` (86 lines)
- `Beat08Carriage.tsx` (172)
- `Beat09Tame.tsx` (148)
- `Beat10Memoirs.tsx` (104)
- `Beat11Defeated.tsx` (142)
- `parts/HatSeat.ts` (44): the shared hat-rabbit helper (follow-up b).
  - `hatSeat(pose)` gives the Napoleon-local seat. It mirrors the kit's hatRabbit transform chain, using the pose lean and head tilt copied from the kit's private POSES table:
    - handInCoat → `[-21, -336]`
    - victory → `[-30, -335]`
  - `hatTilt(pose)` gives the tilt: handInCoat -6°, victory -11°.
  - `HAT_RABBIT_K = 0.7 × 1.12`; multiply it by Napoleon's scale.
- `parts/Flashback.tsx` (125): `FlashCard` (a clipped vintage card with a sepia wash), `CardTab`, `ThoughtBubble`, `Carrot` and `Coin`.

Modified:
- `Ep06.tsx`:
  - Beats 7–11 are swapped in, and the placeholder import is removed.
  - Follow-up (a): `EXTRA_SFX` adds `ep06/sfx/hop.wav` at beat 6 start (frame 739). It goes through the existing `SfxClip`, so it plays at the ambient 0.35, capped at the end of beat 6 with the 10-frame fade.
  - This is the only audio change.
- `scenes/Beat06Climb.tsx`: now uses `hatSeat("handInCoat")`, `HAT_RABBIT_K * NS` and `hatTilt("handInCoat")` in place of the local constants. The render is byte-identical (see Verification).

Deleted:
- `scenes/parts/Placeholder.tsx`: it was no longer referenced.

No scene imports another scene, and all files are under 175 lines.

## Scenes (beat-local frames)

7. **Whips** (125 f):
   - Two carriage teams face right with the coachmen on their box seats:
     - Front: scale 1.5, horse at the pole tip.
     - Back: 0.55, by the treeline.
   - Both crack whips high in the open sky on a 24-frame cycle. The front crack burst lands on the whip sfx (f3), and the back one cracks half a cycle later. The lash never comes near a rabbit.
   - The rabbit tide flows left as three wrapping `RabbitSwarm` layers (60 + 50 behind the front team, 36 in front of its wheels).
   - On "The rabbits kept coming." (f57) two non-wrapping waves (28 + 18) pour in from off the right edge and the tide speeds up. The speed-up is integrated, so there is no position jump.
   - That is about 190 rabbits in all, kept above the caption band.
8. **Carriage** (118 f):
   - Carriage at scale 1.6, facing right, with its door open.
   - Napoleon (1.5, run, shocked) dashes in from the left with speed lines, chased by 64 "pressers". He leaps at the doorway at f46–54 and vanishes in an opaque dust puff at f54. From then on the window shows him (`passenger`).
   - The door swings shut over f60–69 with an ease-in slam on the carriage sfx (f69): a camera jolt plus slam lines.
   - The pressers run in and press around the wheels; back-row rabbits next to a wheel use the climb pose, paws on the rim.
   - Stowaways hop up (f60, 66, 72): two onto the step and one onto the roof rail.
   - From f81 the coachman cracks his whip in the air and the carriage accelerates off right. Wheels roll at the matched rate, the horse gallops and dust trails the wheels. The stowaways ride along, and the pressers hop off after it.
   - A far swarm of 70 crosses the meadow.
   - A poster sun fills the sky.
9. **Tame** (189 f): navy backdrop with a slow navy2 sunburst.
   - **Card 1** ("FLASHBACK" tab) drops in on "The problem?".
     - The farmer (2.0, carrying) stands opposite Berthier (2.0, facing left, ticking).
     - On "Berthier had bought…" (f35) three coins arc from Berthier to the farmer.
     - The crate then changes hands (f71–87) with a swinging "TAME" tag. It sets down, opens on the peeking paper rabbit, and a fluffy paper rabbit hops out and sits (f105–117).
   - **Card 2** slides in over card 1 on the ding (f132, "They thought Napoleon had food").
     - Napoleon (2.0, hand in coat, shocked) faces a ring of five hopeful rabbits (1.0–1.7) bobbing on the spot.
     - A thought bubble pops above the nearest rabbit with a carrot in it.
10. **Memoirs** (106 f): top-down lamplit desk with spectacles and an ink pot with a quill.
    - The kit `MemoirBook` (2.0) whooshes in on the whoosh (f3), cover reading "MEMOIRS · GEN. THIÉBAULT".
    - On "that's how one general told it…" (f24) a name tag pops ("THIÉBAULT / ONE GENERAL'S MEMOIRS"). The book then falls open over f28–54 onto the rabbit-sketch page.
    - The camera pushes in on the sketch to the end.
11. **Defeated** (178 f): navy and paper sunburst, big mustard poster sun, and a brick ribbon banner "EUROPE'S GREATEST GENERAL" (Anton).
    - Napoleon (2.0, **victory** pose) stands on a stone plinth, proud.
    - On "Defeated…" (f69) his face falls to glum and 13 rabbits (1.0–1.25) gather: four hop onto the plinth top by his boots, nine hop in onto the grass.
    - On "by bunnies." (f105) a paper rabbit bounds from the plinth onto the bicorne and sits smugly.
      - It is drawn as a separate `Rabbit` at `hatSeat("victory")`, scale `HAT_RABBIT_K × 2.0`, tilted -11°.
      - Its outlines are clean (I checked a close crop). The kit `hatRabbit` is not used.
    - "DEFEATED" (`InkedStamp`, brick, plate) lands on the stamp sfx (f135), with a jolt and a small wobble on the wah-wah. He holds the pose.

Content rules:
- No rabbit is touched or hurt. Rabbits only hop, run, sit, climb wheels and ride.
- Whips crack only in the sky.
- The carriage always faces right.
- Napoleon is never shrunk: he is 1.5–2.0, and expression shots are well over 0.7.
- He stays dignified-comic (run, glum, held pose).
- Palette is ink only.

## Verification

- `npx tsc --noEmit`: clean, including Ep07 at the time of the final run.
- **Stills:** `node scripts/render_beat_stills.mjs ep06 --at …` (sandbox off) rendered every beat plus the end card and these extras, all in `docs/screenshots/ep06-beatNN[-fF].png`:
  - 7:6, 7:100
  - 8:30, 8:52, 8:56, 8:66, 8:80, 8:100
  - 9:10, 9:60, 9:110, 9:136, 9:170
  - 10:8, 10:40, 10:100
  - 11:40, 11:112, 11:150
- During iteration, `Root.tsx` briefly failed to bundle because Ep07 was mid-build in another session. While that lasted I rendered through a scratchpad-only entry that registers just Ep06. The final stills come from the real script.
- **Iterations:**
  1. Beat 7: the tide was thin and partly under the captions. I raised the ground to 1250, made the layers denser and bigger, split the wave around the front team so depth is correct, dropped the near tide (it sat under the caption band) and moved the back team off the right edge.
  2. Beat 8: the framing was too small and the sky empty. I scaled the carriage to 1.6, raised the ground and added a poster sun. The fading grey dust puff became an opaque 6-frame puff.
  3. Beat 9: the figures were too small in the cards. I took them from 1.55 to 2.0 and the rabbits to 1.0–1.7, and re-aimed the bubble trail at the thinker's head.
  4. Beat 11: I lowered Napoleon to 2.0 and the plinth to 1160 so the crowd sits above the captions. I raised the banner (y 210) so the hat rabbit's ears clear it, and enlarged the crowd.
- **Beat 6 after the HAT_SEAT refactor:** md5 `d76b7e82…` is identical to the reference `docs/screenshots/ep06-beat06.png` on the first render.
- **Safe area:** all type is at y ≥ ~170, ≤ 1470 and x < 950:
  - Banner text: x 125–885, top about 180.
  - FLASHBACK tab: x 110–394, y 300–370.
  - TAME tag: inside the card.
  - Memoir name tag: x 100–560, y about 270–390.
  - Book cover title: centred at x 540.
  - DEFEATED stamp: plate extent about x 100–920 after rotation, centre y 960.
- **Regression**, for Ep01–05 beat01: I backed up the originals, re-rendered into `docs/screenshots/`, copied the new renders to the scratchpad and restored the originals:

  | Still | Result |
  |---|---|
  | ep02, ep04, ep05 | Identical on the first render (Ep04 matched `2bbc1973…` this time) |
  | ep01 | The first render differed. The re-render was identical (`09e32b12…`), so that was a flake |
  | ep03 | Differs on both renders (`909120ed…` against `b4c6d986…`); details below |

  The ep03 difference:
  - Max delta is 1/255 luma (average 0.00014).
  - Only single-pixel AA slivers on the diagonal mountain edges near y 700–850.
  - It is the same class as the accepted Ep04 diff. I touched nothing Ep03 uses. Several kit files were modified today by other sessions (e.g. `Georgian.tsx` and `porter.tsx` at 16:3x for Ep07).

  The reference PNGs in `docs/screenshots/` are unchanged.
- No PNGs in the project root. I removed four stale iteration stills.

## Concerns

1. **Ep03 beat01 md5 drift:** AA-only, max 1/255, reproducible, and not from this task (details above). The controller may want to re-baseline it or check it against the concurrent Ep07 kit edits.
2. **HatSeat duplicates kit pose angles:** the kit's `POSES` (lean and headTilt) is not exported, so `parts/HatSeat.ts` copies the values for handInCoat and victory. If those kit poses change, the helper must follow. That is noted in the file.
3. **Beat 8 cut:** Napoleon's entry into the carriage is a dust-puff cut rather than a true "inside the doorway" occlusion. The kit `Carriage` is one component, so he can't be layered between the interior and the door.
4. **Render cost:** beat 7 draws about 190 lite rabbits plus two teams, and beat 8 about 140 rabbits. Stills are fine, but the full render will be slowish there, like beats 5–6.
5. **Below-caption area:** in beats 7 and 8 the band below y 1500 is plain grass. It sits under the Shorts UI, the same choice as Task 3.
