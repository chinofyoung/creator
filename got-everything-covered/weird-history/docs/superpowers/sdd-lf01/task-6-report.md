# Task 6 report: Chapter 2 "INVENTING A COUNTRY" (beats 2.1–2.18, incl. 2.10a/2.10b)

Status: DONE. All 20 Chapter 2 VO beats are implemented and registered. The ch2 chapter card is rendered by `LF01.tsx`, as before.

## Files

Created (all under `src/longform/lf01/`):

| File | Lines | Contents |
|---|---|---|
| `scenes/Ch2Coast.tsx` | 202 | 2.1 `B21MosquitoKing`, 2.4 `B24Jungle` |
| `scenes/Ch2Grant.tsx` | 133 | 2.2 `B22Grant`, 2.3 `B23Price` |
| `scenes/Ch2London.tsx` | 172 | 2.5 `B25Arrival`, 2.6 `B26Reception` |
| `scenes/Ch2Fantasy.tsx` | 226 | 2.7 `B27Describe`, 2.8 `B28StJoseph`, 2.9 `B29Riches` |
| `scenes/Ch2State.tsx` | 295 | 2.10 `B210State`, 2.10a `B210aTitles`, 2.10b `B210bPaperwork` |
| `scenes/Ch2Book.tsx` | 284 | 2.11 `B211Guidebook`, 2.12 `B212Author` |
| `scenes/Ch2Selling.tsx` | 302 | 2.13 `B213Offices`, 2.14 `B214Loan`, 2.15 `B215Board` |
| `scenes/Ch2Settlers.tsx` | 324 | 2.16 `B216Printer`, 2.17 `B217Savings`, 2.18 `B218Poster` |
| `parts/ch2Props.tsx` | 260 | Reusable props (see below) |
| `parts/ch2Town.tsx` | 191 | Town and building pieces |
| `parts/ch2Land.tsx` | 125 | Land pieces |
| `chapters/ch2.ts` | 26 | `CH2_BEATS` registry |

Modified:
- `beats.ts`: added `import { CH2_BEATS } from "./chapters/ch2";` and `...CH2_BEATS,`.

No other files were touched: no kit files, no other chapters, and not `LongformRoot`, `Root.tsx` or `package.json`. No scene imports another scene; shared pieces live in `parts/ch2*.tsx`.

## New reusable parts (props)

### `parts/ch2Props.tsx`
- `Table({x0,x1,y,floor,cloth?})`: with `cloth` it is a floor-length tablecloth, otherwise a plain table with legs.
- `RumCrate({x,y,s})`
- `JewelBox({x,y,s,glint})`
- `Chandelier({x,y,s,t,lit})`
- `ToastHand({x,y,s,tilt,sleeve})`
- `Certificate({x,y,s,rot,head="STATE OF POYAIS",title,sub,seal,tint})`: 340×440 at s 1.
- `ThoughtCloud({x,y,w,h,open,id,tail,children})`: children are clipped to the cloud.
- `Glint({x,y,f,at,r})`: a 16-frame star twinkle.
- `CallOut({x,y,text,p,size,to?,fill})`: a label plate with an optional dotted leader to `to`.
- `WorldStamp({x,y,text,f,at,size,rot,color})`: a rubber stamp in world space that rides the camera.

### `parts/ch2Town.tsx`
- `LondonSkyline({x0,x1,y,domeX,fill})`
- `Terrace({x0,x1,y,seed,s})`
- `Cobbles({x0,x1,y,bottom})`
- `BankFacade({x,y,s,label="BANK"})`: about 1120 wide × 760 tall, with a £ roundel; ground at y.
- `HallWall({w,h,floorY,t})`
- `HallBanner({x,y,text,p,size})`
- `EdinburghSkyline({x,y,s})`: the castle on its crag.

### `parts/ch2Land.tsx`
- `MangroveFront({x0,x1,y,sway,seed})`
- `CornRow({x0,x1,y,grow,ripe,h,sway,seed})`
- `Nugget({x,y,r,rot})`
- `GoldRiver({x0,x1,y0,y1,t,nuggets})`
- `RuinWall({x,y,s})`

## Beat notes (key visuals and the word each lands on)

- **2.1** The Atlantic map zooms to the Mosquito Coast, and a mustard coastline draws on. HONDURAS and NICARAGUA pop on their words. On "lived" it cross-fades to a dignified gilt-framed portrait of the Mosquito King, and a brass plaque writes on at the second "Mosquito".
- **2.2** MacGregor walks in on "met" and the king signs the grant. The camera pushes onto the scroll; "8,000,000 ACRES" lands on "eight".
- **2.3** The rum crate slides in on "rum", the jewel box on "jewellery". Tag "IT'S SAID".
- **2.4** Black River jungle. The flat beach is covered by a palm and foreground mangroves. Ruins rise on "ruins"; a mosquito swarm follows; the camera pans to the huts.
- **2.5** The carriage rolls into London. MacGregor steps out in cazique regalia, and a sunburst plus a hat-tip land on "prince".
- **2.6** Guildhall reception with chandeliers. The kit Lady and Gentleman are at the table; toasts on "loved" and "honour". The Lord Mayor's chain glints on "Lord"; the banner lands on "official".
- **2.7** MacGregor describes; the listeners pop in; a thought cloud opens with St Joseph, and the camera dives into it.
- **2.8** The big St Joseph set piece: a camera tour of the streets, cathedral, bank and opera, with callouts, fireworks and doves.
- **2.9** Three corn harvests with a counter, a tilt down to the river of gold, and a hand picking up a nugget on "pick".
- **2.10** A 4-panel frieze with clipped, opaque sunbursts per panel (the earlier messy alpha overlap is fixed):
  - The ministers have nameplates and pop in before "government".
  - Then the army, the flag being raised, and the money.
- **2.10a**
  - A COMMISSION certificate is stamped "SOLD" while coin stacks slide in.
  - The friend's raised top hat is masked out and replaced by a plumed bicorne in his hand on "army", also shown in the mirror.
  - BARON, COUNT and SIR patents pop on "titles".
- **2.10b** Desk paperwork: the map unrolls on "maps", proclamations appear, the crest is stamped on "coat", and the note and bond arrive on "printed". "OFFICIAL" stamp.
- **2.11** The guidebook drops and opens on "guidebook".
  - Pages riffle on "three hundred pages", with a page counter and the "300+ PAGES" tag.
  - Wonder medallions (cathedral, corn, gold, sun) pop on "wonders" and "Poyais".
  - The camera pushes to the "BY CAPT. THOMAS STRANGEWAYS" line, which is underlined in red on "Strangeways".
- **2.12**
  - MacGregor writes at his desk while the manuscript pile grows into "SKETCH OF THE MOSQUITO SHORE / BY CAPT. T. STRANGEWAYS".
  - On "It's" the camera pans to an empty "?" silhouette portrait. The nameplate pops on "Captain", and the "WHO?" stamp lands on "existed".
- **2.13** Split panels, London and Edinburgh. The "LAND FOR SALE" sign swings in on "selling" and the shutters roll up on "opened". Tags land on "London" and "Edinburgh", the queues shuffle forward, and the "2s 3d PER ACRE" card plus falling coins land on "shillings".
- **2.14** City bank, Tag "LONDON, 1822". The bond descends on ribbons on "issued" in front of a sunburst medallion and is stamped "ISSUED" on "loan". The camera pushes into £200,000 for "two hundred thousand pounds", then coin stacks rise on "fortune".
- **2.15** Pan along the COLOMBIA, CHILE and PERU bonds. Flames and the crowd cheering on "hottest". The Poyais bond drops into the slot on "Poyais", with a "SPOT THE DIFFERENCE" callout on "looked"; pull back on "rest".
- **2.16** Edinburgh print shop with a castle in the window. The press cycles from "printer". A fresh banknote lifts to camera on "banknotes", with a sheen on "real".
- **2.17**
  - Counter queue: FARMER, CLERK and CRAFTSMAN labels on their words. Coins go over the counter on "swapped" and notes come back on "savings"; the farmer holds up a note on "dollars".
  - Whip-pan on "One" to the proud shoemaker in front of a warm sunburst. The "OFFICIAL SHOEMAKER TO THE PRINCESS" callout lands on "official", and glints land on the certificate ("appointed") and the tiny shoe ("Princess").
  - The tone is sympathetic, with no hint of his fate.
- **2.18** The family looks at a "SETTLE IN POYAIS" poster on a brick wall. LAND!, HOUSES! and WORK! stickers land on their words. A sunburst glow comes up on "whole new life", a ship sails into the poster on "across the sea", and the camera pushes into the poster.

## Stills

All under `docs/screenshots/lf01-beats/`, 73 Chapter 2 files. Defaults are `2.1.png` through `2.18.png`, plus `ch2.png`. Extra frames viewed:
- 2.4: f200
- 2.5: f200
- 2.6: f180
- 2.8: f160, f240
- 2.9: f100, f200, f240, f300
- 2.10: f20, f140
- 2.10a: f80, f175
- 2.10b: f140, f230
- 2.11: f60, f105, f160, f170, f250
- 2.12: f60, f200
- 2.13: f30, f140, f230
- 2.14: f100, f150, f170, f250
- 2.15: f20, f100, f110, f215
- 2.16: f60, f130, f235
- 2.17: f60, f150, f270, f330
- 2.18: f90, f200

## Verification

- `npx tsc --noEmit`: clean.
- Every Chapter 2 still rendered with `scripts/render_lf01_stills.mjs` (sandbox off), and each was viewed. Fixes from viewing included:
  - 2.10: sunburst overlap; empty dais early in the beat.
  - 2.10a: double hat; wallpaper edge.
  - 2.11: wonder and prop layout; tag over the close-up; underline width.
  - 2.12: desk composition, bookcase, sconces, tag fade.
  - 2.13: sign overflow, castle skyline, coin fall, tag fade.
  - 2.14: translucent sunburst, stamp placement.
  - 2.15: mirrored bond text, callout position, flames.
  - 2.16: clerk overlapping the press.
  - 2.17: sunburst leaking into the counter scene; label height.
  - 2.18: oversized stickers.
  - 2.1: label overlap.
- Shorts regression: the `CastSheetEp07` still md5 is `eabab0e2ea7bec53eb5cae466968ff42`, which matches `cast07.md5`.

## Concerns

- **Anachronistic figures in 2.6 and 2.7.** The kit Gentleman (bowler hat) and Lady (1920s styling) are anachronistic for 1821. They were used per the orchestrator's ruling.
- **Decorative invented text.** These are visual inventions, not facts from the script:
  - 2.10: the minister portfolios (FINANCE, WAR, WORKS, FOREIGN AFFAIRS).
  - 2.10a: the BARON, COUNT and SIR patents.
  - 2.15: the BondBoard's COLOMBIA/CHILE/PERU amounts (these come from the kit).
  - 2.16: the "PRINTER · ENGRAVER" sign.
  - 2.18: the poster copy "SETTLE IN POYAIS" and "A NEW LIFE AWAITS YOU".
- **Kit appearance limits:**
  - The kit Shoemaker's "proud" pose holds the certificate over his brow, so his face reads a little stern even with `expression="relieved"`.
  - The kit PrintingPress note stack is large relative to the press.
  - The kit Investor in `holdBond` mirrors the bond text when facing left; 2.15 avoids that case.
- **2.17 is the longest beat (350 frames).** The whip-pan relies on paper speed streaks plus fast camera easing; worth a check in the moving cut.
- **Stills only.** No full motion render was made; timing was checked against `wordAt` frames and the extra stills.

## Fix round 1

- **2.6 / 2.7 costume:** replaced the kit Gentleman (bowler hat) and Lady (1920s) with Regency figures. 2.6 now uses a Londoner woman (1814 bonnet and shawl) and Investors in top hats. In 2.7 the Lady listener became a Londoner man in tailcoat and top hat. I checked 2.13 (Londoner worker, woman, Investors, Settlers), 2.15 (Investors in top hats) and 2.17 (Londoner worker); all are already Regency.
- **2.9 wealth:**
  - The camera now holds on the river and fields.
  - GoldRiver nuggets ramp from 16 to 60.
  - Added gold dust (30 to 120 specks), gold ripple lines, and cornfields with gold ears on both banks.
  - Viewed f60 (triple-harvest fields), f200 (river packed with gold between the cornfields) and f300 (hand lifting a nugget). All three frames are full.
- **2.14 spire:** the LondonSkyline spires are now 1820s church steeples: square tower, arched belfry, clock, cornice, octagonal lantern, short spire and cross. This also changes the 2.5 and 2.13 backgrounds, since they share LondonSkyline.
- **2.16 note stack:** the PrintingPress stack is turned off (`notes={0}`). In its place is a small stack of 3 to 14 Banknotes at 0.19×PS on the side table. The rising note now scales up from that size.
- **Checks:** tsc clean. cast07 md5 unchanged (eabab0e2ea7bec53eb5cae466968ff42). Stills re-rendered to docs/screenshots/lf01-beats/ (2.6, 2.6-f180, 2.7, 2.7-f120, 2.9, 2.9-f60/f200/f300, 2.13-f140, 2.14, 2.16, 2.16-f130).
