# Task 8 report: Chapter 4 "AGAIN" + end card

**Status:** DONE

## Files

### Created
- `src/longform/lf01/chapters/ch4.ts`: `CH4_BEATS`, which registers all 15 beats (4.1–4.11, plus 4.5a, 4.6a, 4.7a and 4.9a).
- **Scenes:**
  - `src/longform/lf01/scenes/Ch4Paris.tsx`: 4.1, 4.2, 4.3
  - `src/longform/lf01/scenes/Ch4Trial.tsx`: 4.4, 4.5, 4.5a
  - `src/longform/lf01/scenes/Ch4Decline.tsx`: 4.6, 4.6a
  - `src/longform/lf01/scenes/Ch4Caracas.tsx`: 4.7, 4.7a, 4.8
  - `src/longform/lf01/scenes/Ch4Legacy.tsx`: 4.9, 4.9a
  - `src/longform/lf01/scenes/Ch4Finale.tsx`: 4.10, 4.11
- **Parts:**
  - `src/longform/lf01/parts/ch4Paris.tsx`: ParisSkyline (Notre-Dame and a dome, no Eiffel Tower), ParisRow, Globe, FleurWall, DockRail, Portico, BrassPlate, VerdictStamp
  - `src/longform/lf01/parts/ch4Court.tsx`: the courtroom set
  - `src/longform/lf01/parts/ch4Caracas.tsx`: Avila, ColonialRow, CaracasCathedral, Bunting, Candle, MourningBow, CoffinParty
  - `src/longform/lf01/parts/ch4Map.tsx`: the AmericasMap poster map

### Modified
- `src/longform/lf01/beats.ts`: one import and one spread (`...CH4_BEATS`).
- `src/longform/figures/macgregorParts.tsx`: the one allowed fix.
  - The "old" outfit now draws a bare head with receding grey/white hair: a back fringe, side tufts, whiskers, and a thin strand over the crown.
  - The old bald-crown plate and the forehead wrinkle are removed.
  - Other outfits are untouched. An ffmpeg difference image of cast sheet A, before and after, shows only the two OLD heads changed. The new render is at `docs/screenshots/lf01-cast-a.png`.

## Beats (all word-synced with `wordAt`, full-width worlds, camera always moving)

- **4.1 Paris, 1824.**
  - The camera glides along a Paris street: skyline with Notre-Dame and a dome, a row of houses.
  - The "NOUVELLE NEUSTRIE" office gets a brass plate on posts on "company".
  - The map and bond appear in the windows on "land" and "bonds".
  - MacGregor walks in and tips his hat to his French partners on "partners", and a queue of French investors forms on "investors".
- **4.2 The same playbook.** A triptych: the banknote, the French guidebook with an "EN FRANÇAIS" call-out, and cheering French investors. The camera moves panel to panel, then pulls out.
- **4.3 Passports.**
  - A passport office with a "BUREAU DES PASSE-PORTS" sign.
  - The clerk writes, checks the globe on "officials", and is puzzled on "never".
  - The passport stack grows, and the queue slides in on "Dozens".
  - A close-up passport card gets a "?" on "Poyais", then a "POYAIS?" call-out.
- **4.4 Arrest, then trial.**
  - Night street, tag "1825". Gendarmes close in on "arrested" with a "HALTE !" call-out.
  - A whip pan to the courtroom (tag "PARIS, 1826"), with the gavel on "trial".
- **4.5 Acquitted.**
  - Gavel, then the paper-slip stamp "ACQUITTED".
  - Pan to the partner, who gets "CONVICTED".
  - Whip to the steps of the Palais de Justice under a sunburst; MacGregor descends, tipping his hat.
- **4.5a London crash, 1825.**
  - A "FOREIGN LOANS" board. The bonds fall: Poyais first, then the real ones.
  - A thick brick price line plunges, with an arrowhead.
  - "WORTHLESS" stamp; papers fall; investors look dazed.
- **4.6 Smaller and smaller.**
  - A big land office shrinks to a small office, then a booth, then a crate with one pamphlet. Customers go 4 → 2 → 1 → 0.
  - A calendar riffles 1827 → 1837; tag "BACK IN BRITAIN".
- **4.6a Still selling, 1837.** A dusk alley with a faded crooked "POYAIS" sign and a flickering lamp. Old MacGregor peeks out of a door holding a 1837 land certificate on "land".
- **4.7 Caracas, 1838.**
  - A voyage map to Caracas, then a cross-fade on "where" to the plaza (Ávila, colonial row, cathedral).
  - A thought-cloud memory of the riding general on "remembered".
  - A citizenship certificate, a "GENERAL" call-out, and a two-coin stack with "PARTIAL".
- **4.7a Josefa.** Quiet. The oval wedding portrait; a black ribbon and mourning bow fade in on "died"; two candles; a "JOSEFA · MAY 1838" plaque; slow push-in.
- **4.8 Funeral, 1845.** Respectful and muted.
  - The cathedral bell swings and an honour guard presents arms (puffs on "honours").
  - A distant procession (coffin, soldiers, drooped standard) walks across.
  - Mourner silhouettes only at the frame edges; the camera stays wide.
- **4.9 Never punished.** A frame-exact copy of the cold-open hold C4Hold:
  - same desk, note at (960,540) rotated -2 at scale 2.4;
  - camera {930,530,1.0} → {960,546,1.1} over 96 frames with sine in-out;
  - vignette 0.35 → 0.85 over 80 frames.
- **4.9a New nations.**
  - Opens tight on Central America with a "?" on "believe".
  - Pulls out to a poster map of the Americas. The empire tint drains and the "SPANISH EMPIRE / PORTUGUESE BRAZIL" labels are struck through on "changing".
  - A "NEW NATIONS" ledger slides in. Eight real nations (1816–1825) appear as pins and rows from "nations" to "years".
  - Then "1822 POYAIS" (mustard pin, red row) on "one", with a glint on "strange".
- **4.10 Poster.**
  - Opens close on a patent-medicine "TONIC" bottle, stamped "FAKE" on "fake".
  - The bottle zips off on "sold", a brick/mustard sunburst blooms, and the camera pulls out.
  - Then the poster builds:
    - "POYAIS" title (whole);
    - "A WHOLE COUNTRY" ribbon and the flag (country);
    - banknote (money);
    - map (maps);
    - bond (government);
    - guidebook opening at centre with a flare (future).
  - Poster border.
- **4.11 The coast today.**
  - The Black River at sunset, with no huts or mosquitoes.
  - The camera rises and widens from {820,700,1.45} to {960,540,1.0}.
  - The flat beach is dressed with two palms, foreground jungle leaves and mangroves.
  - Gulls; tag "BLACK RIVER, HONDURAS" on "Honduras"; glints on Jungle / river / sea.
- **ch4 / E:** rendered by LF01.tsx (ChapterCard "IV · AGAIN", LongformEndCard). I checked both stills.

## Music / end card
No change needed. The last bed in music.json runs 11507–15871 (= TOTAL_FRAMES) with fadeOutFrames 90, so the music fades to silence over E's last 3 s. E is 180 frames (6 s).

## Verification
- `npx tsc --noEmit`: clean.
- **Stills:** the middle frame of every ch4 beat, plus ch4 and E, in `docs/screenshots/lf01-beats/`. Extra frames on motion beats (4.1, 4.4, 4.5, 4.5a, 4.6a, 4.7, 4.8, 4.9a ×4, 4.10 ×4, 4.11 ×2). All viewed, and the issues they showed were fixed.
- **Shorts regression:** the CastSheetEp07 md5 is `eabab0e2ea7bec53eb5cae466968ff42`, which matches `cast07.md5`.
- **Placeholder check:** 73 segments and 67 registered beats. The only unregistered IDs are T, ch1–ch4 and E, which LF01.tsx renders as title, chapter and end cards. **No beat renders Placeholder.**
- **File sizes:** every Ch4 file is ≤ 262 lines. No scene imports another scene.

## Concerns
- **4.11:** the kit's BlackRiverJungle still has a fairly plain sand area mid-left. It is dressed with palms and foreground foliage rather than cropped, because the camera ends wide on the whole coast.
- **4.9a:** the map is a stylised, coarse coastline. Nation pins are at capital cities. The "CENTRAL AMERICA" pin is at Guatemala City.
- **4.10:** the "TONIC" bottle is an invented generic stand-in for "a fake product". It is not in the script's prop list.
- **4.9:** it is an exact visual copy of C4Hold, sheen included: C4Hold has no sheen, so 4.9 has none either.
