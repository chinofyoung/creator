# Task 4 report: Ep02 beats 7–11

Status: DONE_WITH_CONCERNS (minor; see the end).

## Files

Created, in `src/episodes/ep02/scenes/`:
- `Beat07NoCross.tsx`
- `Beat08Island.tsx`
- `Beat09Storm.tsx`
- `Beat10Theories.tsx`
- `Beat11StillDigging.tsx`

Created, in `src/episodes/ep02/scenes/parts/`:
- `PostPrint.tsx`: `POST_PRINT` and `POST_LABEL`. This is carry-over (c); beats 6 and 7 both import it, so neither scene imports the other.
- `CarryCamera.tsx`: holds the previous beat's last camera framing across a cut. It uses the kit's `cameraTransform` and then eases the hold away.
- `MarkerCross.tsx`: a hand-drawn red marker cross that draws on in two strokes. The kit has no cross mark.

Changed:
- `Ep02.tsx`: SCENES 7–11 now point to the new beats, and the placeholder import is gone. `parts/Placeholder.tsx` is now unused but left in place.
- `Beat06Croatoan.tsx`: imports `POST_PRINT` and `POST_LABEL` from `parts/PostPrint`. It renders exactly as before.
- `Beat03VirginiaDare.tsx`: the card title is now "COLONY RECORD · ROANOKE". This is carry-over (b).
- `episodes/ep02-roanoke/timeline.json`, with only these two edits:
  - **(a) Wind beds.** The beat 5 and beat 6 wind beds are merged into one bed, `{694, 323 frames, 0.25, loop}`, so the wind no longer dips at f879.
  - **CASE OPEN stamp cue.** Moved from 1823 to 1841 (beat 11 local frame 159 to 177).
    - Per-frame RMS of `public/ep02/vo/11.wav` shows "lost" at local 148–159, the stop gap at 160–162, and "colony" at 163–174. The clip is silent from 175.
    - The old cue at 159 landed before "colony". The new impact at 177 lands 3 frames after the word ends.
    - The stamp clip, 18 frames, ends at 1859, before the end card at 1884.

Nothing outside `src/episodes/ep02/` and that timeline.json was touched; Root.tsx, package.json, the kit and ep03 are untouched. Every file is under 80 lines except Beat11 (about 95), which is mostly the import list and the exhibit table.

## What the beats do

**7 · No cross (178 f)**
- **Opening.** The beat opens on beat 6's last frame. The CarvedPost print is fully revealed in the same spot (`POST_PRINT`).
  - `CarryCamera` reproduces beat 6's final camera (push 0.045, seed 5.0, frame 137), so the print, the word and the folder don't jump at the cut. The lamp starts at beat 6's leaned position, cy 800.
  - From f6 to f32 the post print eases (size, position, rotation) to the top right. Its image area keeps 800:620, so the word stays undistorted, and its label stays 34 px.
  - The hold eases off over the same window.
- **Agreement card.** From f8 the card slides in and types "THE AGREEMENT · 1587 / IF IN DISTRESS: / CARVE A CROSS". Typing runs over f10–52, under the typewriter cue at 0.
- **Cross.** On "they'd carve a cross" (chunk 2, f87, plus 10) the red marker draws a cross on the card.
- **NONE stamp.** NONE is stamped with its impact on the stamp cue (153, on "no cross"), with dropScale 1.4.
- **Red string.** It runs f150–164 from the card's pin to a pin placed just under the right half of CROATOAN, so it never crosses the letters. The pin presses in on the pin cue (164).

**8 · Island (125 f)**
- **Map.** The OuterBanksMap print (image area 648 × 502, so the tags are about 34 px) slides in on paper cue 0, with Croatoan highlighted.
  - The red dotted route draws from Roanoke south to Croatoan (`routeColor={RED}`).
  - A red pin presses in at the route's end on the pin cue (36), on "nearby island".
- **Shore print.** On "home to friendly Native people" (paper cue 70) the CroatoanShoreDusk print slides in below the map, labelled "CROATOAN ISLAND · DUSK".
  - It sits clear of the CROATOAN tag and the island.
  - It shows trees, arched-roof houses and cook-fire smoke, with no figures.

**9 · Storm (126 f)**
- The tall StormShip print slides in on paper cue 0.
- Its label types "WHITE NEVER RETURNED" (40 px) on the typewriter cue (78), on "He never came back". The storm bed comes from the timeline.

**10 · Theories (218 f, SLOW_CAMERA)**
- Three ruled cards stack down the folder, each entering on its paper cue (0, 100, 152).
- Each is stamped UNPROVEN (60 px, dropScale 1.3) on its stamp cue (81, 145, 198). The titles are pre-typed, because the beat has no typewriter cue.
  - **THEORY 1 · JOINED THE CROATOAN:** the peaceful island-at-dusk print, with no people.
  - **THEORY 2 · MOVED INLAND:** a small, label-free map with a red dotted marker arrow from Roanoke west to the mainland. It draws about 18 frames after the card lands.
  - **THEORY 3 · DISEASE OR ATTACK:** the EmptyPalisade fog print. No violence is depicted.

**11 · Still digging (220 f, SLOW_CAMERA)**
- **Opening.** The beat opens close (1.6×) on the DigTrench print (strata, pot shard, trowel) under the dig cue.
- **Pull back.** From f50 to f100 the camera pulls back to the whole folder at 0.84 about (540, 950).
  - There are six label-free exhibits: palisade, the map with its red route, the agreement card (marker cross plus a small NONE stamp), the carved post, the storm and the dig.
  - Red string chains the six pins, drawing from the pin cue (73).
- **Folder close.** The folder closes over the Ep01 swing (26 frames; it lands on the folder cue's slap at about 144). The cover is drawn at open 0.999 from f0, and the swing never holds near 0.5.
- **Stamp.** CASE OPEN (120 px, dropScale 1.3) thuds on the moved cue (177), and the lamp flickers once. The beat then holds quietly to the end card.

**Respectful portrayal.**
- No people appear anywhere in beats 7–11. The Croatoan appear only as the island, its houses and smoke at dusk, and the map tag.
- Theory 1 is presented as calm and plausible and is stamped UNPROVEN like the others.
- No Dare Stones appear, and the theories are all marked UNPROVEN.

## Verification

- **Typecheck.** `tsc --noEmit` reports 0 errors outside `src/longform`.
  - After the session restart, the shell's PATH defaulted to nvm Node 10, which cannot run tsc or remotion. I used nvm Node 22 (`~/.nvm/versions/node/v22.22.0/bin`).
- **Stills.** `node scripts/render_beat_stills.mjs ep02` (= `stills:ep02`) ran with the sandbox disabled. It rendered the midpoints for beats 6–11 plus:
  - b6: f137
  - b7: f0, 16, 32, 118, 150, 160, 177
  - b8: f40, 84, 124
  - b9: f30, 100
  - b10: f40, 130, 217
  - b11: f0, 70, 100, 118, 124, 131, 132, 136, 140, 144, 172, 176, 177, 180, 219

  All are in `docs/screenshots/` as `ep02-beatNN[-fF].png`, and none are in the project root.
- **Beat 7 opens with CROATOAN whole.** b6-f137 and b7-f0 match: same print position, same word, same framing.
- **CASE OPEN lands just after "colony".** "Colony" ends at local 174; the f172 still shows no stamp, f177 is the impact, and f180 has it settled.
- **Folder swing.**
  - f118–131: the cover is still folded back.
  - f132: past edge-on, the cover swinging over.
  - f136: almost closed. The perspective briefly carries the cover edge to about x 1010; that is folder art, not type.
  - f140 and f144: closed.
- **Safe area.** Viewed with guides on, all settled type is inside y 154–1498 and x ≤ 950:
  - The beat 7 card and stamp end at about x 830.
  - Beat 8's tags and label stay within x 260–760.
  - The beat 10 titles end at about x 715, and the UNPROVEN stamps at about x 860.
  - The settled CASE OPEN spans about x 240–815.
  - Caption pills end at or before x 940.
- **Fixes after the first look:**
  - The beat 7 string crossed "TOAN", so it now pins under the word.
  - The beat 7 cross and the NONE stamp were spaced apart.
  - The theory 2 arrow was moved off the image's top edge.
  - The beat 11 mini agreement card gained a small NONE stamp, so it doesn't read as if a cross was found.

## Concerns

1. **Beat 11 pull-back.** During the f50–100 pull, the folder tab label ("CASE NO…") enters from above the frame, so it briefly passes through y<154 while moving. It is settled at about y 395. Ep01's pull has the same behaviour.
2. **Beat 11 opening.** At the 1.6× open, neighbouring exhibits are cropped at the frame edges, including part of "…AN" from the carved post at far left. Their type stays inside the safe area.
3. **Theory 2 map.** The map and arrow on the theory 2 card are small, about 324 px wide. They read as a westward move, not a specific site. "Site X" is not named, which keeps it hedged.
4. **Desk texture.** `CarryCamera` holds only the scene content. The desk texture under it still resets at the cut, which is barely visible on the dark desk.
5. **Not done.** I did not render the MP4 or listen to the mix. The wind merge and the stamp cue are data edits whose structure is validated by typecheck and stills.
6. **Unused file.** `parts/Placeholder.tsx` is now unused and is left in place.
