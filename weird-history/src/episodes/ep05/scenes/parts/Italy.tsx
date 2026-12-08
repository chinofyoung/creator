import React from "react";
import { titleFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";
import { rng, W, H } from "../../../ep01/scenes/parts/Backdrop";

/** Rolling khaki Emilian plain from `y` down, with a few darker furrow strokes. */
export const Plain: React.FC<{ y: number; seed?: number; fill?: string }> = ({ y, seed = 4, fill = ink.khaki }) => {
  const r = rng(seed);
  const strokes: React.ReactNode[] = [];
  for (let i = 0; i < 26; i++) {
    const t = Math.pow(r(), 1.4);
    const yy = y + 20 + t * (H - y);
    const x = r() * W;
    const len = 30 + t * 140;
    strokes.push(<path key={i} d={`M${x - len / 2},${yy} L${x + len / 2},${yy}`} stroke={ink.outline} strokeWidth={2 + t * 3} opacity={0.35} strokeLinecap="round" />);
  }
  return (
    <g>
      <rect x={0} y={y} width={W} height={H - y} fill={fill} />
      <rect x={0} y={y} width={W} height={H - y} fill="url(#ht-navy)" opacity={0.16} />
      {strokes}
      <path d={`M0,${y} L${W},${y}`} stroke={ink.outline} strokeWidth={6} />
    </g>
  );
};

/** Low rolling hills on a horizon (one inked silhouette). */
export const Hills: React.FC<{ y: number; seed?: number; amp?: number; fill?: string; opacity?: number }> = ({ y, seed = 9, amp = 60, fill = ink.khaki, opacity = 1 }) => {
  const r = rng(seed);
  let d = `M-40,${y + 30} L-40,${y - 10}`;
  for (let x = -40; x < W + 80; ) {
    const w = 180 + r() * 220;
    const h = 15 + r() * amp;
    d += ` Q${x + w / 2},${y - h * 2} ${x + w},${y - 6 + r() * 10}`;
    x += w;
  }
  d += ` L${W + 80},${y + 30}Z`;
  return (
    <g opacity={opacity}>
      <path d={d} fill={fill} />
      <path d={d} fill="url(#ht-navy)" opacity={0.3} />
      <path d={d} fill="none" stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};

/** Night: deep navy sky, halftone glow toward the horizon, paper stars and a mustard moon. */
export const NightSky: React.FC<{ horizon: number; moon: [number, number]; moonR?: number; twinkle?: number }> = ({ horizon, moon, moonR = 110, twinkle = 0 }) => {
  const r = rng(17);
  const stars: React.ReactNode[] = [];
  for (let i = 0; i < 46; i++) {
    const x = r() * W;
    const y = 40 + r() * (horizon - 260);
    const s = 3 + r() * 6;
    const tw = 0.55 + 0.45 * Math.abs(Math.sin(twinkle / 9 + i * 1.7));
    if (Math.hypot(x - moon[0], y - moon[1]) < moonR + 30) continue;
    stars.push(
      <path
        key={i}
        d={`M${x},${y - s} L${x + s * 0.3},${y - s * 0.3} L${x + s},${y} L${x + s * 0.3},${y + s * 0.3} L${x},${y + s} L${x - s * 0.3},${y + s * 0.3} L${x - s},${y} L${x - s * 0.3},${y - s * 0.3}Z`}
        fill={ink.paper}
        opacity={tw}
      />,
    );
  }
  const [mx, my] = moon;
  return (
    <g>
      <rect x={0} y={0} width={W} height={horizon + 4} fill={ink.navy} />
      <rect x={0} y={horizon - 420} width={W} height={420} fill={ink.navy2} opacity={0.7} />
      <rect x={0} y={horizon - 220} width={W} height={220} fill="url(#ht-paper)" opacity={0.18} />
      {stars}
      {/* moon glow rings, then the moon */}
      <circle cx={mx} cy={my} r={moonR * 1.9} fill={ink.navy2} opacity={0.8} />
      <circle cx={mx} cy={my} r={moonR * 1.45} fill="url(#ht-paper)" opacity={0.22} />
      <circle cx={mx + 8} cy={my + 7} r={moonR} fill={ink.outline} opacity={0.85} />
      <circle cx={mx} cy={my} r={moonR} fill={ink.mustard} />
      <circle cx={mx} cy={my} r={moonR} fill="url(#ht-paper)" opacity={0.35} />
      <circle cx={mx - moonR * 0.3} cy={my - moonR * 0.2} r={moonR * 0.18} fill={ink.khaki} opacity={0.55} />
      <circle cx={mx + moonR * 0.35} cy={my + moonR * 0.3} r={moonR * 0.12} fill={ink.khaki} opacity={0.55} />
      <circle cx={mx + moonR * 0.1} cy={my - moonR * 0.5} r={moonR * 0.08} fill={ink.khaki} opacity={0.55} />
      <circle cx={mx} cy={my} r={moonR} fill="none" stroke={ink.outline} strokeWidth={7} />
    </g>
  );
};

/**
 * A far-off army as a forest of spears and banners on the horizon: rows of tiny inked heads with
 * spear strokes, brick-cross flags dotted through. `scroll` slides it sideways (marching).
 */
export const SpearForest: React.FC<{ y: number; x0?: number; x1?: number; rows?: number; scroll?: number; seed?: number; color?: string; flag?: "bologna" | "modena" }> = ({
  y,
  x0 = -40,
  x1 = W + 40,
  rows = 3,
  scroll = 0,
  seed = 3,
  color = ink.brick,
  flag = "bologna",
}) => {
  const r = rng(seed);
  const out: React.ReactNode[] = [];
  for (let row = 0; row < rows; row++) {
    const s = 0.55 + row * 0.25; // nearer rows a little bigger
    const gap = 15 * s;
    const yy = y + row * 16 * s;
    const off = (((scroll * s) % gap) + gap) % gap;
    for (let x = x0 - gap + off; x < x1; x += gap) {
      const h = (34 + r() * 10) * s;
      const lean = 6 * s;
      out.push(
        <g key={`${row}-${x.toFixed(1)}`}>
          <path d={`M${x},${yy} L${x + lean},${yy - h}`} stroke={ink.outline} strokeWidth={2.2 * s} />
          <rect x={x - 4 * s} y={yy - 10 * s} width={8 * s} height={10 * s} fill={color} stroke={ink.outline} strokeWidth={1.4 * s} />
          <circle cx={x} cy={yy - 13 * s} r={3.6 * s} fill={ink.khaki} stroke={ink.outline} strokeWidth={1.4 * s} />
        </g>,
      );
      if (r() < 0.09) {
        const fx = x + lean;
        const fy = yy - h;
        const fw = 18 * s;
        const fh = 13 * s;
        const field = flag === "bologna" ? ink.paper : ink.mustard;
        out.push(
          <g key={`f${row}-${x.toFixed(1)}`}>
            <rect x={fx} y={fy} width={fw} height={fh} fill={field} stroke={ink.outline} strokeWidth={1.5 * s} />
            {flag === "bologna" ? (
              <path d={`M${fx + fw / 2},${fy} L${fx + fw / 2},${fy + fh} M${fx},${fy + fh / 2} L${fx + fw},${fy + fh / 2}`} stroke={ink.brick} strokeWidth={3 * s} />
            ) : (
              <rect x={fx} y={fy + fh / 2} width={fw} height={fh / 2} fill={ink.navy} />
            )}
          </g>,
        );
      }
    }
  }
  return <g>{out}</g>;
};

/** A city name in Anton with an offset ink shadow. Centre-anchored at (x, y baseline). */
export const CityName: React.FC<{ x: number; y: number; text: string; fill: string; size?: number; rotateDeg?: number }> = ({ x, y, text, fill, size = 96, rotateDeg = 0 }) => (
  <g transform={`rotate(${rotateDeg} ${x} ${y})`}>
    <text x={x + 6} y={y + 7} textAnchor="middle" fontFamily={titleFont} fontSize={size} fill={ink.outline} letterSpacing={3}>
      {text}
    </text>
    <text x={x} y={y} textAnchor="middle" fontFamily={titleFont} fontSize={size} fill={fill} stroke={ink.outline} strokeWidth={4} paintOrder="stroke" letterSpacing={3}>
      {text}
    </text>
  </g>
);

/** Comic "creak" marks: little curved ticks around a point, popping on and fading over `t` 0..1. */
export const CreakTicks: React.FC<{ x: number; y: number; t: number; r?: number }> = ({ x, y, t, r = 60 }) => {
  if (t <= 0 || t >= 1) return null;
  const k = Math.sin(t * Math.PI);
  const rr = r * (0.8 + 0.4 * t);
  return (
    <g opacity={k} stroke={ink.outline} strokeWidth={6} strokeLinecap="round" fill="none">
      {[-150, -30, 30, 150].map((a) => {
        const rad = (a * Math.PI) / 180;
        const cx = x + Math.cos(rad) * rr;
        const cy = y + Math.sin(rad) * rr * 0.6;
        return <path key={a} d={`M${cx - 10},${cy - 8} q10,8 0,16`} transform={`rotate(${a > 90 || a < -90 ? 180 : 0} ${cx} ${cy})`} />;
      })}
    </g>
  );
};

/** Little motion swooshes behind something moving (dx sign = direction it came from). */
export const Swoosh: React.FC<{ x: number; y: number; dir: 1 | -1; n?: number; len?: number; opacity?: number }> = ({ x, y, dir, n = 3, len = 70, opacity = 1 }) => (
  <g opacity={opacity} stroke={ink.outline} strokeWidth={6} strokeLinecap="round">
    {Array.from({ length: n }).map((_, i) => (
      <path key={i} d={`M${x},${y + (i - (n - 1) / 2) * 22} l${dir * (len - i * 12)},0`} />
    ))}
  </g>
);

/** Khaki dust kicked up along a horizon by a marching host: overlapping puffs that drift and breathe. */
export const DustHaze: React.FC<{ y: number; f: number; x0?: number; x1?: number; seed?: number }> = ({ y, f, x0 = -60, x1 = W + 60, seed = 7 }) => {
  const r = rng(seed);
  const puffs: React.ReactNode[] = [];
  for (let x = x0; x < x1; x += 70 + r() * 50) {
    const rr = 50 + r() * 50;
    const dy = Math.sin(f / 20 + x) * 6;
    const dx = (f * 0.6) % 120;
    puffs.push(<circle key={x} cx={x + dx - 60} cy={y - rr * 0.35 + dy} r={rr} />);
  }
  return (
    <g>
      <g fill={ink.khaki} opacity={0.35}>{puffs}</g>
      <g fill="url(#ht-khaki)" opacity={0.6}>{puffs}</g>
    </g>
  );
};
