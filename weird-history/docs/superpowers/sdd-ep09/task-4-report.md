# Task 4 report: Ep09 scenes 7–11, plus the Task 3 review fixes

**Status:** DONE_WITH_CONCERNS (only minor concerns, listed at the end)

## What was built (all under src/episodes/ep09/)

### New scenes

| File | Lines | Content |
|---|---|---|
| `scenes/Beat07Memorial.tsx` | 34 | Lubang at dusk, drawn as an ink silhouette across still water (hills, a fine tree line, palms rooted on the crest), with a low half-sunk sun and a few still stars. On the near shore, the kit `ShoreMemorial` shows candles and flowers (width 560, scale 1.4), centred at x 475. The only motion is the candle flicker, `(f/60)%1`, which is slower than the kit's suggested /40, plus a 14-frame ease-in from a slight dim. There is no camera move, no figures, no weapons and no SFX. The held pause after the VO is the beat's own tail (frames 140 → 177). |
| `scenes/Beat08Found.tsx` | 52 | A "1974" tag. Suzuki walks in from the left (`walk` pose, then `stand` at frame 118). On "And found him." (segLocal 8,2, which lines up with the rustle SFX), the older Onoda steps in from off-frame right with a small step bob. He has age 1, a stern face (shake pose, phase 0) and the rifle upright. The two end facing each other. |
| `scenes/Beat09Refuses.tsx` | 45 | The older Onoda gives two slow head shakes through "wouldn't surrender" with the rifle upright, then comes to rest. A poster map card drops in above him. On "Not unless his commanding officer ordered it." a dotted brick line draws from Lubang, which is ringed, to Japan, and a mustard star lands on Tokyo. |
| `scenes/Beat10Order.tsx` | 47 | Taniguchi (suit, glasses, book) stands opposite the older, stern Onoda. A "BOOKSELLER" tag pops on "now a bookseller". On "flew out and read him the order" Taniguchi switches to the `read` pose. At the stamp SFX (frame 126) the "ORDER · MARCH 9, 1974" brick plate stamp lands, with a small jolt. |
| `scenes/Beat11Over.tsx` | 66 | A bookend to the hook: the sun and Onoda share the same centre line. He salutes on "After twenty-nine years," and on "...war was finally over." (frame 64) switches to `handOver`: a slight bow, sword upright in both hands. The navy sunburst gives way to a pale paper-and-mustard sunrise. This is done as a radial wipe that widens from the rising sun, because a crossfade muddied navy into grey. The sun climbs over a dark tree line. The only camera move is a slow push-in, and there is no SFX. |

### New parts

- `scenes/parts/Dusk.tsx` (125 lines): `DuskSky`, `IslandSilhouette` and `Shore`.
- `scenes/parts/RouteMap.tsx` (120 lines): the Lubang → Japan map card. Its Philippine outlines are copied from the kit map, and Japan is drawn new. The dotted route is sampled along a quadratic bezier so it reveals dot by dot.

### Wiring

- `Ep09.tsx` now imports Beat07–11 in place of the placeholders.
- The now-unused `parts/Placeholder.tsx` is deleted.
- No scene imports another scene. No kit file, Root.tsx, package.json or ep08 file was touched.

## Task 3 controller fixes

1. **Beat 1 rifle:** I lowered and shortened the in-scene slung rifle (butt [-44,-60], muzzle [-70,-278] in figure units). I checked it at frame 117 and at frame 232, the end of the push-in, which is the worst case. The muzzle clears the bottom of "29" by a clear margin in both.
2. **Beat 6 comment:** it now says the fast pages start fastest and slow down, with the gaps growing. That matches the `0.55t + 0.45t²` easing.
3. **Jungle bed loop:**
   - `Ep09.tsx` now has `LOOPED = { jungle: 120 }`. Each jungle entry is laid out as back-to-back 120-frame copies from its entry frame to the end of its beat (`sectionEnd`), at the same base level: the per-entry `volume` of 0.3 still wins. The whole bed fades out over the beat's last 10 frames.
   - In beats 1, 5, 6 and 8 the bed now covers the full beat: 235, 174, 148 and 175 frames.
   - I removed the stale "jungle 4.0 s ends inside its beat" note from the CAPPED comment.

## Verification

- `npx tsc --noEmit` is clean after every change.
- **Stills** (rendered with the sandbox off and viewed): beat 1 at mid and f232 (zoomed on the muzzle); beat 7 at f10, mid and f160; beat 8 at f87, mid, f150 and f172; beat 9 at f40, mid and f150; beat 10 at f70, mid, f130 and f150; beat 11 at f30, f70, f100, mid and f175. I iterated on these:
  - Beat 7: the island was first too bubbly, then a cone with floating palms. It is now a crest-function hill with the palms rooted on it.
  - Beat 8: Onoda was visible peeking at the frame edge mid-beat, and a blocky frond clump showed. He now enters from off-frame.
  - Beat 9: the map covered Onoda's head and the LUBANG label overlapped Luzon. The card is scaled to 0.8, Onoda to 1.85, and the label moved to the left of the ring.
  - Beat 11: the sun was off-centre, there were hard-edged mustard bands, and the crossfade turned grey. It now uses the centred bookend layout and the radial wipe.
- **Safe area:** no type sits at y<154, y>1498 or x>950. The stamp, the tags, the map labels and the captions are all inside it.
- **Audio:** I rendered frames 923–1300 (beats 7–9) to a wav and ran volumedetect inside the VO gaps:
  - Beat 7 gap (no SFX): mean −49.1 dB, which is the floor.
  - Beat 8 gap at 1144–1153, the first jungle copy: −22.6 dB. That matches jungle.wav 1.47–1.77 s (−12.2 dB) × 0.3 (−10.5 dB).
  - Beat 8 gap at 1229–1242, the second copy, 129–142 frames after entry, when a single play would already have stopped: −40.8 dB. That matches the quiet opening of jungle.wav (−26.3 dB) × 0.3, so the loop is playing.
  - Beat 8 last 5 frames: −29.5 dB, with the fade in effect.
- **Length:** the timeline is unchanged at 1857 frames (61.9 s).

## Concerns (minor)

- **Loop seams dip:** jungle.wav itself is quieter at its start and end (first 0.3 s about −26 dB, last 0.4 s about −29 dB, against a −17.8 dB mean). So the looped bed has a soft level dip at each 4 s seam, but no gap. A crossfaded loop or a regenerated seamless bed would smooth it, if wanted.
- **Beat 1 cap (pre-existing):** the cap of the silhouette still touches the bottom of the "Y" at the end of the push-in. This comes from the Task 3 layout and was not in this task's fix list. Moving Onoda or the sun down about 30 px would clear it.
- **Faces:**
  - The stern-face workaround (shake pose, phase 0) has knitted brows, so in beats 8–10 the older Onoda reads as stern-to-severe rather than neutral. That is within the brief.
  - In beat 11 the `handOver` pose's `neutral` expression is a gentle smile, which I judged fitting for the ending.
- **Kit gap:** Onoda has no walk pose. In beat 8 he slides in over about 28 frames with a step bob, which reads acceptably at speed.
- **Regressions:** I did not re-render Ep 1–8 regression stills. Only `src/episodes/ep09/` was edited and tsc passes project-wide.

## Fix round 1

**Status:** DONE. I edited only `src/episodes/ep09/`.

### I1. Beat 11 (`Beat11Over.tsx`, new `parts/Present.tsx` and `parts/Calm.tsx`)

- **Hand-over pose:** the kit `handOver` lean is no longer used.
  - Onoda salutes until "Hiroo Onoda's…" (frame 60), then dissolves softly over 8 frames into the presentation.
  - In the presentation he stands upright with his head slightly bowed. Both hands are forward at chest height (the kit `read` pose, with its orders card hidden). He holds his sheathed sword horizontally across both hands, crosswise in front of his chest, tipped 7° down at the scabbard end. The sword is drawn in-scene.
  - I first tried the sword pointing forward toward the frame edge, but that read like levelling a rifle. The crosswise presenting hold reads as an offering.
  - No receiver is shown.
- **Rifle (M3):** his rifle is laid flat on the ground along the line of his feet. It fades in with the presentation.
- **Face (M4):**
  - New `parts/Calm.tsx` restyles the kit's stern face in-scene. It uses a scoped `<style>` that matches the face paths by their exact `d` geometry and swaps them via the CSS `d: path()` property. Brows are eased almost level, and the mouth becomes a near-flat, closed line.
  - It has three modes:
    - **wary:** used for beats 8–10.
    - **calm:** used for the beat 11 salute.
    - **present:** used for the beat 11 hold. It also hides the read-pose card.
  - No kit file is touched. If the kit geometry ever changes, the override simply stops applying.
- **Final hold:** a gentle settle into a further 1.6° forward bow over the rest of the beat. The sunrise wipe now widens until the last frame.

### I2. Beat 8 entrance (`Beat08Found.tsx`)

- The entrance starts at frame 112 (30 frames before "And found him." at 142) and lasts 45 frames, to 157, with ease-out.
- He takes two soft steps with a 6 px bob.
- Viewed at frames 112, 125, 135, 146 and 160. It reads as an unhurried walk-out, not a slide.

### Minors

- **M1:** the beat 1 ground and sun are 30 px lower (GROUND 1330, sun y 1010). At frame 232 the cap clears the "Y". The rifle moves with the figure, so the "29" clearance holds.
- **M5:** the beat 9 map card is at y 395 and scale 0.78. There is now a clear gap above Onoda's cap.

### Verification

- `npx tsc --noEmit` shows 0 errors in ep09. The only errors are in `src/longform/lf01`, which another agent is building and which I did not touch.
- **Temporary render entry:** `npm run stills:ep09` would not bundle mid-round, because `src/Root.tsx` imports ep10 scenes that another agent hasn't written yet. I rendered stills through a temporary ep09-only entry (`src/episodes/ep09/_stillsEntry.tsx`, deleted afterwards) with a scratch script.
- **Stills viewed:**
  - Beat 1 at frame 232, zoomed on the cap.
  - Beat 8 at frames 112, 125, 135, 146 and 160.
  - Beat 9 at mid and frame 150.
  - Beat 10 at frame 130 (wary face).
  - Beat 11 at frames 30 (salute), 62 and 64 (dissolve), 72 and 80 (presentation), 120 and 179 (final hold).

### Remaining notes

- The beat 11 dissolve shows a brief double image for about 4 frames. It reads as a soft dissolve.
- The Calm face overrides depend on Chrome's support for the CSS `d` property, which the render browser (headless shell 136) has. In another renderer the plain kit faces would show.
