# Task 2 report: entry point, widescreen noir kit, kit sheet

Status: DONE

## Files created (all new; no existing file touched)
- src/longform/index.ts: registerRoot(LongformRoot)
- src/longform/LongformRoot.tsx: registers Still `KitSheetWide` (1920x1080)
- src/longform/KitSheetWide.tsx: contact sheet, 12 cells; props `{ solo?: KitPiece; at?: number; guides?: boolean }`; exports DEMO_PINS / DEMO_STRINGS (sample board)
- src/longform/kit/frame.ts: LW 1920, LH 1080, LFPS 30, SAFE {x0 96, x1 1824, y0 54, y1 1026}
- src/longform/kit/Camera.tsx: verbatim copy of weird-history's Camera (same CamPose and props)
- src/longform/kit/DeskWide.tsx, evidence.tsx, Board.tsx, LongformTitle.tsx, ChapterCard.tsx, LongformEndCard.tsx, PlainCard.tsx, wrap.ts, index.ts (barrel)

## Exported signatures
All *Frame props are in the enclosing Sequence's frame space. The components read useCurrentFrame.
- `Camera({ from: CamPose, to: CamPose, start, end, ease?, worldWidth?, worldHeight?, children })`, CamPose `{x, y, scale}`, identity `{960, 540, 1}`
- `DeskWide({ lamp?=1 (0..1), vignette?=1, flicker?=0, grain?=0.22|false, lampX?, lampY?, surface?=true, children, overlay? })`. Under a Camera, pass surface={false} and put `<DeskSurface/>` inside the camera world.
- `DeskSurface({ w?, h?, lampX?, lampY? })`, `DeskLight({ lamp?, vignette?, flicker?, grain?, lampX?, lampY? })`
- `LongformTitle({ title, subtitle?, tab, enterFrame?, kicker?="STILL UNSOLVED"|false, stamp?="UNSOLVED"|false })`. Timing: the folder settles at f16, the tab types over f8–34, the title over f20–44, the subtitle from f44, and the stamp lands at f92. Hold the card for at least 110 frames.
- `ChapterCard({ number, title, enterFrame? })`. The tab label types over f4–20, so it is complete before the 50% frame of any card that is 42 frames or longer. The title thuds over f12–34 and wraps at about 13 characters.
- `LongformEndCard({ enterFrame?, tagline?="A NEW CASE EVERY WEEK", cta?="Subscribe to Got Everything Covered", stamp?="CASE OPEN"|false })`. It is visual only: play the sting from the episode.
- `PlainCard({ lines, enterFrame?, fontSize?=56, typeFrames?=40 })`
- `EvidencePrint({ x, y, w, h, rot?, enterFrame?, dur?=22, from?, label?, labelSize?=34, clip?, pin?(default !clip), border?, children=scene })`. (x, y) is the top-left corner.
- `TypedTag({ text, x, y, enterFrame?, size?=44, rot?, dot?, typeFrames? })`. It is centred on (x, y).
- `Stamp({ text, x, y, rot?, landFrame?, size?=104, sub?, dropScale?=1.8 })`. It is centred, makes contact ON landFrame (the drop starts at landFrame−8) and settles by landFrame+6.
- `MarkerNote({ text, x, y, enterFrame?, dur?=16, size?=96, rot?, onDark? })`. Use onDark on the desk or board, otherwise the multiply blend makes the red disappear.
- `RedString({ from?, to?, pts?, drawStart?, drawEnd?, sag?, w?, h? })`
- `Board({ pins: BoardPin[], strings?: BoardString[], stage, reveal?=1, w?, h?, title?, children })`
  - BoardPin: `{id, stage, x, y, w, h, rot?, kind?: "print"|"card", label?, labelSize?, content?, title?, lines?, cardSize?, from?}`
  - BoardString: `{from, to, stage, sag?}`
  - Exhibits with a stage below the current one are up. Those of the current stage enter as reveal goes 0→1, and that stage's strings draw over the last 40%.
  - `boardAnchor(pin)` gives the pin point at rest, so a string can be tied to a print outside the board.
  - `BoardSurface({w,h,frame?})`
- `wrapLines(title, max)`

## Verification
- Whole-project `npx tsc --noEmit`: clean, with no errors anywhere.
- Shorts KitSheet md5 is 4de89468d08072c0269fa4c61085e814, which matches docs/superpowers/sdd-lf01/kitsheet.md5.
- docs/screenshots/lf01-kit-sheet.png was rendered and viewed. It reads as Still Unsolved: a dark lamp-lit desk, manila folders, stencil ink titles, duotone halftone prints, a slate board, and red used only for pins, string, stamps, notes and rules.
- I checked these pieces full size with the safe box: title, end, desk pieces, board stage 5, and chapter (2-line) at f21. I fixed the end-card stamp (it overlapped UNSOLVED), the board's title slip (it sat outside safe x) and the demo stamp (it covered a label).
- Render tip: run `npx remotion bundle src/longform/index.ts --out-dir <scratch>/lfbundle` once, then run `remotion still <bundle> KitSheetWide out.png --props='{"solo":"title","at":40,"guides":true}'`. This skips a 3-minute rebundle on every still.

## Weaknesses / notes for later tasks
- The Camera API is identical to weird-history's. The other components are not identical to WH's: LongformTitle takes `tab`/`subtitle` rather than `ribbon`, ChapterCard has no `word`, and Stamp uses `landFrame`. Scene code copied from LF02 needs those props renamed.
- TypedTag's width is estimated at 0.6em per character of Special Elite. Very long tags may look a little loose or tight.
- On the Board, strings run straight across intermediate exhibits when pins are stacked vertically. Lay pins out so the strings run between exhibits rather than over them.
- The sample board labels are sample copy, not checked against FACTS.md. The note card says "SAMPLE TYPED LINE".
- LongformTitle leaves empty cover space on the right for one-line titles. The stamp fills part of it.
- No audio in the kit. Stings and foley stay in the episode.
