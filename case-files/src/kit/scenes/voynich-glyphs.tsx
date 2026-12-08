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
