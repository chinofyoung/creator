# Ep03 Task 1 review package — new files + Root/index/package diffs vs snap/base1
--- docs/superpowers/sdd-ep03/snap/base1/src/Root.tsx	2026-12-08 01:40:05
+++ src/Root.tsx	2026-12-08 01:45:14
@@ -4,6 +4,7 @@
 import { NoirBeat } from "./styles/NoirBeat";
 import { KitSheet, KIT_W, KIT_H } from "./KitSheet";
 import { KitSheetEp02, KIT02_W, KIT02_H } from "./KitSheetEp02";
+import { KitSheetEp03, KIT03_W, KIT03_H } from "./KitSheetEp03";
 import { Ep01 } from "./episodes/ep01/Ep01";
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 
@@ -13,6 +14,7 @@
     <Still id="NoirBeat" component={NoirBeat} width={1080} height={1920} />
     <Still id="KitSheet" component={KitSheet} width={KIT_W} height={KIT_H} />
     <Still id="KitSheetEp02" component={KitSheetEp02} width={KIT02_W} height={KIT02_H} />
+    <Still id="KitSheetEp03" component={KitSheetEp03} width={KIT03_W} height={KIT03_H} />
     <Composition
       id="Ep01"
       component={Ep01}
--- docs/superpowers/sdd-ep03/snap/base1/src/kit/scenes/index.ts	2026-12-08 01:40:05
+++ src/kit/scenes/index.ts	2026-12-08 01:44:45
@@ -11,3 +11,7 @@
 export { EmptyPalisade, DismantledClearing, CroatoanShoreDusk } from "./roanoke-land";
 export { CarvedPost, CradleQuill, DigTrench, CARVED_POST_WORD } from "./roanoke-objects";
 export { OuterBanksMap, OUTER_BANKS_POINTS } from "./roanoke-map";
+export { GlyphLine, GlyphText, glyphRow, GLYPHS, GLYPH_LINE_WORD } from "./voynich-glyphs";
+export type { GlyphWord, GlyphRow } from "./voynich-glyphs";
+export { ManuscriptSpread, ClosedVellumBook, OddPlant, StarChart, PipesPools } from "./voynich-pages";
+export { CrownLetter, CodebreakerDesk, FrequencyChart, NewsSlips, LibraryVault, FREQ_CHART_TOP, NEWS_SLIPS } from "./voynich-objects";
--- docs/superpowers/sdd-ep03/snap/base1/package.json	2026-12-08 01:40:05
+++ package.json	2026-12-08 01:45:14
@@ -10,6 +10,7 @@
     "still:beat": "remotion still src/index.ts NoirBeat docs/screenshots/noir-style-beat.png",
     "still:kit": "remotion still src/index.ts KitSheet docs/screenshots/kit-sheet.png",
     "still:kit02": "remotion still src/index.ts KitSheetEp02 docs/screenshots/kit-sheet-ep02.png",
+    "still:kit03": "remotion still src/index.ts KitSheetEp03 docs/screenshots/kit-sheet-ep03.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01"
   },
   "dependencies": {

===== NEW src/kit/scenes/voynich-drawings.tsx
import React from "react";
import { MANILA, MANILA_SHADE, PHOTO } from "../inks";
import { D0, D1, D2, D3, D4, D5 } from "./tones";
import { GlyphText } from "./voynich-glyphs";

// Manuscript drawings as plain <g> groups in an 800 x 620 box, our own pastiche in noir inks
// (slate ink outlines, grey washes; none of the real manuscript's green or blue pigments).
// Each scene file places them on vellum; ManuscriptSpread shrinks them onto its pages.

const pen = { stroke: D0, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** Vellum page background with a soft edge burn. `id` must be unique per instance. */
export const VellumDefs: React.FC<{ id: string }> = ({ id }) => (
  <radialGradient id={id} cx="0.5" cy="0.45" r="0.72">
    <stop offset="0" stopColor={PHOTO} />
    <stop offset="0.6" stopColor={MANILA} />
    <stop offset="1" stopColor={MANILA_SHADE} />
  </radialGradient>
);

/** A fanciful plant: tangled bulb roots, one stalk, oversized lobed leaves, a cup flower. */
export const PlantDrawing: React.FC<{ glyphs?: boolean }> = ({ glyphs = true }) => (
  <g>
    {glyphs && (
      <>
        <GlyphText x={50} y={70} width={250} rows={3} lh={34} scale={0.85} seed={11} color={D1} sw={2.4} />
        <GlyphText x={510} y={70} width={250} rows={3} lh={34} scale={0.85} seed={23} color={D1} sw={2.4} />
      </>
    )}
    {/* roots: a swollen bulb with tangled, looping tendrils */}
    <g fill="none" {...pen} strokeWidth={7}>
      <path d="M380,500 C300,520 250,560 190,548 C150,540 160,500 200,510 C240,520 220,580 160,596" />
      <path d="M400,510 C390,560 330,590 300,612" />
      <path d="M420,505 C470,520 520,560 590,540 C640,526 630,486 590,500 C556,512 580,570 640,600" />
      <path d="M410,512 C430,560 480,580 500,616" />
      <path d="M392,508 C350,540 380,580 420,570 C460,560 440,530 412,540" />
      <path d="M250,560 C240,590 270,600 262,618 M560,556 C580,590 552,600 560,618" />
      <path d="M370,512 C320,500 280,470 240,486 C200,500 230,540 270,530 C310,520 300,470 250,456" />
      <path d="M430,512 C480,500 520,470 560,486 C600,500 570,540 530,530 C490,520 500,470 550,456" />
      <path d="M396,514 C380,580 440,600 452,560 C460,530 410,540 420,600" />
    </g>
    <path d="M326,504 C310,424 490,424 474,504 C466,540 334,540 326,504 Z" fill={D3} {...pen} strokeWidth={4} />
    <path d="M360,486 C380,470 420,470 440,486" fill="none" stroke={D1} strokeWidth={3} />
    {/* stalk */}
    <path d="M396,460 C390,380 410,300 400,190" fill="none" {...pen} strokeWidth={7} />
    {/* oversized lobed leaves */}
    {[
      "M398,400 C330,410 250,380 210,330 C260,320 230,290 290,300 C300,270 350,300 340,320 C370,330 380,370 398,400 Z",
      "M402,360 C470,370 560,340 600,290 C550,282 580,250 520,260 C510,230 460,262 470,282 C440,292 420,330 402,360 Z",
      "M398,280 C350,280 300,250 290,210 C330,214 320,190 352,200 C360,180 392,210 380,226 C392,240 396,262 398,280 Z",
    ].map((d, i) => (
      <g key={i}>
        <path d={d} fill={i === 1 ? D4 : D3} {...pen} strokeWidth={4} />
      </g>
    ))}
    <g fill="none" stroke={D1} strokeWidth={2.5}>
      <path d="M398,400 C340,370 280,350 230,334" />
      <path d="M402,360 C470,330 530,300 590,292" />
      <path d="M398,280 C360,250 330,226 300,214" />
    </g>
    {/* cup flower with a crown of stiff petals */}
    <path d="M350,190 C350,130 450,130 450,190 C450,214 350,214 350,190 Z" fill={D2} {...pen} strokeWidth={4} />
    <g fill={D4} {...pen} strokeWidth={3.5}>
      {[-60, -36, -12, 12, 36, 60].map((a, i) => (
        <path key={i} transform={`translate(400,150) rotate(${a})`} d="M-10,0 C-14,-40 -4,-70 0,-76 C4,-70 14,-40 10,0 Z" />
      ))}
    </g>
    <path d="M356,160 C380,148 420,148 444,160" fill="none" stroke={D5} strokeWidth={3} />
  </g>
);

/** A circular star chart: rings of stars, a rayed sun at the hub, glyph labels round the rim. */
export const StarWheel: React.FC<{ glyphs?: boolean }> = ({ glyphs = true }) => {
  const cx = 400;
  const cy = 318;
  const stars = Array.from({ length: 16 }).map((_, i) => {
    const a = (i / 16) * Math.PI * 2;
    const r = i % 2 ? 196 : 226;
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
  });
  return (
    <g>
      <circle cx={cx} cy={cy} r={276} fill={D5} {...pen} strokeWidth={5} />
      <circle cx={cx} cy={cy} r={252} fill="none" {...pen} strokeWidth={3} />
      <circle cx={cx} cy={cy} r={170} fill={PHOTO} {...pen} strokeWidth={4} />
      <circle cx={cx} cy={cy} r={110} fill={D4} {...pen} strokeWidth={3.5} />
      {/* spokes dividing the rings into segments */}
      <g {...pen} strokeWidth={3}>
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <line key={i} x1={cx + Math.cos(a) * 170} y1={cy + Math.sin(a) * 170} x2={cx + Math.cos(a) * 252} y2={cy + Math.sin(a) * 252} />;
        })}
      </g>
      {/* eight-pointed stars in the outer band */}
      <g fill={D0}>
        {stars.map((s, i) => (
          <path
            key={i}
            transform={`translate(${s.x},${s.y}) rotate(${i * 11})`}
            d="M0,-15 L4,-4 L15,0 L4,4 L0,15 L-4,4 L-15,0 L-4,-4 Z"
          />
        ))}
      </g>
      {/* rim glyphs: short invented words in the band between the circles */}
      {glyphs &&
        Array.from({ length: 6 }).map((_, i) => {
          const a = (i / 6) * 360 + 15;
          return (
            <g key={i} transform={`translate(${cx},${cy}) rotate(${a}) translate(0,-138)`}>
              <GlyphText x={-56} y={10} width={112} scale={0.7} seed={60 + i} color={D1} sw={2.4} />
            </g>
          );
        })}
      {/* the sun: wavy rays round a plain disc */}
      <g fill="none" {...pen} strokeWidth={4}>
        {Array.from({ length: 14 }).map((_, i) => {
          const a = (i / 14) * 360;
          return <path key={i} transform={`translate(${cx},${cy}) rotate(${a})`} d="M0,-58 C10,-70 -10,-82 0,-96" />;
        })}
      </g>
      <circle cx={cx} cy={cy} r={52} fill={PHOTO} {...pen} strokeWidth={4} />
      <circle cx={cx} cy={cy} r={34} fill={D3} {...pen} strokeWidth={3} />
    </g>
  );
};

/**
 * Pipes and pools: two tubs joined by fat branching tubes, rippled water, and tiny abstract
 * round heads bobbing in the water (just dots, no bodies, nothing nude).
 */
export const PoolsDrawing: React.FC<{ glyphs?: boolean; drift?: number }> = ({ glyphs = true, drift = 0 }) => {
  const bob = Math.sin(drift * Math.PI * 2) * 3;
  const heads: [number, number][] = [
    [180, 400],
    [236, 396],
    [292, 402],
    [520, 452],
    [578, 448],
    [634, 454],
  ];
  return (
    <g>
      {glyphs && <GlyphText x={60} y={70} width={680} rows={2} lh={36} scale={0.85} seed={77} color={D1} sw={2.4} />}
      {/* the tubes: fat, segmented, curling between the pools */}
      <g fill="none" strokeLinecap="round">
        {["M120,420 C100,300 160,190 260,170 C380,146 420,250 520,230 C620,210 680,280 690,420", "M420,236 C420,320 480,340 500,456"].map(
          (d, i) => (
            <g key={i}>
              <path d={d} stroke={D0} strokeWidth={38} />
              <path d={d} stroke={D4} strokeWidth={28} />
              <path d={d} stroke={D0} strokeWidth={28} strokeDasharray="4 30" strokeLinecap="butt" />
            </g>
          ),
        )}
      </g>
      {/* left pool (higher) and right pool (lower) */}
      <path d="M100,404 L360,404 L346,520 Q230,540 116,520 Z" fill={D2} stroke={D0} strokeWidth={5} strokeLinejoin="round" />
      <path d="M440,456 L720,456 L704,576 Q580,596 456,576 Z" fill={D2} stroke={D0} strokeWidth={5} strokeLinejoin="round" />
      <g fill="none" stroke={D4} strokeWidth={3} opacity={0.8}>
        <path d={`M118,${428 + bob} q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0`} />
        <path d={`M462,${480 - bob} q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0`} />
        <path d="M130,470 q20,-6 40,0 t40,0 t40,0 t40,0 t40,0" opacity={0.5} />
        <path d="M474,526 q20,-6 40,0 t40,0 t40,0 t40,0 t40,0" opacity={0.5} />
      </g>
      {/* tiny abstract heads, only round dots above the waterline */}
      <g fill={D1} stroke={D0} strokeWidth={2}>
        {heads.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y + (i % 2 ? bob : -bob)} r={11} />
        ))}
      </g>
      {/* water pouring from the tube mouths */}
      <g fill={D4} stroke={D0} strokeWidth={2.5}>
        <path d="M108,404 Q118,380 132,404 Z" />
        <path d="M680,456 Q692,420 704,456 Z" />
      </g>
    </g>
  );
};

===== NEW src/kit/scenes/voynich-glyphs.tsx
import React from "react";
import { MANILA, MANILA_SHADE, PHOTO, SLATE, rng } from "../inks";
import { clamp01 } from "../anim";
import { Blur, D0, D2, D3, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

// Our own invented "Voynichese-like" script. Not traced from any real folio and not Latin letters:
// looping pen strokes on a baseline at y=0 (x-height about -20, tall "gallows" up to -50,
// tails down to +16). Each glyph is [advance width, path].
export const GLYPHS: [number, string][] = [
  // 0 open loop with an entry tick
  [20, "M2,-14 C2,-24 18,-24 18,-12 C18,-2 6,-1 4,-8 L10,-12"],
  // 1 gallows: tall stem, looped head, second stem
  [32, "M4,0 L7,-42 C10,-56 26,-50 20,-38 C14,-28 26,-24 28,-34 L26,0 M2,-22 Q16,-30 30,-22"],
  // 2 loop with a long falling tail
  [22, "M18,-14 C18,-25 3,-25 3,-14 C3,-6 15,-5 18,-14 L15,8 C13,18 4,17 2,10"],
  // 3 stacked double loop
  [20, "M10,-11 C2,-16 3,-27 11,-25 C19,-23 17,-14 10,-11 C2,-7 3,3 11,1 C19,-1 17,-9 10,-11"],
  // 4 joined pair of hooks under a bridge
  [30, "M12,-18 C3,-20 2,-3 11,-3 M25,-18 C16,-20 15,-3 24,-3 M3,-21 Q15,-31 28,-21"],
  // 5 looped pedestal trailing into a ribbon loop
  [30, "M2,-4 C8,-28 15,-26 15,-12 C15,-2 6,-2 8,-12 L22,-18 C30,-21 30,-4 22,-2 L28,2"],
  // 6 plume: tall leaning loop
  [22, "M4,0 C1,-28 22,-40 15,-48 C9,-53 3,-41 11,-32 L18,0"],
  // 7 cup whose tail curls back into a closed loop
  [22, "M2,-18 C2,-4 14,-2 18,-14 C20,-22 12,-22 12,-14 C12,0 16,8 8,14 C2,17 0,10 6,8"],
  // 8 crossed tall loop (a second gallows)
  [30, "M6,0 C4,-20 6,-44 14,-46 C22,-48 22,-36 14,-34 C8,-33 8,-26 16,-26 L24,-30 L24,0 M0,-14 L30,-18"],
  // 9 small spiral
  [18, "M9,-11 C9,-15 14,-15 14,-11 C14,-5 4,-5 4,-12 C4,-20 17,-21 17,-10"],
  // 10 comma-loop with a top flick
  [18, "M14,-12 C14,-20 4,-20 4,-12 C4,-6 12,-6 14,-12 C15,-2 12,6 6,10 M8,-24 L14,-30"],
  // 11 looped ligature run
  [34, "M2,-6 C6,-22 12,-22 12,-10 C12,0 4,0 8,-10 C12,-20 22,-22 22,-10 C22,0 16,0 18,-8 Q24,-18 32,-12"],
];

/** Advance between glyphs and word gap, in glyph units. */
const KERN = 3;
const SPACE = 16;

export type GlyphWord = { glyphs: number[]; x: number; w: number };
export type GlyphRow = { words: GlyphWord[]; y: number };

/** Deterministic word list for one row: glyph ids grouped into words that fill `width` units. */
export const glyphRow = (seed: number, width: number): GlyphWord[] => {
  // hash the seed so neighbouring rows don't start alike, then burn one value
  const r = rng(Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) ^ 0x51ed27);
  r();
  const words: GlyphWord[] = [];
  let x = 0;
  while (true) {
    const n = 2 + Math.floor(r() * 5);
    const glyphs: number[] = [];
    for (let i = 0; i < n; i++) {
      // gallows (1, 8) mostly near the start of a word, tails (2, 7) mostly at the end, like real script statistics
      let g = Math.floor(r() * GLYPHS.length);
      if ((g === 1 || g === 8) && i > 1) g = 3;
      if ((g === 2 || g === 7) && i < n - 1) g = 0;
      glyphs.push(g);
    }
    // a scribe squeezes a shorter word in at the line end rather than leave a gap
    const wOf = (gs: number[]) => gs.reduce((s, g) => s + GLYPHS[g][0] + KERN, -KERN);
    while (glyphs.length > 2 && x + wOf(glyphs) > width) glyphs.splice(glyphs.length - 2, 1);
    const w = wOf(glyphs);
    if (x + w > width) break;
    words.push({ glyphs, x, w });
    x += w + SPACE;
  }
  // justify: share the leftover width among the word gaps (a scribe fills the line)
  if (words.length > 1) {
    const last = words[words.length - 1];
    const extra = Math.min((width - (last.x + last.w)) / (words.length - 1), SPACE * 1.5);
    words.forEach((wd, i) => (wd.x += extra * i));
  }
  return words;
};

/**
 * A block of invented handwriting as an SVG <g>. Pure function of its props.
 * (x, y) is the first baseline; `width` in scene units; `scale` sizes the glyphs (1 = x-height 20).
 * `reveal` 0..1 writes it on, glyph by glyph, row by row.
 */
export const GlyphText: React.FC<{
  x: number;
  y: number;
  width: number;
  rows?: number;
  lh?: number;
  scale?: number;
  seed?: number;
  color?: string;
  sw?: number;
  reveal?: number;
  opacity?: number;
}> = ({ x, y, width, rows = 1, lh = 48, scale = 1, seed = 1, color = SLATE, sw = 2.6, reveal = 1, opacity = 1 }) => {
  const data = Array.from({ length: rows }).map((_, i) => glyphRow(seed + i * 31, width / scale));
  const total = data.reduce((s, row) => s + row.reduce((a, wd) => a + wd.glyphs.length, 0), 0);
  let k = 0;
  const shown = clamp01(reveal) * total;
  return (
    <g opacity={opacity} fill="none" stroke={color} strokeWidth={sw / scale} strokeLinecap="round" strokeLinejoin="round">
      {data.map((row, ri) => (
        <g key={ri} transform={`translate(${x},${y + ri * lh}) scale(${scale})`}>
          {row.map((wd, wi) => {
            let gx = wd.x;
            return wd.glyphs.map((g, gi) => {
              const idx = k++;
              const vis = clamp01(shown - idx);
              const tx = gx;
              gx += GLYPHS[g][0] + KERN;
              if (vis <= 0) return null;
              const tilt = ((idx * 37) % 7) - 3; // small fixed hand wobble
              return (
                <path
                  key={`${wi}-${gi}`}
                  d={GLYPHS[g][1]}
                  transform={`translate(${tx},0) rotate(${tilt * 0.8})`}
                  pathLength={1}
                  strokeDasharray={vis < 1 ? `${vis} 2` : undefined}
                />
              );
            });
          })}
        </g>
      ))}
    </g>
  );
};

// GlyphLine layout: four rows of big glyphs; the circled word is the middle word of the second row.
const GL = { x: 56, y: 180, width: 690, scale: 2.0, lh: 120, seed: 408 };
const glMid = glyphRow(GL.seed + 31, GL.width / GL.scale);
const glWord = glMid[Math.floor((glMid.length - 1) / 2)];

/** The circled word in GlyphLine (default seed), as fractions of the 800 x 620 box: centre and size. */
export const GLYPH_LINE_WORD = {
  x: (GL.x + (glWord.x + glWord.w / 2) * GL.scale) / 800,
  y: (GL.y + GL.lh - 12 * GL.scale) / 620,
  w: (glWord.w * GL.scale) / 800,
  h: (40 * GL.scale) / 620,
};

/**
 * Beat 4: a close-up of looping invented handwriting on vellum, four rows of big glyphs.
 * `reveal` 0..1 writes the glyphs on (sync ep03/scratch). Place a MarkerCircle with GLYPH_LINE_WORD.
 */
export const GlyphLine: React.FC<SceneProps & { reveal?: number }> = ({ w, h, reveal = 1 }) => {
  const id = useIds("glyph");
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <radialGradient id={id("vel")} cx="0.45" cy="0.45" r="0.75">
          <stop offset="0" stopColor={PHOTO} />
          <stop offset="0.55" stopColor={MANILA} />
          <stop offset="1" stopColor={MANILA_SHADE} />
        </radialGradient>
        <Blur id={id("b")} sd={10} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("vel")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.2} minR={0.4} color={D2} opacity={0.22} dir="up" />
      {/* vellum blemishes and a ruled guide line, pricked and faint */}
      <ellipse cx={640} cy={520} rx={70} ry={30} fill={D3} opacity={0.18} filter={`url(#${id("b")})`} />
      <ellipse cx={150} cy={90} rx={50} ry={22} fill={D3} opacity={0.15} filter={`url(#${id("b")})`} />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={40} x2={760} y1={GL.y + i * GL.lh + 4} y2={GL.y + i * GL.lh + 4} stroke={D3} strokeWidth={1.2} opacity={0.25} />
      ))}
      <GlyphText x={GL.x} y={GL.y} width={GL.width} rows={4} lh={GL.lh} scale={GL.scale} seed={GL.seed} color={D0} sw={4.2} reveal={reveal} />
      <rect width={800} height={620} fill="none" stroke={D0} strokeWidth={40} opacity={0.18} filter={`url(#${id("b")})`} />
    </svg>
  );
};

===== NEW src/kit/scenes/voynich-objects.tsx
import React from "react";
import { MANILA, MANILA_SHADE, PHOTO, rng } from "../inks";
import { TITLE, TYPE } from "../fonts";
import { clamp01 } from "../anim";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { GLYPHS } from "./voynich-glyphs";

// Ep03 record scenes: the letter, the codebreaker's desk, the frequency chart, the news slips, the vault.

const svgBox = (w?: number, h?: number) => ({
  viewBox: "0 0 800 620",
  preserveAspectRatio: "xMidYMid slice",
  style: sceneSvg(w, h),
});

const Backdrop: React.FC<{ id: (n: string) => string; cx?: number; cy?: number }> = ({ id, cx = 0.5, cy = 0.5 }) => (
  <>
    <defs>
      <radialGradient id={id("bg")} cx={cx} cy={cy} r="0.7">
        <stop offset="0" stopColor={D3} />
        <stop offset="0.55" stopColor={D2} />
        <stop offset="1" stopColor={D0} />
      </radialGradient>
    </defs>
    <rect width={800} height={620} fill={`url(#${id("bg")})`} />
    <HalftoneBands id={id("bht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.3} />
  </>
);

/** A wavy line of old cursive (scribble, not letters). */
const scribble = (x: number, y: number, len: number, seed: number) => {
  const r = rng(seed);
  let d = `M${x},${y}`;
  for (let s = 0; s < len; s += 14) {
    const a = 4 + r() * 7;
    d += ` q7,${(-a).toFixed(1)} 14,0`;
    if (r() > 0.86) d += ` m10,0`;
  }
  return d;
};

/**
 * Beat 6: an aged letter with faded typed `text` (default "…600 DUCATS…") over lines of old
 * handwriting, and a small wax seal with a crown in the corner.
 */
export const CrownLetter: React.FC<SceneProps & { text?: string }> = ({ w, h, text = "…600 DUCATS…" }) => {
  const id = useIds("letter");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <linearGradient id={id("pap")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={PHOTO} />
          <stop offset="0.6" stopColor={MANILA} />
          <stop offset="1" stopColor={MANILA_SHADE} />
        </linearGradient>
        <Blur id={id("b")} sd={12} />
      </defs>
      <Backdrop id={id} />
      <g transform="rotate(-4 400 310)">
        <rect x={84} y={60} width={640} height={510} fill={D0} opacity={0.6} filter={`url(#${id("b")})`} transform="translate(10,14)" />
        <rect x={84} y={60} width={640} height={510} fill={`url(#${id("pap")})`} />
        <HalftoneBands id={id("pht")} x={84} y={60} w={640} h={510} bands={5} maxR={2} minR={0.4} color={D2} opacity={0.22} dir="up" />
        <path d="M84,300 L724,300" stroke={MANILA_SHADE} strokeWidth={3} />
        <g fill="none" stroke={D3} strokeWidth={2.4} opacity={0.65}>
          {[110, 146, 182, 218, 362, 398, 434, 470].map((y, i) => (
            <path key={y} d={scribble(124, y, i % 4 === 3 ? 300 : 540, 300 + i)} />
          ))}
        </g>
        <text x={404} y={292} textAnchor="middle" fontFamily={TYPE} fontSize={70} fill={D1} opacity={0.82} letterSpacing={2}>
          {text}
        </text>
        {/* wax seal with a crown */}
        <g transform="translate(626,492)">
          <path d="M0,-50 C30,-52 52,-28 50,0 C54,30 28,52 0,50 C-30,54 -52,28 -50,0 C-52,-30 -28,-50 0,-50 Z" fill={D1} />
          <circle r={36} fill={D2} stroke={D0} strokeWidth={3} />
          <path d="M-24,12 L-26,-14 L-12,0 L0,-22 L12,0 L26,-14 L24,12 Z" fill={D5} stroke={D0} strokeWidth={2.5} strokeLinejoin="round" />
          <rect x={-24} y={12} width={48} height={8} fill={D5} stroke={D0} strokeWidth={2.5} />
          <g fill={D0}>
            <circle cx={-26} cy={-16} r={3.5} />
            <circle cx={0} cy={-24} r={3.5} />
            <circle cx={26} cy={-16} r={3.5} />
          </g>
        </g>
      </g>
    </svg>
  );
};

/** Beat 7: a 1940s codebreaker's desk at night. Banker's lamp, stacked papers, an empty chair. No person. */
export const CodebreakerDesk: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("cbdesk");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <radialGradient id={id("pool")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={0.9} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={id("cone")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D6} stopOpacity={0.55} />
          <stop offset="1" stopColor={D6} stopOpacity={0.05} />
        </linearGradient>
        <Blur id={id("b")} sd={10} />
      </defs>
      <rect width={800} height={620} fill={D1} />
      {/* venetian-blind light on the back wall */}
      <g fill={D3} opacity={0.5} transform="skewX(-18)">
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={i} x={520} y={60 + i * 34} width={230} height={16} />
        ))}
      </g>
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={400} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.35} />
      {/* desk top and front */}
      <path d="M0,400 L800,400 L800,450 L0,450 Z" fill={D2} />
      <rect y={450} width={800} height={170} fill={D0} />
      <path d="M0,400 L800,400" stroke={D4} strokeWidth={3} />
      {/* lamp light: cone and pool */}
      <path d="M190,190 L360,190 L470,404 L80,404 Z" fill={`url(#${id("cone")})`} />
      <ellipse cx={276} cy={410} rx={230} ry={30} fill={`url(#${id("pool")})`} />
      {/* stacked papers and folders in the pool */}
      <g stroke={D0} strokeWidth={2.5} strokeLinejoin="round">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${306 + (i % 2) * 6},${396 - i * 12} L${470 + (i % 3) * 4},${396 - i * 12} L${464},${408 - i * 12} L${300},${408 - i * 12} Z`} fill={i % 2 ? D5 : D6} />
        ))}
        <path d="M120,400 L250,394 L258,404 L126,410 Z" fill={D6} />
        <path d="M150,392 L236,388 L240,398 L154,402 Z" fill={D5} transform="rotate(-6 196 395)" />
      </g>
      <g stroke={D3} strokeWidth={1.5}>
        <path d="M140,402 L230,398 M146,406 L240,402" />
      </g>
      {/* banker's lamp: base, stem and a long shade */}
      <g fill={D0}>
        <rect x={232} y={380} width={88} height={18} rx={6} />
        <rect x={270} y={250} width={10} height={134} />
        <path d="M170,198 Q276,138 382,198 L372,210 L180,210 Z" />
        <rect x={196} y={204} width={160} height={6} rx={3} fill={D5} />
      </g>
      {/* coffee cup and a pencil */}
      <g fill={D0}>
        <path d="M540,360 L586,360 L582,402 L544,402 Z" />
        <path d="M586,370 Q604,372 600,388 Q596,396 584,394" fill="none" stroke={D0} strokeWidth={5} />
      </g>
      <path d="M484,408 L560,400" stroke={D0} strokeWidth={5} strokeLinecap="round" />
      {/* the empty chair, pushed back in shadow: slatted back, seat, turned legs */}
      <g fill={D0}>
        <rect x={650} y={210} width={14} height={380} rx={4} />
        <rect x={744} y={210} width={14} height={380} rx={4} />
        <rect x={640} y={204} width={128} height={26} rx={10} />
        <rect x={656} y={290} width={96} height={12} />
        <rect x={696} y={230} width={16} height={130} />
        <path d="M620,420 L790,420 L780,446 L630,446 Z" />
        <rect x={628} y={446} width={12} height={144} />
      </g>
      <path d="M648,210 L762,210" stroke={D3} strokeWidth={3} />
    </svg>
  );
};

const BARS = [0.92, 0.74, 0.58, 0.46, 0.36, 0.27, 0.2, 0.14];
const BAR_GLYPHS = [0, 3, 9, 1, 5, 2, 4, 7];
const BX = 140;
const BW = 64;
const BGAP = 16;
const BASE = 470;
const BMAX = 340;

/** Top centre of the tallest bar in FrequencyChart, as fractions of the 800 x 620 box (red string anchor). */
export const FREQ_CHART_TOP = { x: (BX + BW / 2) / 800, y: (BASE - BARS[0] * BMAX) / 620 };

/**
 * Beat 8: a hand-drawn bar chart of glyph frequencies on graph paper. Bars fall away in a
 * natural-language-like curve, each with its invented glyph beneath. `progress` 0..1 grows the bars.
 */
export const FrequencyChart: React.FC<SceneProps & { progress?: number }> = ({ w, h, progress = 1 }) => {
  const id = useIds("freq");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <pattern id={id("grid")} width={20} height={20} patternUnits="userSpaceOnUse">
          <path d="M20,0 L0,0 L0,20" fill="none" stroke={D4} strokeWidth={1} opacity={0.55} />
        </pattern>
      </defs>
      <rect width={800} height={620} fill={PHOTO} />
      <rect width={800} height={620} fill={`url(#${id("grid")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={5} maxR={2} minR={0.4} color={D2} opacity={0.15} dir="up" />
      {/* axes, drawn by hand */}
      <path d={`M112,96 Q108,300 114,${BASE} Q400,476 760,468`} fill="none" stroke={D0} strokeWidth={5} strokeLinecap="round" />
      {BARS.map((v, i) => {
        const k = clamp01(progress * 1.6 - i * 0.08);
        const bh = v * BMAX * k;
        const x = BX + i * (BW + BGAP);
        return (
          <g key={i}>
            {bh > 0 && (
              <>
                <path
                  d={`M${x},${BASE} L${x + 2},${BASE - bh} L${x + BW - 1},${BASE - bh + 2} L${x + BW},${BASE} Z`}
                  fill={i === 0 ? D2 : D3}
                  stroke={D0}
                  strokeWidth={4}
                  strokeLinejoin="round"
                />
                {/* hatching */}
                <g stroke={D0} strokeWidth={1.6} opacity={0.4}>
                  {Array.from({ length: Math.floor(bh / 18) }).map((_, j) => (
                    <line key={j} x1={x + 6} y1={BASE - 8 - j * 18} x2={x + BW - 6} y2={BASE - 20 - j * 18} />
                  ))}
                </g>
              </>
            )}
            <g transform={`translate(${x + BW / 2 - (GLYPHS[BAR_GLYPHS[i]][0] * 1.5) / 2},${BASE + 74}) scale(1.5)`}>
              <path d={GLYPHS[BAR_GLYPHS[i]][1]} fill="none" stroke={D0} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        );
      })}
      {/* a pencilled trend curve over the bar tops */}
      <path
        d={`M${BX + BW / 2},${BASE - BARS[0] * BMAX - 14} ` + BARS.slice(1).map((v, i) => `L${BX + (i + 1) * (BW + BGAP) + BW / 2},${BASE - v * BMAX - 14}`).join(" ")}
        fill="none"
        stroke={D1}
        strokeWidth={2.5}
        strokeDasharray="8 8"
        opacity={clamp01(progress * 2 - 1)}
      />
    </svg>
  );
};

/** Slip positions in NewsSlips, as fractions of the 800 x 620 box (centre and rotation in degrees). */
export const NEWS_SLIPS = [
  { x: 0.3, y: 0.3, rot: -7 },
  { x: 0.68, y: 0.26, rot: 5 },
  { x: 0.42, y: 0.56, rot: 3 },
  { x: 0.7, y: 0.66, rot: -5 },
  { x: 0.28, y: 0.78, rot: 8 },
];

/**
 * Beat 10: clipped newspaper slips with "SOLVED!" headlines piling up on the desk.
 * `count` (1..5, default 5) shows that many; the episode lands REJECTED stamps on them using NEWS_SLIPS.
 */
export const NewsSlips: React.FC<SceneProps & { count?: number }> = ({ w, h, count = 5 }) => {
  const id = useIds("news");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <Blur id={id("b")} sd={8} />
      </defs>
      <Backdrop id={id} />
      {NEWS_SLIPS.slice(0, Math.max(0, Math.min(5, Math.round(count)))).map((s, i) => {
        const r = rng(500 + i);
        const jag = (y0: number, y1: number, x: number) =>
          Array.from({ length: 6 }).map((_, j) => `L${x + (r() - 0.5) * 8},${y0 + ((y1 - y0) * (j + 1)) / 6}`).join(" ");
        const d = `M-170,-80 L170,-80 ${jag(-80, 80, 170)} L-170,80 ${jag(80, -80, -170)} Z`;
        return (
          <g key={i} transform={`translate(${s.x * 800},${s.y * 620}) rotate(${s.rot})`}>
            <path d={d} fill={D0} opacity={0.6} filter={`url(#${id("b")})`} transform="translate(8,10)" />
            <path d={d} fill={i % 2 ? D5 : D6} stroke={D2} strokeWidth={1.5} />
            <text x={0} y={-12} textAnchor="middle" fontFamily={TITLE} fontWeight={800} fontSize={76} fill={D0}>
              SOLVED!
            </text>
            <g fill={D3}>
              {[0, 1, 2].map((j) => (
                <rect key={j} x={-148} y={14 + j * 18} width={j === 2 ? 180 : 296} height={8} />
              ))}
            </g>
          </g>
        );
      })}
    </svg>
  );
};

/** Beat 11: a library vault. Rows of archive boxes on steel shelves; one lit box labelled "MS 408". */
export const LibraryVault: React.FC<SceneProps & { label?: string }> = ({ w, h, label = "MS 408" }) => {
  const id = useIds("vault");
  const shelves = [96, 250, 404];
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <radialGradient id={id("spot")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={0.55} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={800} height={620} fill={D1} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.35} />
      {shelves.map((sy, si) => (
        <g key={si}>
          {Array.from({ length: 7 }).map((_, bi) => {
            const lit = false;
            const x = 40 + bi * 104;
            return (
              <g key={bi}>
                <rect x={x} y={sy} width={96} height={130} fill={lit ? D5 : bi % 2 ? D2 : D3} stroke={D0} strokeWidth={3} />
                <rect x={x + 26} y={sy + 20} width={44} height={14} fill={lit ? D6 : D4} opacity={lit ? 1 : 0.5} />
                <circle cx={x + 48} cy={sy + 104} r={6} fill={D0} opacity={0.7} />
              </g>
            );
          })}
          <rect x={20} y={sy + 130} width={760} height={14} fill={D4} stroke={D0} strokeWidth={3} />
        </g>
      ))}
      {/* uprights */}
      <g fill={D0}>
        <rect x={14} y={60} width={16} height={560} />
        <rect x={770} y={60} width={16} height={560} />
      </g>
      {/* spotlight on the one box, with its label plate */}
      <ellipse cx={400} cy={316} rx={220} ry={200} fill={`url(#${id("spot")})`} />
      <rect x={300} y={234} width={200} height={180} fill={D6} stroke={D0} strokeWidth={4} />
      <rect x={316} y={262} width={168} height={70} fill={PHOTO} stroke={D0} strokeWidth={3} />
      <text x={400} y={312} textAnchor="middle" fontFamily={TYPE} fontSize={48} fill={D0}>
        {label}
      </text>
      <circle cx={400} cy={380} r={9} fill={D0} />
      <rect x={0} y={560} width={800} height={60} fill={D0} />
    </svg>
  );
};

===== NEW src/kit/scenes/voynich-pages.tsx
import React from "react";
import { MANILA, MANILA_SHADE, PHOTO } from "../inks";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { GlyphText } from "./voynich-glyphs";
import { PlantDrawing, PoolsDrawing, StarWheel, VellumDefs } from "./voynich-drawings";

// Ep03 manuscript scenes. Our own invented pastiche, noir inks only.

const svgBox = (w?: number, h?: number) => ({
  viewBox: "0 0 800 620",
  preserveAspectRatio: "xMidYMid slice",
  style: sceneSvg(w, h),
});

/** Shared lamp-lit dark backdrop for objects on a desk. */
const DarkDesk: React.FC<{ id: (n: string) => string; cy?: number }> = ({ id, cy = 0.5 }) => (
  <>
    <defs>
      <radialGradient id={id("lamp")} cx="0.5" cy={cy} r="0.7">
        <stop offset="0" stopColor={D3} />
        <stop offset="0.55" stopColor={D2} />
        <stop offset="1" stopColor={D0} />
      </radialGradient>
    </defs>
    <rect width={800} height={620} fill={`url(#${id("lamp")})`} />
    <HalftoneBands id={id("dht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.3} />
  </>
);

/** Beat 1: an open manuscript spread. Plant page left, text and star wheel right. */
export const ManuscriptSpread: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("spread");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <VellumDefs id={id("vel")} />
        <linearGradient id={id("gut")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={D0} stopOpacity={0} />
          <stop offset="0.5" stopColor={D0} stopOpacity={0.55} />
          <stop offset="1" stopColor={D0} stopOpacity={0} />
        </linearGradient>
        <Blur id={id("b")} sd={12} />
      </defs>
      <DarkDesk id={id} />
      {/* shadow and page-block edges under the spread */}
      <ellipse cx={400} cy={560} rx={380} ry={34} fill={D0} opacity={0.7} filter={`url(#${id("b")})`} />
      <path d="M40,110 Q220,80 400,112 Q580,80 760,110 L766,566 Q580,540 400,572 Q220,540 34,566 Z" fill={MANILA_SHADE} stroke={D1} strokeWidth={3} />
      {/* the two pages, bowed toward the gutter */}
      <path d="M52,96 Q226,66 400,100 L400,556 Q226,524 50,552 Z" fill={`url(#${id("vel")})`} />
      <path d="M400,100 Q574,66 748,96 L750,552 Q574,524 400,556 Z" fill={`url(#${id("vel")})`} />
      {/* left: the plant, with a text block over it */}
      <GlyphText x={84} y={136} width={290} rows={2} lh={26} scale={0.62} seed={3} color={D1} sw={2.6} />
      <g transform="translate(66,176) scale(0.42,0.6)">
        <PlantDrawing glyphs={false} />
      </g>
      {/* right: text block, then a small star wheel */}
      <GlyphText x={428} y={136} width={290} rows={6} lh={26} scale={0.62} seed={5} color={D1} sw={2.6} />
      <g transform="translate(476,300) scale(0.3)">
        <StarWheel glyphs={false} />
      </g>
      <GlyphText x={428} y={500} width={120} rows={2} lh={24} scale={0.62} seed={9} color={D1} sw={2.6} />
      <rect x={340} y={70} width={120} height={500} fill={`url(#${id("gut")})`} />
      <path d="M400,100 L400,556" stroke={D1} strokeWidth={2} />
    </svg>
  );
};

/** Beat 2: the closed book. A thick, worn limp-vellum codex lying at an angle under the lamp. */
export const ClosedVellumBook: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("codex");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <linearGradient id={id("cover")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={PHOTO} />
          <stop offset="0.5" stopColor={MANILA} />
          <stop offset="1" stopColor={MANILA_SHADE} />
        </linearGradient>
        <Blur id={id("b")} sd={14} />
      </defs>
      <DarkDesk id={id} cy={0.45} />
      <ellipse cx={410} cy={500} rx={320} ry={52} fill={D0} opacity={0.8} filter={`url(#${id("b")})`} />
      {/* page block: the front edge and the right edge, ruled with leaves */}
      <path d="M140,380 L560,470 L560,530 L140,440 Z" fill={D5} stroke={D0} strokeWidth={4} strokeLinejoin="round" />
      <path d="M560,470 L690,330 L690,388 L560,530 Z" fill={D4} stroke={D0} strokeWidth={4} strokeLinejoin="round" />
      <g stroke={D3} strokeWidth={1.6}>
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M146,${388 + i * 6} L556,${478 + i * 6}`} />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={`r${i}`} d={`M564,${478 + i * 6} L686,${338 + i * 6}`} />
        ))}
      </g>
      {/* the cover: limp vellum lapping over the edges, wavy, with worn corners */}
      <path
        d="M128,372 Q120,356 140,350 L272,206 Q290,190 312,194 L690,276 Q712,284 702,304 L576,466 Q566,482 546,478 L148,392 Q130,388 128,372 Z"
        fill={`url(#${id("cover")})`}
        stroke={D0}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <HalftoneBands id={id("cht")} x={120} y={190} w={600} h={300} bands={5} maxR={2.2} minR={0.4} color={D2} opacity={0.28} />
      {/* creases, stains and the spine fold */}
      <g fill="none" stroke={D3} strokeWidth={3} opacity={0.7}>
        <path d="M160,362 L300,214" />
        <path d="M350,260 Q420,300 470,290" />
        <path d="M420,380 Q480,350 560,370" />
      </g>
      <ellipse cx={500} cy={330} rx={64} ry={26} fill={D3} opacity={0.3} transform="rotate(14 500 330)" />
      {/* a leather tie thong across the fore-edge */}
      <path d="M640,300 Q660,360 610,420 Q590,450 620,500" fill="none" stroke={D0} strokeWidth={7} strokeLinecap="round" />
      <circle cx={640} cy={298} r={8} fill={D0} />
      <path d="M150,372 L556,458" stroke={D6} strokeWidth={2} opacity={0.5} />
    </svg>
  );
};

/** Beat 5a: a vellum page with a fanciful plant, tangled roots and glyph text. */
export const OddPlant: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("plant");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <VellumDefs id={id("vel")} />
        <Blur id={id("b")} sd={12} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("vel")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.2} minR={0.4} color={D2} opacity={0.2} dir="up" />
      <PlantDrawing />
      <rect width={800} height={620} fill="none" stroke={D0} strokeWidth={40} opacity={0.16} filter={`url(#${id("b")})`} />
    </svg>
  );
};

/** Beat 5b: a vellum page with a circular star chart. */
export const StarChart: React.FC<SceneProps & { drift?: number }> = ({ w, h, drift = 0 }) => {
  const id = useIds("stars");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <VellumDefs id={id("vel")} />
        <Blur id={id("b")} sd={12} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("vel")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.2} minR={0.4} color={D2} opacity={0.2} dir="up" />
      <g transform={`rotate(${drift * 6} 400 318)`}>
        <StarWheel />
      </g>
      <rect width={800} height={620} fill="none" stroke={D0} strokeWidth={40} opacity={0.16} filter={`url(#${id("b")})`} />
    </svg>
  );
};

/** Beat 5c: pipes and pools, with tiny abstract round heads in the water only. `drift` bobs the water. */
export const PipesPools: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("pools");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <VellumDefs id={id("vel")} />
        <Blur id={id("b")} sd={12} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("vel")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.2} minR={0.4} color={D2} opacity={0.2} dir="up" />
      <PoolsDrawing drift={drift} />
      <rect width={800} height={620} fill="none" stroke={D0} strokeWidth={40} opacity={0.16} filter={`url(#${id("b")})`} />
    </svg>
  );
};

===== NEW src/KitSheetEp03.tsx
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  ClosedVellumBook,
  CodebreakerDesk,
  CrownLetter,
  Desk,
  FrequencyChart,
  GLYPH_LINE_WORD,
  GlyphLine,
  Grain,
  INK,
  LampAndVignette,
  LibraryVault,
  MANILA,
  ManuscriptSpread,
  MarkerCircle,
  MarkerNote,
  NewsSlips,
  OddPlant,
  PipesPools,
  Print,
  StarChart,
  StencilTitle,
  Typed,
} from "./kit";

export const KIT03_W = 2160;
export const KIT03_H = 3360;

const SCENES: [string, React.ReactNode][] = [
  ["MANUSCRIPT SPREAD", <ManuscriptSpread />],
  ["CLOSED VELLUM BOOK", <ClosedVellumBook />],
  ["GLYPH LINE · 0.5", <GlyphLine reveal={0.5} />],
  ["GLYPH LINE · 1", <GlyphLine />],
  ["ODD PLANT", <OddPlant />],
  ["STAR CHART", <StarChart />],
  ["PIPES POOLS", <PipesPools />],
  ["CROWN LETTER", <CrownLetter />],
  ["CODEBREAKER DESK", <CodebreakerDesk />],
  ["FREQUENCY CHART · 0.5", <FrequencyChart progress={0.5} />],
  ["FREQUENCY CHART", <FrequencyChart />],
  ["NEWS SLIPS · 3", <NewsSlips count={3} />],
  ["NEWS SLIPS", <NewsSlips />],
  ["LIBRARY VAULT", <LibraryVault />],
];

// Print geometry used for the overlay checks (image area inside the 26 px border, 800:620 slice).
const COLS = 3;
const PW = 680;
const PH = 540;
const cell = (i: number) => ({ x: 50 + (i % COLS) * 710, y: 300 + Math.floor(i / COLS) * 600 });

/** Ep03 (Voynich) evidence art: every new scene, plus mid-states and two overlay-anchor checks. */
export const KitSheetEp03: React.FC = () => {
  // Anchor check: an unrotated standalone GlyphLine with the circled word and "?" in the bottom-right slot.
  const bw = 640;
  const bh = (bw * 620) / 800;
  const gx = 50 + 2 * 710 + 20;
  const gy = 300 + 4 * 600 + 10;
  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <Desk cx={1080} cy={1700} w={KIT03_W} h={KIT03_H * 1.15} />
      <StencilTitle lines={["CASE 03 · VOYNICH"]} x={60} y={70} size={110} />
      <Typed text="EP03 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
      {SCENES.map(([name, scene], i) => {
        const { x, y } = cell(i);
        return <Print key={name} x={x} y={y} w={PW} h={PH} rot={i % 2 ? 1 : -1} scene={scene} label={name} labelSize={34} pin={i % 3 === 1} />;
      })}
      <div style={{ position: "absolute", left: gx, top: gy, width: bw, height: bh, overflow: "hidden" }}>
        <GlyphLine w={bw} h={bh} />
        <MarkerCircle
          x={GLYPH_LINE_WORD.x * bw}
          y={GLYPH_LINE_WORD.y * bh}
          rx={(GLYPH_LINE_WORD.w * bw) / 2 + 20}
          ry={(GLYPH_LINE_WORD.h * bh) / 2 + 14}
        />
        <MarkerNote text="?" x={GLYPH_LINE_WORD.x * bw + (GLYPH_LINE_WORD.w * bw) / 2 + 40} y={GLYPH_LINE_WORD.y * bh - 150} size={80} />
      </div>
      <LampAndVignette cx={1080} cy={1700} w={KIT03_W} h={KIT03_H * 1.15} />
      <Grain seed={7} w={KIT03_W} h={KIT03_H} />
    </AbsoluteFill>
  );
};
