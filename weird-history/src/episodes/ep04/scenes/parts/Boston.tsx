import React from "react";
import { AbsoluteFill } from "remotion";
import { bodyFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";
import { MolassesPool } from "../../../../kit/figures/MolassesWave";
import { rng, W } from "../../../ep01/scenes/parts/Backdrop";

/** Pale January sky: paper, with a cold navy halftone at the top and khaki haze at the horizon. */
export const WinterSky: React.FC<{ horizon: number }> = ({ horizon }) => (
  <g>
    <rect x={0} y={0} width={W} height={horizon + 4} fill={ink.paper} />
    <rect x={0} y={0} width={W} height={Math.min(420, horizon)} fill="url(#ht-navy)" opacity={0.22} />
    <rect x={0} y={0} width={W} height={Math.min(200, horizon)} fill="url(#ht-navy)" opacity={0.25} />
    <rect x={0} y={horizon - 240} width={W} height={240} fill="url(#ht-khaki)" opacity={0.45} />
  </g>
);

/** A small steamship silhouette in navy2, waterline at (x, y). */
const Steamer: React.FC<{ x: number; y: number; s: number; flip?: boolean }> = ({ x, y, s, flip }) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
    <path d="M-90,0 L-100,-22 L100,-22 L80,0 Z M-50,-22 L-50,-40 L30,-40 L30,-22 Z M-14,-40 L-14,-74 L4,-74 L4,-40 Z M50,-22 L50,-86 L54,-86 L54,-22 Z" fill={ink.navy2} />
    <path d="M-14,-66 L4,-66" stroke={ink.brick} strokeWidth={6} />
  </g>
);

/** Boston Harbor along the back of the street: a navy band with paper wave ticks and two steamers. */
export const Harbor: React.FC<{ y0: number; y1: number; ships?: boolean }> = ({ y0, y1, ships = true }) => {
  const r = rng(19);
  const ticks: React.ReactNode[] = [];
  for (let i = 0; i < 26; i++) {
    const tx = r() * W;
    const ty = y0 + 12 + r() * (y1 - y0 - 20);
    ticks.push(<path key={i} d={`M${tx.toFixed(0)},${ty.toFixed(0)} l18,0`} stroke={ink.paper} strokeWidth={3} strokeLinecap="round" opacity={0.6} />);
  }
  return (
    <g>
      {ships && (
        <>
          <Steamer x={150} y={y0 + 4} s={0.7} />
          <Steamer x={880} y={y0 + 4} s={0.55} flip />
        </>
      )}
      <rect x={0} y={y0} width={W} height={y1 - y0} fill={ink.navy} />
      <rect x={0} y={y0} width={W} height={y1 - y0} fill="url(#ht-ink)" opacity={0.25} />
      {ticks}
      <path d={`M0,${y0} L${W},${y0}`} stroke={ink.outline} strokeWidth={5} />
    </g>
  );
};

/** Full-frame white-out (paper), for the burst. */
export const Flash: React.FC<{ opacity: number }> = ({ opacity }) =>
  opacity <= 0.01 ? null : <AbsoluteFill style={{ backgroundColor: ink.paper, opacity }} />;

/** Horizontal speed streaks across a band, scrolling with `t` (frames). */
export const SpeedStreaks: React.FC<{ x0: number; x1: number; y0: number; y1: number; t: number; n?: number; seed?: number; opacity?: number }> = ({
  x0,
  x1,
  y0,
  y1,
  t,
  n = 9,
  seed = 4,
  opacity = 1,
}) => {
  if (x1 <= x0) return null;
  const r = rng(seed);
  return (
    <g stroke={ink.outline} strokeLinecap="round" opacity={opacity}>
      {Array.from({ length: n }).map((_, i) => {
        const yy = y0 + r() * (y1 - y0);
        const len = 70 + r() * 110;
        const sp = 18 + r() * 14;
        const span = x1 - x0 + len;
        const xx = x0 + ((((r() * span + t * sp) % span) + span) % span) - len;
        return <path key={i} d={`M${xx.toFixed(1)},${yy.toFixed(1)} l${len.toFixed(0)},0`} strokeWidth={4 + (i % 3)} />;
      })}
    </g>
  );
};

/** The flooded street left behind the wave: a molasses sheet from x0 to x1 at street level. */
export const FloodSheet: React.FC<{ x0: number; x1: number; y: number; level: number; phase?: number }> = ({ x0, x1, y, level, phase }) =>
  x1 - x0 < 20 ? null : <MolassesPool x={(x0 + x1) / 2} y={y} width={x1 - x0} level={level} phase={phase} />;

const fmtNum = (n: number) => Math.round(n).toLocaleString("en-US");

/**
 * The tank gauge: a round dial (needle sweeps with `fill` 0..1) over a counter plate that rolls up
 * to `total` gallons. Drawn in screen units, top-left anchor (x, y); about 300 px wide, 360 tall.
 */
export const Gauge: React.FC<{ x: number; y: number; fill: number; total: number; scale?: number }> = ({ x, y, fill, total, scale = 1 }) => {
  const cx = 150;
  const cy = 130;
  const R = 112;
  const a0 = 215; // degrees, clockwise from +x: 0 sits at lower-left
  const sweep = 250;
  const pt = (deg: number, rr: number) => {
    const a = (deg * Math.PI) / 180;
    return [cx + Math.cos(a) * rr, cy - Math.sin(a) * rr];
  };
  const ticks = Array.from({ length: 11 }).map((_, i) => {
    const d = a0 - (sweep * i) / 10;
    const [ax, ay] = pt(d, R - 12);
    const [bx, by] = pt(d, R - (i % 5 === 0 ? 40 : 28));
    return <path key={i} d={`M${ax.toFixed(1)},${ay.toFixed(1)} L${bx.toFixed(1)},${by.toFixed(1)}`} stroke={ink.outline} strokeWidth={i % 5 === 0 ? 7 : 4} strokeLinecap="round" />;
  });
  // angles run counter-clockwise from +x (y up); the range runs clockwise from lower-left to lower-right
  const nd = a0 - sweep * fill;
  const [nx, ny] = pt(nd, R - 26);
  const label = `${fmtNum(total * fill)} GAL`;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* stand-off pipe */}
      <rect x={cx - 14} y={cy + R - 6} width={28} height={70} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
      {/* dial */}
      <circle cx={cx + 9} cy={cy + 10} r={R + 12} fill={ink.outline} />
      <circle cx={cx} cy={cy} r={R + 12} fill={ink.brick} stroke={ink.outline} strokeWidth={7} />
      <circle cx={cx} cy={cy} r={R - 4} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
      {/* red zone near the top of the range */}
      <path
        d={`M${pt(a0 - sweep * 0.82, R - 10).join(",")} A${R - 10},${R - 10} 0 0,1 ${pt(a0 - sweep, R - 10).join(",")}`}
        stroke={ink.brick}
        strokeWidth={14}
        fill="none"
      />
      {ticks}
      <path d={`M${cx},${cy} L${nx.toFixed(1)},${ny.toFixed(1)}`} stroke={ink.outline} strokeWidth={12} strokeLinecap="round" />
      <path d={`M${cx},${cy} L${nx.toFixed(1)},${ny.toFixed(1)}`} stroke={ink.brick} strokeWidth={6} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={14} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
      {/* counter plate */}
      <g transform={`translate(0,${cy + R + 56})`}>
        <rect x={-30 + 9} y={10} width={360} height={92} rx={12} fill={ink.outline} />
        <rect x={-30} y={0} width={360} height={92} rx={12} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
        <rect x={-18} y={12} width={336} height={68} rx={6} fill="none" stroke={ink.mustard} strokeWidth={3} />
        <text
          x={150}
          y={66}
          textAnchor="middle"
          fontFamily={bodyFont}
          fontWeight={700}
          fontSize={50}
          letterSpacing={2}
          fill={ink.mustard}
          textLength={300}
          lengthAdjust="spacingAndGlyphs"
        >
          {label}
        </text>
      </g>
    </g>
  );
};

/** A plain round clock face (no numerals), hands at h:m. Centre (x, y), radius r. */
export const ClockFace: React.FC<{ x: number; y: number; r: number; h: number; m: number }> = ({ x, y, r, h, m }) => {
  const hand = (deg: number, len: number, wdt: number, c: string) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return (
      <g>
        <path d={`M${x},${y} l${(Math.cos(a) * len).toFixed(1)},${(Math.sin(a) * len).toFixed(1)}`} stroke={ink.outline} strokeWidth={wdt + 5} strokeLinecap="round" />
        <path d={`M${x},${y} l${(Math.cos(a) * len).toFixed(1)},${(Math.sin(a) * len).toFixed(1)}`} stroke={c} strokeWidth={wdt} strokeLinecap="round" />
      </g>
    );
  };
  return (
    <g>
      <circle cx={x + 8} cy={y + 9} r={r} fill={ink.outline} />
      <circle cx={x} cy={y} r={r} fill={ink.navy2} stroke={ink.outline} strokeWidth={7} />
      <circle cx={x} cy={y} r={r * 0.82} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        const r0 = r * (i % 3 === 0 ? 0.6 : 0.68);
        return (
          <path
            key={i}
            d={`M${(x + Math.sin(a) * r0).toFixed(1)},${(y - Math.cos(a) * r0).toFixed(1)} L${(x + Math.sin(a) * r * 0.76).toFixed(1)},${(y - Math.cos(a) * r * 0.76).toFixed(1)}`}
            stroke={ink.outline}
            strokeWidth={i % 3 === 0 ? 6 : 3.5}
            strokeLinecap="round"
          />
        );
      })}
      {hand((h % 12) * 30 + m * 0.5, r * 0.4, 8, ink.outline)}
      {hand(m * 6, r * 0.62, 5, ink.brick)}
      <circle cx={x} cy={y} r={6} fill={ink.mustard} stroke={ink.outline} strokeWidth={3} />
    </g>
  );
};

/**
 * The far North End: a flat navy2 silhouette of rooftops, chimneys and water tanks, with the
 * Old North Church steeple, standing on `y`. `offset` slides it (for pans; it repeats every 1080).
 */
export const FarSkyline: React.FC<{ y: number; offset?: number; steepleX?: number; color?: string }> = ({ y, offset = 0, steepleX = 700, color = ink.navy2 }) => {
  const r = rng(77);
  const blocks: string[] = [];
  let x = -60;
  while (x < W + 60) {
    const w = 70 + r() * 110;
    const h = 90 + r() * 150;
    blocks.push(`M${x.toFixed(0)},${y} L${x.toFixed(0)},${(y - h).toFixed(0)} L${(x + w).toFixed(0)},${(y - h).toFixed(0)} L${(x + w).toFixed(0)},${y} Z`);
    if (r() > 0.45) {
      const cx = x + 10 + r() * (w - 30);
      blocks.push(`M${cx.toFixed(0)},${(y - h).toFixed(0)} l0,-34 l16,0 l0,34 Z`);
    }
    x += w - 6;
  }
  const sx = steepleX;
  const steeple = `M${sx - 46},${y} L${sx - 46},${y - 230} L${sx - 30},${y - 250} L${sx - 30},${y - 330} L${sx - 20},${y - 340} L${sx - 20},${y - 390} L${sx - 8},${y - 400} L${sx},${y - 520} L${sx + 8},${y - 400} L${sx + 20},${y - 390} L${sx + 20},${y - 340} L${sx + 30},${y - 330} L${sx + 30},${y - 250} L${sx + 46},${y - 230} L${sx + 46},${y} Z`;
  return (
    <g transform={`translate(${offset},0)`}>
      {[0, 1080, 2160].map((k) => (
        <g key={k} transform={`translate(${k},0)`}>
          <path d={blocks.join(" ")} fill={color} />
        </g>
      ))}
      <path d={steeple} fill={color} />
      <path d={`M${sx - 12},${y - 300} l0,-24 a12,12 0 0,1 24,0 l0,24 Z`} fill={ink.paper} opacity={0.5} />
    </g>
  );
};
