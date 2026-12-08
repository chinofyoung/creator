# Task 2 report: widescreen longform kit + entry point

Status: DONE_WITH_CONCERNS (concerns are minor, see bottom)

## Files created (all new; no existing file modified)

- `src/longform/index.ts`: `registerRoot(LongformRoot)`
- `src/longform/LongformRoot.tsx`: registers `KitSheetWide` (Still, 1920x1080). Task 5 adds `LF01`, `LF01Thumb`.
- `src/longform/KitSheetWide.tsx`: contact sheet plus a `solo` mode for full-size inspection
- `src/longform/kit/frame.ts`: `LW=1920`, `LH=1080`, `LFPS=30`, `SAFE={x0:96,x1:1824,y0:54,y1:1026}`
- `src/longform/kit/PaperWide.tsx`: **extra file, not in the brief.** `kit/Paper` is hard-sized to 1080x1920, so at 16:9 its frame line would be off-canvas. This is a widescreen twin with the same grain filter (own filter id `paper-grain-wide`), paper margin and inset outline.
- `src/longform/kit/Extruded.tsx`: **extra file.** Holds shared helpers: `ExtrudedText` (mustard Anton with outline step and brick drop, same layering as TitleCard/EndCard), `Ribbon` (brick notched banner), `antonLen`, `wrapTitle`.
- `src/longform/kit/Camera.tsx`, `LongformTitle.tsx`, `ChapterCard.tsx`, `LongformEndCard.tsx`, `Tag.tsx`, `PlainCard.tsx`, `DocStamp.tsx`

Imported from `src/kit` (none of them modified): `palette` (ink), `fonts` (titleFont/bodyFont), `HalftoneDefs`, `Sunburst`, `Stamp`.

## Exported interfaces

`enterFrame` is always in the caller's frame space (the frame of the enclosing Sequence), and defaults to 0.

```ts
// kit/Camera.tsx
export type CamPose = { x: number; y: number; scale: number }; // world point shown at frame centre, zoom
export const Camera: React.FC<{
  from: CamPose; to: CamPose; start: number; end: number;
  ease?: (t: number) => number;          // default Easing.inOut(Easing.cubic)
  worldWidth?: number; worldHeight?: number; // default 1920x1080
  children?: React.ReactNode;
}>;
```
- The identity pose for a 1920x1080 scene is `{x:960, y:540, scale:1}`.
- The pose is clamped outside `start..end`. Zoom is interpolated geometrically, so its speed stays constant.
- Children are drawn in world units at the top-left. The output is clipped to 1920x1080.

```ts
// kit/LongformTitle.tsx
export const LongformTitle: React.FC<{ title: string; ribbon: string; enterFrame?: number }>;
```
- Full-frame card: navy sunburst, with the ribbon sliding in on top.
- The title is upper-cased and slams in line by line.
- It auto-wraps into balanced lines of about 16 characters or fewer; a `"\n"` in the title forces a break. Sizes are 330/270/206 px for 1/2/3 lines.

```ts
// kit/ChapterCard.tsx
export const ChapterCard: React.FC<{ number: string; word?: string; title: string; enterFrame?: number }>;
```
- `number` is the ribbon text (e.g. "Chapter One").
- `title` is the big extruded mustard title (e.g. "The Soldier"). It wraps to 2 lines when it is longer than about 11 characters.
- The brief left `word` undefined, so I made it an optional short numeral (for example `"I"`, `"II"`) printed in a mustard seal medallion on the left. If `word` is omitted, the seal is dropped and the type is centred.
- Background: brick/paper sunburst with a navy halftone foot band.

```ts
// kit/LongformEndCard.tsx
export const LongformEndCard: React.FC<{ enterFrame?: number }>;
```
- Navy sunburst with "WEIRD HISTORY" on one line, in extruded mustard Anton.
- Below it, a brick plate reading "Subscribe to Got Everything Covered" in Oswald 700.

```ts
// kit/Tag.tsx
export const Tag: React.FC<{ text: string; x: number; y: number; enterFrame?: number; fontSize?: number /*58*/ }>;
```
- Absolutely positioned overlay, centred on (x, y) in frame pixels.
- Oswald 700 in paper on a brick ribbon with notched ends, paper rules and an outline drop. It is rotated -2 degrees and unfurls left to right.

```ts
// kit/PlainCard.tsx
export const PlainCard: React.FC<{ lines: string[]; enterFrame?: number; fontSize?: number /*72*/ }>;
```
- Full-frame plain paper card with a thin double rule and centred Oswald 500 off-black lines.
- It only fades in, over 24 frames: no sunburst, stamp or bounce.

```ts
// kit/DocStamp.tsx
export const DocStamp: React.FC<{ text: string; x: number; y: number; rotate?: number /*-8*/;
  enterFrame?: number; color?: string /*brick*/; fontSize?: number /*84*/ }>;
```
- Thin wrapper around kit `Stamp`: the same thump and shake, centred on (x, y).

```ts
// kit/PaperWide.tsx
export const PaperWide: React.FC<{ children?: React.ReactNode; color?: string; grain?: number /*0.28*/ }>;
// kit/Extruded.tsx
export const ExtrudedText: React.FC<{ text; x; y; size; len; fill?; depth? }>;
export const Ribbon: React.FC<{ text; cx; cy; w; h?; size? }>;
export const antonLen: (text, size, max) => number; export const wrapTitle: (title, maxChars) => string[];
// KitSheetWide.tsx
export type KitPiece = "title"|"chapter"|"chapterLong"|"end"|"plain"|"tags"|"camFrom"|"camTo";
export const KitSheetWide: React.FC<{ solo?: KitPiece; guides?: boolean }>;
```

## Verification

- `npx tsc --noEmit` exits 0. One mid-task run showed TS2307 errors in `src/episodes/ep09/Ep09.tsx` (missing scene modules). They came from the concurrent Ep09 session and had cleared by the final run. `src/longform` never had any errors.
- Kit sheet: `npx remotion still src/longform/index.ts KitSheetWide docs/screenshots/lf01-kit-sheet.png` renders OK, and I viewed it.
- Full-size solo renders were viewed with the title-safe box drawn as a dashed guide, using `--props='{"solo":"<piece>","guides":true}'`:
  - `docs/screenshots/lf01-kit-title.png`: the 3-line title "THE PRINCE OF A / COUNTRY THAT / DIDN'T EXIST" with the WEIRD HISTORY ribbon. All type is inside the safe box.
  - `docs/screenshots/lf01-kit-chapter.png` (CHAPTER ONE / THE SOLDIER) and `lf01-kit-chapterLong.png` (CHAPTER TWO / INVENTING A COUNTRY, 2 lines): type is inside safe, and the seal no longer overlaps the type after a fix.
  - `docs/screenshots/lf01-kit-end.png`: fixed an overlap between WEIRD and HISTORY. Now inside safe.
  - `docs/screenshots/lf01-kit-plain.png`, `lf01-kit-tags.png`, `lf01-kit-camTo.png`: the Camera end pose is 2x on the fort, which confirms the transform works.
- Shorts regression: `npx remotion still src/index.ts CastSheetEp07 .../scratchpad/cast07-check.png` gives md5 `eabab0e2ea7bec53eb5cae466968ff42`, which **matches** `cast07.md5`.
- No file in `src/kit`, `src/Root.tsx` or `package.json` was touched. No git was used.

## Concerns / notes for later tasks

1. I added two extra files the brief did not list: `PaperWide.tsx` and `Extruded.tsx` (plus `frame.ts`). They are needed because kit `Paper` is fixed at 1080x1920.
2. The `word` prop on ChapterCard was underspecified, so I interpreted it as an optional seal numeral. The plan's card text is "CHAPTER ONE · THE SOLDIER", so pass `number="Chapter One" word="I" title="The Soldier"`.
3. Camera scales everything inside it, including halftone dot patterns, so dots grow when zoomed in. Keep `PaperWide`'s frame and grain **outside** the Camera in real scenes; the demo puts it inside only for convenience.
4. I avoided Remotion `<Freeze>` for the camera demo: inside a 1-frame Still it did not advance `useCurrentFrame`. The demo shifts `start`/`end` instead.
5. The PlainCard demo uses neutral sample text, not toll figures.
