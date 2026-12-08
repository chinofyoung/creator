# Ep 2 render report: "Why Does Your Voice Sound Weird on Recordings?"

Status: DONE_WITH_CONCERNS (minor; see the end)

Output: `out/ep02-recorded-voice.mp4`. It is 1080x1920 at 30 fps, H.264 + AAC 48 kHz stereo, 1681 frames, 56.04 s, which matches the timeline. Final mix: **-16.7 LUFS integrated, true peak -1.5 dBTP**.

## Files

### Composition
- `src/Root.tsx` registers `Ep02RecordedVoice` (1080x1920, 30 fps, `durationInFrames = timeline.totalFrames` = 1681). This is an additive change. CharacterSheet, CastVertical and Ep01Onions are untouched.

### Episode code (`src/episodes/ep02/`)
- `timing.ts`
  - It is Ep 1's timing module pointed at `episodes/ep02-recorded-voice/timeline.json`.
  - Beat 2 (`PHONE_BEAT`) is pulled out of the normal captions and out of mouth sync. Its line text is cleaned of "(phone playback…)", and it gets its own `phoneChunks`.
- `voiced.json` is the per-frame voiced mask, built by `episodes/ep02-recorded-voice/scripts/build_voiced.py`.
- `stage.ts` holds staging as pure functions of the frame:
  - Jess, Max and Fern states.
  - A small two-bone `armIK` helper, used for: Jess's hands on her cheeks, the hair pat, and reaching to tap the phone; and Max holding his phone.
  - The tap/chime/bloop timing and the arc of Max's phone falling.
- `shots.ts` is the camera plan. The world is the 1440-px-wide bedroom, so the camera pans between the beanbag, Jess with the ring light, and the desk.
- `BedroomScene.tsx` is the world layer:
  - the set
  - Fern on the desk (Zzz while asleep)
  - Max sunk in the beanbag: a back layer, then Max leaning back, then a front layer, plus seated legs and coral high-tops poking out
  - Jess
  - the ring light with the phone (REC light, tap pulse)
- `Inserts.tsx`
  - `HookTitle`
  - `RecOverlay`: viewfinder corners plus a blinking REC timer, on beat 1 and again from the beat 14 bloop.
  - `PlaybackInsert`: the beat 2 phone pop-out.
  - `PhoneCaption`
  - `ListenersPanel`: beat 11.
- `VoiceCutaway.tsx` covers beats 8 and 9: the air-route diagram, then the x-ray bone route.
- `Ep02RecordedVoice.tsx` assembles everything:
  - mouths via `useMouth`, using Ep 1's MOUTH_OPTS
  - shake on the buzzer
  - the audio

### Reusable additions (all new files; no shared file was modified)
- `src/sets/Bedroom.tsx`: `BedroomBack`, plus `FairyLights`, `BedroomWindow`, `Posters`, `Bed`, `Desk` and the `BEDROOM` constants.
  - Layout: wall with stripes and fairy lights, a window with coral curtains, three posters and polaroids, a bed with a star blanket and a star plushie, a desk with books, pencil cup and lamp, a plank floor and a rug.
  - Fern's spot: `BEDROOM.FERN_SPOT`.
- `src/props/Phone.tsx`: `PhoneGlyph` (front with a screen slot, or a back with a case) and `FeedScreen` (a scrolling feed).
- `src/props/RingLight.tsx`: ring light on a tripod with the phone clipped in. It faces the subject, so we see the phone's back. Optional REC light, tap pulse and light cone.
- `src/props/Beanbag.tsx`: `BeanbagBack` and `BeanbagFront`, in two layers so someone can sink into it.
- `src/props/XrayHead.tsx`: `ProfileHead`, a side-profile Jess diagram head.
  - `xray` 0..1 cross-fades it to a friendly x-ray: a translucent blue head, a round skull with big sparkly eye sockets, a smiling jaw, a heart-shaped nose, and a glowing inner-ear spiral.
  - Also exports the ear and mouth anchors.

### Tools
- `episodes/ep02-recorded-voice/scripts/build_voiced.py`.
- `episodes/ep02-recorded-voice/scripts/render_stills.mjs`: Ep 1's still renderer. The composition is set by the `COMP` env var.

## Verification
1. `npx tsc --noEmit` passes.
2. Mid-beat stills `docs/screenshots/ep02/beat-01.png` … `beat-15.png`. I inspected all of them, plus extra frames at the tap, the x-ray cross-fade, the "deeper/only you" badges, the phone drop, the hair fix and the end card. Fixes after looking:
   - The ring light's light cone was drawn over Jess and greyed her hair. Removed it in this scene; the prop keeps the option with `cone`.
   - The first IK attempt at hands-on-cheeks crossed both forearms over her chin. It now uses an elbows-out bend with palms on the cheeks.
   - Max's framing was too tight and his thighs too chunky. Zoomed out to 1.42 and shortened and slimmed the seated legs.
   - The cutaway head was too small. Scaled it to 1.4x, and moved the air loop to head-local coordinates so it stays inside the right safe zone.
   - The end-card episode question wrapped into the CTA, so I shortened it to "Ep 2: Why does my voice sound weird?".
   - The hook title clipped the REC badge, so it moved down 38 px.
   - In beat 2, Jess's static "happy" grin and "shocked" gasp could read as talking. She now goes smug (closed smirk) to confused (closed frown). A 9-frame strip over beats 2 frames 92–160 confirms her mouth stays shut while the phone plays.
3. Render: ffprobe gives h264 1080x1920, 1681 frames, 56.04 s, with AAC stereo present. ebur128 gives -16.7 LUFS integrated and -1.5 dBTP true peak, so MASTER_VOLUME stays at 0.96.
4. Transition stills, all from the mp4, 2 frames into each cut: `docs/screenshots/ep02/trans-86.png` (playback insert popping), `trans-188.png` (beat 3), `trans-429.png` (buzzer/Fern), `trans-678.png` (cutaway iris-in), `trans-1111.png` (beat 10) and `trans-1637.png` (end card wipe). None are blank or glitched.

## Deviations from SCRIPT.md / notes, and why
- **Mix timing:** the playback chime plays 6 frames *before* beat 2 (frame 84 rather than 90), right after Jess's tap. Beat 1's line has ended by frame 73, so the chime no longer sits on "Hi". Beat 1's record bloop stays at frame 0, because it can't move earlier than the first frame. Every other SFX is exactly at the timeline's atSec, at its timeline `volume` × MASTER_VOLUME.
- **Beat 1:** Jess waves with her screen-left arm, so the wave doesn't disappear behind the ring light. Added a hook title ("Why does your voice sound WEIRD on recordings?") at the top and a REC viewfinder overlay for a busy first 2 s. Fern is asleep (Zzz) on the desk at the frame edge.
- **Beat 2:** Jess taps the phone about 12 frames before the beat, then the phone pops out as a screen-space insert with a tail to the real phone.
  - The insert shows a video app ("My Video"), a mini bedroom and a tiny waving Jess whose mouth follows the phone audio, plus a progress bar, pause button and a speaker icon that pulses with the audio.
  - Real Jess's mouth doesn't move.
  - The caption is italic text inside a landscape phone-shaped bubble with a "PHONE PLAYBACK" speaker pill.
- **Beat 4:** Max's sunglasses drop on "cringe" and he glances up from his phone. This was not in the script; it's in his character.
- **Beat 5:** the buzzer gets a red X stamp and camera shake. The shot is on Fern waking, because Max and Fern are on opposite sides of the room.
- **Beat 6:** Fern's yawn runs over "Mmm…", and she shrugs on "That's really how you sound".
- **Beat 7:** Jess shrugs while asking.
- **Beat 8:** the title goes "2 WAYS TO YOUR EARS" on "two ways", then "1. THROUGH THE AIR". Then:
  - Rings spread out of the mouth, and ")))" packets travel a dotted loop up over the head and down to her ear, which glows.
  - Two little listener faces pop in on "everyone else".
  - Fern narrates from a picture-in-picture, as in Ep 1.
  - The diagram head's mouth flaps as an illustration of "when you talk"; it isn't lip-sync.
- **Beat 9:** the head cross-fades to the x-ray and the background turns dark blue with a film grid. Then:
  - Three low, wide, glowing wavy lines run from the mouth along the jaw to the inner-ear spiral, and the skull jitters slightly in time with the hum.
  - Badges appear: "DEEPER + RICHER" on "deeper", then "ONLY YOU!" on "only".
- **Beat 10:** Jess points at the phone.
- **Beat 11:** the panel shows phone + REC with air waves and "RECORDING" (on "recording"), then "=" and a crowd of five tiny listener faces with "EVERYONE ELSE" (on "everyone").
- **Beat 12:** Max's phone slips out of his hand on "cringe", tumbles and drops behind the beanbag. The camera pushes in on his frozen face.
- **Beat 14:** Jess pats the side of her head (hair fix) with a smug look, then taps record on the bloop, and the REC overlay comes back.
- **Beat 15:** Jess points toward the phone, screen-right. As in Ep 1, the rig can't point at the camera. The end card slides in at frame 1635, 3 frames before the ding.

## Concerns
1. Word timings are estimates, as in Ep 1: phrase-to-voiced-run fitting, with no forced alignment.
2. Audio was not judged by ear. Only the loudness, true peak and timing were measured.
3. Beat 14's "fix hair" reads as a hand patting the side of her head, not reaching the puffs. The rig's arms are too short for an above-head reach.
4. Max on the beanbag is a layering cheat: standing legs are hidden behind the front layer, with separate seated legs drawn in front. It reads well at the framings used, but a full-body wide shot of him isn't possible.
5. The pigtail puffs and ring light sometimes extend into the right 140 px UI strip. Captions, inserts and key action stay clear of it.
