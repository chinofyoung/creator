# Task 3 report: LF01 figures, props and cast sheets

Status: DONE (with concerns below)

## Files
New, all under src/longform/figures/:
- common.tsx: FW 1100 / FH 620 viewBox, FigSvg, LampBg, NightSky, RainW (drift-animated), CloudBank, posable `Silhouette` (Skeleton + Dress, rim-lit, faceless)
- people.tsx: CooperSilhouette, CooperFigure, COOPER_POSES, Attendant, AttendantFigure, ATTENDANT_POSES, CabinAisle, SearchTeam, Huey, CompositeSketch, StairFlight, KneelingChild, ForestStrip
- aircraft.tsx: Boeing727, Jet727Livery, Jet727Rear, AftStairs, Parachute, Canopy, BackPack, ChestReserve
- objects.tsx: Briefcase, MoneyBag, CashBundle, CashBundleGlyph, ClipOnTie
- papers.tsx: Note, Ticket, FBIMemo, NewspaperClip
- places.tsx: ForestNight, ColumbiaRiverbank, MapSWWashington, mapXY, mapPoint, MAP_PLACES
- index.ts: barrel
- CastSheetLF01.tsx: CastSheetLF01a / CastSheetLF01b (+ CELLS_A / CELLS_B)

Edited: src/longform/LongformRoot.tsx. It now registers the Stills `CastSheetLF01a` and `CastSheetLF01b` at 1920x1080.

Sheets: docs/screenshots/lf01-cast-a.png (aircraft and figures) and docs/screenshots/lf01-cast-b.png (props, places and papers).

## Conventions
- **Scene figures** draw a duotone print into a 1100x620 viewBox that slices to fill its box. Full-frame they show almost everything. Inside a squarer EvidencePrint the centre band (about x 200 to 900) survives, so subjects sit there.
  - Shared props are `FigureScene = { w?, h?, drift?, x?, y?, scale? }`.
  - w/h are the box size in px; omit them to fill 100%.
  - x/y/scale move the subject inside the 1100x620 space.
  - drift 0..1 moves rain, cloud and smoke, so drive it from the frame for motion.
- **Paper props** (Note, Ticket, FBIMemo, NewspaperClip, CompositeSketch) are absolutely positioned in frame px and CENTRED on (x, y), like TypedTag. They also take scale and rot. `typed` / `draw` 0..1 animates them; drive it from the frame.
- No component reads the frame. Every animated prop is a 0..1 value.
- Red appears only as marks: the map's flight path, loop, search ring and Lewis arrow, and the board pins on the sheet. Prints are slate duotone, using only the kit's D0 to D6, INK, PHOTO and MANILA. No new hues.
- No faces anywhere:
  - Cooper is a rim-lit silhouette, with only a white shirt V, a narrow tie with a clip, an optional raincoat, fedora and sunglasses-as-tone.
  - Attendants are silhouettes in a 1971 skirt uniform, with a flip hairdo and a small cap.
  - The child is a hunched figure seen from behind.
  - The sketch has a head outline, hair and a sunglasses outline only.
- The livery is generic early-70s: a light crown, a dark cheatline, and a dark tail with a pale band. No names or logos. The ticket says "PASSENGER TICKET AND BAGGAGE CHECK" and has no airline mark. The airline name only appears if it is typed in through `text`.

## Exported signatures
- `Boeing727(FigureScene & { view?: "side"|"rear"|"tarmac"; stairs?: 0..1; lights?; rain?; gear?; bg?: "auto"|"none"; tilt? })`
  - "rear" is the C.2 low angle on the tail with the stair hanging.
  - "tarmac" is the floodlit wet apron. Gear is on by default there.
- `AftStairs(FigureScene & { open?: 0..1; wind?: 0..1; figure?; vane?: 0..1; forest? })`. `vane` swings the Cooper vane paddle down, with airflow arrows (3.9). For the diagram, use `open={0} forest={false} x={860} y={200} scale={2}`.
- `CooperSilhouette(FigureScene & { pose?: "seated"|"standing"|"stairs"|"jump"; hat?; raincoat?; sunglasses?; cigarette?; bg?: "auto"|"none" })`. Each pose has its own backdrop:
  - seated: row 18 with a glass and smoke
  - standing: under one terminal light, carrying the briefcase
  - stairs: on the aft stair with the bag at the waist and the chute on
  - jump: falling into cloud
- `CooperFigure({ pose, x, y, scale, hat, raincoat, sunglasses, briefcase?, chute?, waistBag?, fill?, rim? })` draws a bare SVG <g>, feet at (x, y).
- `Attendant(FigureScene & { pose?: "standing"|"walking"|"seated"|"reaching"; handbag?; bg? })` is set in a receding 727 aisle (`CabinAisle`). `AttendantFigure` is the bare <g>.
- `SearchTeam(FigureScene & { n?; progress?: 0..1; helicopter?; rain? })`: poncho searchers walking, with an Army Huey.
- `CompositeSketch({ x, y, scale?, rot?, draw?: 0..1, label?="ARTIST'S SKETCH" })`
- `Briefcase(FigureScene & { open?: 0..1; wires? })`. Use open 0.25–0.35 for "just enough". It shows banded cylinders, a battery and wires.
- `Note({ x, y, text: string|string[], folded?: 0..1, scale?, rot?, typed?, size? })`. folded 1 means folded in half; animate 1 to 0 to unfold.
- `MoneyBag(FigureScene)`
- `CashBundle(FigureScene & { rotted?: 0..1; count?: 1..3; ground?: "desk"|"sand" })`. `CashBundleGlyph({ seed?, rotted?, sand? })` is the <g> version.
- `Parachute(FigureScene & { open?: 0..1; packed?; count?; figure? })`. 0 or packed gives a back pack plus a chest reserve on a table; more than 0 gives a round canopy inflating in a night sky.
- `Ticket({ x, y, text, scale?, rot?, typed?, size?=28 })`. Three typed lines fit the field rows.
- `ClipOnTie(FigureScene & { rot? })`: on evidence cloth with a scale ruler; the tie clip has a pale round inlay.
- `ForestNight(FigureScene & { width?, height?, rain?, parallax?: 0..1, descend?: 0..1, dark?: 0..1 })`. descend comes down through the cloud deck (2.12); dark is for 5.11.
- `ColumbiaRiverbank(FigureScene & { sand?=true, dig?: 0..1, child?, dredge?, digger? })`. dig of 0.5 or more uncovers three rotted bundles. dredge and digger are the 4.7 theory shots; digger turns the scene to dusk.
- `MapSWWashington(FigureScene & { focus?: "region"|"search"; flightPath?; loop?; search?; lewisArrow?; marks?; labels?; tenaBar? })`
  - All layers are 0..1 and drawn in red marker.
  - "region" frames Seattle to Portland, with TO RENO ↓ and the peaks (St Helens as it was before 1980).
  - "search" frames the Lewis River, LAKE MERWIN, ARIEL and TENA BAR. Its Lewis arrow meets the Columbia below Tena Bar.
  - `mapPoint(place, focus)` returns box fractions for strings and circles. `mapXY(lon, lat, focus)` returns viewBox coordinates.
- `FBIMemo({ x, y, text, subject?="NORJAK", date?, to?, from?, scale?, rot?, typed?, size?, redact? })`
- `NewspaperClip({ x, y, headline, deck?, dateline?, scale?, rot?, photo?, illustrative?=true, w?, headlineSize? })`. It auto-shrinks the headline to 3 lines and adds a typed "ILLUSTRATIVE" slip.
- `CastSheetLF01a` / `CastSheetLF01b` take `{ solo?: cellKey; guides?: boolean }`. solo renders one cell full-frame. Cell keys are in CELLS_A / CELLS_B.

## Verification
- Whole-project `npx tsc --noEmit`: clean (exit 0, no errors anywhere).
- Shorts KitSheet md5 is 4de89468d08072c0269fa4c61085e814, which matches docs/superpowers/sdd-lf01/kitsheet.md5.
- I viewed both sheets and solo renders of the sketch, Cooper stairs, Cooper seated, aft stairs, briefcase, vane, papers, Tena Bar and the packed parachute. I iterated twice and fixed:
  - the briefcase clip-path cancelling out (the interior was invisible) and the case's size
  - the ticket's field labels overlapping the typed text
  - the newspaper headline running into the photo (it now auto-fits)
  - Cooper's feet sitting off the stair
  - the robot-like kneeling child (replaced with a hunched back-view figure)
  - the barrel-looking parachute pack (replaced with a new BackPack with harness and D-ring)
  - the Cooper vane being drawn off-screen

## Weaknesses / notes for Task 4+
- The silhouettes are built from stroked limbs. They read well small and in prints, but look stiff at full-frame close-ups, especially the jump pose and the searchers' ponchos. Keep figures at mid or long distance.
- The Boeing727 "side" view reuses the kit Jet727 silhouette. The livery is deliberately dim at night (lit=0.28) and reads properly only in "tarmac".
- AftStairs full-frame crops the jet heavily (scale 2.9). The tail cone sits near the left edge, so in a square print pass x/scale to recentre.
- Parachute "open" is a fairly flat dome. The default has no figure under it, which avoids implying survival. Only use `figure` for the explicitly labelled survival theory.
- The CompositeSketch has a sunglasses outline (descriptions mention dark glasses). Pass a different design if the reviewer wants it fully blank; there is no prop for that yet.
- The map coastline and Puget Sound are coarse simplifications, so it is not a survey map. The flight path is approximate (as in the kit) and the "search" ring is schematic. Label the shot as an approximate route.
- The Note's 3D fold shows edge-on at folded 0.5. Animate through it quickly.
- The scratchpad is shared with other agents; my temporary files are prefixed lf01c-.
