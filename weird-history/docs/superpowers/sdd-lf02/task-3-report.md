# Task 3 report: LF02 figures, props and cast sheets

Status: DONE_WITH_CONCERNS (all acceptance criteria met on the sheets; concerns are minor and listed at the end).

## Files
New:
- `src/longform/figures/MoonHoaxPeople.tsx`: the people (on the LF01 `regencyRig` Person rig).
- `src/longform/figures/MoonCreatures.tsx`: the man-bat, bison, unicorn and beaver.
- `src/longform/figures/MoonPlaces.tsx`: the Moon world, both telescopes and the Cape.
- `src/longform/figures/NewsProps.tsx`: The Sun and every printed prop.
- `src/longform/figures/NYC1835.tsx`: the New York street, Sun office, tavern, oil lamp and horse cart.
- `src/longform/CastSheetLF02.tsx`: sheets `CastSheetLF02a/b/c`.

Edited (only this shared file): `src/longform/LongformRoot.tsx` now has an import and 3 `<Still>` registrations, `CastSheetLF02a/b/c`, at 1920×1080.
Not touched: `src/kit/**`, `src/longform/kit/**`, existing figures, `lf01/`.

Sheets: `docs/screenshots/lf02-cast-a.png` (people), `lf02-cast-b.png` (the Moon), `lf02-cast-c.png` (New York, the Cape and the paper).

## Verification
- `npx tsc --noEmit`: passes.
- `CastSheetEp07` md5 = eabab0e2ea7bec53eb5cae466968ff42 (matches).
- `LF01Thumb` md5 = f93e0a92f36430d161c23eae13d71176 (matches).

## Conventions
- Every figure is `x y scale facing` plus pose props. Ink widths go through `useInk` (lfShared), which is built on `strokeFor`/`useScreenScale`. Nested figures are wrapped in `ParentScale.Provider`.
- People use the kit RIG: feet at y = 0, scale 1 ≈ 300 px to the crown. The newsboy is ≈ 0.68 of that.
- Palette inks only. The "brown" animals are khaki with a brick halftone. The man-bats' copper is brick with a mustard halftone. Their wings are khaki membrane with mustard finger bones.
- Props are centred on (x, y) unless their doc comment says otherwise. Scenes take `width height` and draw from (0,0).

## Exported components (props beyond x/y/scale)
MoonHoaxPeople.tsx
- `Locke {facing, pose: "write"|"stand"|"drink"|"gesture", desk=true, hat=false, flicker, expression}`. "write" draws a tall slant-top standing desk with an oil lamp; the nib is at `LOCKE_QUILL_AT`. Spectacles, curly dark hair, navy2 tailcoat, brick waistcoat.
- `Herschel {facing, pose: "observe"|"read"|"smile"|"sigh"}`. "read" and "smile" hold the pamphlet. `HERSCHEL_EYE` is the eye point in "observe".
- `BenDay {facing, pose: "press"|"stand"}`. Printer's apron and a folded-paper cap. `BENDAY_GRIP` is where his hands are in "press".
- `Poe {facing, pose: "write"|"glower", moustache=false}`. He is clean-shaven in 1835; use `moustache` for 1844.
- `Newsboy {facing, pose: "shout"|"run", phase}`. "run" has its own longer-stride leg cycle.
- `Reader1835 {facing, variant: "man"|"woman"|"gent", pose: "read"|"point"|"gasp", tint?: "navy"|"navy2"|"brick"|"khaki"}`. The woman wears a poke bonnet, a pelerine and leg-of-mutton sleeves.
- `Professor {facing, pose: "stand"|"knock"|"shrug", variant: 0|1}`. The two variants make the Yale pair distinct. `PROF_KNOCK_AT` is the knocking fist.

MoonCreatures.tsx
- `ManBat {facing, pose: "stand"|"wings"|"talk"|"eat", wing?: 0..1, phase, silhouette=false}`. `wing` unfolds the wings from a cloak to fully spread, so animate it for C.4 and 2.12. `silhouette` draws a solid ink shape for the cold open against the Moon. Scale 1 ≈ 300 px tall; use ≈ 0.7 × a human's scale for "four feet".
- `MoonBison {facing, graze=0.6, phase}`. It has the fleshy forehead "veil".
- `MoonUnicorn {facing, headTurn 0..1, graze, phase}`: a navy2 goat with a single mustard horn and a beard. `headTurn` flips the head to look back (2.8).
- `BipedBeaver {facing, pose: "walk"|"carry", phase}`.

MoonPlaces.tsx
- `Moon {x, y, r, craters=true, glow=0.5}`.
- `MoonLandscape {width, height, layers?: ("cliffs"|"forest"|"lake"|"flowers")[], pan, waveT, earth=true}`. The sky is always drawn. Waves roll in and surf breaks with `waveT`. Parallax is 0.2, 0.45, 0.6 and 1 for the four layers.
- `SapphireTemple {glow 0..1, t}`.
- `BeaverVillage {chimneys 1–6, smokeT}`.
- `Telescope1835 {lensDiameter=300, burning 0..1, men=true}`. Burning goes beam (0.1+), then flame (0.35+), then smoke (0.6+). Two tiny Reader1835 figures stand beside it for scale.
- `HerschelTelescope {facing}`: the real 20-ft reflector in its pole frame. `HERSCHEL_EYEPIECE` is the eyepiece point.
- `CapeObservatory {width, height, t, pan, telescope=true}`: Table Mountain, the Southern Cross with the Pointers, the Magellanic Clouds, the Feldhausen house and the telescope.

NewsProps.tsx
- `SunPage {day 0..6, date?, headline?, sub?, highlight 0..1, rot, furniture=true}`. The page is 600×840 at scale 1.
  - Masthead "THE SUN." between two rising-sun devices; "VOL. II." / "PRICE ONE CENT."; date line "NEW-YORK, TUESDAY, AUGUST 25, 1835."
  - Default headline "GREAT ASTRONOMICAL DISCOVERIES". Day 1's subhead is the real 1835 one ("LATELY MADE BY SIR JOHN HERSCHEL, L.L.D. F.R.S. &c. AT THE CAPE OF GOOD HOPE."); days 2–6 say "[CONTINUED.]".
  - Day 4 has a bigger headline and darker columns. Day 0 is the folded cold-open copy dated Aug 25.
  - Dates come from `SUN_DATES`: 25 Tue, 26 Wed, 27 Thu, 28 Fri, 29 Sat, 31 Mon.
  - `highlight` puts mustard "24 FEET / 7 TONS / 18 INCHES" boxes over the columns (3.5).
  - `headline` and `date` overrides cover 4.8's 1844 balloon page and 4.3's "HOAX!".
- `SunMasthead {w, size}` (for reuse), `Greek` (greeked columns), `SUN_DATES`.
- `Pamphlet {stack, rot}`: the 1835 reprint, with a man-bat roundel.
- `HeraldMasthead {name="THE HERALD", page, rot}`.
- `CirculationChart {value 0..1, rivals, title}`: a ledger chart for 1833–36 with no y numbers. The August 1835 jump is at x ≈ 0.72.
- `HandPress {pullT}`: a Washington-type press. `handPressBarEnd(pullT)` gives the bar handle position.
- `SpecimenLabel {text="VESPERTILIO-HOMO", sub}`.
- `JournalCover {fade}`: "THE EDINBURGH JOURNAL OF SCIENCE · SUPPLEMENT".
- `GrantPortrait {name}`: an empty dashed silhouette with "?".
- `CelestialBook {title="CELESTIAL SCENERY", figure?, figureLabel}`.
- `MessengerMag {story="HANS PHAALL"}`.
- `Balloon {kind: "round"|"airship", phase}`.
- `LetterPile {count}`.
- `Lithograph {caption="LUNAR ANIMALS AND OTHER OBJECTS", phase}`.
- `PriceCard {front="6¢", back="1¢", flip}`.
- `HeadlineStrip {text, tone, rot}`.
- `CalendarPage {month, year, tear}`.

NYC1835.tsx
- `NYStreet1835 {width, height, night, pan, t, moon?: 0..1, signs, cart}`.
  - Federal red-brick row houses (2–3 storeys, dormers, white lintels, fanlight doors and stoops), shop signs, and a church steeple beyond.
  - Brick sidewalk and cobbles, wooden posts with whale-oil lanterns, a horse dray. No gas lamps.
  - `moon` raises the Moon over the roofs (4.12).
- `SunOffice {lit, bills}`: "THE SUN" signboard, with "MOON!" bills in the windows.
- `Tavern {t, notebook}`: the table top is at y = -150.
- `OilLamp {lit, t}`.
- `HorseCart {facing, phase}`.

## Acceptance criteria (checked by viewing the renders)
- **The man-bats read at 25%:** they do (sheet b, three small figures). The spread-wing pose reads clearly. With the wings folded, the khaki cloak edges still separate them from a plain figure, though the spread or partly spread pose is the stronger read at small sizes.
  - They are dignified and whimsical: small gentle human faces framed in copper hair, no fangs, no ears, no claws.
- **New York reads as pre-Civil-War, not Victorian London:** yes. It is low Federal brick with dormers, a Georgian steeple, cobbles, wooden oil-lamp posts and a dray. There is no brownstone, no gas and no fog.
- **The Sun's headlines are legible at 1080p:** yes. The day-1 page at 0.6 scale is easy to read, and even the day-0 page at 0.3 shows "THE SUN." and "GREAT ASTRONOMICAL DISCOVERIES".
- **1830s dress:** tailcoats, top hats, low round hats, poke bonnets and leg-of-mutton sleeves. No bowlers.

## Known weaknesses / concerns
1. **Herald name.** Bennett's 1835 paper may have been titled "The Morning Herald" at first. The prop defaults to the neutral "THE HERALD", and `name` can override it.
2. **CelestialBook and the fact-check.** Thomas Dick's *Celestial Scenery* (with the ≈4.2 billion lunar inhabitants) was published in 1838, after the hoax. So script line 3.6 ("had even estimated") may need a fact-check ruling.
   - The prop's title is a parameter, and `figure` is off by default. The cast sheet shows "4,200,000,000" only as a sample.
3. **No dedicated Herald editor (Bennett) figure.** Use `Reader1835 variant="gent" expression="stern"`, or Locke's rig, for 3.8.
   - Likewise the rival reporter in 4.3: use the LF01 `Reporter` (RegencyTown, an 1823 round hat that is still period-fine) or a `Reader1835` man.
4. **Unchecked alignments.** HERSCHEL_EYE and HERSCHEL_EYEPIECE have not been lined up in a composed shot. The same goes for BENDAY_GRIP against `handPressBarEnd`. The scene builder should check both.
5. **Partly invented on-screen text, all clearly illustrative:**
   - the day 2–6 "[CONTINUED.]" subheads;
   - the "PRICE ONE CENT" Herald dateline (the Herald was also a penny paper);
   - "OFFICE OF THE SUN · DAILY · ONE CENT";
   - the shop signs, "No. 4" on the specimen card, and the 6-cent rival line on the chart (no numbers).
   - The pamphlet title follows the real headline. The lithograph caption follows the real 1835 print's title.
6. **Drawing quirks:**
   - The unicorn's head-turn flips the head flat (a poster-style turn, not a 3/4 view).
   - The Telescope1835 flame and smoke are busy at small scale but read fine at full frame.
   - The MoonLandscape lake fills the right half, so with `layers={["cliffs","lake"]}` the left ground is plain khaki.
7. **Interchangeable heads at a glance:** Locke and Herschel share a silhouette (dark hair, navy tailcoat). They are told apart by Locke's spectacles, curly hair and brick waistcoat against Herschel's high collar, black stock and mustard waistcoat. They never share a scene in the script.
