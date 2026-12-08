# Task 4 review: Ep05 scenes 7-11

**Spec verdict: PASS**
**Quality verdict: PASS**

Findings: 0 Critical, 0 Important, 6 Minor.

## Spec compliance (beats 7-11 against the brief table)

- **Beat 7.**
  - Banners and spears clash in a cartoon dust cloud at the "ZAPPOLINO" tag (`Beat07Zappolino.tsx:173`).
  - Then a mustard "VICTORY" banner unfurls and the bucket goes up on the bearer's raised arms (still f128).
  - The battle is bloodless: only the cloud, spears, pennants and stars appear, with no bodies, no blood and no count.
  - Bologna's men scurry off, which fits "somehow".
  - Faces sit at effective scale 0.98-1.22 and read.
- **Beat 8.**
  - A Pope with a tiara stands behind Bologna and an Emperor with a crown behind Modena, on a chessboard with the small cities and pawns.
  - The Pope drops in on "popes", the Emperor on "emperors", and both glare on "power". Both are at 1.24 and read.
  - The "politics behind it" idea is carried by the visual and the VO.
- **Beat 9.**
  - A 1600s poet with a quill writes on a scroll titled "THE STOLEN BUCKET" while the bucket poses in a spotlight.
  - Quill sfx sync: the title appears at `quill-4` (`Beat09Epic.tsx:340`).
- **Beat 10.**
  - Museum glass case, plaque, Ghirlandina visible through the window, and the "1325 -> TODAY" tag on the ding.
  - Nothing claims more than "still there".
- **Beat 11.**
  - Dusk, a lone Bologna soldier on the empty well's edge, and a leaf blowing past.
  - The punchline lands: glum face, empty swaying hook, leaf, sigh puff.
- **Constraints.**
  - Palette: ink only. A grep for hex and rgba values in the new files finds none outside `ink`.
  - Fonts: Anton and Oswald only.
  - Safe area: every stamp, banner and plaque sits at y 154-1498 and x <= 950 in the stills.
    - Only art enters the guide bands.
    - The stamp top at about y 165 in beat 10 clears the line.
  - Banned text: no "Why Does That Happen?", no GoAbroad, no host (`grep -ri` is clean).
  - Audio: the only `Ep05.tsx` change is the import and `SCENES` swap, so audio is untouched.
  - Modularity:
    - File sizes: all files are under 220 lines, with `Stage.tsx` the largest.
    - No scene imports another scene.
    - Shared parts live in `scenes/parts/`.
  - Ep01-04: the md5 regression was reported identical. No kit file was edited by Task 4; the newer Ep06 figure files in `src/kit/figures` are unrelated.

## Caption sync with VO_SEGMENTS

Stills agree with the segments:
- Beat 7: chunk 1 at f12/f30, "AND SOMEHOW..." at f80, "MODENA WON." at f128.
- Beat 8: "...ABOUT POPES," and then "EMPERORS AND POWER." with the Emperor landing on "emperors".
- Beat 9: "A POET EVEN WROTE / AN EPIC ABOUT IT." The poet and quill start on segment 1.
- Beat 10: the stamp lands on the ding (f58), inside the "still there today" segment, and the window flicker starts on "seven hundred years later" (seg 2).
- Beat 11: leaf and sigh run through the line.

Cue offsets:
- In beat 8 the Pope lands at about f64, roughly 0.3 s before "popes" is spoken. This is close enough and reads as anticipation.
- In beat 9 the title inks (f62) before the poet's line begins (f75). Fine.

## Findings (all Minor)

1. **`Beat09Epic.tsx:327-335` (transition, the mid-beat still `ep05-beat09.png`).**
   - The bucket glides to the pedestal while the poet slides in, so for about 10 frames the bucket hides behind the scroll and the poet's face is half-cropped by the left curtain.
   - It is the representative frame and the messiest one.
   - Fix: start the poet's slide-in about 6 frames after the bucket leaves (`poetSeg - 2`), or lift the bucket's y-path in an arc (`by - sin(move*PI)*180`) so it clears the lectern.
   - Optionally move `P_X` right by about 40 px so the poet's back is not clipped by the curtain at rest (f135).
2. **`Beat10Museum.tsx:454` with `Stage.tsx:200`.**
   - The window mullions (thick vertical bar and crossbar) slice through the Ghirlandina, and the vertical bar runs up into the "1325 -> TODAY" plate, so the plate reads as a signpost hanging over the window.
   - Fix: thin the mullions (`strokeWidth` 12 -> 6), or draw them behind the tower. Move the stamp to `y` about 215 and `x` about 600, clear of the arch top (the arch starts at y about 330).
3. **`Beat07Zappolino.tsx:77-83` (f0-17).**
   - The upper half is empty sky with only the stamp (the implementer's concern 2).
   - It is acceptable at about half a second.
   - Optionally add `NightStars`-style twinkles or drifting pennant tips to the sky for the first 17 frames, or start `charge` at f-4.
4. **`Beat08Politics.tsx:279-280`.**
   - The pawn soldiers sit at scale 0.52 with a "nervous" expression, below the 0.7 minimum for faces whose expression matters, and the expression is unreadable.
   - It is a background gag, so it is non-blocking.
   - Fix: either raise to 0.7 (re-place the pawns at x about 190 and 890) or switch them to a neutral expression.
5. **`Beat10Museum.tsx:483-488`.**
   - The plaque text "LA SECCHIA / 1325" is a small unrequested addition (the implementer's concern 4).
   - It is plausible and correct (Italian for "the bucket") and keeps to "still there".
   - Keep it; the implementer flagged it.
6. **`Beat11Waiting.tsx` (concern 1) and the tail of the beat.**
   - "Chin in hand" is missing because the kit has no such pose. The glum face carries the joke.
   - Captions vanish with the VO at about f56, so the last 30 frames (the sigh) have no caption.
   - The sigh puff overlaps the hook rope in f62.
   - Non-blocking. Optionally move the puff to `seatX + 110` to clear the rope.

## Implementer's four stated concerns

None of them is Important:
- Concern 1 is the missing chin-in-hand pose. Minor, covered in finding 6.
- Concern 2 is the empty sky at the start of beat 7. Minor, covered in finding 3.
- Concern 3 is the bucket passing behind the scroll in beat 9. Minor, covered in finding 1.
- Concern 4 is the "LA SECCHIA" plaque. Minor, covered in finding 5.

Concern 5 (the stills script logging a `docs/screenshots` path for the scratch-dir regression run) is not a defect.

## Code quality

- The code is clean and commented.
- Parts are reusable (`Battle.tsx`, `Stage.tsx`).
- Clip ids are namespaced (`ep05-*`), so there are no collisions across beats.
- `Placeholder.tsx` was deleted and nothing references it.
- No dead imports were spotted, and typecheck is reported clean.
