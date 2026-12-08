# Task 4 report: LF01 figures, props, places + cast sheets

Status: DONE. `npx tsc --noEmit` passes, the four cast sheets render, and the Shorts regression md5 matches.

## Files

New, all in `src/longform/figures/` (each file is under 360 lines):

| File | Contents |
|---|---|
| `lfShared.tsx` | `useInk`, `clamp01`, `rnd`, `overprint`, `SKIN_DEEP`, `Txt`, `starD`, `PoyaisCrest` |
| `macgregorParts.tsx` | MacGregor's head and face, hats (`Shako`, `GeneralHat`, `CaziqueHat`, `TopHat`, `HatFor`), `OUTFIT` inks |
| `macgregorBody.tsx` | MacGregor's coats (`Behind`, `Torso`, `Over`, `BackEpaulette`) and `Epaulette` |
| `MacGregor.tsx` | `MacGregor` (all poses, including ride with a horse and swim on a log) |
| `MosquitoKing.tsx` | `MosquitoKing` |
| `Poyais.tsx` | `Banknote`, `Bond`, `PoyaisFlag`. It also re-exports the paper props from PoyaisDocs. |
| `PoyaisDocs.tsx` | `Guidebook`, `GrantScroll`, `Passport` |
| `Places.tsx` | `StJosephFantasy`, `BlackRiverJungle`. It also re-exports the set pieces from PlacesProps. |
| `PlacesProps.tsx` | `RuinedHut`, `LandOffice`, `PrintingPress`, `BondBoard` |
| `Ships.tsx` | `SailingShip` |
| `Regency.tsx` | `Settler1820`, `Trunk`. It also re-exports the RegencyTown figures. |
| `RegencyTown.tsx` | `Investor`, `Shoemaker`, `Clerk`, `Reporter` |
| `regencyRig.tsx` | Shared `Person` body, garment paths, hats and small held items (book, note, telescope) for the Regency people |

Other files:

- New: `src/longform/CastSheetLF01.tsx` (`CastSheetLF01a`, `b`, `c` and `d`).
- Modified: `src/longform/LongformRoot.tsx`. It registers the Stills `CastSheetLF01a`, `CastSheetLF01b`, `CastSheetLF01c` and `CastSheetLF01d` (1920×1080). `KitSheetWide` is unchanged.

Not touched: anything in `src/kit/**`, `src/Root.tsx` and `package.json`.

The brief's import paths still work: `./figures/Poyais` and `./figures/Places` re-export everything listed in the brief, and so does `./figures/Regency`.

## Conventions

These apply to every figure and prop:

- Each one is placed with `translate(x,y) scale(scale)`. Ink widths go through `strokeFor` and `useScreenScale`.
- When you nest one figure inside a scaled group, wrap it in `ParentScale.Provider` (from `src/kit/figures/shared`).
- Every SVG that uses them must include `<HalftoneDefs/>`.
- Text is set in Oswald (`bodyFont`) and Anton (`titleFont`).
- Only palette inks are used. The single exception is `SKIN_DEEP` (≈ #a16e58), which is computed as an overprint of the skin, brick and outline inks rather than a new ink.

## People

Human figures share the kit RIG: feet at y 0, hips at -140, shoulders at -232, head centre at (0,-270). **At scale 1 a person is ≈ 300 px from the feet to the crown.** Hats add height on top of that.

### MacGregor (`figures/MacGregor.tsx`)

```ts
<MacGregor x y scale?=1 facing?: "left"|"right"|1|-1 outfit?: "redcoat"|"general"|"cazique"|"civilian"|"old" (default "cazique")
  pose?: "stand"|"gesture"|"salute"|"tiphat"|"ride"|"swim" phase?: 0..1 expression?: "smug"|"neutral"|"alarm" />
export const MACGREGOR_GESTURE_HAND: Pt = [104, -238]
```

**What stays the same across all five outfits:** a dark swept quiff, long side-whiskers, a raised right brow and a one-sided smirk.

The outfits:

- **redcoat:** red coat with yellow facings, white shoulder belt, crimson sash and a stovepipe shako with a plume.
- **general:** navy coat with red facings, gold frogging, two epaulettes, a gold sash, a plumed bicorne and a sword.
- **cazique:**
  - a white-and-gold coat with a brick sash and an 8-point star
  - a brick cape with an ermine collar
  - a brick bicorne in ostrich plumes with a gold aigrette
- **civilian:** khaki tailcoat, mustard waistcoat, top hat and cane.
- **old:**
  - white hair, white moustache and whiskers, and a slight stoop
  - a long navy frock coat with a medal and small epaulettes
  - a cane and no hat

Height and pose notes:

- Hats add about 60 px (shako) and up to about 150 px (the cazique's plume).
- **ride:** the kit `Horse` is drawn too, and x,y is the ground under the horse. He holds a sabre up. The whole group is ≈ 400 px tall at scale 1. `phase` is the gallop: use `(f/16)%1`.
- **swim:** per the fact-check, he paddles out on a log. A sea strip is drawn and x,y is the waterline. The group is ≈ 120 px tall × 330 px wide. `phase` is the paddle stroke: use `(f/24)%1`.
- **tiphat:** he holds his own hat up. The old outfit waves an open hand instead.
- **expression:** defaults to "smug", or "alarm" when swimming.

### MosquitoKing (`figures/MosquitoKing.tsx`)

```ts
<MosquitoKing x y scale?=1 facing? pose?: "stand"|"sign" />
export const MK_QUILL_AT: Pt   // quill nib in "sign"; put the table top ≈ y -126
```

- This is George Frederic Augustus I. He wears a red coat with blue facings, gold epaulettes, a blue sash, white breeches and boots, with a gold crown over a red cap.
- His face is calm and he has a trim moustache. His skin is `SKIN_DEEP`.
- **stand:** he holds a gold-topped staff.
- **sign:** he leans 7° and holds a quill.
- The crown adds ≈ 90 px.

### Regency people (`figures/Regency.tsx`, which also re-exports RegencyTown)

```ts
<Settler1820 x y scale? facing? variant?: "man"|"woman"|"child" pose?: "stand"|"wave"|"look"|"read"|"holdNote"|"telescope" expression?: MedExpression />
export const SETTLER_NOTE_AT: Pt = [84, -222]
<Trunk x y scale? label?: string />                        // ≈ 180×125 at scale 1
<Investor x y scale? facing? pose?: "stand"|"holdBond"|"cheer"|"queue" tint?: "navy"|"brick"|"khaki" french?: boolean spectacles?: boolean expression? />
<Shoemaker x y scale? facing? pose?: "stand"|"proud" (default "proud") expression? />
<Clerk x y scale? facing? pose?: "stand"|"write"|"shrug"|"puzzled" tint?: "navy2"|"khaki" expression? />
export const CLERK_QUILL_AT: Pt = [86, -150]   // counter top ≈ y -150
<Reporter x y scale? facing? pose?: "stand"|"note"|"listen" (default "note") expression? />
```

**Settler1820:**

- **man:** navy2 jacket, khaki waistcoat and trousers, brick neckerchief and a wide round navy hat.
- **woman:** khaki gown, brick tartan shawl and a white mutch cap.
- **child:** body scale 0.66, so ≈ 200 px tall, with a larger head. Paper shirt, braces and fair hair.
- `read` shows the open guidebook with a puzzled face. `telescope` puts a brass telescope at the eye.
- They are drawn plainly and with dignity, and no illness is shown on any of them.

**Investor:**

- A Regency tailcoat with side-whiskers and a top hat.
- **french:** adds a moustache, a paper waistcoat and a mustard cravat.
- **holdBond:** holds a mini `Bond`.

**Shoemaker:** the "proud" pose holds a certificate reading "OFFICIAL SHOEMAKER TO THE PRINCESS OF POYAIS" and a tiny brick shoe.

**Reused kit figures:** `Londoner` "man"/"woman" (1814) suits the 1820s crowds, alongside `Gendarme`, `Courtroom` (`Judge`, `JudgeBench`) and kit `Horse`/`Carriage` from `Coach.tsx`. I did not change any of them.

## Props (`figures/Poyais.tsx`, `figures/PoyaisDocs.tsx`)

```ts
<Banknote x y scale? rot? stamp?: string stampProgress?: 0..1 wet?: 0..1 />   // NOTE_W×NOTE_H = 520×260 at scale 1, centred
<Bond x y scale? rot? country?="POYAIS" amount?="£200,000" year?="1822" tint?=brick seal?=true />  // 380×500, centred
<PoyaisFlag x y scale? wave?: 0..1 pole?=true />   // x,y = foot of a 360-tall pole; flag 220×132
<Guidebook x y scale? open?: 0..1 lang?: "en"|"fr" rot? />   // cover 260×360; open spread 520×360; centred
<GrantScroll x y scale? rot? signed?: 0..1 seal?=true />     // ≈ 430×300, centred
<Passport x y scale? rot? destination?="POYAIS" query?: string stack?: number />  // 300×400 per sheet, centred
```

**Banknote:**

- The note shows "BANK OF POYAIS", "ONE DOLLAR" (Anton), the Poyais crest, corner "1" roundels, the promise line and "No. 1822".
- **stamp:** for example `"DOES NOT EXIST"` adds a brick rubber stamp.
- **wet:** soaks the note for beat 3.8 (a navy wash, a sag and creases).

**Bond:** reads "POYAIS LOAN · £200,000 · GOVERNMENT BOND · 1822", with coupons and a wax seal.

**PoyaisFlag:** an invented design: navy field, mustard cross, brick canton.

**Guidebook:**

- **en:** cover "SKETCH OF THE MOSQUITO SHORE". The title page reads "SKETCH OF THE MOSQUITO SHORE, INCLUDING THE TERRITORY OF POYAIS", "BY CAPT. THOMAS STRANGEWAYS", "EDINBURGH · 1822", with a St Joseph frontispiece.
- **fr:** reads "ESQUISSE DE LA CÔTE DES MOSQUITOS, Y COMPRIS LE TERRITOIRE DE POYAIS", "PARIS · 1824".
- **open:** the cover swings about the spine as `open` goes from 0 to 1.

**GrantScroll:** reads "GRANT OF LAND", "BLACK RIVER · MOSQUITO SHORE · 1820". `signed` draws the two signatures on.

**Passport:** reads "ROYAUME DE FRANCE", "PASSE-PORT", "DESTINATION : POYAIS". `query` stamps a "?" beside it and `stack` adds a pile of sheets behind.

## Ship (`figures/Ships.tsx`)

```ts
<SailingShip x y scale? facing? name?: string pitch?: 0..1 sails?: "set"|"furled" sea?=true crowd?: 0..8 />
```

- It is a two-masted 1820s merchant brig with no funnel and no gun ports.
- The hull is black with a mustard sheer stripe and the name painted in paper-coloured Anton (34 px at scale 1).
- It carries square sails, jibs, a gaff spanker and the red ensign.
- **sails="furled":** the ship is at anchor with the cable out (beat 3.3).
- **crowd:** heads at the rail.
- x,y is the mid-ship waterline. At scale 1 it is ≈ 700 px long and ≈ 500 px from the waterline to the masthead.

## Places (`figures/Places.tsx`, `figures/PlacesProps.tsx`)

```ts
<StJosephFantasy x y scale? buildings?: 0..4 shimmer?: 0..1 />   // ST_JOSEPH_W×H = 1800×860; x,y = centre of the front edge (≈ scale 1.1 fills 1920×1080)
<BlackRiverJungle width height sunset? rain? pan?: px t?: 0..1 huts?=true mosquitoes?=true />   // drawn from (0,0)
<RuinedHut x y scale? sway? />                         // ≈ 340×230, ground centre
<LandOffice x y scale? sign?="POYAIS LAND OFFICE" price?=true closed?=false />  // ≈ 780×600, pavement centre
<PrintingPress x y scale? phase?: 0..1 notes?=5 />     // ≈ 620×500, ground
<BondBoard x y scale? slot?: 0..1 title?="FOREIGN LOANS · LONDON 1822" />  // ≈ 900×470, centred
```

**StJosephFantasy:**

- A mustard sky with a sunburst and a paper sun.
- The buildings: an opera house, a cathedral with twin towers and a gilt dome, the colonnaded "BANK OF POYAIS" with a Poyais flag, a terrace town, and a harbour with tall ships and a lighthouse. There is also an avenue and bunting.
- **buildings:** pieces sink and fade in the order of beat 3.4:

  | `buildings` | Gone below this value |
  |---|---|
  | 4 | the town (terraces and the bank) |
  | 3 | the cathedral |
  | 2 | the opera house |
  | 1 | the harbour |

  At 0 only the sky, sun and empty plaza remain.

**BlackRiverJungle:**

- A khaki and navy scene: the sea on the horizon, the river mouth between a muddy beach (with swamp pools, two `RuinedHut`s and a jungle wall) and a jungle bank, mangrove roots and reeds in front, and mosquitoes.
- **pan:** layers move at 0.25× (far), 0.5× (mid) and 1× (near).
- **sunset:** a brick and mustard sky with the sun on the sea (beat 4.11).
- **rain:** a navy wash with falling streaks (beat 3.7); it hides the mosquitoes.
- **t:** a loop. It is built on kit `JungleLayer`.

**LandOffice:**

- **sign:** also use "NOUVELLE NEUSTRIE" for the Paris office in 4.1.
- **closed:** dark windows and a "CLOSED" board (beat 3.13).
- **price:** a "2s 3d PER ACRE" card.

**PrintingPress:** an iron hand press. The bar and platen cycle with `phase`, and mini Banknotes stack on the delivery table.

**BondBoard:**

- The COLOMBIA £2,000,000, CHILE £1,000,000 and PERU £450,000 bonds are pinned in a row.
- **slot:** drops the POYAIS bond into place (beat 2.15).

## Screenshots

All four are 1920×1080:

- `docs/screenshots/lf01-cast-a.png`: MacGregor's 5 outfits, 7 pose samples, and the Mosquito King standing and signing.
- `docs/screenshots/lf01-cast-b.png`: 9 settler variant and pose samples, 4 investors, the shoemaker, the clerk in 3 poses, the reporter and the trunks.
- `docs/screenshots/lf01-cast-c.png`: the banknote (plain, stamped and wet), the guidebook (open 0, 0.35 and 1, plus French), the bond, grant scroll, passport stack, flag, and the brig (under sail with its name, furled, and small facing left).
- `docs/screenshots/lf01-cast-d.png`: St Joseph at 4 and at 1.5 buildings, Black River (normal, sunset and rain), the ruined hut, the land office open and closed, the printing press and the bond board.

## Verification

- `npx tsc --noEmit`: passes.
- Rendered with `npx remotion still src/longform/index.ts CastSheetLF01{a,b,c,d} docs/screenshots/lf01-cast-{a..d}.png`.
- I viewed every sheet and fixed these issues before signing off:
  - Some faces read as "sunglasses".
  - The first cazique hat looked like a feather headdress, so I redrew it as an ostrich-plumed bicorne.
  - The old outfit's hair read as a hood.
  - On the banknote, the "ONE DOLLAR" text collided with the crest.
  - The guidebook title-page lines overlapped.
  - St Joseph's harbour was hidden behind the plaza.
  - BlackRiverJungle's layout read poorly.
- Shorts regression: `npx remotion still src/index.ts CastSheetEp07 …/cast07-check4.png` gives md5 `eabab0e2ea7bec53eb5cae466968ff42`, which matches `cast07.md5`.

## Notes for scene builders

- **Swim pose:** it shows the log version from the fact-checked 1.7, not open-water swimming.
- **Tiny swimmer in 1.7:** use `<MacGregor pose="swim" scale≈0.2>`.
- **Mosquito King's skin:** it uses the `SKIN_DEEP` overprint, the only colour not taken directly from `ink`.
- **St Joseph removal order:** it follows the narration of beat 3.4 ("No St Joseph", then cathedral, opera house, harbour). The brief's list, which named bank, cathedral, opera house and harbour, never removed the bank, so I grouped the bank with the town.
