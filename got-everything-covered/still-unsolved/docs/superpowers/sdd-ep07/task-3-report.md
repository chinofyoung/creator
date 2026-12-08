# Ep07 Task 3 report: composition and scenes 1–6

**Status:** DONE

## Files

New, all under `src/episodes/ep07/`. The pattern is copied from ep06 (and the ep03/ep04 `makePlaceholder`). Nothing is imported from another episode folder, and no scene imports another scene.
- `Ep07.tsx`: SCENES map. Beats 1–6 are real scenes; beats 7–11 use `makePlaceholder(n, what)`. It also holds the end card (`durationInFrames` passed, sting from the timeline), VoiceTrack, SfxTrack (absolute cues, capped/faded at section end), `AmbientTrack` (kit, `loopVolumeCurveBehavior="extend"` internally), CaptionTrack and SafeAreaGuide (`guides` prop, default off).
- `timeline.ts`: imports `episodes/ep07-amelia-earhart/timeline.json` (unchanged, 1906 frames). Helpers are the same as ep06. It also holds:
  - `SFX_LEN`: engine 75, radio 60, ocean 132, measured with ffprobe.
  - `VO_SEGMENTS`: measured with silencedetect at -35 dB / 0.15 s.
  - `CAPTION_CHUNKS`: one red keyword per beat. Beats 1–6: VANISHED, AROUND THE WORLD, SEVEN THOUSAND, SPECK, COAST GUARD, CANNOT SEE. Beats 7–11 are provisional: NOTHING, TWO WEEKS, RAN OUT OF FUEL, ROCKS, NO ONE KNOWS. `timeCaptionChunks` checks each beat against the verbatim script caption, including the quote marks in beat 6.
- `scenes/Beat01Hook.tsx`, `Beat02Route.tsx`, `Beat03Crew.tsx`, `Beat04Howland.tsx`, `Beat05Itasca.tsx`, `Beat06Message.tsx`
- `scenes/parts/`:
  - `DeskBase.tsx`: `CASE_LABEL` "CASE NO. 1937-07 · EARHART", `FOLDER` and `DeskBase`.
  - `Prints.tsx`: `MAP_PRINT`, `HOWLAND_PRINT`, `ITASCA_PRINT` and `RADIO_PRINT`, plus their labels. Every image area is exactly 800x620, so the anchors and built-in tags are exact.
  - `Placeholder.tsx`
  - `Underline.tsx`: `MarkerUnderline`, a red hand-drawn underline that draws on with progress.

Edited:
- `src/Root.tsx`: two imports plus the `Ep07` Composition, sized from the timeline, with `defaultProps={{ guides: false }}`.
- `package.json`: added `stills:ep07`, `render:ep05` (`out/ep05-db-cooper.mp4`) and `render:ep06` (`out/ep06-wow-signal.mp4`), in the same format as render:ep04.

Every beat runs through DeskStage, so each has a drift and push-in. Beat 1 uses SLOW_CAMERA and the rest use the default. All cue timing comes from `sfxLocal`/`sfxLocalAll`, so it follows timeline.json.

## Per-beat notes

1. **Hook** (the Ep06 layout, retexted):
   - "STILL UNSOLVED · CASE 07" types on the typewriter cue at 3.
   - The stencil title "LOST OVER / THE PACIFIC" lands on the thud at 24. Checked at f20: it stays in frame.
   - The ElectraOverSea print slides in with a paper clip on paper/engine at 61. The plane is a distant, climbing silhouette.
   - The sheet underneath is pre-typed "A. EARHART · JULY 1937".
   - UNSOLVED: dropScale 1.3, impact on the stamp cue at 188, just after "never found."
     - Measured on the f183 still (scale ≈1.29), its right edge is about x 908, 42 px clear of 950.
     - It settles at 193 and holds 6 frames to the cut.
2. **Route:**
   - The tab types "CASE NO. 1937-07 · EARHART" (typewriter at 3) over the resting Electra print.
   - The WorldRouteMap print slides in on paper (27), labelled "EXHIBIT A · ROUTE, 1937".
   - `progress` animates 0→1 (eased) from frame 43 to the VO end at 107. The route reaches Lae as "around the world" ends.
   - The built-in LAE and HOWLAND tags are on: 38 px at the 800-wide image, and the HOWLAND tag's right edge sits at about frame x 893.
3. **Crew:**
   - The map rests with the route ending at Lae, `ring={false}`.
   - A crew card slides in and types "PILOT: A. EARHART / NAVIGATOR: F. NOONAN" (typewriter at 3, frames 3–45) under "navigator Fred Noonan". Names only.
   - The pre-typed "7,000 MI TO GO" slip (Special Elite, 40 px) slides onto the open South Pacific on paper (30) and is pinned on the pin cue (56).
   - A red MarkerCircle then rings Howland (frames 64–94) over "seven thousand miles to go". The built-in ring is off, so the loop isn't stacked on it.
4. **Howland:**
   - The HowlandSpeck print slides in over the resting map on paper (0).
   - The tag "HOWLAND ISLAND · 2 JUL 1937" types (typewriter at 6, frames 6–48).
   - On "speck" (pin at 99, the pen tap), a red loop (r 64, as on the kit sheet) draws round the island over frames 97–123.
   - Keyword SPECK.
5. **Itasca:**
   - The ItascaCutter print slides in over the resting Howland print on paper (0).
   - The tag "USCGC ITASCA" types (typewriter at 4, frames 8–34).
   - Keyword COAST GUARD.
6. **Message (the clue):**
   - The RadioSet print slides in over the resting Itasca print on paper (0). Radio static plays at 30.
   - The Itasca log slip slides up and types "7:42 AM · WE MUST BE ON YOU / BUT CANNOT SEE YOU" (52 px, typewriter at 51, frames 51–95). Typing finishes before "cannot see you" is spoken (VO frames 95–127).
   - Only then, on the pin cue at 127 (just after "cannot see you."), the red underline draws under CANNOT SEE YOU (frames 126–140), followed by a red "?" (139–151).
   - Both are held through "Gas is running low." Keyword CANNOT SEE.
7–11. **Placeholders** on the folder: "8:43 AM · LINE 157 337", "SEARCH ENDS 19 JUL 1937 · NO TRACE", "TWO THEORIES · UNPROVEN x2", "2024 SONAR TARGET · RULED OUT" and "FOLDER CLOSES · CASE OPEN".

## Verification

- `npx tsc --noEmit`: 0 errors outside `src/longform`.
- I ran `npm run stills:ep07` with extra frames and viewed every beat 1–6 still, the placeholders and the end card.
  - The safe area holds: all type is at x ≤ 915 scene coords and 154 ≤ y ≤ 1330. The caption pills sit inside the guides and end at x ≤ 950.
  - The stamp drop is ≥20 px clear of 950 (about 42 px).
  - The title drop stays in frame.
  - The map tags are ≥32 px and inside the safe area.
- Fixes made after viewing:
  - Beat 3's 3-line pill covered the crew card. I re-split the chunks to "she had [seven thousand]" / "miles to go." (2 one-line pills) and tightened the card.
  - The beat 6 slip's pin covered "BE". I moved it to the corner and grew the type from 44 to 52 px, using a 0.56 em advance measured on the still so the underline sits exactly under CANNOT SEE YOU.
  - I dropped a red stripe on the crew card to keep RED to the allowed uses.
- Palette: RED appears only on the pins, stamp, marker loops, underline, "?", caption keyword and map route.

## Stills (docs/screenshots/)

- Mid-beat: `ep07-beat01.png` … `ep07-beat11.png`, `ep07-endcard.png`
- Extra frames:
  - Beat 1: `ep07-beat01-f20.png`, `-f183.png`, `-f198.png`
  - Beat 2: `ep07-beat02-f60.png`, `-f112.png`
  - Beat 3: `ep07-beat03-f50.png`, `-f90.png`, `-f125.png`
  - Beat 4: `ep07-beat04-f30.png`, `-f150.png`
  - Beat 5: `ep07-beat05-f95.png`
  - Beat 6: `ep07-beat06-f100.png`, `-f150.png`, `-f200.png`

## SFX/visual sync notes for Task 4

- Beat 1: the UNSOLVED stamp has only about 11 frames from impact to the cut (6 after it settles). This is the same as the ruling Task 2 accepted.
- Beat 3: the "7,000 MI TO GO" slip is pre-typed and arrives on paper (30), before "seven thousand" is spoken (from about 56). The pin (56) and the Howland loop (64–94) land on the phrase. There is no typewriter cue for the slip.
- Beat 4: the engine drone at 39 ("took off") has no dedicated visual. The print is already at rest.
- Beat 6: the pin SFX at 127 doubles as the pen tap for the underline. The slip's pushpin (about 48) and the prints' pins press in silently, as in Ep06.
- Beat 7 should rest `RADIO_PRINT` / `RADIO_LABEL` (parts/Prints.tsx) and use `RadioSet dim`. The beat 6 slip geometry is local to Beat06Message. If beat 7 wants the 7:42 slip resting, move SLIP into parts.

## Concerns

- The brief's "one red keyword per chunk" is implemented, as in Ep01–06, as one keyword per beat. Most pills therefore carry no red tag.
- Beat 8's provisional keyword is TWO WEEKS, so that "nothing" isn't keyed in beats 7 and 8 back to back. Task 4 may change it.
- The red loops on the dark map and sea prints read as dark red because of the multiply blend, the same as on the kit sheet.
