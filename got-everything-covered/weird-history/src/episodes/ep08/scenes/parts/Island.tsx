import React from "react";
import { spring } from "remotion";
import { bodyFont, titleFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";
import { rng, W } from "../../../ep01/scenes/parts/Backdrop";

/**
 * The hook's two-nation sunburst: rays from (cx, cy), navy on the left half and brick on the right,
 * paper between, with a thick ink seam down the middle. `id` keeps the clip ids unique per svg.
 */
export const SplitSunburst: React.FC<{ cx: number; cy: number; rotateDeg?: number; rays?: number; id: string }> = ({ cx, cy, rotateDeg = 0, rays = 32, id }) => {
  const step = (Math.PI * 2) / rays;
  const rot = (rotateDeg * Math.PI) / 180;
  const R = 2600;
  const ray = (i: number) => {
    const a0 = rot + i * step;
    const a1 = a0 + step / 2;
    return `M${cx},${cy} L${cx + Math.cos(a0) * R},${cy + Math.sin(a0) * R} L${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}Z`;
  };
  const d = Array.from({ length: rays }, (_, i) => ray(i)).join(" ");
  return (
    <g>
      <defs>
        <clipPath id={`${id}-l`}>
          <rect x={-200} y={-200} width={cx + 200} height={2400} />
        </clipPath>
        <clipPath id={`${id}-r`}>
          <rect x={cx} y={-200} width={W + 400} height={2400} />
        </clipPath>
      </defs>
      <rect x={-200} y={-200} width={W + 400} height={2400} fill={ink.paper} />
      <path d={d} fill={ink.navy} clipPath={`url(#${id}-l)`} />
      <path d={d} fill={ink.brick} clipPath={`url(#${id}-r)`} />
      <path d={`M${cx},-200 L${cx},2200`} stroke={ink.outline} strokeWidth={14} />
      <path d={`M${cx},-200 L${cx},2200`} stroke={ink.paper} strokeWidth={4} />
    </g>
  );
};

/** A flat ground band from `y` down, khaki with a navy halftone and an inked top edge. */
export const Ground: React.FC<{ y: number; x0?: number; x1?: number; fill?: string }> = ({ y, x0 = -200, x1 = W + 200, fill = ink.khaki }) => (
  <g>
    <rect x={x0} y={y} width={x1 - x0} height={2000 - y} fill={fill} />
    <rect x={x0} y={y} width={x1 - x0} height={2000 - y} fill="url(#ht-navy)" opacity={0.3} />
    <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={6} />
  </g>
);

/**
 * A big paper banknote reading "$10", for Cutlar's offer (drawn larger than the figure's own note so it
 * reads on a phone). Centre (x, y).
 */
export const Banknote: React.FC<{ x: number; y: number; text: string; scale?: number; rotateDeg?: number }> = ({ x, y, text, scale = 1, rotateDeg = -8 }) => (
  <g transform={`translate(${x},${y}) rotate(${rotateDeg}) scale(${scale})`}>
    <rect x={-104} y={-52} width={208} height={104} rx={6} fill={ink.outline} transform="translate(6,7)" />
    <rect x={-104} y={-52} width={208} height={104} rx={6} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
    <rect x={-90} y={-38} width={180} height={76} rx={4} fill="none" stroke={ink.khaki} strokeWidth={5} />
    <circle cx={-62} cy={0} r={18} fill="url(#ht-khaki)" stroke={ink.khaki} strokeWidth={4} />
    <circle cx={62} cy={0} r={18} fill="url(#ht-khaki)" stroke={ink.khaki} strokeWidth={4} />
    <text x={0} y={22} textAnchor="middle" fontFamily={titleFont} fontSize={64} fill={ink.navy}>
      {text}
    </text>
  </g>
);

/** Potatoes tossed up from the pig's mouth at (x, y): a few skin-coloured spuds on looping arcs. */
export const FlyingPotatoes: React.FC<{ x: number; y: number; f: number; dir?: 1 | -1; n?: number; scale?: number }> = ({ x, y, f, dir = 1, n = 4, scale = 1 }) => {
  const period = 26;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const t = ((f + i * (period / n)) % period) / period;
        const r = rng(i * 7 + Math.floor((f + i * (period / n)) / period) * 31);
        const vx = (60 + r() * 120) * dir;
        const h = 140 + r() * 120;
        const px = x + vx * t;
        const py = y - h * 4 * t * (1 - t) + 60 * t;
        const rot = t * 540 * dir;
        return (
          <g key={i} transform={`translate(${px},${py}) rotate(${rot}) scale(${scale})`} opacity={t > 0.92 ? (1 - t) / 0.08 : 1}>
            <ellipse cx={0} cy={0} rx={17} ry={12} fill={ink.skin} stroke={ink.outline} strokeWidth={5} />
            <ellipse cx={0} cy={0} rx={17} ry={12} fill="url(#ht-khaki)" opacity={0.5} />
            <circle cx={5} cy={-3} r={2.2} fill={ink.outline} />
            <circle cx={-6} cy={3} r={1.8} fill={ink.outline} />
          </g>
        );
      })}
    </g>
  );
};

/** SVG filter that flattens whatever it is applied to into a solid ink silhouette (alpha kept). */
export const SilhouetteDefs: React.FC<{ id: string; color?: string }> = ({ id, color = ink.outline }) => (
  <defs>
    <filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
      <feFlood floodColor={color} />
      <feComposite in2="SourceAlpha" operator="in" />
    </filter>
  </defs>
);

/**
 * The beat 4 "BANG!" card: a brick comic burst with a paper core and a giant inked word, slamming in
 * from 1.5× at `at` (beat-local). Centre (x, y); stays well inside x ≤ 950.
 */
export const BangCard: React.FC<{ f: number; at: number; x: number; y: number }> = ({ f, at, x, y }) => {
  const t = f - at;
  if (t < 0) return null;
  const p = spring({ frame: t, fps: 30, config: { damping: 10, stiffness: 260, mass: 0.6 } });
  const sc = 1.5 - 0.5 * p; // starts at 1.5× so the word stays inside x ≤ 950 even on the slam frame
  const n = 18;
  const burst = (r0: number, r1: number) =>
    Array.from({ length: n * 2 }, (_, i) => {
      const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
      const rr = i % 2 ? r0 : r1 * (0.9 + 0.1 * Math.sin(i * 2.3));
      return `${i ? "L" : "M"}${(Math.cos(a) * rr * 1.08).toFixed(1)},${(Math.sin(a) * rr * 0.86).toFixed(1)}`;
    }).join(" ") + "Z";
  return (
    <g transform={`translate(${x},${y}) rotate(-6) scale(${sc})`}>
      <path d={burst(300, 420)} fill={ink.outline} transform="translate(12,14)" />
      <path d={burst(300, 420)} fill={ink.brick} stroke={ink.outline} strokeWidth={10} strokeLinejoin="round" />
      <path d={burst(300, 420)} fill="url(#ht-ink)" opacity={0.2} />
      <path d={burst(220, 300)} fill={ink.mustard} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
      {[
        [ink.brick, 12, 13, 12],
        [ink.outline, 6, 7, 26],
        [ink.paper, 0, 0, 10],
      ].map(([fill, dx, dy, sw], i) => (
        <text
          key={i}
          x={0}
          y={66}
          textAnchor="middle"
          fontFamily={titleFont}
          fontSize={210}
          textLength={560}
          lengthAdjust="spacingAndGlyphs"
          fill={fill as string}
          stroke={i === 2 ? ink.outline : (fill as string)}
          strokeWidth={sw as number}
          strokeLinejoin="round"
          paintOrder="stroke"
          transform={`translate(${dx},${dy})`}
        >
          BANG!
        </text>
      ))}
    </g>
  );
};

/** A band of sea from y0 down to y1, navy with paper wave ticks that drift with `t` (frames). */
export const Sea: React.FC<{ y0: number; y1?: number; x0?: number; x1?: number; t?: number; seed?: number }> = ({ y0, y1 = 2000, x0 = -200, x1 = W + 200, t = 0, seed = 11 }) => {
  const r = rng(seed);
  const ticks: React.ReactNode[] = [];
  const n = Math.round((x1 - x0) / 34);
  for (let i = 0; i < n; i++) {
    const depth = r();
    const ty = y0 + 16 + depth * Math.min(420, y1 - y0 - 30);
    const span = x1 - x0;
    const tx = x0 + ((r() * span + t * (0.4 + depth)) % span);
    const len = 14 + depth * 26;
    ticks.push(
      <path key={i} d={`M${tx.toFixed(0)},${ty.toFixed(0)} q${len / 2},-8 ${len},0`} stroke={ink.paper} strokeWidth={3 + depth * 2} fill="none" strokeLinecap="round" opacity={0.65} />,
    );
  }
  return (
    <g>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={ink.navy} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="url(#ht-ink)" opacity={0.2} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="url(#ht-navy2)" opacity={0.5} />
      {ticks}
      <path d={`M${x0},${y0} L${x1},${y0}`} stroke={ink.outline} strokeWidth={6} />
    </g>
  );
};

/** The sea's lighter navy2 dots (`ht-navy2`); render once per svg, with SkyDefs for `ht-ink`. */
export const SeaDefs: React.FC = () => (
  <defs>
    <pattern id="ht-navy2" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <circle cx={7} cy={7} r={4} fill={ink.navy2} />
    </pattern>
  </defs>
);

/** A sandy beach headland on the left of a sea view: top at `y`, sloping into the water at `edge`. */
export const Beach: React.FC<{ y: number; sea: number; x0: number; edge: number }> = ({ y, sea, x0, edge }) => {
  const d = `M${x0},${sea + 40} L${x0},${y} Q${(x0 + edge) / 2},${y - 14} ${edge - 160},${y + 6} Q${edge - 60},${y + 20} ${edge},${sea + 40}Z`;
  return (
    <g>
      <path d={d} fill={ink.mustard} />
      <path d={d} fill="url(#ht-khaki)" opacity={0.55} />
      <path d={d} fill="none" stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};

/** A small Oswald tag on a paper plate (used for side labels). Centre (x, y). */
export const SideTag: React.FC<{ x: number; y: number; text: string; color: string; opacity?: number }> = ({ x, y, text, color, opacity = 1 }) => {
  const w = text.length * 24 + 44;
  return (
    <g transform={`translate(${x},${y}) rotate(-2)`} opacity={opacity}>
      <rect x={-w / 2} y={-30} width={w} height={60} rx={6} fill={ink.outline} transform="translate(5,6)" />
      <rect x={-w / 2} y={-30} width={w} height={60} rx={6} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
      <text x={0} y={14} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={38} letterSpacing={3} fill={color}>
        {text}
      </text>
    </g>
  );
};
