# Ep 3 render report: "Why Does Ice Cream Give You Brain Freeze?"

Status: DONE_WITH_CONCERNS (minor; see the end)

Output: `out/ep03-brain-freeze.mp4`. It is 1080x1920 at 30 fps, H.264 + AAC 48 kHz stereo, 1702 frames, 56.75 s, which matches the timeline. Final mix: **-16.9 LUFS integrated, true peak -1.6 dBTP** (MASTER_VOLUME stays 0.96).

## Files

### Composition
- `src/Root.tsx` registers `Ep03BrainFreeze` (1080x1920, 30 fps, `durationInFrames = timeline.totalFrames` = 1702). Additive only.

### Episode code (`src/episodes/ep03/`)
- `timing.ts`: Ep 2's timing module pointed at `episodes/ep03-brain-freeze/timeline.json`. Beat 13 (`MUFFLED_BEAT`) is pulled out of the normal captions into `muffledChunks`.
- `voiced.json`: per-frame voiced mask, from `episodes/ep03-brain-freeze/scripts/build_voiced.py`.
- `stage.ts`: staging as pure functions of the frame (truck arrival, Jess, Max, Fern), Ep 2's `armIK`, and the cue frames (`AAAH_AT`, `SQUEAK_AT`, `WHOOSH_AT`).
- `shots.ts`: camera plan in the 1440-wide park.
- `ParkScene.tsx`: world layer (park, truck, wagon + Fern, Jess, Max with the milkshake).
- `MouthCutaway.tsx`: beats 7-8 ("why") and beat 12 ("fix") cutaways with an iris-in, title pill, a label pill with a leader line, comic bursts, and Fern narrating from a picture-in-picture (as in Ep 2).
- `Inserts.tsx`: `HookTitle` and `MuffledCaption`.
- `Ep03BrainFreeze.tsx`: assembly, mouths (Ep 2's MOUTH_OPTS), camera shake, audio.

### Reusable additions
- `src/sets/Park.tsx` (new): `ParkBack`, `BlazingSun` (rotating rays, glow, sweaty face), `HeatShimmer` (rising wavy lines), `PARK` constants. Hot sky, hills, trees, winding path, mown grass, bushes, tufts and flowers.
- `src/props/IceCreamTruck.tsx` (new): generic truck, no brands ("ICE CREAM" sign only). Has `driven` (wheel spin), `bounce`, `awning` (flips open), `notes` (music notes from the roof speaker), and a `counter` slot on the serving ledge. Giant soft-serve on the roof.
- `src/props/Wagon.tsx` (new): `WagonBack` (far panel, bed, folded blanket) and `WagonFront` (near panel, wheels, pull handle), so a rider sits between them.
- `src/props/Milkshake.tsx` (new): `MilkshakeGlyph` with `level`, `strawTip` (bendy straw aimed at a point, e.g. the mouth), `sucking` and `s`.
- `src/props/MouthCrossSection.tsx` (new): friendly cut-away profile head with palate, blood vessel, tongue, teeth, a little brain with a face, and a nerve. Parameters: `cold`, `vessel` (width), `vesselArrows`, `nerve`, `pain`, `confused` ("?"), `tongueUp`, `warm`. Exports anchors `XS`.
- Rig, all optional and backward compatible:
  - `poses.ts`: new expressions `pain` (eyes squeezed "> <", pinched brows, clenched-teeth grimace, sweat) and `relieved` (soft closed eyes, "tongue pressed up" mouth).
  - `Character.tsx`: new mouth kinds `grimace` and `tongueUp` (both part slightly while talking); a `squeeze` eye flag; new props `frost` 0..1 (snow patches on the hair, icicles along the brow, ice crystals orbiting the head) and `frostMelt` 0..1 (patches and icicles shrink, crystals fall and fade, drips slide off). Existing expressions and defaults are unchanged.

### Tools
- `episodes/ep03-brain-freeze/scripts/build_voiced.py` and `render_stills.mjs` (Ep 2's, `COMP=Ep03BrainFreeze`).

## Verification
1. `npx tsc --noEmit` passes.
2. Mid-beat stills `docs/screenshots/ep03/beat-01.png` … `beat-14.png` (beat 4 is taken just after "AAAH", beat 7 at the squeeze). I looked at all of them, plus extra frames at the truck arrival, the shake on the counter, the vessel widening and the tongue-up. Fixes after looking:
   - Fern's face is on her pot and was hidden by the wagon's side panel. She now sits up on a folded blanket in the bed and is larger (0.8).
   - The wide shot hid the wagon and most of the truck. I re-laid out the scene and the hook now opens on the truck pulling in, then pans left to reveal Fern.
   - Max's "point" on "Watch me" went across Jess's face. It is now a finger raised up. His "see?" shrug reached onto Jess's shoulder. It is now a proud hand on his chest.
   - The cup covered his chin while slurping. It is smaller (0.85) and held lower, so the straw is clearly in his mouth.
   - The frost first read as a glass helmet. It is now snow patches and icicles. The patches went grey while fading, so they now shrink instead.
   - In beats 5-12 Max's hand-on-head touched Jess's head in her shots. He now stands a step back toward the truck in those beats. A try with him turned to the truck put the cup in her face, so I reverted it.
   - In beat 14, Max's wave and Jess's point crossed. Jess now turns out and points up-left, and Max stands relaxed.
   - The cutaway head was too small and the "?" collided with the title. I enlarged the head, moved the "?" top-left, made the blood vessel thicker, drew the squeeze/widen arrows white so they show on the dark mouth, moved the bursts in from the edge, and shortened the forehead label so it isn't clipped.
3. Render: ffprobe gives h264 1080x1920, 1702 frames, 56.747 s, with AAC stereo present. ebur128 gives -16.9 LUFS integrated and -1.6 dBTP true peak.
4. Transition frames, extracted from the mp4 2 frames into each cut: `trans-245.png` (slurp), `trans-740.png` (cutaway iris-in), `trans-1346.png` (fix cutaway iris-in), `trans-1527.png` (beat 13) and `trans-1659.png` (end card wipe). None are blank or glitched.

## Deviations from SCRIPT.md / notes, and why
- **SFX timing:** in beat 7 the squeak moves to "squeeze" (frame 895, not 854) and the whoosh to "open" (frame 946, not 919). This syncs them with the vessel squeezing and then widening, as the audio report allows. All other SFX are at their timeline atSec, at timeline `volume` × MASTER_VOLUME.
- **Beat 1 hook:**
  - The hook title is "Why does ice cream give you BRAIN FREEZE?", with the last words frosty and shivering.
  - A "SIZZLE!" burst plays on the sizzle.
  - Music notes come off the truck speaker, and there is a camera bump when the truck brakes.
  - Jess waves and Max hops.
  - Fern dozes in the wagon (Zzz) until Jess asks her. That way "Fern yawns" in beat 6 reads.
  - A small milkshake pops up on the serving counter. At the cut to beat 2, it is in Max's hand.
- **Beat 2:** Jess's arms are crossed and she goes from confused to smug (skeptical). Max's sunglasses are down.
- **Beat 3:** Max raises the cup so the striped straw is in his mouth. The straw fills pink, and the level drops from 92% to 6% over the beat. A "SLUUURP!" burst plays. Jess watches in shock.
- **Beat 4:**
  - "See? Totally fine": hand on chest, sunglasses still down.
  - On "AAAH!":
    - His sunglasses flip up and his face changes to `pain` ("> <" eyes, clenched teeth).
    - His front hand goes to the side of his head/brow. The rig can't reach the forehead, as the notes say.
    - Frost grows over about 0.8 s, with crystals orbiting and a shiver.
    - The camera punches in with a shake, and a "BRAIN FREEZE!" burst plays.
  - The empty cup hangs at his side.
- **Beat 5:** Jess turns and points at the wagon. Fern wakes on "Fern,".
- **Beat 6:** Fern's big yawn runs over "Mmm...", and she shrugs on "Unfortunately". Jess laughs.
- **Beats 7-8 cutaway:**
  - **Beat 7:**
    - Title "INSIDE YOUR MOUTH".
    - On "cold", an icy scoop presses on the roof of the mouth with frost glow and snowflakes ("BRRR!").
    - The label goes "ROOF OF MOUTH", then "BLOOD VESSEL".
    - The vessel squeezes thin with inward arrows ("SQUEEZE!"), then springs wide with outward arrows ("WHOOSH!").
  - **Beat 8:**
    - Title "A PAIN MIX-UP!".
    - The nerve lights up from the palate to the forehead, with travelling sparks (label "NERVE").
    - The little brain turns confused and a "?" pops up.
    - A pain burst appears at the forehead on "pain", with the label "FOREHEAD?!".
- **Beat 12 cutaway:**
  - Title "HOW TO STOP IT".
  - The tongue presses up to the roof (label "TONGUE UP").
  - On "warm", a warm glow, heat waves and leftover frost melting (label "WARMS IT UP!").
  - A "SLOW DOWN!" burst on "slow down".
- **Beat 13:**
  - Max uses the `relieved` face with a tongue-pressed-up mouth that moves with his VO.
  - His hand comes down, the shiver stops, and the frost melts off with drips.
  - The caption uses a "MAX (MUFFLED)" bubble, reusing Ep 2's phone-caption approach.
- **Beat 14:** Jess points up-left, not at the camera, because the rig can't point at the camera. The end card lands 3 frames before the ding (frame 1657).
- **Beats 9 and 11:** in Jess's shots, frozen Max shows at the right edge to keep continuity.

## Concerns
1. Word timings are estimates, as in Eps 1-2. "AAAH" is estimated at frame 400, and the freeze cue follows it.
2. Audio was not judged by ear. Only loudness, true peak and timing were measured.
3. The milkshake is deliberately giant. In Max's close-ups it fills the lower right of the frame and sometimes sits behind the caption block. It never covers his face.
4. Max "steps back" 95 px between beat 4 and beat 5 (hidden by the cut) and is back in place for beats 13-14.
5. In the beat 12 diagram the tongue-up motion is small. The warm glow and the label carry the idea.
6. Hair puffs, Max's arm and the truck sometimes extend into the right 140 px UI strip. Captions and key action stay clear of it.
