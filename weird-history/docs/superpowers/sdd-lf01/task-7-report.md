# Task 7 report: Chapter 3 "THE VOYAGE" (ch3 card + beats 3.1–3.13)

Status: DONE (with concerns listed below)

## Files

Created:
- `src/longform/lf01/chapters/ch3.ts` (30 lines): registers all 18 Chapter 3 beats.
- `src/longform/lf01/parts/ch3Parts.tsx` (269): Beach, Tent, Shelter (A-frame thatched hut that builds up row by row), Rain, RowBoat, GreySea, Newspaper, Bulwark, SeaPatch, nz.
- `src/longform/lf01/scenes/Ch3Sail.tsx` (237): 3.1 B31Packet, 3.2 B32Leith, 3.2a B32aPacked.
- `src/longform/lf01/scenes/Ch3Arrival.tsx` (219): 3.3 B33Landfall, 3.4 B34NoCity, 3.5 B35Real.
- `src/longform/lf01/scenes/Ch3Camp.tsx` (178): 3.6 B36Camp, 3.6a B36aShelters, 3.6b B36bSecond.
- `src/longform/lf01/scenes/Ch3Rain.tsx` (178): 3.7 B37Rains, 3.8 B38Mud, 3.8a B38aKing.
- `src/longform/lf01/scenes/Ch3Rescue.tsx` (185): 3.9 B39Belize, 3.9a B39aWarning, 3.10 B310Toll, 3.11 B311Home.
- `src/longform/lf01/scenes/Ch3Return.tsx` (118): 3.12 B312Papers, 3.13 B313Paris.

Modified:
- `src/longform/lf01/beats.ts`: added the `CH3_BEATS` import and the `...CH3_BEATS,` spread. Nothing else changed.

Untouched: src/kit/**, src/Root.tsx, package.json. No scene imports another scene.

## Beat notes (where each key visual lands)

All timing uses `wordAt` (beat-local frames).

### 3.1–3.2a: the departures
- **3.1:**
  - London quay with Regency well-wishers.
  - The HONDURAS PACKET casts off on "left"; the camera pushes to the hull on "Honduras".
  - "ABOUT 70 SETTLERS" CallOut on "seventy"; Tag "LONDON, SEPT 1822".
- **3.2:**
  - A harbour calendar flips SEPT→JAN 1823 around "months".
  - The camera pulls out to Leith; KENNERSLEY CASTLE is at the quay.
  - "AROUND 200 MORE" CallOut on "two"; Tag "LEITH, JAN 1823".
- **3.2a:** loading at the pier.
  - Tools drop in on "tools", SEED and CORN sacks on "seeds", and furniture and trunks on "everything".
  - A cargo net hoists a trunk aboard.

### 3.3–3.5: the arrival and the payoff
- **3.3:**
  - The ship reaches the coast and furls on "reached"; "THE COAST OF POYAIS" CallOut.
  - Cross-cut on "they" to a rail close-up with a telescope.
  - The iris opens on "capital" and zooms into the full St Joseph (the same StJosephFantasy as earlier beats).
- **3.4 (payoff):**
  - One building sinks on each "No" (frames 16/64/100/141), in this order: town and bank, cathedral, opera house, harbour.
  - Each sink has dust puffs, a small shake and a struck-through label (ST JOSEPH, CATHEDRAL, OPERA HOUSE, HARBOUR).
  - The camera nudges to each building.
  - A zigzag paper tear then wipes left to right and reveals the real BlackRiverJungle.
  - Verified at f8, 30, 40, 78, 114, 118, 145, 155, 160, 168 and 179.
- **3.5:**
  - BlackRiverJungle pans; glints land on the ruined huts on "ruined" and "huts".
  - MangroveFront and a Palm cover the flat beach and the jungle edge.
  - A foreground settler rises holding a tiny Poyais note.

### 3.6–3.6b: the camp
- **3.6:**
  - Beach camp with tents, fire, trunk and SEED sack.
  - A woman reads the guidebook; the guidebook inset appears on "mistake".
  - A ThoughtCloud with MacGregor in Cacique dress opens on "Cacique"; he tips his hat on "right".
- **3.6a:**
  - Shelter poles pop on "built"; thatch builds up across "leaves"/"branches".
  - A man at the waterline turns to look on "waited"; a glint on the empty horizon on "help".
- **3.6b:**
  - KENNERSLEY CASTLE sails in on "arrived".
  - A St Joseph ThoughtCloud appears on "expected" and collapses on "Instead".
  - The camera pans to the row of shelters and waving settlers on "found"/"shelters".

### 3.7–3.11: SOBER section
No comic SFX or poses, nobody shown ill, distant figures only, and slow or linear cameras throughout.
- **3.7:** the storm greys the beach in on "rainy"; rain gets heavier towards "malaria"/"fever"; four distant shelters and one dim lamp.
- **3.8:** Poyais banknotes soak in mud and a puddle (the same Banknote as earlier beats); raindrop rings; slow pull-back.
- **3.8a:**
  - The Mosquito King stands dignified against a soft halo (no sunburst).
  - The GRANT OF LAND scroll tears on "never", and the halves drift apart and down.
- **3.9:**
  - Grey dawn; the Belize schooner arrives (Tag "FROM BELIZE" on "Belize").
  - A second ship comes in after "Ships"; three rowboats ferry people out; the light dims slightly after "many".
- **3.9a:**
  - Map. A letter route runs Belize→London on "warned", with a LONDON pin on arrival.
  - The ROYAL NAVY ship pops on "Royal".
  - From "stopped", five emigrant ships turn back one after another (their routes turn brick).
  - "5 SHIPS TURNED BACK" on "five".
- **3.10:**
  - PlainCard reading "ABOUT 180 OF 250 / DID NOT SURVIVE": no stamp, still.
  - Fades in over 0–45 and out over 252–277. Music is out (existing music.json).
- **3.11:** one ship on a grey sea, no sun, slowly sailing away; linear camera.

### 3.12–3.13: London (tone lifts slightly)
- **3.12:**
  - London street; a survivor talks to a reporter.
  - Newspapers drop in on "newspapers", "defended" and "blamed".
- **3.13:**
  - The Poyais land office is shut; the reporter is at the door.
  - The carriage drives off (from "slipped"), with dust on "before". Tag "→ PARIS" on "Paris".

## Stills viewed and fixes made

Every Chapter 3 still was rendered with `scripts/render_lf01_stills.mjs` and viewed. Extra frames were also viewed: 3.3 f40/125/140, 3.4 (11 frames listed above), 3.5 f115, 3.6 f150/215, 3.6a f40/90, 3.6b f60/100/150/250, 3.7 f20, 3.8a f40/90/250, 3.9 f250, 3.9a f20/100/230, 3.10 f10/200, 3.12 f80/290 and 3.13 f40/150.

Fixes:
- **Ship sea strips:** ship `sea` strip boxes are replaced by Water bands or SeaPatch.
- **3.1:** recomposed (quay and figures in the foreground).
- **3.2:**
  - calendar logic rewritten;
  - the castle was too big, so it was scaled down.
- **3.2a:** empty sky and overlapping figures fixed (rigging, skyline, gulls).
- **3.3:**
  - the coast no longer looks blocky;
  - the rigging no longer crosses the iris.
- **3.4:**
  - the HARBOUR label was clipped, so it was moved;
  - the jungle edge showed during the tear, so the scene was set to 1920 wide with a Palm cover.
- **3.5:**
  - the flat beach is covered by MangroveFront;
  - the world edge no longer shows (camera limited).
- **3.6:**
  - the guidebook inset no longer covers the woman's face;
  - the smoke no longer looks like clouds.
- **3.6a:** shelters no longer look like laundry racks (redesigned as A-frame thatched huts).
- **3.6b:**
  - the jungle no longer looks like it floats in the sea (tall layers added);
  - a hard-edged khaki block was narrowed and covered with a Palm;
  - the hull-cover rect is limited to the hull.
- **3.9:** the sun sat behind the mast, so it was moved (sunX 0.6).
- **3.9a:**
  - a stray Black River dot next to the ROYAL NAVY label was removed;
  - the "5 SHIPS" text no longer overlaps ships (moved up);
  - the fifth route moved so its ship no longer overlaps another ship or sits on the South American coast.

## Verification

- `npx tsc --noEmit`: clean.
- **Stills:** all Chapter 3 stills rendered and viewed (docs/screenshots/lf01-beats/3.*.png).
- **Cast07 regression:** CastSheetEp07 md5 = eabab0e2ea7bec53eb5cae466968ff42 (matches cast07.md5).
- **File sizes:** all files are ≤ 269 lines.

## Concerns

1. **Invented newspaper names.** The mastheads and headlines in 3.12 are invented (THE CITY HERALD, THE METROPOLITAN, THE TOWN CRIER) to avoid misattributing real papers. The headlines paraphrase the VO.
2. **"5 SHIPS TURNED BACK"** (3.9a) is on-screen text that SCRIPT.md does not specify; it restates the VO.
3. **Hats.** The Settler1820 man's round hat (a Task 4 figure) reads slightly bowler-like at large scale (3.5 foreground, 3.6). It was not changed because it is outside scope.
4. **3.3 iris frame.** St Joseph's own frame border is briefly visible inside the iris while it zooms in.
5. **3.4 sun.** The StJosephFantasy sun disc and sunburst stay after every building is gone. This reads as an empty sky until the tear (intentional, but noted).
6. **Kit carriage emblem.** The carriage in 3.13 carries an "N" emblem from the kit (src/kit, not editable here). It may read as Napoleonic.
7. **3.6b clutter.** The ThoughtCloud tail puffs overlap the ship's rigging.
8. **Stills only.** No full motion render was made, so tear timing, camera easing between keys and rowboat pacing are unverified in motion.

## Fix round 1

Fixes requested by the controller review:

1. **3.9a on-screen text.** It now reads "5 MORE SHIPS STOPPED", matching the VO ("stopped five more emigrant ships").
2. **3.4 strike and sink now match.**
   - Each "No" drives one shared `hit(at)` ramp: an 8-frame window from No−2 to No+6, eased out.
   - That ramp strikes the label and sinks its building on the same frames, so the line and the picture agree.
   - This also corrects the old timing: the sink used to run 13 frames with an ease-in, so the harbour stayed almost fully visible while its label was already struck (f145).
   - The camera shake is re-keyed to the same start.
3. **3.4 sky fade (concern 5 resolved).**
   - After the last building goes, a plain mustard sky fades over St Joseph's sun and rays, from No4+6 to No4+18 (frames 147–159).
   - The struck labels stay on top.
   - The fade finishes just as the paper tear starts (No4+16 = 157), so the tear opens from a plain promised sky onto the jungle.

Re-rendered and viewed:
- 3.4 at f14, 20, 62, 68, 98, 104, 141, 145, 152, 162 and 168: each building disappears with its strike; at f145 the harbour and its ships are gone with the HARBOUR strike; at f162 the sky is plain; at f168 the tear is running.
- 3.9a (default frame and f230).

Checks:
- `npx tsc --noEmit`: clean.
- CastSheetEp07 md5: eabab0e2ea7bec53eb5cae466968ff42 (match).
