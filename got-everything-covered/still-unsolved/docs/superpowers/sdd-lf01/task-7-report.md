# Task 7 report: LF01 Chapters 4 and 5, end card, thumbnail, review fixes

Status: **INCOMPLETE. The code is written and tsc is clean, but nothing has been rendered or viewed yet.**

I was told to hand back while the first still render was still in progress. When I handed back, no Ch4, Ch5, E, fix or thumbnail still had been written, so none of the visual checks below have been done.

## Files

**New:**
- `src/longform/dbc/parts/places3.tsx` holds the props for these chapters:
  - `RedTick` and `RedCross`
  - `ScopeView`: the microscope view, in two modes (diatoms, tie weave), with the three labelled `SPECKS`
  - `DnaGel`
  - `CardDrawer`
  - `FlipCard`: a face-down index card that turns over
  - `FingerprintCard`
  - `HeightChart`
  - `IndictmentPage`
  - `EvidenceBox`
  - `DesertRange`
  - `StencilLines`
- `src/longform/dbc/parts/fullboard.tsx`: `FullBoard`, the whole board from Ch4 on, with all strings.
- Scenes:
  - `src/longform/dbc/scenes/Ch4Find.tsx` (4.1–4.4)
  - `src/longform/dbc/scenes/Ch4Puzzle.tsx` (4.5–4.8)
  - `src/longform/dbc/scenes/Ch4Tie.tsx` (4.9–4.11)
  - `src/longform/dbc/scenes/Ch5Suspects.tsx` (5.1–5.9)
  - `src/longform/dbc/scenes/Ch5Fate.tsx` (5.10–5.13)
  - `src/longform/dbc/scenes/Ch5Close.tsx` (5.14–5.18)
- `src/longform/dbc/Thumb.tsx`: `DBCThumb`, 1280×720.

**Edited:**
- `chapters/ch4.ts` and `chapters/ch5.ts`: every beat is registered, so no Placeholder beats remain.
- `parts/board.tsx` (additive): `EX4`, `EX4_PIN`, `MoneyExhibit` (lower right) and `TheoryExhibit` (between row 18 and the tie).
- `LongformRoot.tsx`: registers the `DBCThumb` Still.
- `DBC.tsx`: new `SFX_RETIME` entries and a new `SFX_EXTRA` list (listed below).
- `kit/ChapterCard.tsx`: fix 1.
- `figures/places.tsx`: fix 2.

## Fixes (code only, not yet confirmed in stills)

1. **ChapterCard auto-fit.**
   - The card now measures the widest title line in the loaded Big Shoulders Stencil 800 face. It uses `document.fonts.load` and canvas `measureText` inside a `delayRender`.
   - If that line is wider than the cover (1420 − 2×96 = 1228 px), the font shrinks to fit and the line is nudged down a little.
   - Titles that already fit keep their old size. This applies to "THE MANHUNT", "THE SUSPECTS" and any other long title.
2. **3.2 map labels.** In search focus, "LEWIS RIVER" now sits further upstream, at (-121.98, 46.06). That puts it at about x 886 and y 20–47 (figure units), clear of "LAKE MERWIN" (x 612–800, y 89–123).
3. **Silent stamps.**
   - `SFX_EXTRA` adds stamp sounds on the landing frames for:
     - 2.11 JUMPED
     - 3.1 NORJAK
     - the last two 3.8 CAUGHT stamps
     - THEORY 2 in 5.13
     - the end card's CASE OPEN, at f72
   - All of them use `lf01/sfx/stamp.wav`, the same file as C.5.
   - The 3.2 typewriter now plays at Merwin + 13, which is when the tag starts typing.
4. **Re-renders.** Not done.

**New `SFX_RETIME` entries:**
- 4.3#0, 4.4#0, 4.8#0, 4.9#0
- 4.10#0–2
- 4.11#0
- 5.4#0, 5.6#0, 5.8#0, 5.9#0
- 5.12#1, 5.13#0, 5.14#0
- 5.18#1

## Beat notes

**Chapter 4**
- **4.1:** Tena Bar print. Tags "FEB 1980" and "TENA BAR · COLUMBIA RIVER" (on Columbia + 10).
- **4.2:** The boy, small and seen from behind. The hollow is dug from "smoothing", and the bundles show just after "hit".
- **4.3:** Close on the rotted bundles. Tag "3 BUNDLES · ABOUT $5,800" on "About".
- **4.4:** Serial list beside a print of one bill. Red tick after "list.", and the MATCH stamp after "matched.".
- **4.5:** Search map. Pin at Tena Bar on the pin sfx, red string to the search ring, marker "?". Tag "LOCATIONS APPROXIMATE".
- **4.6:** Dashed theory arrow tagged "ONE THEORY". The Lewis River is drawn in red, the confluence is ringed, and a tag reads "JOINS BELOW TENA BAR".
- **4.7:** Dredge print (THEORY, "RIVER DREDGING · 1970s"), dissolving to the digger at dusk (THEORY, "SOMEONE BURIED IT?").
- **4.8:** Diatoms under the microscope, labelled ILLUSTRATIVE, with "NOT SETTLED". Then three serial lists with empty tick boxes, and the UNPROVEN stamp after "surfaced.".
- **4.9:** The tie beside a DNA gel with half the bands missing. "PARTIAL PROFILE" tag, then the marker "HIS?".
- **4.10:** The tie on the desk, then the microscope view of the weave. Particles light up from "reported". The CERIUM, STRONTIUM and PURE TITANIUM tags each appear on their word, with red rings. Labelled ILLUSTRATIVE.
- **4.11:** Board. The THEORY · AEROSPACE? card is pinned and strung to the tie. UNPROVEN is stamped after "industry." rather than "anyone.", so the stamp stays on screen for more than a few frames.

**Chapter 5**
- **5.1:** The card drawer riffles. Tag "800+ SUSPECTS". Three cards are dealt face down on "three".
- **5.2:** McCoy's card turns over. Print "APRIL 1972 · OVER UTAH" (a jet over desert). Tag "$500,000 · 4 PARACHUTES".
- **5.3:** "RECORD · McCOY" card typed on its words (ARRESTED / ESCAPED 1974 / KILLED 1974).
- **5.4:** Tag "SOME WRITERS HAVE ARGUED". A red string runs from the card to the composite sketch, then goes slack on "ruled him out". RULED OUT is stamped after "out.". Tag "AGE 29 · CREW: MID-40s".
- **5.5:** Weber's card turns over. Tag "“I'M DAN COOPER” · AS REPORTED".
- **5.6:** Two fingerprint cards. A red cross after "match", and RULED OUT after "out.".
- **5.7:** Christiansen's card turns over. Tags "FORMER PARATROOPER · NW EMPLOYEE" and "NAMED 2007 · BY HIS BROTHER".
- **5.8:** Description card beside a height chart (ABOUT 6 FT vs 5 FT 8), with the gap marked in red. NOT A MATCH after "plane.".
- **5.9:** A heap of other suspect cards, all UNPROVEN, labelled "NAMES WITHHELD · ILLUSTRATIVE". A big UNPROVEN after "proven.".
- **5.10:** The sketch with a marker "?". The THEORY 1 card. Tag "FBI INVESTIGATORS LEANED TOWARD".
- **5.11:** The aft stair with no figure, dissolving to the dark forest. Conditions are typed in one by one.
- **5.12:** NOT AN EXPERT and NO HELP ON THE GROUND are added to the THEORY 1 card. The marker "WHY NOT / SPEND IT?" goes on the serial list.
- **5.13:** THEORY 2 · SURVIVED AND VANISHED. Both cards are stamped UNPROVEN after "found.".
- **5.14:** The indictment page, labelled ILLUSTRATIVE, typing "UNITED STATES v. JOHN DOE, A.K.A. DAN COOPER". Tags "1976" and "BEFORE THE TIME LIMIT RAN OUT".
- **5.15:** Tag "FBI · NORJAK · JULY 2016". The tie print sinks into the evidence box and the lid closes on "ended".
- **5.16:** The full board, with the last strings drawn, pulling back.
- **5.17:** The note close up. BOMB is ringed after "bomb,". Tags "THE RECORD" and "AND TOOK $200,000".
- **5.18:** The case folder closes over the board on "knows". CASE OPEN after "alive.".

**End card and thumbnail**
- **E:** The default `LongformEndCard`, with a stamp sfx at f72.
- **Thumbnail:**
  - AftStairs in the rain.
  - An empty canopy silhouette, with no figure.
  - "WHERE DID / HE GO?" in the stencil face.
  - A red UNSOLVED stamp.

## Verification

- `npx tsc --noEmit`: exit 0 after the scene, DBC and thumbnail edits. No code was edited after that run.
- Bundle: `/private/tmp/claude-501/s/656028644977/scratchpad/b1`. It took 7 minutes, with load average around 210.
- Stills:
  - A render was started with `scratchpad/renderall.sh b1 only:ch2,ch3,ch4,ch5,3.2 4 5 E`, plus `DBCThumb` → `docs/screenshots/lf01-thumbnail.png`.
  - **No output had appeared by handback.**
  - Contact sheets `lf01-sheet-ch4*.png`, `lf01-sheet-ch5*.png` and `lf01-sheet-end.png` do not exist yet, or are stale.
- The KitSheet md5 was not checked. No shared Shorts files were touched, but the brief asks for this check.

## Concerns / next steps

1. **Nothing in Ch4, Ch5, E or the thumbnail has been looked at.**
   - The layouts were computed by hand: card sizes, tag widths, map coordinates, the 5.17 BOMB ring, the 5.18 board scaled inside the folder, and the `FlipCard` scaleX flip.
   - Expect overlap and clipping fixes once the stills are viewed.
   - Fix 1 (the chapter card) is also unchecked in the renders.
2. **Font measurement in ChapterCard.** It relies on `document.fonts.load`. If the family name doesn't resolve, the size falls back to the old one and the title clips again.
3. **Two CASE OPEN stamps.** The 5.18 stamp and the end-card stamp land about 8 s apart.
4. **Short stamps.** The 5.4, 5.6 and 5.8 verdict stamps land 6–9 frames before their beat ends. They stay on the cards in the following beats.
5. **Choices to review.**
   - 5.13 stamps both theories UNPROVEN after "found." rather than at the end of the line.
   - 4.11 stamps after "industry.".
6. **Still to do.** Let the render finish, then view the sheets and the thumbnail, fix what they show, re-run tsc, and check the KitSheet md5.


## Update: second pass (in progress when I was made to hand back again)

**Renders done from bundle b1 (the code before this pass):**
- Ch2, Ch3, Ch4 and Ch5 card stills
- 3.2
- All of Chapter 4: `docs/screenshots/lf01-sheet-ch4a.png`, `lf01-sheet-ch4b.png`
- 5.1–5.6
- Thumbnail: `docs/screenshots/lf01-thumbnail.png`

Still rendering when I handed back: the rest of Chapter 5 and E.

**Confirmed in those stills:**
- Fix 2: in 3.2, LEWIS RIVER and LAKE MERWIN no longer overlap.
- Fix 1: THE MANHUNT and THE SUSPECTS now fit inside the folder, but the canvas measurement shrinks them too far. THE MONEY was shrunk as well, even though it already fit.
- THE JUMP still renders at its old size.

**Code edited since bundle b1. Needs a rebundle and re-render; none of this has been verified:**
- **ChapterCard:** the title is now measured with a hidden DOM element, which uses the same layout as the rendered title, instead of canvas `measureText`.
- **End card (coordinator's ruling):** `LongformEndCard` is now given `stamp={false}`, with CASE OPEN drawn already stamped (`landFrame` -100). The E stamp sfx is removed from `SFX_EXTRA`.
- **Thumbnail:** recomposed. The tail and stair move to the right, the canopy moves below the stair, and the UNSOLVED stamp moves in from the left edge. The first version clipped the stamp, hid the stair behind the title, and lost the canopy behind the text.
- **4.4:** opening camera pulled back so the bill print is no longer cut off at 15% and 50%.
- **4.6:**
  - The JOINS BELOW TENA BAR tag drops 14 frames earlier, so it is not half-typed at 85%.
  - That tag and ONE THEORY move off the Columbia River and Ariel labels.
  - The final push is gentler.
- **4.9:** PARTIAL PROFILE drops 12 frames earlier (it was half-typed at 50%), and its typewriter retime moves with it.
- **4.11:** the UNPROVEN stamp moves to the card's bottom edge, so it no longer covers AEROSPACE?.
- **5.3:** the RECORD card and camera are re-framed. The card title was hidden under the INVESTIGATED tag.
- **Suspect verdict stamps:** moved down the card so they no longer cover the HIJACKING line.

**Not yet done:**
- View the 5.7–5.18 and E stills.
- Rebundle, then re-render Ch3/4/5 cards, Ch4, Ch5, E and the thumbnail.
- Re-run tsc. The last clean run was before this pass, and this pass edited code.
- Check the KitSheet md5.


## Task 7b: render, view, fix (final pass)

Status: **DONE.** Every Ch4, Ch5, E and chapter-card still and the thumbnail have been rendered from the current code and viewed.

### Fixes (all re-rendered and viewed)
1. **ChapterCard auto-fit.** The DOM probe was measuring a fallback font, about 1.35× too wide, so THE MANHUNT and THE SUSPECTS were over-shrunk. The probe now polls until the stencil face is really in use: `document.fonts.check`, plus the same width under the monospace and serif fallbacks. If it never confirms, it falls back to a per-glyph estimate.
   - Result: THE MANHUNT and THE SUSPECTS now fill the cover up to the red rule.
   - THE FLIGHT, THE JUMP and THE MONEY stay at their base size of 250.
2. **4.4.** The opening camera is pulled back further (1.05 → 1.1), so the bill print is whole at 15% and 50%.
3. **4.5 / 4.6.**
   - The 4.6 camera is gentler (ends at 1.38): LAKE MERWIN was above the title-safe line at 85%, and PORTLAND was cut at 50%.
   - The LOCATIONS APPROXIMATE tag moves to x 1580 (it had covered PORTLAND).
   - The approximate tag is on screen in every map shot.
4. **4.11.** The UNPROVEN stamp now sits on the THEORY card itself. It used to hang off the bottom edge, half on the board and half under the tie print.
5. **5.6.** The fingerprint cards move down 50 and the camera is re-framed. At 85% the cards were above the safe line and under the INVESTIGATED tag.
6. **5.8.** The height chart moves down 70 and the camera is re-framed. The chart's top was off-frame at 85% and the INVESTIGATED tag covered the description card.
7. **5.12.** The closing camera now frames the serial list and the whole THEORY 1 card. The card text had been cut at the right edge.
8. **5.17.** The BOMB ring moves 92 left so it circles BOMB. It used to sit over "B…IN". This was checked at beat f240.
9. **5.18.** The camera is raised so the CASE FILE tab stays inside title-safe. It had been at y ≈ 20.
10. **End card.** `LongformEndCard` now has `enterFrame={-40}`. The folder is already settled and the tagline typed at f0, so the pre-stamped CASE OPEN never floats over a sliding folder, and there is no half-typed tagline at 15%. Confirmed: a single CASE OPEN, already stamped, with no second drop.
11. **Thumbnail.** The aft stair was hidden under the title. `AftStairs` moves to x 1380, y 171, which puts the lit open stair at the right, clear of the text. The canopy moves to (1180, 455).
    - The UNSOLVED stamp is fully in frame.
    - The title is bold and reads at small size.
    - The canopy has no figure.

### Checked and OK
- **3.2:** LEWIS RIVER and LAKE MERWIN are clear of each other, and SEARCH AREA APPROXIMATE is on screen.
- **Hedge tags:** they stay up through the suspect beats.
- **Survival theory:** no parachute figure appears anywhere. 5.11 and 5.13 show no figure, and the only open canopy is the empty one in the thumbnail.
- **Half-typed text at 85%:** none.

### Verification
- **Typecheck:** `npx tsc --noEmit` exits 0 after the last edit.
- **Final bundle:** `scratchpad/b7`.
- **Shorts KitSheet:** md5 `4de89468d08072c0269fa4c61085e814`, which equals `kitsheet.md5`.
- **Sheets** (rebuilt from the current stills): `docs/screenshots/lf01-sheet-ch4a.png`, `lf01-sheet-ch4b.png`, `lf01-sheet-ch5a.png` to `lf01-sheet-ch5d.png`, and `lf01-sheet-end.png`.
- **Thumbnail:** `docs/screenshots/lf01-thumbnail.png`.

### Remaining concerns (minor)
- **4.5 at 15%:** with the tight push on Tena Bar, the PORTLAND map label is cut by the bottom edge. It is a map label, not an overlay tag.
- **4.11:** the UNPROVEN stamp sits over the THEORY / AEROSPACE? text, which is partly obscured. The card is too small to give the stamp clear space.
- **Board close-ups crop paper at the frame edges:** 4.11, 5.5 and 5.16 crop exhibits, and 5.13 at 85% crops the edge of the THEORY 1 card. This is intended camera framing, but text is cut at the frame edge.
- **5.17 at 85%:** the BOMB ring and AND TOOK $200,000 are not up yet. They land on their words just after that frame; f240 confirms both.
- **4.2:** the boy is a squat, legless silhouette. It reads, but it is crude.
- **Audio:** not re-measured. The end-card stamp sfx was already removed and no audio changed in this pass.
