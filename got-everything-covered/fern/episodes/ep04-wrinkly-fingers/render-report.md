# Ep 4 render report: "Why Do Your Fingers Wrinkle in Water?"

Status: DONE_WITH_CONCERNS (minor; see the end)

Output: `out/ep04-wrinkly-fingers.mp4`. It is 1080x1920 at 30 fps, H.264 + AAC 48 kHz stereo, 1666 frames, 55.55 s, which matches the timeline. Final mix: **-16.8 LUFS integrated, true peak -2.1 dBTP** (MASTER_VOLUME stays 0.96).

## Files

### Composition
- `src/Root.tsx` registers `Ep04WrinklyFingers` (1080x1920, 30 fps, `durationInFrames = timeline.totalFrames` = 1666). This change only adds code.

### Episode code (`src/episodes/ep04/`)
- `timing.ts`: Ep 3's timing module pointed at `episodes/ep04-wrinkly-fingers/timeline.json`. No special caption beats.
- `voiced.json`: the per-frame voiced mask, built by `episodes/ep04-wrinkly-fingers/scripts/build_voiced.py`.
- `stage.ts`: staging as pure functions of the frame. It covers:
  - Jess: pool pop-up, the leap out with knees tucked, the towel landing, the drips.
  - The towel's flight from Max.
  - Max lounging with the beach-ball squeeze, squirt and bonk.
  - Fern dozing, then waking.
  - Ep 2/3's `armIK`.
- `shots.ts`: the camera plan in the 1440-wide pool.
- `PoolScene.tsx`: the world layer. It holds:
  - the pool set
  - Jess clipped at the water line while she is in the pool, with ripple rings
  - two splashes
  - the umbrella, the table and Fern
  - the lounger in two layers, with Max between them
  - the flying towel and the flying ball
- `Inserts.tsx`:
  - `HookTitle`: "Why do your fingers WRINKLE in water?", with wavy letters.
  - `HandCloseUp`: beat 2 insert.
  - `ThoughtBubble`: beat 3.
  - `NerveCard`: beat 9.
- `Cutaways.tsx`:
  - `FingertipCutaway`: beats 6-7.
  - `TreadPanel`: beat 11.
  - Both use Ep 3's iris-in, title pill, label with leader line and bursts, with Fern narrating from a picture-in-picture.
- `Ep04WrinklyFingers.tsx`: assembly, mouths (Ep 1-3 MOUTH_OPTS), shakes and audio.

### Reusable additions
- `src/sets/Pool.tsx` (new). It exports:
  - `PoolBack`: sky with a smiling sun, clouds, trees, a picket fence, a "POOL" sign, a lifeguard chair, the tiled far deck, the rippling water with sparkles, 3 bobbing lane ropes, the coping with its blue tile band, and the tiled near deck with wet patches.
  - `PoolLadder` (optional, not used here).
  - `Splash`.
  - `POOL` constants.
- New props:
  - `src/props/PoolUmbrella.tsx`: `Umbrella` (striped, with a fluttering edge) and `SideTable`.
  - `src/props/LoungeChair.tsx`: back and front layers.
  - `src/props/BeachBall.tsx`: options for spin, squash and wet drips.
  - `src/props/WrinklyHand.tsx`: `WrinklyHand` and `WrinklyFinger`, with a `wrinkle` amount for the ridged tips.
  - `src/props/FingertipCrossSection.tsx`: parameters `nerve`, `zap`, `vessel`, `vesselArrows`, `shrink`, `wrinkle` and `water`, plus anchors `FT`.
  - `src/props/TireTread.tsx`: rain, roll and groove spray.
  - `src/props/Swimwear.tsx`: `TowelDrape`, `RingFloat`, `BareFoot` and `WetDrips`.
- Rig additions. All are optional, and the defaults are unchanged.
  - `cast.ts`:
    - TopStyle `rashguard` and LegStyle `swimShorts`.
    - Optional `shortsLength`, `barefoot` and `stripe`.
    - `SWIM_OUTFITS` presets: Jess wears a coral short-sleeve rash guard and swim shorts. Max wears a sky long-sleeve rash guard and board shorts. Both are barefoot.
  - `Character.tsx`: new props:
    - `outfit` (merged over the cast look)
    - `towel` (0..1; flops onto the shoulders) and `towelColors`
    - `ringFloat`
    - `wet` (falling drips)
    - `legOverrides` (hip angle and knee bend; used for Max's legs stretched out on the lounger and Jess's tuck mid-leap). With swim shorts, the feet follow the shin.
  - `poses.ts` and `Character.tsx`: new expressions:
    - `grossed`: pinched brows, squint, and a tongue-out "bleh" mouth.
    - `dizzy`: spiral eyes, a wobbly mouth, and stars orbiting the head.

### Tools
- `episodes/ep04-wrinkly-fingers/scripts/build_voiced.py` and `render_stills.mjs` (`COMP=Ep04WrinklyFingers`).

## Verification
1. `npx tsc --noEmit` passes.
2. Stills are in `docs/screenshots/ep04/`:
   - `beat-01.png` … `beat-14.png`
   - `beat-02-insert.png` (the hand close-up)
   - `beat-12-bonk.png`

   I looked at all of them. Fixes after looking:
   - At the leap apex Jess looked like she was standing on the water. She now tucks her knees.
   - Her hands-up "looking at my fingers" pose covered her mouth. The hands are now lower, at her chest.
   - The yellow towel over the coral and yellow rash guard read as a safety vest. The towel is now white with sky and sun stripes, and the ends are shaped.
   - Max's shots were far too tight and the lounger backrest was hidden behind him. I zoomed out to two-shots, moved the lounger under him, and made the backrest taller.
   - The fingertip diagram was a thin "hot dog". It is now shorter and taller, and a small badge (a hand with the fingertip circled) shows where we are.
   - Beat 4's X was over Jess. The beat now opens on Max with the X and cuts to Fern waking.
   - Fern's close-ups were crowded by Jess. Jess moved right and the Fern shots are tighter.
   - On the beat 9 card, "NERVE DAMAGE" was clipped. The labels are now two lines.
   - The BOING burst covered the ball, so it moved left.
3. Render: ffprobe gives h264 1080x1920, 1666 frames, 55.552 s, with AAC stereo present. ebur128 gives -16.8 LUFS integrated and -2.1 dBTP true peak.
4. Transition frames, taken from the mp4 2 frames into each cut:
   - `trans-92.png`: hand insert iris
   - `trans-199.png`: beat 3
   - `trans-368.png`: Fern cut inside beat 4
   - `trans-481.png`: cutaway iris
   - `trans-920.png`: beat 8
   - `trans-1242.png`: tread panel iris
   - `trans-1623.png`: end card wipe

   None are blank or glitched.

## Deviations from SCRIPT.md / notes, and why
- **SFX timing:** the zap moves onto "tell" in beat 6 (`ZAP_AT`), the moment the nerve spark fires. The other SFX are at their timeline atSec, at timeline `volume` × MASTER_VOLUME.
- **Beat 1:**
  - Jess pops up out of the water with a SPLASH, arms up and laughing.
  - She leaps out onto the deck, and the camera bumps when she lands.
  - Max tosses her a towel from his lounger. It tumbles through the air and flops onto her shoulders, so it is not on her while she is swimming.
  - She drips the whole time and shivers.
  - Fern dozes (Zzz).
  - The hook title is on screen.
- **Beat 2:**
  - It opens on a full-screen hand insert with an iris: a big hand with ridged fingertips, drips, a magnifier ring, and "EW!" and "WRINKLY!".
  - On "look like raisins!" it cuts to Jess's `grossed` face.
- **Beat 3:**
  - Max lounges with his legs stretched along the cushion, the ring float around his waist, sunglasses down and a smug face.
  - He raises one finger on "Easy.", then turns his palm up.
  - A thought bubble shows his wrong idea: a fingertip with a face slurping the pool through a straw and puffing up.
  - Jess listens at the left edge.
- **Beat 4:** the red X stamp and a shake land on Max (shocked, sunglasses drop). At +13 frames it cuts to Fern waking under the umbrella.
- **Beat 5:** Fern yawns over "Mmm...", then raises an explaining frond.
- **Beats 6-7 cutaway:**
  - The title goes "INSIDE YOUR FINGERTIP", then "SHRINK + SCRUNCH!".
  - The labels are, in order: NERVE, BLOOD VESSELS, SHRINKS A BIT, SKIN ON TOP, WRINKLES!.
  - A stopwatch shows "after a while in water".
  - The nerve spark travels along the nerve and zaps the vessel branches ("ZAP!").
  - The vessels narrow, with squeeze arrows ("SQUEEZE!").
  - The fingertip shrinks and the top skin bunches into ridges ("SCRUNCH!").
  - I put the pad side on top, so that "the skin on top" wrinkles where the viewer can see it.
- **Beat 8:** Jess, amazed, looks at her hands again.
- **Beat 9 (no visual in the script):** a small card next to Fern shows two fingertips after a swim. "HEALTHY NERVES → WRINKLY" appears on "People". "NERVE DAMAGE → SMOOTH" appears on "nerve".
- **Beat 11:** "LIKE TIRE TREADS!". Two cards show a wrinkly fingertip in water and a tyre tread rolling in the rain, joined by "=". Water squirts out of the grooves on both, and "GRIP!" pops on "grip".
- **Beat 12:**
  - Max holds the wet beach ball and squeezes it harder during his line; it squashes and drips.
  - About 0.4 s after the line ends, the ball squirts up out of his hands and drops onto his head on the boing, with "BOING!" and a shake.
  - Max goes `dizzy` (spiral eyes, orbiting stars) and the ball bounces away. Jess laughs.
- **Beat 13:** Fern close-up, deadpan.
- **Beat 14:** Jess points up-left, not at the camera, because of the rig's limits. Max is still dizzy and then laughs. The end card lands at frame 1621, 2 frames before the ding.
- **Ladder:** the pool ladder was built (`PoolLadder`) but is hidden in this episode. Jess leaps out over the edge instead, which is more readable and keeps the background clean behind Fern.

## Concerns
1. Word timings are estimates (phrase-to-voiced-run fitting), as in Eps 1-3. The zap and the cutaway cues follow them.
2. Audio was not judged by ear. Only loudness, true peak and timing were measured.
3. Max lounging is a rig cheat: a front-facing body with horizontal legs (`legOverrides`). It reads as "sitting up on a lounger" at the framings used. He never stands in this episode.
4. In the hand close-up the thumb is a simple rotated finger, so it reads slightly stiff.
5. In the wide shots (beats 1, 14), Max's head and puffs sit near or inside the right 140 px UI strip, and Fern is near the left edge. In Fern's close-ups, Jess's shoulder or puff peeks in at the right edge. Captions and key action stay inside the safe zones.
6. The finished video has not been copied to `~/Desktop/Creator/Why Does That Happen/Season 1/` (I left that to the orchestrator, as with Eps 1-3).
