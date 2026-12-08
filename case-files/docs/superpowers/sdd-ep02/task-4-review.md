# Task 4 review: Ep02 beats 7-11

Reviewer inputs: brief, report, review package, stills (beats 6-11), `episodes/ep02-roanoke/timeline.json`, `timeline.ts` caption chunks. No files edited, no typecheck or stills re-run.

## Spec verdict: ✅

### Accuracy and hedging (all typed labels and theory cards)
- B7 card "THE AGREEMENT · 1587 / IF IN DISTRESS: / CARVE A CROSS" matches the record. NONE stamp is correct. Marker cross is drawn on the agreement card (as the agreed signal), not on the post, so it does not imply a cross was found.
- B8 labels "ROANOKE", "CROATOAN" and "CROATOAN ISLAND · DUSK" are fine. The shore print shows trees, arched-roof houses and cook-fire smoke, with no people and no headdress clichés. Respectful.
- B9 "WHITE NEVER RETURNED" is the script tag verbatim. It is slightly ambiguous (White did get back to England), but the caption "He never came back" in context makes the meaning clear. Not actionable.
- B10 titles are verbatim from the script and each card is stamped UNPROVEN.
  - Theory 1 is shown as a calm island at dusk, with no people, so it reads as a peaceful and plausible possibility.
  - Theory 3 uses the empty palisade. No violence is shown, and no group is blamed for the "attack".
  - Theory 2 names no site ("Site X" is absent), so it stays hedged.
- Dare Stones are not used anywhere. "About" is not needed in beats 7-11; the 115 figure is in beat 2.

### Caption sync
- CAPTION_CHUNKS for beats 7-11 join to the script captions, and each beat has one red keyword ("no cross", "nearby island", "never came back", "Croatoan people", "no one knows").
- Cue-to-VO checks:
  - B7: the cross draws at chunk 2 + 10 (about f97) on "they'd carve a cross". NONE lands on the stamp cue (f153), inside "no cross" (f137-170).
  - B10: paper and stamp cues land at the ends of the "joined / moved inland / disease or attack" segments (0 / 100 / 152; 81 / 145 / 198).
  - B11: the folder close (f118-144) runs under "no one knows what happened".
- All caption pills seen in the stills end at x ≤ 940.

### CROATOAN carry-over at the 6→7 cut
- Pass. `ep02-beat06-f137.png` and `ep02-beat07-f0.png` show the same print position, size, rotation, word and pin.
- The folder tab and lamp match. `CarryCamera` holds beat 6's camera (push 0.045, seed 5.0) and releases over f6-32.
- The only visible difference is the faint coffee ring, which appears at the cut because the desk texture resets. Barely visible.
- The word stays whole and undistorted through the move to the top right (`ep02-beat07-f177.png`).

### timeline.json
- The diff has only two edits, so no other cue changed:
  - Wind beds merged to a single `{694, 323 frames, 0.25, loop}`. 323 is 185 + 138, and the bed ends at 1017 (the start of beat 7). The duck at f879 is gone. Wind coverage is still beats 1, 5, 6 and 8, as specified.
  - CASE OPEN stamp cue moved 1823 → 1841, which is local f177 and 3 frames after "colony" ends (local 174).
- `stamp.wav` is 0.6 s = 18 frames, so it ends at 1859, before the end card at 1884 (endsting at 1890). Clean.
- The beat 11 folder clip (0.48 s from 1799) ends at about 1813, well before the stamp. All SFX use `atFrame` and `startFrame` absolutes.

### Folder-swing staging
- Pass (f118-144 stills). The cover is pre-drawn folded back at open 0.999 from f0, so there is no pop-in.
- The swing runs f118→144 and never holds near 0.5. At f132 it is past edge-on and swinging over. At f136 it is almost closed; the cover corner reaches x about 1000 (folder art, not type). It is closed by f140 and the folder cue's slap lands at about f144.
- CASE OPEN (120 px, dropScale 1.3) thuds at f177 and settles inside x 240-815 and y 154-1498. Lamp flicker once, then about 43 frames of quiet hold to the end card. The close is quiet and the stamp is the last event, so it satisfies "CASE OPEN lands on the last word".

### Regressions to beats 1-6
- None found.
  - Beat 6 differs only by importing `POST_PRINT` and `POST_LABEL` from `parts/PostPrint.tsx`. Values are identical; the label string matches.
  - No other file imports `POST_PRINT` from Beat06.
  - No scene imports another scene, and no episode imports ep03 or ep01 (grep clean).
  - Beat 3 retitle to "COLONY RECORD · ROANOKE" (one char longer, 23 chars at 36 px on an 830 px card) is safe.
  - The Ep02.tsx diff is imports and the SCENES map only.
- File sizes: all under 110 lines.

## Quality verdict: Approved (0 Critical, 0 Important, 6 Minor)

### Minor
1. `src/episodes/ep02/scenes/Beat11StillDigging.tsx:377-380` (PINS, RedString, `pinOf`).
   - The string chain runs from the post print's top pin straight down through the carved word to the storm pin (`ep02-beat11-f100.png`, f124).
   - Consequence: the CROATOAN reveal word is struck through for about 1.5 s on the final board. Beat 7 deliberately avoided crossing the word.
   - Fix: pin the post at a corner, or route around it.
2. `Beat11StillDigging.tsx:382`: `<FountainPen />` is drawn after `<Folder>`, so at f132 the pen paints on top of the lifted swinging cover (`ep02-beat11-f132.png`, lower left). Consequence: a one-frame layering oddity. It is the same ordering as Ep01 if that is the reference.
3. `Beat11StillDigging.tsx:318-325` (EXHIBITS), opening at 1.6x.
   - f0-50 is a static crop where the agreement card's red cross and NONE stamp sit prominently above the dig print, with its pin and cross crossing y<154 (`ep02-beat11-f0.png`). Neighbouring prints are cut at the frame edges.
   - Consequence: the strongest red on screen competes with the dig print while the VO says "archaeologists". These are art, not type, so the safe-area rule holds.
   - Fix: nudge the focus or drop the mini-card's marks until the pull-back.
4. `src/episodes/ep02/scenes/Beat10Theories.tsx:266-275` (theory 2 MarkerArrow): the dark-red dashed arrow and its arrowhead sit on the dark slate sound area (`ep02-beat10-f217.png`), and the head is nearly illegible. Consequence: "moved inland" reads from the dotted line only. Fix: lighten or thicken the head, or place the arrow on the light landmass.
5. `Beat10Theories.tsx:259-279`: from f100 to f152 only two cards are on the folder, leaving the lower half empty (`ep02-beat10-f130.png`). It is transient and intentional, so just a composition note.
6. `src/episodes/ep02/scenes/parts/Placeholder.tsx`: now unused dead code in ep02 (ep03 has its own copy). Consequence: none at runtime; delete when convenient.

### Verified-by-reading only
The MP4 and mix were not rendered or listened to (report concern 5). The wind merge and stamp cue are data edits that I validated structurally against `timeline.json` above. The stamp transient position inside `stamp.wav` was not independently measured; I relied on the report's RMS measurement of the VO.
