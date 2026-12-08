# Task 6 report: LF01 Chapters 2 (The Jump) and 3 (The Manhunt)

Status: DONE_WITH_CONCERNS (tsc clean, every Ch2/Ch3 still rendered and viewed; concerns at the end)

## Files
New, all under `src/longform/dbc/`:
- `parts/places2.tsx`: Ch2/3 prints and paper props.
  - `CopyStand` (2.2), `FilmStrip` (serials redacted), `ForwardStairs` + `FWD_STAIR` (2.3/2.4 deplaning), `MapWestCoast` (2.5; own 760x940 viewBox, red route Seattle→Reno, dotted onward to Mexico City, ring), `Handset` (2.9), `TorchCabin` (2.13 empty cabin, torch beam), `Ashtray`, `CrewRow`, `WireCopy` + `TeletypeBody` (3.6), `SerialSheet` (3.7), `Outline727`.
  - Re-exports D0..D6, FH, FW, NightSky.
- `parts/shots.tsx`: `VB`, `vbToScreen(cam, p)` (figure viewBox → screen under a PrintStage camera, same clamp), `worldToScreen`, `Dissolve({f, at, len, a, b})` (two shots in one beat), `OnDark` (isolation wrapper for multiply marks on dark prints).
- `scenes/Ch2Seattle.tsx`: 2.1–2.4.
- `scenes/Ch2Route.tsx`: 2.5–2.6.
- `scenes/Ch2Jump.tsx`: 2.7–2.12.
- `scenes/Ch2Reno.tsx`: 2.13–2.14.
- `scenes/Ch3Hunt.tsx`: 3.1–3.4.
- `scenes/Ch3Name.tsx`: 3.5–3.7.
- `scenes/Ch3Vane.tsx`: 3.8–3.9.

Edited:
- `chapters/ch2.ts`, `chapters/ch3.ts`: all of 2.1–2.14 and 3.1–3.9 registered.
- `parts/board.tsx` (additive only):
  - Added `EX2` and `EX2_PIN`. The tie is at 880/610 (360x300). The sketch is centred at 1400/800, scale 0.6.
  - Added `TieExhibit({enter, pin, label})`. If `pin` is given, the exhibit uses a separate Pin driven by that progress.
  - Added `SketchExhibit({enter, draw, pin})`: the CompositeSketch slides in from the right, labelled "COMPOSITE · ILLUSTRATION".
  - Free board area left for Ch4: x 1560..1800 (lower right).
- `DBC.tsx` `SFX_RETIME` (additions only):
  - `"2.6#3": 154` and `"2.6#5": 264` (card line starts).
  - `"2.13#1"`: end of "money." + 2 (GONE stamp).
  - `"3.4#0"`: end of "money." + 2 (NO TRACE stamp).
  - `"3.8#0"`: end of "jumped." + 2 and `"3.8#1"`: end of "None" + 2 (CAUGHT stamps).

Cold/Ch1 scenes, the timeline, words and audio are untouched.

## Beat notes
**Ch2**
- **2.1** Rain-lit Seattle apron print. The jet taxis in under a slow push. Tag "SEATTLE · ABOUT 5:45 PM" on "landed".
- **2.2** Copy-stand print: bills under lamps, a camera head. A film strip of redacted serials slides in. Tag "10,000 × $20 · SERIALS RECORDED" on "photographed".
- **2.3** Bag print on "money", then the parachutes print. At the second "And" it dissolves to the forward stair, where passengers walk down in rain.
- **2.4** Print "THE FORWARD STAIR · EMPTY" and an index card: NO INJURIES / 4 CREW STILL ABOARD, with four crew silhouettes appearing on "four".
- **2.5** Schematic map "SCHEMATIC · NOT TO SCALE", tagged "ROUTE APPROXIMATE". The DESTINATION card types MEXICO CITY, then FUEL STOP: RENO, NV. The red route draws Seattle→Reno and a dotted line goes on to Mexico City, ringed in red.
- **2.6** "FLIGHT INSTRUCTIONS" card, one line per spoken item (each on its word), with a red underline. The jet print beside it changes to match (gear, flaps, stair).
- **2.7** Night take-off, tag "ABOUT 7:40 PM". It dissolves to the aisle, where the attendant walks away to the cockpit on "minutes…stay".
- **2.8** Cooper, a faceless silhouette, alone in his seat with cigarette smoke as the light dims.
- **2.9** Cabin interphone. The call light blinks, then the handset lifts on "answered". Tags "A LITTLE AFTER 8 PM" and "LAST CONTACT".
- **2.10** Jet in flight with the aft stair down. A jolt on "jolt." shakes the camera, tilts the tail and bounces the stair. Tag "ABOUT 8:13 PM".
- **2.11** Under the open stair (empty; no figure), over forest. "JUMPED" stamp with sub "BELIEVED", landing just after "jumped." ends. The hedge stays on screen.
- **2.12** Cloud bank sinking into dark forest, rain. Tags "RAIN · BY MOST ACCOUNTS" and "NORTH OF PORTLAND".
- **2.13** Reno apron, jet with the stairs down, tag "RENO, NEVADA". At the second "The" it dissolves to the empty cabin under a torch beam. "GONE" stamp after "money.".
- **2.14** "LEFT ON BOARD · RENO" desk: 2 OF 4 PARACHUTES, CIGARETTE BUTTS and CLIP-ON TIE · TIE CLIP, each on its word. It then cuts to the case board: the tie exhibit is pinned and the red string runs to it on "matter".

**Ch3**
- **3.1** FBI memo typed on the desk, tag "BY MORNING". The case folder slides in and "NORJAK" is stamped on it. Tag "NORTHWEST HIJACKING".
- **3.2** Regional map print (tag "SEARCH AREA APPROXIMATE") pushing in to Ariel / Lake Merwin / Lewis River, with a red ring. Tag "LAKE MERWIN · LEWIS RIVER".
- **3.3** A line of searchers crossing forest, helicopter overhead. Tag "SPRING 1972".
- **3.4** Search-area print plus a "SEARCH RESULTS · 1972" card typing NO BODY / NO PARACHUTE / NO MONEY on their words. "NO TRACE" stamp after "money.".
- **3.5** The Dan Cooper ticket, then a "POLICE CHECK" card: NAME: COOPER, D.B. / UNRELATED · CLEARED. A red arrow points to the ticket. Tag "ON THE WIRE: “D.B. COOPER”".
  - The cleared man is never shown and gets no more than the VO's name.
- **3.6** Teletype wire copy, marked ILLUSTRATIVE. The bulletin types, then the correction on "corrected". A red ring goes round 'D.B. COOPER' on "D.". Tag "WHO ERRED? STILL ARGUED".
- **3.7** Board: the composite sketch exhibit draws in beside the tie. At "and" it dissolves to serial lists fanning out, which collapse to one stack. Tag "NONE TURNED UP".
- **3.8** Four generic, ILLUSTRATIVE copycat clippings drop in. Tag "1972". CAUGHT stamps land on "jumped.", "None", "got" and "away.".
- **3.9** Diagram of the aft belly with the aft stair (tag "DIAGRAM · NOT TO SCALE"). The hinged paddle swings down on "flight,", with airflow arrows. The stair tries to lower and is held shut on "rear…lowered". A red ring follows the paddle, and the marker note "COOPER VANE" appears on "Cooper".

## Verification
- `npx tsc --noEmit`: exit 0, run after the final edits. The one-line 2.14 enter-frame change came after it.
- Stills were rendered with `scripts/render_lf01_stills.mjs` (15/50/85% for every Ch2/Ch3 segment). I viewed every contact sheet and fixed what they showed:
  - **2.2:** tag overlapped the pin.
  - **2.3 and 2.13:** dissolves fired on the first "and"/"the"; fixed with nth=2.
  - **2.5:** ring clipped, card outside title-safe.
  - **2.6:** jet cropped.
  - **2.7:** attendant still large at 50%.
  - **2.9:** coil drawn over the handset.
  - **2.14:** empty desk at 15%, chute print clipped, board clipped, half-typed "2 OF 4" label.
  - **3.1, 3.2 and 3.4:** tags overlapping or clipped.
  - **3.6:** tag overlapping the paper; ring re-centred.
  - **3.9:** jet mostly off-frame, the lower 60% empty, and the ring not following the paddle while it swings.
- Contact sheets:
  - `docs/screenshots/lf01-sheet-ch2a.png`, `docs/screenshots/lf01-sheet-ch2b.png`, `docs/screenshots/lf01-sheet-ch2c.png`
  - `docs/screenshots/lf01-sheet-ch3a.png`, `docs/screenshots/lf01-sheet-ch3b.png`
  - Per-beat stills are in `docs/screenshots/lf01-beats/`.

## Concerns
1. **No Ch2 tension bed.** The brief asks for one, but `music.json` is empty and there is no bed file; audio is out of scope here.
2. **Stamps with no sfx.** 2.11 JUMPED, 3.1 NORJAK and the last two 3.8 CAUGHT stamps have no stamp sfx in the timeline. Add one-shots, or accept silent landings.
3. **3.2 typewriter sfx.** It sits at frame 144, but the "LAKE MERWIN · LEWIS RIVER" tag now types from Merwin+8 (about 152). The gap is small; retime if it's audible.
4. **Shared map figure labels.** "LAKE MERWIN" and "LEWIS RIVER" overlap at the 3.2 push-in (50% still). This is the shared map in `src/longform/figures/places.tsx` (lines 448/451), which is outside my scope.
5. **Ch3 chapter card title.** "THE MANHUNT" is clipped by the folder's right edge. The shared ChapterCard (Task 5 / kit) does not fit the longer title, and I did not touch it.
6. **Mid-motion stills.** In 2.6 the jet print is partly off-frame on the right at 15%. 2.4-a and 2.14-b catch cards and prints mid slide-in. These are motion, not resting layouts.
7. **Story choices.**
   - 2.3 shows passengers leaving by the front stair, as the script says.
   - The 3.6 wire copy and 3.8 clippings are invented and labelled ILLUSTRATIVE.
   - The 3.5 cleared man gets no more than the VO's name.
   - No figure appears on any parachute or stair shot, since none of them depicts the survival theory.
8. **Machine load.** A parallel Shorts render made bundles and stills very slow (about 5 min to bundle, 15–60 s a frame). Most beats got only one or two fix-and-re-render passes.
