import React from "react";
import { ink } from "../../../../kit/palette";

const K = ink.outline;

/** Sky: paper with halftone dot bands fading to the horizon (needs Ep01 SkyDefs in the svg). */
export const PaperSky: React.FC<{ y1: number; opacity?: number }> = ({ y1, opacity = 0.5 }) => {
  const n = 6;
  const y0 = 150;
  const h = (y1 - y0) / n;
  return (
    <g>
      <rect x={0} y={0} width={1080} height={y1 + 4} fill={ink.paper} />
      <g opacity={opacity}>
        {Array.from({ length: n }, (_, i) => (
          <rect key={i} x={0} y={y0 + i * h} width={1080} height={h + 1} fill={`url(#sky-dot-${i})`} />
        ))}
      </g>
    </g>
  );
};

/**
 * A row of London terrace houses (about one per 170 px) standing on the street at y (x from x0 to x1); house i has
 * a door at x0 + (i + 0.5) × width / n; the scene routes a DrainPipe down from each door.
 */
export const Terrace: React.FC<{ x0: number; x1: number; y: number; h?: number }> = ({ x0, x1, y, h = 230 }) => {
  const n = Math.round((x1 - x0) / 170);
  const wd = (x1 - x0) / n;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const hx = x0 + i * wd;
        const hh = h + (i % 2 ? -26 : 8);
        const top = y - hh;
        const body = i % 3 === 1 ? ink.brick : ink.navy2;
        return (
          <g key={i}>
            {/* chimney with a paper smoke puff */}
            <rect x={hx + wd * 0.62} y={top - 62} width={30} height={64} fill={ink.brick} stroke={K} strokeWidth={5} />
            <rect x={hx + wd * 0.6 - 2} y={top - 70} width={38} height={12} fill={ink.navy} stroke={K} strokeWidth={4} />
            {/* pitched roof */}
            <path d={`M${hx - 6},${top + 4} L${hx + wd / 2},${top - 44} L${hx + wd + 6},${top + 4} Z`} fill={ink.navy} stroke={K} strokeWidth={6} strokeLinejoin="round" />
            <rect x={hx} y={top} width={wd} height={hh} fill={body} stroke={K} strokeWidth={6} />
            <rect x={hx} y={top} width={wd} height={hh} fill="url(#ht-navy)" opacity={0.35} />
            {/* two rows of mustard sash windows and a door */}
            {[0.18, 0.52].map((ry) =>
              [0.18, 0.58].map((rx) => (
                <g key={`${rx}-${ry}`}>
                  <rect x={hx + wd * rx} y={top + hh * ry} width={wd * 0.24} height={hh * 0.22} fill={ink.mustard} stroke={K} strokeWidth={4} />
                  <path d={`M${hx + wd * (rx + 0.12)},${top + hh * ry} l0,${hh * 0.22} M${hx + wd * rx},${top + hh * (ry + 0.11)} l${wd * 0.24},0`} stroke={K} strokeWidth={3} />
                </g>
              )),
            )}
            <path d={`M${hx + wd * 0.4},${y} L${hx + wd * 0.4},${y - hh * 0.2} Q${hx + wd * 0.5},${y - hh * 0.27} ${hx + wd * 0.6},${y - hh * 0.2} L${hx + wd * 0.6},${y} Z`} fill={ink.navy} stroke={K} strokeWidth={4} />
          </g>
        );
      })}
      <path d={`M${x0 - 40},${y} L${x1 + 40},${y}`} stroke={K} strokeWidth={8} />
    </g>
  );
};

/**
 * A brick drain pipe drawn along a polyline (outline, brick, dark bore and joints). `fill` 0..1 floods its bore with
 * murky khaki from the start of the run.
 */
export const DrainPipe: React.FC<{ points: [number, number][]; width?: number; fill?: number; phase?: number }> = ({ points, width = 34, fill = 0, phase = 0 }) => {
  const d = `M${points.map(([a, b]) => `${a},${b}`).join(" L")}`;
  return (
    <g>
      <path d={d} stroke={K} strokeWidth={width + 12} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} stroke={ink.brick} strokeWidth={width} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} stroke={K} strokeWidth={width * 0.45} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      {fill > 0 && (
        <path d={d} stroke={ink.khaki} strokeWidth={width * 0.42} fill="none" strokeLinejoin="round" strokeDasharray={`${fill * 2000} 4000`} />
      )}
      {fill > 0.2 && (
        <path d={d} stroke={ink.mustard} strokeWidth={width * 0.16} fill="none" strokeLinecap="round" strokeDasharray="10 34" strokeDashoffset={-phase * 88} />
      )}
    </g>
  );
};

/** A brick embankment wall from x0 to x1, between top and bottom, with a khaki coping. */
export const Embankment: React.FC<{ x0: number; x1: number; top: number; bottom: number }> = ({ x0, x1, top, bottom }) => {
  const rows = Math.ceil((bottom - top) / 30);
  return (
    <g>
      <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill={ink.brick} stroke={K} strokeWidth={6} />
      <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill="url(#ht-brick)" opacity={0.4} />
      {Array.from({ length: rows }, (_, r) => (
        <g key={r} opacity={0.5}>
          <path d={`M${x0},${top + r * 30} L${x1},${top + r * 30}`} stroke={K} strokeWidth={2.5} />
          {Array.from({ length: Math.ceil((x1 - x0) / 50) }, (_, c) => (
            <path key={c} d={`M${x0 + c * 50 + (r % 2) * 25},${top + r * 30} l0,30`} stroke={K} strokeWidth={2.5} />
          ))}
        </g>
      ))}
      <rect x={x0 - 10} y={top - 24} width={x1 - x0 + 20} height={24} fill={ink.khaki} stroke={K} strokeWidth={6} />
    </g>
  );
};

/**
 * The scorching poster sun with a cartoon glare: brick ring, mustard core, heavy angry brows and squinting eyes, a
 * smug grin, and heat rays pulsing out. `heat` 0..1 grows the rays; `t` = frame for the pulse.
 */
export const GlaringSun: React.FC<{ cx: number; cy: number; r: number; heat: number; t: number }> = ({ cx, cy, r, heat, t }) => {
  const pulse = 1 + 0.04 * Math.sin(t / 4);
  const rays = 16;
  return (
    <g>
      {Array.from({ length: rays }, (_, i) => {
        const a = (i / rays) * Math.PI * 2 + t / 90;
        const r0 = r * 1.08;
        const r1 = r * (1.18 + 0.32 * heat * (i % 2 ? 0.7 : 1) * pulse);
        const da = 0.07;
        return (
          <path
            key={i}
            d={`M${cx + Math.cos(a - da) * r0},${cy + Math.sin(a - da) * r0} L${cx + Math.cos(a) * r1},${cy + Math.sin(a) * r1} L${cx + Math.cos(a + da) * r0},${cy + Math.sin(a + da) * r0} Z`}
            fill={i % 2 ? ink.mustard : ink.brick}
            stroke={K}
            strokeWidth={5}
            strokeLinejoin="round"
          />
        );
      })}
      <circle cx={cx + 10} cy={cy + 8} r={r} fill={K} />
      <circle cx={cx} cy={cy} r={r} fill={ink.brick} stroke={K} strokeWidth={8} />
      <circle cx={cx} cy={cy} r={r} fill="url(#ht-ink)" opacity={0.22} />
      <circle cx={cx} cy={cy} r={r * 0.78} fill={ink.mustard} stroke={K} strokeWidth={6} />
      {/* the glare */}
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M${cx + s * r * 0.08},${cy - r * 0.2} L${cx + s * r * 0.5},${cy - r * 0.36}`} stroke={K} strokeWidth={r * 0.09} strokeLinecap="round" />
          <path d={`M${cx + s * r * 0.14},${cy - r * 0.08} Q${cx + s * r * 0.3},${cy - r * 0.18} ${cx + s * r * 0.44},${cy - r * 0.12} Q${cx + s * r * 0.3},${cy - r * 0.02} ${cx + s * r * 0.14},${cy - r * 0.08} Z`} fill={K} />
        </g>
      ))}
      <path d={`M${cx - r * 0.32},${cy + r * 0.22} Q${cx},${cy + r * 0.44} ${cx + r * 0.32},${cy + r * 0.2}`} fill="none" stroke={K} strokeWidth={r * 0.07} strokeLinecap="round" />
      <path d={`M${cx - r * 0.5},${cy + r * 0.08} l${-r * 0.1},0 M${cx + r * 0.5},${cy + r * 0.08} l${r * 0.1},0`} stroke={ink.brick} strokeWidth={r * 0.08} strokeLinecap="round" />
    </g>
  );
};

/** Wavy heat-shimmer lines rising between x0 and x1 above y. */
export const HeatShimmer: React.FC<{ x0: number; x1: number; y: number; t: number; amount: number }> = ({ x0, x1, y, t, amount }) => {
  if (amount <= 0.02) return null;
  const n = 6;
  return (
    <g opacity={0.6 * amount}>
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + ((i + 0.5) / n) * (x1 - x0);
        const rise = ((t / 40 + i * 0.37) % 1) * 60;
        const yy = y - rise;
        return (
          <path key={i} d={`M${x},${yy} q12,-18 0,-36 t0,-36 t0,-36`} fill="none" stroke={K} strokeWidth={5} strokeLinecap="round" opacity={1 - rise / 60} />
        );
      })}
    </g>
  );
};

/** A wooden stepladder from the floor at (x, y) up to its top step at height h. */
export const Ladder: React.FC<{ x: number; y: number; h: number; w?: number }> = ({ x, y, h, w = 110 }) => {
  const top = y - h;
  const steps = Math.floor(h / 70);
  return (
    <g>
      <path d={`M${x - w / 2},${y} L${x - w * 0.32},${top} M${x + w / 2},${y} L${x + w * 0.32},${top}`} stroke={K} strokeWidth={20} strokeLinecap="round" />
      <path d={`M${x - w / 2},${y} L${x - w * 0.32},${top} M${x + w / 2},${y} L${x + w * 0.32},${top}`} stroke={ink.khaki} strokeWidth={10} strokeLinecap="round" />
      {Array.from({ length: steps }, (_, i) => {
        const k = (i + 1) / (steps + 0.4);
        const yy = y - h * k;
        const half = w / 2 - (w * 0.18) * k;
        return <path key={i} d={`M${x - half},${yy} L${x + half},${yy}`} stroke={K} strokeWidth={10} strokeLinecap="round" />;
      })}
      <rect x={x - w * 0.42} y={top - 14} width={w * 0.84} height={18} rx={4} fill={ink.khaki} stroke={K} strokeWidth={5} />
    </g>
  );
};

/** A tall Gothic window seen from inside (pointed arch, stone frame, mullions), with a khaki-murky river sky behind. */
export const GothicWindow: React.FC<{ cx: number; top: number; bottom: number; w: number }> = ({ cx, top, bottom, w }) => {
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const spring = top + w * 0.5;
  const arch = `M${x0},${bottom} L${x0},${spring} Q${x0},${top} ${cx},${top - w * 0.12} Q${x1},${top} ${x1},${spring} L${x1},${bottom} Z`;
  return (
    <g>
      <path d={arch} fill={ink.khaki} stroke={K} strokeWidth={34} strokeLinejoin="round" />
      <path d={arch} fill={ink.khaki} stroke={ink.navy} strokeWidth={22} strokeLinejoin="round" />
      <path d={arch} fill="url(#ht-ink)" opacity={0.25} />
      <path d={`M${cx},${top - w * 0.1} L${cx},${bottom} M${x0},${spring + 40} L${x1},${spring + 40} M${x0},${(spring + bottom) / 2 + 40} L${x1},${(spring + bottom) / 2 + 40}`} stroke={ink.navy} strokeWidth={12} />
      <rect x={x0 - 40} y={bottom} width={w + 80} height={34} fill={ink.khaki} stroke={K} strokeWidth={7} />
    </g>
  );
};
