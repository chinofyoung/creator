# Ep 5 render report: "Why Do Cats Knock Things Off Tables?"

Status: DONE_WITH_CONCERNS (minor; see the end)

Output: `out/ep05-cats.mp4`. It is 1080x1920 at 30 fps, H.264 + AAC 48 kHz stereo, 1770 frames, 59.01 s, which matches the timeline. Final mix: **-16.9 LUFS integrated, true peak -2.0 dBTP** (MASTER_VOLUME stays 0.96).

## Files

### Composition
- `src/Root.tsx` registers `Ep05Cats` (1080x1920, 30 fps, `durationInFrames = timeline.totalFrames` = 1770). It also registers `BiscuitSheet` (1920x1080, a model sheet for the new cat). Both changes only add code.

### Episode code (`src/episodes/ep05/`)
- `timing.ts`: Ep 4's timing module pointed at `episodes/ep05-cats/timeline.json`.
- `voiced.json`: the per-frame voiced mask, built by `episodes/ep05-cats/scripts/build_voiced.py`.
- `stage.ts`: staging as pure functions of the frame. It covers:
  - Biscuit's poses and expressions per beat, and his paw-push keyframes.
  - The cup, pen, yarn and remote. Each is pushed by the paw tip, so the object only moves where the paw touches it. They tip, fall, bounce and roll.
  - Jess: worried, hands up, the rush, the scoop and the cradle. Holding Biscuit uses Ep 2-4's `armIK`.
  - Max strolling in and whispering.
  - Fern dozing, waking, yawning and falling back asleep.
- `shots.ts`: the camera plan in the 1440-wide living room.
- `LivingRoomScene.tsx`: the world layer, drawn back to front: the set, Fern, Max, Jess (with Biscuit as a `chestProp` when held), the coffee table, the things on the table, Biscuit on the table, then whatever is falling or already on the floor.
- `Inserts.tsx`:
  - `HookTitle`: "Why do cats KNOCK things off tables?". The letters teeter, and the last K tips over as the cup falls.
  - `SmallSfx`, for the "scrrrape...", "tap!", "mew!" and "prrr..." text.
  - `Exclaim`.
  - `CalendarCard`: "TUESDAY" with a side-eye face.
  - `MouseCupBubble`.
  - `TitlePill` and `PopLabel`.
  - `HuntingSpotlight`.
  - `FernPiP`: Fern narrating from a corner circle.
- `Ep05Cats.tsx`: assembly, mouths (Ep 1-4 MOUTH_OPTS), shakes, screen-space overlays and audio.

### Reusable additions
- `src/characters/Biscuit.tsx` (new rig). It exports `Biscuit` (positioned in world px) and `BiscuitGlyph` (a `<g>` to draw inside another SVG), plus `biscuitPaw()` for paw-tip geometry and `BISCUIT_COLORS`.
  - Poses: `sit`, `loaf`, `pounce` (with butt `wiggle`), and `held` (origin at body centre, legs and tail dangling).
  - Expressions:
    - `scheme`: the default half-lidded look.
    - `innocent`: big round pupils.
    - `narrow`
    - `huge`: huge pupils.
    - `smug`
    - `content`: closed eyes.
    - `alert`
  - Other props:
    - `look`
    - `paw: {reach, lift}`: the near front paw extends to tap or push.
    - `tailSwish`: added on top of a slow idle sway.
    - `meow`: opens the mouth.
    - `purr`: a small vibration.
    - `headTilt`
    - `lidOverride`: slow blinks.
  - Automatic: blinks and ear twitches.
  - Model sheet: `docs/screenshots/ep05/biscuit-sheet.png`.
- `src/sets/LivingRoom.tsx` (new set). `LivingRoomBack` contains:
  - cream striped wallpaper and a picture rail
  - a window with sky curtains, sun-coloured tie-backs and drifting clouds
  - a framed Biscuit portrait and a ticking wall clock
  - a floor lamp with a glow
  - a bookshelf with books, a photo and a yarn basket; Fern sits on top
  - a sky-blue sofa with pillows, a wood floor and a round coral rug

  `CoffeeTable` is the front layer. `LIVING` holds the constants.
- `src/props/TableItems.tsx` (new props): `PlasticCup` (optional straw), `Pen`, `TvRemote` and `YarnBall`.
- Rig additions. All are optional, and the defaults are unchanged.
  - `Character.tsx`: `chestProp` is something carried against the chest, in rig px, drawn over the torso and head and under the arms. `leanOffset` adds extra upper-body lean.
  - `EndCard.tsx`: `extra` is an extra cast member drawn with the lineup. Biscuit sits in front in this episode.

### Tools
- `episodes/ep05-cats/scripts/build_voiced.py` and `render_stills.mjs` (`COMP=Ep05Cats`).

## Verification
1. `npx tsc --noEmit` passes.
2. Stills are in `docs/screenshots/ep05/`:
   - `beat-01.png` … `beat-15.png`
   - extras: `beat-01b` (cup clatter), `beat-04b` (Fern wakes), `beat-06a` (pounce), `beat-06c` ("IS IT ALIVE?"), `beat-07b` (pounce-ready), `beat-09b` (Fern close), `beat-10-held`, `beat-15end` (end card)
   - `biscuit-sheet.png`

   I looked at all of them. Fixes after looking:
   - The cat landed in the caption zone at every zoom, because the bottom of the world clamps the camera. I raised the whole set: the floor line, the table, the feet and the bookshelf.
   - Max was crowding Jess and overlapping her puffs. Max now stands further back, smaller and further right, and his whisper lean is smaller.
   - Max's whisper hand covered his talking mouth. The hand now sits beside the mouth.
   - The pounce pose sat on the pen. He now crouches 60 px back.
   - Jess peeked into the table close-ups behind the Fern PiP. She steps a little right during beats 5-9, and the close shots moved left.
   - The mouse-cup thought bubble fell apart. The cup now lies on its side with its base as the mouse's head.
   - "FUN!", "ATTENTION!", "!" and "prrr..." overlapped faces or the PiP, so they moved.
   - In Fern's beat-14 close-up, Jess's puff intruded, so the shot is tighter.
   - The first lid tilt read the wrong way, so the inner corners now drop for the scheming and narrow looks.
   - The tails curled below the surface. Fixed.
3. Render: ffprobe gives h264 1080x1920, 1770 frames, 59.008 s, with AAC stereo present. ebur128 gives -16.9 LUFS integrated and -2.0 dBTP true peak.
4. Transition frames, taken from the mp4 2 frames into each cut:
   - `trans-110.png`: beat 2
   - `trans-438.png`: Fern cut in beat 4
   - `trans-577.png`: beat 6
   - `trans-633.png`: hunting view
   - `trans-1270.png`: beat 10
   - `trans-1741.png`: end card wipe

   None are blank or glitched.

## Deviations from SCRIPT.md / notes, and why
- **Purr SFX:** it moves from 0.2 s into beat 10 to the moment Jess scoops Biscuit up (`LIFT_AT`, +1.13 s), so it plays while he is held and carries into beat 11. The other SFX are at their timeline atSec, at timeline `volume` × MASTER_VOLUME. The clatter lands exactly on the cup hitting the floor (frame 75).
- **Beat 1 (hook):**
  - Biscuit sits on the coffee table with a half-lidded stare at Jess. He pushes the cup in 4 paw shoves, under "scrrrape...".
  - The cup teeters, then a final flick sends it over the edge.
  - It hits the floor with "CLATTER!", a camera shake, a bounce and a roll.
  - Jess goes from worried to "!" to hands-up shocked.
  - Biscuit looks down at the cup, then back at Jess, and turns innocent.
  - The hook title is on screen, and Fern dozes (Zzz).
- **Beat 2:** Biscuit gives a slow innocent blink mid-line, and the "mew!" mouth lands on the meow.
- **Beat 3:**
  - Max strolls in from the right. He was not in beats 1-2, which keeps the hook clean.
  - He leans in with a hand by his mouth and a smug face.
  - Biscuit's eyes narrow on "revenge".
  - A "TUESDAY" calendar card with a scribbled circle appears on "last Tuesday".
- **Beat 4:** the X and a shake land on Max (shocked). At +13 frames it cuts to Fern waking on the bookshelf.
- **Beats 6-7 (cutaway style):** a tight table shot, with Fern narrating from a corner circle (PiP).
  - "Cats are hunters": Biscuit crouches into pounce-ready with a butt wiggle. The title is "CATS = HUNTERS".
  - On "Tapping": the room dims to a soft spotlight on the pen with a bobbing "?". There are no crosshairs. The title is "HUNTING VIEW".
  - Biscuit taps the pen repeatedly ("tap!"), and the pen jiggles.
  - "IS IT ALIVE?" and "WILL IT MOVE?" labels appear on cue.
  - Beat 7: a swat sends the pen rolling off on "falls". The spotlight opens up, his pupils go huge, his tail swishes, and a "!" pops.
  - On "moves" the camera pushes in on his face and the title becomes "IT MOVES!".
  - On "Very exciting" he drops into pounce-ready again, with "SO EXCITING!".
- **Beat 8 (no visual in the script):** Jess shrugs, confused. A thought bubble shows her cup lying on its side as a scurrying mouse (ears, whiskers, tail, "SQUEAK?").
- **Beat 9:** a two-shot of Fern on the shelf and Biscuit batting the ball of yarn on the table ("FUN!" on "fun"). On "And scientists..." it cuts to Fern's close-up.
- **Beat 10:**
  - Biscuit stares at Jess and pushes the TV remote in two slow shoves, so it ends up overhanging and teetering at the edge. It does not fall.
  - Jess shouts "!", rushes over behind the table, reaches, and scoops him up. He is lifted in an arc into her arms.
  - Held, he goes content and purrs ("prrr...").
  - The fallen cup stays on the floor for the rest of the episode.
- **Holding:** in beats 10-15, Jess cradles Biscuit across her chest with both arms. In beat 15 she points up-left with her free front arm, and her back arm alone supports him. The short arms cannot point at the camera, so the point goes up-left, as in Ep 4.
- **Beat 11:** Fern and Jess two-shot. Biscuit is content, then smug, with "ATTENTION!" on "attention".
- **Beat 12:** Jess close-up, shocked, then realizing; Biscuit is smug.
- **Beat 13:** Max close-up, smug, one finger up. Jess is at the edge, looking at him, and Biscuit stays smug.
- **Beat 14:** Fern's eyes close over the end of her line, and the Zzz resumes.
- **Beat 15:**
  - Jess points.
  - Biscuit's "mew!" lands on the meow.
  - The end card lands at frame 1737, 2 frames before the ding, with Biscuit sitting in the cast lineup.

## Concerns
1. Word timings are estimates (phrase-to-voiced-run fitting), as in Eps 1-4. The cutaway labels and cues follow them.
2. Audio was not judged by ear. Only loudness, true peak and timing were measured.
3. Biscuit pops from his sitting pose to his held pose at the start of the 8-frame scoop (beat 10). It is fast, but it is a pose snap. The same goes for the snaps between pounce and sit in beats 6 and 7, which sit on a camera cut or the swat.
4. Some wide and two-shots have minor edge intrusions:
   - In beats 3 and 13, Max sits near or inside the right 140 px UI strip.
   - In beats 8-11, a sliver of Jess's or Max's puff or hair shows at a frame edge.

   Captions and key action stay inside the safe zones.
5. When Biscuit is held, the arms are drawn over him and his body sits mostly behind Jess's forearms. His head and smug face poke out at her side. It reads as cradling at the framings used, but much of his body is hidden.
6. The finished video has not been copied to the Desktop, as instructed.
