import React from "react";
import { bodyFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";
import { BeerPool } from "../../../../kit/figures/BeerWave";
import { rng, W, H } from "../../../ep01/scenes/parts/Backdrop";

/**
 * Ep07 scenery: an overcast St Giles afternoon in October 1814, the far rooftops, the brewery's
 * brick yard wall (which can crack and burst open), flying bricks, the vat-house interior, the
 * porter left lying in the street, and the "15 FT?" measuring rod.
 */

/** Pale overcast sky: paper, a grey navy halftone up top, khaki smoke-haze at the horizon. */
export const LondonSky: React.FC<{ horizon: number }> = ({ horizon }) => (
  <g>
    <rect x={0} y={0} width={W} height={horizon + 4} fill={ink.paper} />
    <rect x={0} y={0} width={W} height={Math.min(520, horizon)} fill="url(#ht-navy)" opacity={0.2} />
    <rect x={0} y={0} width={W} height={Math.min(240, horizon)} fill="url(#ht-navy)" opacity={0.22} />
    <rect x={0} y={horizon - 280} width={W} height={280} fill="url(#ht-khaki)" opacity={0.5} />
  </g>
);

/**
 * Far Georgian rooftops in flat navy2: parapets, chimney stacks with pots, and the spire of
 * St Giles-in-the-Fields at `spireX`. Stands on `y`.
 */
export const FarRooftops: React.FC<{ y: number; spireX?: number; seed?: number; color?: string }> = ({ y, spireX = 760, seed = 61, color = ink.navy2 }) => {
  const r = rng(seed);
  const parts: string[] = [];
  let x = -40;
  while (x < W + 60) {
    const w = 90 + r() * 90;
    const h = 90 + r() * 80;
    parts.push(`M${x.toFixed(0)},${y} L${x.toFixed(0)},${(y - h).toFixed(0)} L${(x + w).toFixed(0)},${(y - h).toFixed(0)} L${(x + w).toFixed(0)},${y} Z`);
    // a chimney stack with two pots
    const cx = x + 18 + r() * (w - 50);
    const ch = 34 + r() * 26;
    parts.push(`M${cx.toFixed(0)},${(y - h).toFixed(0)} l0,${(-ch).toFixed(0)} l30,0 l0,${ch.toFixed(0)} Z`);
    parts.push(`M${(cx + 4).toFixed(0)},${(y - h - ch).toFixed(0)} l0,-12 l8,0 l0,12 Z M${(cx + 18).toFixed(0)},${(y - h - ch).toFixed(0)} l0,-12 l8,0 l0,12 Z`);
    x += w - 2;
  }
  // church: tower, then a needle spire
  const s = spireX;
  parts.push(`M${s - 34},${y} L${s - 34},${y - 250} L${s + 34},${y - 250} L${s + 34},${y} Z`);
  parts.push(`M${s - 26},${y - 250} L${s - 26},${y - 300} L${s + 26},${y - 300} L${s + 26},${y - 250} Z`);
  parts.push(`M${s - 20},${y - 300} L${s},${y - 420} L${s + 20},${y - 300} Z`);
  return <path d={parts.join(" ")} fill={color} opacity={0.85} />;
};

/** Soft grey chimney smoke curling up from (x, y); `t` in frames drifts it. */
export const Smoke: React.FC<{ x: number; y: number; t: number; scale?: number }> = ({ x, y, t, scale = 1 }) => (
  <g opacity={0.5}>
    {[0, 1, 2, 3].map((i) => {
      const k = ((t / 60 + i / 4) % 1 + 1) % 1;
      return <circle key={i} cx={x + Math.sin(k * 5 + i) * 14 * scale + k * 40 * scale} cy={y - k * 160 * scale} r={(14 + k * 26) * scale} fill="url(#ht-navy)" />;
    })}
  </g>
);

/** The porter left lying in a street, from x0 to x1 (a BeerPool: dark pool with a broken foam scum). */
export const PorterSheet: React.FC<{ x0: number; x1: number; y: number; level: number; phase?: number }> = ({ x0, x1, y, level, phase }) =>
  x1 - x0 < 20 ? null : <BeerPool x={(x0 + x1) / 2} y={y} width={x1 - x0} level={level} phase={phase} />;

/** Brick courses: thin ink lines with staggered perpends, inside a box. */
const Courses: React.FC<{ x0: number; x1: number; top: number; bottom: number; h?: number }> = ({ x0, x1, top, bottom, h = 26 }) => {
  const d: string[] = [];
  let row = 0;
  for (let y = top + h; y < bottom; y += h, row++) {
    d.push(`M${x0},${y} L${x1},${y}`);
    for (let x = x0 + (row % 2 ? 28 : 0); x < x1; x += 56) d.push(`M${x},${y} l0,${-h}`);
  }
  return <path d={d.join(" ")} stroke={ink.outline} strokeWidth={2.2} opacity={0.45} fill="none" />;
};

/**
 * The brewery's tall yard wall: brick with stone coping. `crack` 0..1 grows a zigzag crack up from
 * the foot at `breakX`; `open` 0..1 knocks out everything right of `breakX` (a ragged edge remains).
 */
export const YardWall: React.FC<{ x0: number; x1: number; top: number; bottom: number; breakX: number; crack?: number; open?: number }> = ({
  x0,
  x1,
  top,
  bottom,
  breakX,
  crack = 0,
  open = 0,
}) => {
  const hgt = bottom - top;
  // ragged broken edge: zigzag from the top down to the foot, receding as it opens
  const jag: string[] = [];
  const n = 9;
  for (let i = 0; i <= n; i++) {
    const y = top + (hgt * i) / n;
    const dx = (i % 2 ? -26 : 14) - open * 60 * (1 - i / n);
    jag.push(`L${(breakX + dx).toFixed(1)},${y.toFixed(1)}`);
  }
  const right = open > 0 ? null : x1;
  const outline = right !== null
    ? `M${x0},${bottom} L${x0},${top} L${right},${top} L${right},${bottom} Z`
    : `M${x0},${bottom} L${x0},${top} L${breakX + 14},${top} ${jag.join(" ")} L${breakX - 20},${bottom} Z`;
  const edgeR = right ?? breakX + 20;
  const crackD: string[] = [];
  if (crack > 0 && open <= 0) {
    const steps = Math.max(1, Math.round(crack * 12));
    let d = `M${breakX},${bottom}`;
    for (let i = 1; i <= steps; i++) d += ` L${breakX + (i % 2 ? 16 : -12)},${(bottom - (hgt * crack * i) / steps).toFixed(1)}`;
    crackD.push(d);
  }
  return (
    <g>
      <defs>
        <clipPath id={`yw-${x0}-${top}`}>
          <path d={outline} />
        </clipPath>
      </defs>
      <path d={outline} fill={ink.outline} transform="translate(9,8)" />
      <path d={outline} fill={ink.brick} />
      <g clipPath={`url(#yw-${x0}-${top})`}>
        <rect x={x0} y={top} width={edgeR - x0 + 40} height={hgt} fill="url(#ht-brick)" opacity={0.4} />
        <rect x={x0} y={top} width={edgeR - x0 + 40} height={hgt} fill="url(#ht-ink)" opacity={0.12} />
        <Courses x0={x0} x1={edgeR + 40} top={top + 30} bottom={bottom} />
        {/* coping */}
        <rect x={x0 - 10} y={top} width={edgeR - x0 + 60} height={30} fill={ink.khaki} />
        <rect x={x0 - 10} y={top} width={edgeR - x0 + 60} height={30} fill="url(#ht-navy)" opacity={0.3} />
        <path d={`M${x0},${top + 30} L${edgeR + 40},${top + 30}`} stroke={ink.outline} strokeWidth={4} />
      </g>
      <path d={outline} fill="none" stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
      {crackD.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
          <path d={d} fill="none" stroke={ink.navy} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};

/** Bricks flung out from (x, y) toward `dir`, `t` frames after the blow, falling under gravity to `floor`. */
export const FlyingBricks: React.FC<{ x: number; y: number; t: number; n?: number; seed?: number; dir?: 1 | -1; floor: number; spread?: number }> = ({
  x,
  y,
  t,
  n = 14,
  seed = 8,
  dir = 1,
  floor,
  spread = 1,
}) => {
  if (t < 0) return null;
  const r = rng(seed);
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const vx = (6 + r() * 16) * dir * spread;
        const vy = -(4 + r() * 16) * spread;
        const oy = (r() - 0.5) * 260;
        const spin = (r() - 0.5) * 30;
        const s = 0.7 + r() * 0.6;
        const bx = x + vx * t;
        const by = Math.min(floor - 10, y + oy + vy * t + 0.9 * t * t);
        const rot = by >= floor - 10 ? spin * 8 : spin * t;
        return (
          <g key={i} transform={`translate(${bx.toFixed(1)},${by.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(2)})`}>
            <rect x={-22} y={-11} width={44} height={22} rx={3} fill={ink.outline} transform="translate(4,4)" />
            <rect x={-22} y={-11} width={44} height={22} rx={3} fill={ink.brick} stroke={ink.outline} strokeWidth={4} />
          </g>
        );
      })}
    </g>
  );
};

/**
 * The vat house inside: a sooty brick back wall with tall arched windows, and a plank floor. It spans
 * well past the frame (x -700..1800, from y -800) so zoomed and panned cameras never run off it.
 */
export const VatHouse: React.FC<{ floor: number; x0?: number; x1?: number; top?: number }> = ({ floor, x0 = -700, x1 = 1800, top = -800 }) => {
  const wide = x1 - x0;
  const wins: number[] = [];
  for (let wx = 120 - 355 * Math.ceil((120 - x0) / 355); wx <= x1; wx += 355) wins.push(wx);
  const planks: string[] = [];
  for (let i = -40; i <= 40; i++) planks.push(`M${475 + i * 24},${floor} L${475 + i * 150},${H}`);
  return (
    <g>
      <rect x={x0} y={top} width={wide} height={floor - top} fill={ink.brick} />
      <rect x={x0} y={top} width={wide} height={floor - top} fill="url(#ht-ink)" opacity={0.42} />
      <Courses x0={x0} x1={x1} top={top} bottom={floor} h={30} />
      {wins.map((wx) => (
        <g key={wx}>
          <path d={`M${wx - 90},${floor - 260} L${wx - 90},${330} Q${wx},${200} ${wx + 90},${330} L${wx + 90},${floor - 260} Z`} fill={ink.outline} transform="translate(8,8)" />
          <path d={`M${wx - 90},${floor - 260} L${wx - 90},${330} Q${wx},${200} ${wx + 90},${330} L${wx + 90},${floor - 260} Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
          <path d={`M${wx - 90},${floor - 260} L${wx - 90},${330} Q${wx},${200} ${wx + 90},${330} L${wx + 90},${floor - 260} Z`} fill="url(#ht-mustard)" opacity={0.5} />
          <path d={`M${wx},${floor - 260} L${wx},${232} M${wx - 90},${floor - 470} L${wx + 90},${floor - 470} M${wx - 90},${floor - 680} L${wx + 90},${floor - 680} M${wx - 90},${480} L${wx + 90},${480}`} stroke={ink.navy} strokeWidth={6} />
        </g>
      ))}
      <rect x={x0} y={floor} width={wide} height={H - floor + 400} fill={ink.khaki} />
      <rect x={x0} y={floor} width={wide} height={H - floor + 400} fill="url(#ht-navy)" opacity={0.25} />
      <path d={planks.join(" ")} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
      <path d={`M${x0},${floor} L${x1},${floor}`} stroke={ink.outline} strokeWidth={6} />
    </g>
  );
};

/** A measuring rod from `bottom` up to `top` at x, with an Oswald label plate above it ("15 FT?"). */
export const MeasureRod: React.FC<{ x: number; top: number; bottom: number; label: string; opacity: number }> = ({ x, top, bottom, label, opacity }) =>
  opacity <= 0.01 ? null : (
    <g opacity={opacity}>
      <g stroke={ink.outline} strokeWidth={13} strokeLinecap="round">
        <path d={`M${x},${bottom} L${x},${top}`} />
        <path d={`M${x - 26},${top} L${x + 26},${top} M${x - 26},${bottom} L${x + 26},${bottom}`} />
      </g>
      <g stroke={ink.paper} strokeWidth={5} strokeLinecap="round">
        <path d={`M${x},${bottom} L${x},${top}`} strokeDasharray="18 12" />
        <path d={`M${x - 24},${top} L${x + 24},${top} M${x - 24},${bottom} L${x + 24},${bottom}`} />
      </g>
      <g transform={`translate(${x},${top - 64})`}>
        <rect x={-110} y={-38} width={220} height={76} rx={10} fill={ink.outline} transform="translate(7,8)" />
        <rect x={-110} y={-38} width={220} height={76} rx={10} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
        <text x={0} y={20} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={54} letterSpacing={3} fill={ink.brick}>
          {label}
        </text>
      </g>
    </g>
  );

/** Short ink strain ticks around a point, flickering with `f` (a vat creaking under the load). */
export const StrainTicks: React.FC<{ x: number; y: number; f: number; r?: number; opacity?: number }> = ({ x, y, f, r = 80, opacity = 1 }) => (
  <g opacity={opacity * (0.55 + 0.45 * Math.abs(Math.sin(f * 0.7)))} stroke={ink.outline} strokeWidth={7} strokeLinecap="round">
    {[-30, 0, 30].map((a, i) => {
      const rad = (a * Math.PI) / 180;
      const rr = r + (i % 2 ? 6 : 0) + Math.sin(f * 0.9 + i) * 4;
      return (
        <g key={a}>
          <path d={`M${x + Math.cos(rad) * rr},${y + Math.sin(rad) * rr} l${Math.cos(rad) * 34},${Math.sin(rad) * 34}`} />
          <path d={`M${x - Math.cos(rad) * rr},${y + Math.sin(rad) * rr} l${-Math.cos(rad) * 34},${Math.sin(rad) * 34}`} />
        </g>
      );
    })}
  </g>
);
