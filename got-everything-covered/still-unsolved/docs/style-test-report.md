# Case Files (working name): "noir case-file" style test

The playlist name isn't decided yet, so no name appears on screen. Sample story: the Mary Celeste (1872).

## Renders (1080x1920)
- `docs/screenshots/noir-style-hook.png`: the hook frame. An open case folder sits under a desk lamp. The stencil title reads "THE SHIP THAT SAILED ITSELF". The folder tab is labelled "CASE NO. 1872-12 · MARY CELESTE". The main photo is a duotone/halftone ghost brigantine in fog, with no one on deck, held by a paper clip. There's an UNSOLVED stamp, a typed report sheet, and the caption "NOT ONE PERSON ON BOARD."
- `docs/screenshots/noir-style-beat.png`: a story beat, shot closer in. It has the ship's log index card with the last entry (25 Nov 1872, off Santa Maria) and a LAST ENTRY stamp. Two prints are pinned with red string: Exhibit B, the captain's cabin with the table set and nobody there, and Exhibit C, the rail with a section missing, circled in red marker. A "WHY?" is written in marker. A redacted sheet sits in the bottom UI zone. The caption reads "THE LIFEBOAT WAS GONE."

All type stays inside the safe area: y 154–1498, x < 950.

## Palette (`src/noir/kit.tsx`)
| const | hex | use |
|---|---|---|
| INK | #121417 | desk, caption pill |
| SLATE | #1c2530 | deep shadow, photo darks |
| SLATE_MID | #3d4b5a | photo mid-tone |
| FOG | #8e9ba6 | cold blue-grey fog and sea |
| MANILA | #e6d8b8 | folder, title |
| MANILA_SHADE | #c8b48a | folder edge |
| PHOTO | #efe9dc | photo borders, cards |
| RED | #b0261c | the only accent: string, pins, stamps, marker, caption keyword |

## Fonts (@remotion/google-fonts)
- Big Shoulders Stencil 800: hook title and stamps
- Special Elite: typewriter labels, log, notes
- Oswald 700: caption pills. A keyword in `[brackets]` gets a red tag.
- Permanent Marker: handwritten annotations

## Texture
- Film grain (feTurbulence overlay)
- Warm lamp pool with a heavy vignette
- Paper fibres on the folder and sheets
- Halftone in two layers: banded dot gradients in the illustrations plus a fine dot screen over each print
- Worn rubber-stamp mask, coffee rings, drop shadows

## Files
- `src/noir/kit.tsx`: inks, fonts, Desk, LampAndVignette, Grain, Fibres, Folder, TabLabel, Sheet, Print, PaperClip, Pin, RedString, Stamp, CoffeeRing, CaptionPill, Typed
- `src/noir/scenes.tsx`: ShipScene, CabinScene, RailScene (duotone illustrations)
- `src/styles/NoirHook.tsx` and `src/styles/NoirBeat.tsx`: the two frames
- `src/Root.tsx` registers the stills NoirHook and NoirBeat

## Setup
- package.json, tsconfig.json and remotion.config.ts were copied from weird-history, with the Puppeteer headless-shell fallback kept.
- node_modules is a symlink to weird-history's.

## Render
Run from the case-files folder, with the sandbox disabled:

    npx remotion still src/index.ts NoirHook docs/screenshots/noir-style-hook.png
    npx remotion still src/index.ts NoirBeat docs/screenshots/noir-style-beat.png

## Notes
- The beat frame avoids the "half-eaten meals" myth, which comes from fiction (Conan Doyle). It shows only things on record: personal belongings were left behind, the lifeboat (a yawl) was missing, and a section of rail had been removed.
- The frames are still images, with no animation.
