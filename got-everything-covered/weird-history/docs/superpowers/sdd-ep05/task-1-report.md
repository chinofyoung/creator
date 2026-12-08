# Task 1 report: Ep05 medieval Italian figures, props and cast sheet

**Status:** DONE_WITH_CONCERNS (minor; listed at the end)

## Files

New, all in `src/kit/figures/` unless a path is given:
- `ItalianSoldier.tsx` (373 lines): `ItalianSoldier`, plus the private face, kettle hat, spear and banner pieces.
- `italianSoldierPoses.ts` (270): the pose keys, split out to keep the soldier file under 500 lines.
- `Bucket.tsx` (269): `Bucket` and `Well`.
- `ItalianCities.tsx` (348): `Ghirlandina`, `TwoTowers`, `CityWall` and `MuseumCase`.
- `PopeEmperor.tsx` (178): `Pope` and `Emperor`.
- `Poet.tsx` (181)
- `src/CastSheetEp05.tsx` (104)

Modified:
- `src/Root.tsx`: added the `CastSheetEp05` import and `<Still id="CastSheetEp05" .../>`.
- `package.json`: added `"still:cast05"`, exactly as the brief gives it.

No existing kit file was touched. The new files only import from `shared`, `human`, `medieval`, `palette` and `fonts`. Every colour is an `ink.*` value or one of the `ht-*` halftones (a grep for hex or rgb literals finds none). No Ep04 file was touched. During iteration I added a temporary debug still under `src/_debug/` and registered it in Root. Both are now removed.

## City colour rule (as built)

- **Modena:** the tabard is mustard and navy, split down the middle. The sleeves and hose are counterchanged: the back sleeve is navy, the front sleeve mustard, the back leg mustard and the front leg navy. The banner is mustard over navy.
- **Bologna:** a paper tabard with a brick cross (the city's red cross on white), brick sleeves and brick hose. The banner is paper with a brick cross.
- Both cities wear a khaki steel kettle hat, so helmets stay neutral. The two cities are still easy to tell apart at 0.25–0.55 scale.

## Exported API (for later tasks)

All of these are SVG `<g>` components. `x,y` is the foot or base centre. The parent svg needs `<HalftoneDefs/>`, since the figures use `ht-navy`, `ht-brick`, `ht-khaki` and `ht-mustard`. Line weight and misregistration come from `strokeFor`/`offFor`. A figure drawn inside another figure (the bucket in a hand, a case or a well) is wrapped in `ParentScale.Provider`, so its ink line stays correct.

```tsx
// ItalianSoldier.tsx — scale 1 ≈ 310 px to the helmet top, spear tip ≈ 400 px; built to read at 0.25–0.6
<ItalianSoldier x y scale? facing?: "left"|"right" city: "modena"|"bologna"
  pose?: "stand"|"march"|"tiptoe"|"carryBucket"|"charge"|"cheer"|"sit"|"herald"
  phase?: number          // 0..1 loop for march (f/24)%1, tiptoe (f/30)%1, carryBucket (f/30)%1, charge (f/14)%1, cheer (f/20)%1
  expression?: "neutral"|"sneaky"|"proud"|"nervous"|"glum"   // charge and cheer always show an open shouting mouth
  banner?: boolean        // city flag on the spear (only when the spear is in hand; tiptoe/carryBucket/herald carry it slung)
  variant?: 0|1|2         // 0 bushy moustache (default), 1 clean-shaven, 2 stubble — vary across crowds
  seat?: boolean          // "sit": draw the khaki stone block (default true); false to perch on a well
  scrollText?: string[]   // "herald": lines lettered on the scroll in Oswald brick, kept upright when facing left
/>
export const SOLDIER_SEAT_Y = -56;                 // seat height at scale 1
export const CARRY_BUCKET: Pt = [19, -318];        // carried bucket's base (upper-body frame), scale CARRY_BUCKET_SCALE = 0.62
export const HERALD_SCROLL = { x: 34, y: -222, width: 110, height: 150 };  // scroll text area (facing right)
// Pose notes: stand = spear upright in the front hand; march = spear sloped on the shoulder, free arm swinging, speed ticks;
// tiptoe = hunched 24°, high knees, paw hands, spear slung; carryBucket = bucket held overhead in both hands (the soldier
// draws the Bucket itself); charge = spear levelled forward in both hands (it reaches ≈ 340 px ahead at scale 1);
// cheer = hopping, fist and spear raised; sit = slumped, chin on fist, elbow on knee; herald = scroll held by its rollers.
// Beat 4: <ItalianSoldier city="bologna" pose="herald" scrollText={["RETURN","OUR","BUCKET"]} />  (the stamp is the scene's job)

// Bucket.tsx
<Bucket x y scale? swing?: number /* -1..1 → ±24° */ ropeLength?: number /* rope rising from the handle apex, default 0 */ facing? />
// scale 1: 140 px to the rim, 132 px wide, the rope bail peaks 212 px up. It pivots at the top of the rope (or at the handle apex).
export const BUCKET_HANDLE_TOP = 212, BUCKET_RIM = 140, BUCKET_HALF_W = 66;
// Beat 1 hook: <Bucket x={540} y={...} scale={1.4} ropeLength={300} swing={Math.sin(f/18)} />
<Well x y scale? hasBucket?: boolean /* default true */ swing?: number />
// scale 1 ≈ 350 wide, 580 tall to the roof ridge: stone drum, wooden posts, windlass and crank, brick roof. Empty = rope + iron hook.
export const WELL_RIM_Y = -150, WELL_SEAT_Y = -126, WELL_HALF_W = 170;
export const WELL_BUCKET: [number, number] = [0, -176];  WELL_BUCKET_SCALE = 0.56;  // hanging bucket (to animate it off)
// Beat 11, perched on the rim (draw after the Well):
//   <ItalianSoldier x={wx - 60*ws} y={wy + WELL_SEAT_Y*ws - SOLDIER_SEAT_Y*s} scale={s} city="bologna" pose="sit" seat={false} expression="glum" />

// ItalianCities.tsx
<Ghirlandina x y scale? />   // ≈1080 tall to the weathervane, 170 wide; mustard stone shaft with Lombard bands, navy round-arched
                             // openings, an octagonal belfry between two paper "garland" balustrades, a navy2 spire and a gold ball
<TwoTowers x y scale? facing? lean?: number /* Garisenda lean, default 7° */ />
                             // ≈1100 tall, ≈300 wide; plain brick Asinelli (lantern, paper merlons, arcaded rocchetta at its foot)
                             // and the short Garisenda leaning away. facing="left" mirrors the pair.
<CityWall x y scale? width?: number /* default 800 */ gate?: boolean /* default true */ open?: number /* 0..1 doors */
  tint?: "brick"|"mustard" /* default brick = Bologna */ />   // wall 300 tall, gate tower 460 (+ merlons)
<MuseumCase x y scale?>{children}</MuseumCase>   // ≈620 tall, 340 wide; navy plinth, mustard plaque, glass with glints
export const MUSEUM_FLOOR_Y = -240;   // children are drawn with (0,0) on the display cushion; interior is 280 × 340 at scale 1
export const MUSEUM_PLAQUE = { x: -70, y: -150, width: 140, height: 56 };  // for the scene to letter
// Beat 10: <MuseumCase x y scale={0.9}><Bucket x={0} y={0} scale={1} /></MuseumCase>

// PopeEmperor.tsx — chess-piece style, scale 1 ≈ 660 px tall, 320 px plinth
<Pope x y scale? facing?: "left"|"right" /* default right */ mood?: "glare"|"smug" />
  // paper bell robe, brick mozzetta, mustard pallium, triple tiara, papal cross staff, blessing hand. Brick/paper plinth (Bologna side).
<Emperor x y scale? facing? /* default left */ mood? />
  // navy robe, ermine cape, closed imperial crown, orb and sceptre, forked beard. Navy/mustard plinth (Modena side).

// Poet.tsx — scale 1 ≈ 300 px tall; the lectern and scroll reach about 240 px in front of him
<Poet x y scale? facing? writing?: number /* 0..1: four handwriting lines appear; the quill tip rides the end of the newest one */ />
export const POET_SCROLL_TITLE = { x: 88, y: -194, width: 132, height: 38 };  // title band: letter "THE STOLEN BUCKET" here
```

## Verification

- `npm run typecheck`: clean, with no output from `tsc --noEmit`.
- `npm run still:cast05` → `docs/screenshots/cast-sheet-ep05.png`. I viewed the result and iterated four times, using renders of the sheet plus a temporary 1.3–2× debug still:
  1. The bucket's rope bail was too tall and made it read as a basket, so I lowered the apex from 250 to 212 and thinned the rope. The 2× view now reads plainly as a bucket: staves, three navy iron bands with rivets, ear staves and a knotted rope.
  2. The sit pose was hidden behind the tabard. I shortened the hem, moved the knees forward, increased the slump to 18° and placed the elbow on the knee with the chin on the fist.
  3. The herald's arms covered the text. The arms now go behind the scroll, and only the hands grip the rollers. I also shrank the text.
  4. In tiptoe I deepened the hunch, and the slung spear now holds a steady 30° whatever the lean. On the march the spear goes behind the head. I enlarged the carried bucket to 0.62, set the bucket swings apart, and shrank the wells so they clear the row-1 labels.
- At phone size the final sheet reads cleanly: the bucket at three swings and inside the case, the well with and without its bucket, Modena (yellow/blue) against Bologna (red cross on white), the Ghirlandina, the Two Towers with the leaning Garisenda, the Pope, the Emperor and the Poet. I also checked a soldier perched on a well rim.
- Regression: the md5s before and after re-rendering are byte-identical.
  ```
  cast-sheet.png       3460566fa57447c8d04e29dc0177bab4  (before = after)
  cast-sheet-ep02.png  358295acdd8d33b8c795c34f7e3ce7bd  (before = after)
  cast-sheet-ep03.png  0465281617bbef6d59ae032d3c31887d  (before = after)
  cast-sheet-ep04.png  208a2fd122601b457ea29dea1b6d16aa  (before = after)
  ```
- PNGs exist only in `docs/screenshots/`. Debug renders went to the session scratchpad.

## Concerns

1. The charge pose's levelled spear reaches about 340 px ahead at scale 1. Battle lines need about 0.6 of the figure height as spacing, or the spears should overlap on purpose.
2. In `march` with `banner`, the flag flies on the forward side of the shaft, so it reads well but leans forward rather than trailing. For a levelled spear it hangs below the shaft, which looks natural.
3. At scale 0.55 or below, the moustache and big nose dominate the face, and the eyes are small under the brim. That is fine for a comic read, but expressions are only legible at about 0.5 and up. Use 0.7 or more for the beat 3 sneak and the beat 11 glum close-ups.
4. The Ghirlandina is mustard/navy per the colour rule, not white marble. Its distinguishing marks are the octagonal belfry, the two balustrades and the spire.
5. The well's roof is brick, since the well is Bologna's. It is not tied to a city.
