# Ep05 Task 4 report: scenes 7–11, timing fixes, beat 6 arrow

**Status:** DONE_WITH_CONCERNS (minor, see the last section)

## Files

New, all in `src/episodes/ep05/scenes/`:
- `Beat07Search.tsx`, `Beat08Ransom.tsx`, `Beat09Questions.tsx`, `Beat10Theories.tsx`, `Beat11Unknown.tsx`
- `parts/Bright.tsx`: a full-frame layer with `isolation: isolate`. The kit marker marks (MarkerArrow, MarkerCircle) use multiply blend, so RED sinks into the dark prints. Inside this layer they composite as plain RED, which is a normal blend. Ep01 Beat10 uses the same approach.
- `parts/Rings.tsx`: `searchRing(print)` and `billsRing(print)` give the red-ring geometry from `WA_MAP_POINTS.search` and `RIVERBANK_BILLS`. Beats 7, 8 and 9 share them, so no scene imports another scene.
- `parts/FolderExhibits.tsx`: the beat 11 folder layout. It holds 6 exhibits (jet, ticket, FBI memo, airstair with no figure, map, riverbank) and the red string through their pins.

Edited:
- `src/episodes/ep05/Ep05.tsx`: beats 7–11 are swapped in for the placeholders. The rain bed now goes on its own `AmbientTrack` with `fade={30}`. Every other bed keeps fade 10.
- `scenes/Beat06Jump.tsx`: the arrow fix, described below.
- `episodes/ep05-db-cooper/scripts/build_timeline.py`: `s()` takes an optional volume, and beat 6 gets `s('paper', v(6, 4.4), 0.45)`. I rebuilt `timeline.json` and the unit tests pass (6/6). The only diff in timeline.json is the new cue.
- `scenes/parts/Placeholder.tsx` is now unused. I left it in place.

I did not touch `src/Root.tsx`, `package.json` or `src/kit`.

## Per-beat notes

7. **Search (991–1102).** The map print "EXHIBIT F · SEARCH MAP" slides in on the paper cue (991).
   - The search area is ringed in red marker at local 24–42, normal blend. On the typewriter cue (1009) a PHOTO slip types "SEARCH AREA" (48 px).
   - NO TRACE (size 84, dropScale 1.3) thuds onto the slip and impacts on the stamp cue, 1057, during "no trace".
   - The language stays general: "SEARCH AREA" and "SEARCH MAP", with no coordinates.
8. **Ransom (1102–1299).** "EXHIBIT G · RIVERBANK, 1980" comes in on paper (1102).
   - The tag "1980 · $5,800 / SERIAL NUMBERS MATCH" (42 px) types on the typewriter cue (1165).
   - When it finishes (local 113–131, around "ransom money"), a red MarkerCircle draws round `RIVERBANK_BILLS`.
   - The tag says only that the serials matched. There is no claim about the route or about him, and no boy or figure is shown.
9. **Questions (1299–1402).** The map (top right, search area ringed) and the cash print (bottom left, bills ringed) lie on the folder, both unlabelled. I turned the small map tags off because they would render under 32 px.
   - The pin goes into the bills on pin cue 1308.
   - The red string draws to the search area and is pinned there on pin cue 1356. At the same moment a red marker "?" (170 px, on manila) is written beside the string.
10. **Theories (1402–1564), SLOW_CAMERA.**
    - Card "THEORY 1 · DIED IN THE JUMP" comes in on paper 1402, with the airstair-over-forest print (no figure).
    - Card "THEORY 2 · SURVIVED AND VANISHED" comes in on paper 1471, with the search map.
    - UNPROVEN (size 64, dropScale 1.3) lands on each card on stamp cues 1447 and 1543.
    - Neither theory is favoured.
11. **Unknown (1564–1835), SLOW_CAMERA.**
    - The beat opens close on the memo slip (zoom 1.75). It types "FBI · NORJAK · 2016" (38 px) from the typewriter cue (1582).
    - After "twenty sixteen" the camera pulls back over local 104–138 to the whole folder at 0.84.
    - The red string draws from the pin cue (1687, "To this day") and finishes by local 157.
    - The folder cover is drawn from frame 0 at open 0.999, folded off the left. It swings over local 163–189, passing straight through 0.5 with no hold, and lands on the folder slap: cue 1744, plus 9 frames.
    - CASE OPEN (116 px, dropScale 1.3) impacts at 1792, then the lamp flickers once.
- **End card:** the kit `EndCard`, unchanged, with `durationInFrames` passed.

## Beat 6 arrow (Task 3 Important finding)

- The MarkerArrow is now inside `Bright`, so it uses a normal blend in RED. The stroke goes from 9 to 18, and the arrow is longer: it ends at FOOT.x+0.27, 0.93.
- It reads clearly as red dots plus a head over the forest; see `ep05-beat06-f150.png` and `-f165.png`.
- I added a soft paper swish at **949**, volume 0.45.
- The hard-coded `voLocal(6)+130` is now `sfxLocal(6, "paper", 1) - 2`. The value is unchanged (local 130), but it now follows the cue.

## Timing

- **CASE OPEN.** I measured `public/ep05/vo/11.wav`:
  - silencedetect at -35, -45 and -50 dB finds no trailing silence. The last segment runs from 5.04 s to the end at 7.555 s.
  - A per-frame RMS check shows "was" decaying to -47 dB at clip frame 225 and -62 dB at 226. So the last audible frame is about abs 1789, and the clip ends at 1791.
  - The stamp impact at **1792** is 2–3 frames after the last word, so I left it there.
  - The folder cue (1744) comes before the stamp and during the last phrase, as Ep03 did (Ep03: folder 1545 mid-line, stamp at VO end + 1).
- **Rain bed (817–1102).** It is one continuous bed across the beat 6/7 cut, so nothing cuts at 991. It now has 30-frame fades in and out: it fades out over 1072–1102, which is after the beat 7 VO ends at 1094, and so it is silent at the beat 8 cut. The cabin bed still ends at 991 with its 10-frame fade.
- **Visuals are synced to the existing cues,** none of which moved:
  - beat 7 stamp: 1057
  - beat 9 pins: 1308 and 1356
  - beat 10 stamps: 1447 and 1543
  - beat 11 folder: 1744
  - CASE OPEN: 1792

## Moved and added cues

- **Added:** beat 6 `shared/sfx/paper.wav` at abs **949**, volume 0.45 (soft swish on "jumped").
- **Moved:** none. All other SFX frames are unchanged and the total is still 1925 frames (64.17 s).
- **Changed fades:** the rain bed fade goes from 10 to 30 frames (in code, in Ep05.tsx).

## Verification

- `npx tsc --noEmit`: clean outside the pre-existing errors in src/longform.
- `npm run stills:ep05`: all 11 beats and the end card, with guides. Extra frames rendered with `render_beat_stills.mjs --at` into `docs/screenshots/`:
  - beat 6: f135, f150, f155, f160, f165
  - beat 7: f30, f61 (NO TRACE at peak drop scale), f95
  - beat 8: f140
  - beat 9: f30, f85
  - beat 10: f39, f40, f135, f136, f150
  - beat 11: f40, f120, f155, f168, f172, f176, f184 (folder swing), f222, f223, f225 (CASE OPEN drop), f240
  - `ep05-endcard.png`
- **Stamp clearance:** I scanned each stamp's rows for the rightmost red pixel.

  | Stamp | Frame | Rightmost red x (limit 930) |
  |---|---|---|
  | NO TRACE, peak | beat 7 f61 | 873 |
  | NO TRACE, rest | beat 7 | 810 |
  | UNPROVEN 1, peak | beat 10 f40 | 881 |
  | UNPROVEN 2, peak | beat 10 f136 | 899 |
  | CASE OPEN, peak | beat 11 f223 | 873 |
  | CASE OPEN, rest | beat 11 | 795 |

- **Safe area:**
  - All type is inside y 154–1498 and x ≤ 950.
  - In the zoomed memo the typed line sits at about x 150–890.
  - Caption pills end at x ≤ 950, which the kit enforces.
  - Labels and tags are at least 32 px: the print labels are 34 and the tags 42–48.
- **Rulings:**
  - No faces, figures or composite. No suspects named.
  - Theories are stamped UNPROVEN.
  - RED is used only for string, pins, stamps, marker rings, the arrow, the "?" and the caption keyword.
  - The captions come unchanged from the verified CAPTION_CHUNKS.

## Concerns

1. The beat 11 caption "WHO D.B. COOPER REALLY WAS." is still on screen when CASE OPEN lands (it clears at VO end + 8). The pill sits below the stamp and doesn't overlap it. Ep03 behaved the same way.
2. Beat 10's second card enters only at local 69, so for its first ~2 s the lower half of the folder is empty manila. That follows the paper cue.
3. The stamp clearance numbers above are from a pixel scan of the rendered stills, not from geometry. The tightest is UNPROVEN 2 at its drop peak, 899, which still leaves 31 px to the 930 limit.
4. I could not check audio by ear. The rain fade and the 949 swish are verified only from the code and timeline.

## Fix round 1 (task-4-review.md)

**Status:** DONE

**How I timed the stamps.** I measured where each phrase ends with a per-frame loudness (RMS) check on the voice clip, one reading per 1/30 s frame, then put each stamp just after that point.

**Changes in `episodes/ep05-db-cooper/scripts/build_timeline.py`:**

1. **NO TRACE (beat 7).** It was at `v(7, 2.2)`; it is now at `v(7, 2.65)`.
   - VO 07 dips at clip frames 79–80 (about 2.65 s), which is the end of "no trace".
   - New frame: **1071** (beat-local 80). It was 1057.
2. **UNPROVEN #2 (beat 10).** It was at `v(10, 4.7)`; it is now at `v(10, 5.1)`.
   - "disappeared" decays to -48 dB at frame 152 (about 5.06 s).
   - New frame: **1555** (local 153). It was 1543.
3. **UNPROVEN #1 (beat 10).** It was at `v(10, 1.5)`; it is now at `v(10, 1.65)`.
   - "jump" ends at about frame 48 (1.6 s).
   - New frame: **1452** (local 50). It was 1447.
4. **Beat 10 hold.** With the stamp at 1555, the 18-frame stamp clip would have overrun the 162-frame beat. I added `extra_gaps` 10: 0.35 s, as Ep04 did.
   - Beat 10 is now 173 frames, and the stamp clip ends at 1573, inside the beat (the build reported no overruns).
   - Everything after beat 10 shifts by +11.
5. **Placeholder.** I deleted `src/episodes/ep05/scenes/parts/Placeholder.tsx`, which nothing imported.

**The visuals follow automatically:** every scene reads its cues through `sfxLocal` / `sfxLocalAll`. I updated the frame comments in Beat07Search, Beat10Theories and timeline.ts.

**Beat 11 after the shift:**
- Beat 11 now starts at 1575.
- The folder cue is at **1755**. Its swing runs from local 163 to 189 (abs 1738–1764) and lands on the slap. It still comes before the stamp.
- **CASE OPEN** is at **1803**. The beat 11 VO ends at 1802 (exclusive), and its last audible frame is about 1800. So the stamp still lands just after "was". It was at 1792.
- The end card starts at 1846 and the end sting is at 1852.

**Totals and checks:**
- **Total:** **1936 frames (64.53 s)**, within the 1980 limit. The composition reads the total from timeline.json, so Root.tsx did not need to change.
- **Tests:** `python3 -m unittest test_build_timeline` ran 6 tests, OK.
- **Typecheck:** `npx tsc --noEmit` is clean outside src/longform.

**Stills I rendered and viewed (in docs/screenshots/):**
- beat 7: `ep05-beat07.png`, `-f74` (drop start), `-f100` (rest)
- beat 10: `ep05-beat10.png`, `-f44`, `-f147` (drop starts), `-f168` (both stamps at rest)
- beat 11: `ep05-beat11.png`, `-f184` (folder closed), `-f223` (CASE OPEN drop), `-f240`

Stamp positions and sizes did not change, so the clearances in the table above still hold. A re-scan of CASE OPEN at its peak gives a rightmost red pixel at x 873.
