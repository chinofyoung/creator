# Task 1 report

Status: DONE

## Implemented
Deleted the cartoon/cutout styles, `src/characters-s1/`, `src/props/` and `src/theme.ts` (nothing imported it). Built the poster kit in `src/kit/` plus `src/KitSheet.tsx`. Updated `Root.tsx` (StylePoster + KitSheet stills) and `package.json` (description, removed `still:cartoon` and `still:cutout`, added `still:kit`).

## Palette (taken from StylePoster.tsx, which differs slightly from the brief)
paper #f2e6c8, brick #b73a2b, navy #1d2c4d, mustard #e5a52e, khaki #9a8f56, outline #19151a. OUTLINE_W = 8.
StylePoster also uses navy2 #2b4073 and skin #efc59a. They are not in the kit's ink object (fixed interface); Task 2 figures may need them (add `navy2` and `skin` to the palette then, or tint navy).

## Verification
- `npm run typecheck`: exit 0.
- `npm run still:kit -- --props='{"guides":true}'` (sandbox off): works through npm, wrote `docs/screenshots/kit-sheet.png`.
- Viewed PNG: all type and the title card text sit outside the red zones. Colours match style-poster.png. All kit parts are visible: five ink swatches plus hex labels, four halftones, sunburst, TitleCard, DENIED stamp, both fonts.

## Files
Created: src/kit/{palette.ts,fonts.ts,Paper.tsx,Halftone.tsx,Sunburst.tsx,TitleCard.tsx,Stamp.tsx,SafeAreaGuide.tsx}, src/KitSheet.tsx, docs/screenshots/kit-sheet.png.
Modified: src/Root.tsx, package.json. Deleted: as listed above.

## Notes / concerns
- Interface additions (optional props, defaults keep the brief's signatures): TitleCard `y` (default 380); Stamp `color` default brick, `fontSize`; Sunburst `radius`.
- TitleCard and Stamp use spring from `enterFrame`; for a still, `enterFrame={-60}` shows the settled state. TitleCard returns null before enterFrame.
- Stamp is positioned by its centre (x, y), as DOM div, so it goes in the AbsoluteFill, not inside an svg. TitleCard is its own full-frame svg. Sunburst and HalftoneDefs go inside an svg.
- The ribbon shape's right tip reaches x~976 and the big word's shadow ~960, both as in the approved test frame. Ribbon text itself is within x<950. Anyone strict about the right 12% might shorten the ribbon.
- The "TO BIRDS" word overlaps the ribbon's bottom edge, same as in StylePoster.
- Paper's grain filter id is `paper-grain`; the frame is drawn above children (ok for kit sheet; scenes should expect the frame to overlay them).
