import React from "react";
import { bodyFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";

const K = ink.outline;

/**
 * Beat 7's map, pinned up in the Commons: a parchment board (x, y = top-left; w × h) with the Thames winding in from
 * the left to a smoky little LONDON, khaki hills and trees off to the right, and a brick dotted arrow that draws itself
 * from London out to a "?" flag in the countryside as `progress` goes 0..1. `f` wiggles the city's stink ticks.
 * Returns MAP_CITY (board-local) so a pointer can tap it.
 */
export const MAP_CITY: [number, number] = [0.3, 0.62];
export const EvacMap: React.FC<{ x: number; y: number; w: number; h: number; progress: number; f: number }> = ({ x, y, w, h, progress, f }) => {
  const [cx, cy] = [w * MAP_CITY[0], h * MAP_CITY[1]];
  const end: [number, number] = [w * 0.86, h * 0.3];
  const ctrl: [number, number] = [w * 0.58, h * 0.2];
  const N = 16;
  const pts = Array.from({ length: N + 1 }, (_, i) => {
    const t = 0.12 + (i / N) * 0.84;
    const a = (1 - t) * (1 - t);
    const b = 2 * (1 - t) * t;
    const c = t * t;
    return [a * cx + b * ctrl[0] + c * end[0], a * cy + b * ctrl[1] + c * end[1]] as [number, number];
  });
  const shown = Math.floor(progress * (N + 1));
  const [ex, ey] = pts[N];
  const [px, py] = pts[N - 1];
  const ang = (Math.atan2(ey - py, ex - px) * 180) / Math.PI;
  const wig = Math.sin(f / 5) * 3;
  return (
    <g transform={`translate(${x},${y})`}>
      {/* board shadow, frame, parchment */}
      <rect x={14} y={16} width={w} height={h} rx={10} fill={K} />
      <rect x={0} y={0} width={w} height={h} rx={10} fill={ink.paper} stroke={K} strokeWidth={9} />
      <rect x={0} y={0} width={w} height={h} rx={10} fill="url(#ht-khaki)" opacity={0.25} />
      <rect x={18} y={18} width={w - 36} height={h - 36} rx={6} fill="none" stroke={ink.brick} strokeWidth={5} />
      {/* hills and trees out in the country */}
      <path d={`M${w * 0.5},${h * 0.5} Q${w * 0.64},${h * 0.36} ${w * 0.78},${h * 0.48} Q${w * 0.88},${h * 0.4} ${w - 22},${h * 0.46} L${w - 22},${h * 0.56} L${w * 0.5},${h * 0.56} Z`} fill={ink.khaki} stroke={K} strokeWidth={5} />
      {[
        [0.6, 0.45],
        [0.7, 0.5],
        [0.9, 0.47],
        [0.55, 0.22],
        [0.7, 0.14],
      ].map(([tx, ty], i) => (
        <g key={i}>
          <path d={`M${w * tx},${h * ty} l0,24`} stroke={K} strokeWidth={5} />
          <circle cx={w * tx} cy={h * ty - 6} r={15} fill={ink.mustard} stroke={K} strokeWidth={4} />
        </g>
      ))}
      {/* the Thames winding into town */}
      <path d={`M18,${h * 0.78} C${w * 0.12},${h * 0.7} ${w * 0.2},${h * 0.86} ${cx},${cy + 40} S${w * 0.55},${h * 0.8} ${w * 0.7},${h * 0.86} S${w - 40},${h * 0.8} ${w - 18},${h * 0.84}`} fill="none" stroke={K} strokeWidth={30} strokeLinecap="round" />
      <path d={`M18,${h * 0.78} C${w * 0.12},${h * 0.7} ${w * 0.2},${h * 0.86} ${cx},${cy + 40} S${w * 0.55},${h * 0.8} ${w * 0.7},${h * 0.86} S${w - 40},${h * 0.8} ${w - 18},${h * 0.84}`} fill="none" stroke={ink.khaki} strokeWidth={20} strokeLinecap="round" />
      {/* London: a huddle of roofs in a brick ring, with stink ticks wafting off it */}
      <ellipse cx={cx} cy={cy} rx={88} ry={56} fill={ink.navy2} stroke={ink.brick} strokeWidth={7} />
      {[-54, -22, 10, 42].map((dx, i) => (
        <path key={dx} d={`M${cx + dx},${cy + 22} l0,${-26 - (i % 2) * 10} l14,-14 l14,14 l0,${26 + (i % 2) * 10} Z`} fill={i % 2 ? ink.navy : ink.mustard} stroke={K} strokeWidth={4} strokeLinejoin="round" />
      ))}
      {[-40, 0, 40].map((dx, i) => (
        <path key={dx} d={`M${cx + dx + wig * (i - 1)},${cy - 50} q12,-14 0,-28 t0,-28`} fill="none" stroke={ink.khaki} strokeWidth={9} strokeLinecap="round" />
      ))}
      {[-40, 0, 40].map((dx, i) => (
        <path key={`k${dx}`} d={`M${cx + dx + wig * (i - 1)},${cy - 50} q12,-14 0,-28 t0,-28`} fill="none" stroke={K} strokeWidth={3} strokeLinecap="round" opacity={0.8} />
      ))}
      <text x={cx - 60} y={cy + 98} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={38} letterSpacing={4} fill={K}>
        LONDON
      </text>
      {/* the escape route */}
      {pts.slice(0, shown).map(([a, b], i) => (
        <circle key={i} cx={a} cy={b} r={8} fill={ink.brick} stroke={K} strokeWidth={3} />
      ))}
      {progress >= 1 && (
        <g transform={`translate(${ex},${ey}) rotate(${ang})`}>
          <path d="M-6,-24 L30,0 L-6,24 Z" fill={ink.brick} stroke={K} strokeWidth={5} strokeLinejoin="round" />
        </g>
      )}
      {/* the "?" flag out in the country */}
      <g transform={`translate(${w * 0.88},${h * 0.46})`}>
        <path d="M0,0 L0,-118" stroke={K} strokeWidth={6} />
        <path d="M0,-118 L70,-100 L0,-80 Z" fill={ink.mustard} stroke={K} strokeWidth={5} strokeLinejoin="round" />
        <text x={24} y={-86} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={30} fill={K}>
          ?
        </text>
      </g>
    </g>
  );
};

/**
 * The rolled-up sewer plan from beat 9, lying on the table: a navy blueprint sheet with paper tunnel lines branching
 * off a thick main, rolled into paper scrolls at both ends. Centre (x, y), about w × 0.42w.
 */
export const RolledPlan: React.FC<{ x: number; y: number; w: number; open?: number }> = ({ x, y, w, open = 1 }) => {
  const sw = w * (0.18 + 0.82 * open);
  const h = w * 0.42;
  const r = h * 0.13;
  const scroll = (sx: number) => (
    <g>
      <rect x={sx - r} y={-h / 2 - 10} width={r * 2} height={h + 20} rx={r} fill={ink.paper} stroke={K} strokeWidth={7} />
      <path d={`M${sx + r * 0.35},${-h / 2} L${sx + r * 0.35},${h / 2}`} stroke={ink.khaki} strokeWidth={r * 0.6} opacity={0.8} />
      <ellipse cx={sx} cy={-h / 2 - 6} rx={r - 3} ry={7} fill={ink.khaki} stroke={K} strokeWidth={4} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-sw / 2 + 12} y={-h / 2 + 14} width={sw} height={h} fill={K} />
      <rect x={-sw / 2} y={-h / 2} width={sw} height={h} fill={ink.navy2} stroke={K} strokeWidth={7} />
      <rect x={-sw / 2} y={-h / 2} width={sw} height={h} fill="url(#ht-navy)" opacity={0.4} />
      <g opacity={open}>
        <path d={`M${-sw * 0.42},${h * 0.08} Q0,${-h * 0.04} ${sw * 0.42},${h * 0.1}`} stroke={ink.paper} strokeWidth={10} fill="none" />
        {[-0.3, -0.12, 0.06, 0.24].map((t) => (
          <path key={t} d={`M${sw * t},${h * 0.04} L${sw * t - 10},${-h * 0.34} M${sw * t},${h * 0.06} L${sw * t + 14},${h * 0.36}`} stroke={ink.paper} strokeWidth={4} fill="none" />
        ))}
        <ellipse cx={sw * 0.34} cy={h * 0.09} rx={18} ry={22} fill="none" stroke={ink.paper} strokeWidth={6} />
        <path d={`M${-sw * 0.44},${-h * 0.4} l${sw * 0.18},0 M${-sw * 0.44},${-h * 0.32} l${sw * 0.12},0`} stroke={ink.mustard} strokeWidth={5} />
      </g>
      {scroll(-sw / 2)}
      {scroll(sw / 2)}
    </g>
  );
};

/**
 * The Speaker's gavel striking a round sound block. (x, y) = top centre of the block; `swing` 0 = head down on the
 * block, 1 = raised. `hit` frames since impact (impact lines for 8 frames).
 */
export const Gavel: React.FC<{ x: number; y: number; swing: number; hit: number; scale?: number }> = ({ x, y, swing, hit, scale = 1 }) => {
  const pivot: [number, number] = [150, -20];
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <ellipse cx={8} cy={30} rx={90} ry={22} fill={K} />
      <rect x={-90} y={0} width={180} height={30} fill={ink.navy} stroke={K} strokeWidth={6} />
      <ellipse cx={0} cy={0} rx={90} ry={22} fill={ink.khaki} stroke={K} strokeWidth={6} />
      <g transform={`rotate(${-48 * swing} ${pivot[0]} ${pivot[1]})`}>
        <path d={`M-10,-40 L${pivot[0] + 20},-34`} stroke={K} strokeWidth={22} strokeLinecap="round" />
        <path d={`M-10,-40 L${pivot[0] + 20},-34`} stroke={ink.khaki} strokeWidth={11} strokeLinecap="round" />
        <rect x={-60} y={-80} width={92} height={60} rx={10} fill={ink.brick} stroke={K} strokeWidth={7} />
        <path d="M-40,-80 L-40,-20 M12,-80 L12,-20" stroke={ink.mustard} strokeWidth={6} />
      </g>
      {hit >= 0 && hit < 8 && (
        <g opacity={1 - hit / 8} stroke={K} strokeWidth={7} strokeLinecap="round">
          {[-150, -120, -60, -30].map((deg) => {
            const a = (deg * Math.PI) / 180;
            const r0 = 110 + hit * 4;
            return <path key={deg} d={`M${Math.cos(a) * r0 - 14},${Math.sin(a) * r0 * 0.6 - 30} l${Math.cos(a) * 40},${Math.sin(a) * 26}`} />;
          })}
        </g>
      )}
    </g>
  );
};

/** A hand-drawn brick ring scribbled round (cx, cy), drawing on as `t` goes 0..1 (overshoots its start a little). */
export const ScribbleRing: React.FC<{ cx: number; cy: number; rx: number; ry: number; t: number }> = ({ cx, cy, rx, ry, t }) => {
  if (t <= 0) return null;
  const n = 48;
  const d = Array.from({ length: n + 1 }, (_, i) => {
    const a = -2.6 + (i / n) * Math.PI * 2.25;
    const k = 1 + 0.06 * Math.sin(i * 0.9) + (i / n) * 0.08;
    return `${i ? "L" : "M"}${(cx + Math.cos(a) * rx * k).toFixed(1)},${(cy + Math.sin(a) * ry * k).toFixed(1)}`;
  }).join(" ");
  return (
    <g>
      <path d={d} fill="none" stroke={K} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${t} 2`} />
      <path d={d} fill="none" stroke={ink.brick} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${t} 2`} />
    </g>
  );
};

/** Two brick slashes crossing out a w × h box centred at (cx, cy): the first draws over t 0..0.5, the second 0.5..1. */
export const CrossOut: React.FC<{ cx: number; cy: number; w: number; h: number; t: number }> = ({ cx, cy, w, h, t }) => {
  if (t <= 0) return null;
  const s1 = Math.min(1, t * 2);
  const s2 = Math.max(0, Math.min(1, t * 2 - 1));
  const line = (x0: number, y0: number, x1: number, y1: number, s: number) =>
    s > 0 && (
      <g>
        <path d={`M${x0},${y0} L${x0 + (x1 - x0) * s},${y0 + (y1 - y0) * s}`} stroke={K} strokeWidth={30} strokeLinecap="round" />
        <path d={`M${x0},${y0} L${x0 + (x1 - x0) * s},${y0 + (y1 - y0) * s}`} stroke={ink.brick} strokeWidth={18} strokeLinecap="round" />
      </g>
    );
  return (
    <g>
      {line(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, s1)}
      {line(cx + w / 2, cy - h / 2, cx - w / 2, cy + h / 2, s2)}
    </g>
  );
};

/** A small cartoon "pop!": ticks bursting out of (x, y) and three puffs flying apart; `t` frames since the pop (0..14). */
export const PopBurst: React.FC<{ x: number; y: number; t: number; size?: number }> = ({ x, y, t, size = 1 }) => {
  if (t < 0 || t > 14) return null;
  const k = t / 14;
  const flash = t < 6 ? 1 - t / 6 : 0;
  const star = Array.from({ length: 16 }, (_, i) => {
    const r = (i % 2 ? 22 : 46) * (0.7 + 0.6 * Math.min(1, t / 3));
    const a = (i / 16) * Math.PI * 2;
    return `${i ? "L" : "M"}${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
  return (
    <g opacity={1 - k * k} transform={`translate(${x},${y}) scale(${size})`}>
      {flash > 0 && (
        <g opacity={flash}>
          <path d={`${star} Z`} fill={ink.paper} stroke={K} strokeWidth={5} strokeLinejoin="round" />
          <circle r={14 * (1 + t * 0.3)} fill={ink.mustard} stroke={K} strokeWidth={4} />
        </g>
      )}
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + 0.2;
        const r0 = 18 + k * 40;
        return <path key={i} d={`M${Math.cos(a) * r0},${Math.sin(a) * r0} L${Math.cos(a) * (r0 + 24)},${Math.sin(a) * (r0 + 24)}`} stroke={K} strokeWidth={6} strokeLinecap="round" />;
      })}
      {[0, 1, 2].map((i) => {
        const a = -Math.PI / 2 + (i - 1) * 1.1;
        return <circle key={i} cx={Math.cos(a) * (12 + k * 46)} cy={Math.sin(a) * (12 + k * 46)} r={9 * (1 - k * 0.6)} fill={i === 1 ? ink.mustard : ink.khaki} stroke={K} strokeWidth={4} />;
      })}
    </g>
  );
};
