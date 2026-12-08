import React from "react";
import { bodyFont, titleFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";

/**
 * Ep07 aftermath pieces: the plain toll card (beat 7), and the "old print" of the gutter myth
 * (beat 8): a tritone print filter in ink colours only, an engraver's hatch, a print mount, a
 * small tankard, and the paper "MYTH?" tag.
 */

/** A plain paper card with one line of type, centred on (x, y). No stamp, no ornament. */
export const TollCard: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-350 + 10} y={-110 + 12} width={700} height={220} fill={ink.outline} opacity={0.85} />
    <rect x={-350} y={-110} width={700} height={220} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
    <rect x={-330} y={-90} width={660} height={180} fill="none" stroke={ink.outline} strokeWidth={2} opacity={0.5} />
    <text x={0} y={34} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={96} letterSpacing={4} fill={ink.outline}>
      {text}
    </text>
  </g>
);

/**
 * `#print-sepia`: maps luminance onto a tritone of the episode inks (outline → khaki → paper), so
 * a full-colour group turns into a faded brown-grey old print without leaving the palette.
 */
export const PrintDefs: React.FC = () => (
  <defs>
    <filter id="print-sepia" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values="0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0 0 0 1 0" />
      <feComponentTransfer>
        <feFuncR type="table" tableValues="0.098 0.604 0.949" />
        <feFuncG type="table" tableValues="0.082 0.561 0.902" />
        <feFuncB type="table" tableValues="0.102 0.337 0.784" />
      </feComponentTransfer>
    </filter>
    <pattern id="print-hatch" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
      <path d="M0,4.5 L9,4.5" stroke={ink.outline} strokeWidth={1.4} />
    </pattern>
  </defs>
);

/** The print's mount: a paper card with a drop shadow, a plate-mark and a double rule round the image. */
export const PrintMount: React.FC<{ x0: number; y0: number; x1: number; y1: number; pad: number }> = ({ x0, y0, x1, y1, pad }) => {
  const w = x1 - x0;
  const h = y1 - y0;
  return (
    <g>
      <rect x={x0 - pad + 14} y={y0 - pad + 16} width={w + 2 * pad} height={h + 2 * pad + 70} fill={ink.outline} opacity={0.75} />
      <rect x={x0 - pad} y={y0 - pad} width={w + 2 * pad} height={h + 2 * pad + 70} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
      <rect x={x0 - pad} y={y0 - pad} width={w + 2 * pad} height={h + 2 * pad + 70} fill="url(#ht-khaki)" opacity={0.25} />
      {/* plate-mark pressed into the paper */}
      <rect x={x0 - 14} y={y0 - 14} width={w + 28} height={h + 28} fill="none" stroke={ink.khaki} strokeWidth={3} opacity={0.8} />
    </g>
  );
};

/** The double rule drawn over the image's edge (drawn after the image). */
export const PrintRule: React.FC<{ x0: number; y0: number; x1: number; y1: number }> = ({ x0, y0, x1, y1 }) => (
  <g fill="none" stroke={ink.outline}>
    <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} strokeWidth={5} />
    <rect x={x0 - 8} y={y0 - 8} width={x1 - x0 + 16} height={y1 - y0 + 16} strokeWidth={1.6} opacity={0.7} />
  </g>
);

/** A small engraved title under the image, in the print's margin. */
export const PrintTitle: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={500} fontSize={30} letterSpacing={6} fill={ink.outline} opacity={0.75}>
    {text}
  </text>
);

/**
 * A small wooden tankard hanging from a hand at (x, y) (the handle in the fist), `s` = scale of the
 * figure holding it; `dir` = the figure's facing. About 36 × 42 units at s = 1.
 */
export const Tankard: React.FC<{ x: number; y: number; s: number; dir?: 1 | -1 }> = ({ x, y, s, dir = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
    {/* held side-on by its handle: the loop in the fist, the body just in front of the hand */}
    <path d="M8,-10 Q-10,4 8,18" fill="none" stroke={ink.outline} strokeWidth={10} strokeLinecap="round" />
    <path d="M8,-10 Q-10,4 8,18" fill="none" stroke={ink.khaki} strokeWidth={4} strokeLinecap="round" />
    <path d="M6,-16 L36,-16 L35,26 L7,26 Z" fill={ink.khaki} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
    <path d="M7,-6 L35,-6 M7,16 L35,16" stroke={ink.navy} strokeWidth={4} />
    <path d="M3,-16 L39,-16" stroke={ink.outline} strokeWidth={6} strokeLinecap="round" />
  </g>
);

/**
 * The paper tag that reads "MYTH?": a luggage-tag card hanging by a short string from a pin at
 * (x, y), its eyelet end up. `t` 0..1 = how far it has swung in and settled (0 = hidden),
 * `f` for a faint sway. The card hangs down-right at about 24 degrees once settled.
 */
export const MythTag: React.FC<{ x: number; y: number; t: number; f: number; text?: string }> = ({ x, y, t, f, text = "MYTH?" }) => {
  if (t <= 0) return null;
  // a damped swing that settles at the hanging angle
  const k = 1 - t;
  const swing = 24 - 50 * k * Math.cos(k * 6) + Math.sin(f / 22) * 1.2;
  const W = 340;
  const H = 150;
  const L = 40; // string length to the eyelet
  const card = `M${L},${-H / 2 + 34} L${L + 34},${-H / 2} L${L + W},${-H / 2} L${L + W},${H / 2} L${L + 34},${H / 2} L${L},${H / 2 - 34} Z`;
  return (
    <g transform={`translate(${x},${y}) rotate(${swing})`} opacity={Math.min(1, t * 3)}>
      <path d={`M0,0 L${L + 26},0`} stroke={ink.outline} strokeWidth={4} />
      <path d={card} fill={ink.outline} transform="translate(8,9)" opacity={0.85} />
      <path d={card} fill={ink.paper} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
      <path d={card} fill="url(#ht-khaki)" opacity={0.2} />
      <circle cx={L + 26} cy={0} r={11} fill={ink.paper} stroke={ink.outline} strokeWidth={4} />
      <text x={L + 52 + (W - 52) / 2} y={30} textAnchor="middle" fontFamily={titleFont} fontSize={84} letterSpacing={4} fill={ink.brick}>
        {text}
      </text>
      <circle r={10} fill={ink.brick} stroke={ink.outline} strokeWidth={4} />
    </g>
  );
};
