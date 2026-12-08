import React from "react";
import { colors, displayFont } from "../theme";

// ---------------------------------------------------------------------------
// Community swimming pool on a sunny day (world px, 1440 x 1920: wider than
// the frame, the camera pans). Reusable across episodes.
// <PoolBack/> draws everything behind the cast: sky + sun, trees and a fence,
// the far deck, the pool (rippling water, lane ropes, ladder) and the near
// tiled deck where the cast stands. Furniture (umbrella, table, loungers)
// lives in src/props/.
// ---------------------------------------------------------------------------

export const POOL = {
  W: 1440,
  H: 1920,
  /** Far deck top (horizon of the pool area). */
  FAR_DECK_Y: 1000,
  /** Water starts below the far coping. */
  WATER_TOP: 1090,
  /** Top of the near coping (the pool edge on the cast's side). */
  EDGE_Y: 1540,
  /** Bottom of the near coping: the near deck starts here. */
  DECK_Y: 1580,
  /** Where the cast's feet usually stand. */
  FEET_Y: 1800,
  /** Pool ladder x (rails hook over the near coping). */
  LADDER_X: 470,
  SUN: { x: 1210, y: 300, r: 120 },
};

const INK = colors.ink;
const P = POOL;

const Cloud: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 30 C -150 30 -150 -20 -105 -22 C -100 -70 -30 -80 -10 -40 C 10 -90 100 -80 100 -26 C 150 -30 160 30 110 30 Z"
      fill={colors.white} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

const Tree: React.FC<{ x: number; y: number; s: number; tone?: number }> = ({ x, y, s, tone = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -14 0 L -10 -110 Q 0 -116 10 -110 L 14 0 Z" fill="#a8693c" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -95 -140 C -125 -200 -85 -265 -28 -255 C -8 -315 78 -305 86 -248 C 142 -238 142 -160 95 -132 C 76 -95 -58 -95 -95 -140 Z"
      fill={tone ? colors.leaf : colors.leafLight} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -66 -140 C -36 -120 30 -118 76 -138" fill="none" stroke={tone ? colors.leafDeep : colors.leaf} strokeWidth={13} strokeLinecap="round" opacity={0.7} />
  </g>
);

/** Friendly sun with slowly turning rays. */
const Sun: React.FC<{ frame: number }> = ({ frame }) => {
  const { x, y, r } = P.SUN;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 2.1} fill="url(#pool-sunglow)" />
      <g transform={`rotate(${frame * 0.5})`}>
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={i} transform={`rotate(${i * 30})`} d={`M ${-r * 0.18} ${-r * 1.12} L 0 ${-r * (1.55 + (i % 2) * 0.18)} L ${r * 0.18} ${-r * 1.12} Z`}
            fill={i % 2 ? colors.sunDeep : colors.sun} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        ))}
      </g>
      <circle r={r} fill={colors.sun} stroke={INK} strokeWidth={8} />
      <circle r={r * 0.8} fill={colors.sunLight} opacity={0.5} />
      <path d={`M ${-r * 0.4} ${-r * 0.1} Q ${-r * 0.27} ${-r * 0.26} ${-r * 0.13} ${-r * 0.1}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d={`M ${r * 0.13} ${-r * 0.1} Q ${r * 0.27} ${-r * 0.26} ${r * 0.4} ${-r * 0.1}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d={`M ${-r * 0.3} ${r * 0.2} Q 0 ${r * 0.5} ${r * 0.3} ${r * 0.2}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={-r * 0.5} cy={r * 0.18} rx={r * 0.12} ry={r * 0.07} fill={colors.coral} opacity={0.6} />
      <ellipse cx={r * 0.5} cy={r * 0.18} rx={r * 0.12} ry={r * 0.07} fill={colors.coral} opacity={0.6} />
    </g>
  );
};

/** A lane rope across the pool: alternating floats bobbing on the water. */
const LaneRope: React.FC<{ y: number; frame: number; s?: number; phase?: number }> = ({ y, frame, s = 1, phase = 0 }) => {
  const n = Math.ceil(P.W / (30 * s)) + 2;
  return (
    <g>
      <path d={`M 0 ${y} L ${P.W} ${y}`} stroke={INK} strokeWidth={4 * s} opacity={0.5} />
      {Array.from({ length: n }).map((_, i) => {
        const x = i * 30 * s - 10;
        const bob = Math.sin(frame * 0.12 + i * 0.5 + phase) * 4 * s;
        const c = Math.floor(i / 3) % 2 ? colors.coral : colors.white;
        return <ellipse key={i} cx={x} cy={y + bob} rx={13 * s} ry={10 * s} fill={c} stroke={INK} strokeWidth={3.5 * s} />;
      })}
    </g>
  );
};

/** Tiled deck strip (top y, height, perspective tile size). */
const Deck: React.FC<{ y: number; h: number; tile: number; color: string; grout: string }> = ({ y, h, tile, color, grout }) => {
  const rows = Math.ceil(h / tile) + 1;
  const cols = Math.ceil(P.W / tile) + 1;
  return (
    <g>
      <rect x={0} y={y} width={P.W} height={h} fill={color} />
      {Array.from({ length: rows }).map((_, r) => (
        <path key={`r${r}`} d={`M 0 ${y + r * tile} L ${P.W} ${y + r * tile}`} stroke={grout} strokeWidth={4} />
      ))}
      {Array.from({ length: cols }).map((_, c) => (
        <path key={`c${c}`} d={`M ${c * tile} ${y} L ${c * tile + (c * tile - P.W / 2) * 0.12} ${y + h}`} stroke={grout} strokeWidth={4} />
      ))}
    </g>
  );
};

/** Animated wavy highlight lines on the water. */
const Ripples: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    {Array.from({ length: 22 }).map((_, i) => {
      const y = P.WATER_TOP + 40 + ((i * 97) % (P.EDGE_Y - P.WATER_TOP - 60));
      const x0 = ((i * 263) % P.W) + Math.sin(frame * 0.05 + i) * 24;
      const w = 70 + (i % 4) * 26;
      const a = 7 + (i % 3) * 2;
      const ph = frame * 0.18 + i;
      return (
        <path key={i}
          d={`M ${x0} ${y} q ${w / 4} ${-a * Math.cos(ph)} ${w / 2} 0 t ${w / 2} 0`}
          fill="none" stroke={colors.white} strokeWidth={6} strokeLinecap="round" opacity={0.55 + 0.25 * Math.sin(ph)} />
      );
    })}
    {/* sparkles */}
    {Array.from({ length: 9 }).map((_, i) => {
      const t = ((frame / 40 + i / 9) % 1 + 1) % 1;
      const x = (i * 157 + 90) % P.W;
      const y = P.WATER_TOP + 60 + ((i * 131) % 380);
      const s = Math.sin(t * Math.PI) * 14;
      return <path key={`s${i}`} d={`M ${x} ${y - s} L ${x + s * 0.3} ${y - s * 0.3} L ${x + s} ${y} L ${x + s * 0.3} ${y + s * 0.3} L ${x} ${y + s} L ${x - s * 0.3} ${y + s * 0.3} L ${x - s} ${y} L ${x - s * 0.3} ${y - s * 0.3} Z`} fill={colors.white} opacity={0.9} />;
    })}
  </g>
);

/** Chrome pool ladder: rails curve over the near coping into the water. */
export const PoolLadder: React.FC<{ x: number }> = ({ x }) => (
  <g>
    {[-34, 34].map((dx) => (
      <g key={dx}>
        <path d={`M ${x + dx} ${P.EDGE_Y + 30} L ${x + dx} ${P.EDGE_Y - 70} Q ${x + dx} ${P.EDGE_Y - 120} ${x + dx} ${P.EDGE_Y - 120} Q ${x + dx} ${P.EDGE_Y - 150} ${x + dx} ${P.EDGE_Y - 150}`}
          fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
        <path d={`M ${x + dx} ${P.EDGE_Y + 30} L ${x + dx} ${P.EDGE_Y - 150}`} fill="none" stroke={colors.skyPale} strokeWidth={11} strokeLinecap="round" />
        <path d={`M ${x + dx - 2} ${P.EDGE_Y - 130} L ${x + dx - 2} ${P.EDGE_Y - 40}`} stroke={colors.white} strokeWidth={4} strokeLinecap="round" />
      </g>
    ))}
    {[P.EDGE_Y - 40, P.EDGE_Y - 100].map((y) => (
      <g key={y}>
        <path d={`M ${x - 34} ${y} L ${x + 34} ${y}`} stroke={INK} strokeWidth={16} strokeLinecap="round" />
        <path d={`M ${x - 34} ${y} L ${x + 34} ${y}`} stroke={colors.skyPale} strokeWidth={7} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

/** Everything behind the cast. */
export const PoolBack: React.FC<{ frame: number; ladder?: boolean }> = ({ frame, ladder = true }) => (
  <svg width={P.W} height={P.H} style={{ position: "absolute", left: 0, top: 0 }}>
    <defs>
      <linearGradient id="pool-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={colors.sky} />
        <stop offset="1" stopColor={colors.skyPale} />
      </linearGradient>
      <radialGradient id="pool-sunglow">
        <stop offset="0" stopColor={colors.sunLight} stopOpacity={0.9} />
        <stop offset="1" stopColor={colors.sunLight} stopOpacity={0} />
      </radialGradient>
      <linearGradient id="pool-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={colors.sky} />
        <stop offset="1" stopColor={colors.skyDeep} />
      </linearGradient>
    </defs>
    <rect width={P.W} height={P.FAR_DECK_Y + 10} fill="url(#pool-sky)" />
    <Sun frame={frame} />
    <Cloud x={260 + Math.sin(frame * 0.01) * 10} y={560} s={0.9} />
    <Cloud x={820} y={470} s={0.6} />

    {/* trees + a picket fence behind the pool */}
    <Tree x={120} y={930} s={1.05} />
    <Tree x={420} y={920} s={0.85} tone={1} />
    <Tree x={1010} y={925} s={0.95} />
    <Tree x={1330} y={930} s={1.1} tone={1} />
    <rect x={0} y={880} width={P.W} height={14} fill={colors.white} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 37 }).map((_, i) => (
      <path key={i} d={`M ${i * 40 + 6} ${P.FAR_DECK_Y} L ${i * 40 + 6} 862 L ${i * 40 + 18} 846 L ${i * 40 + 30} 862 L ${i * 40 + 30} ${P.FAR_DECK_Y} Z`}
        fill={colors.white} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    ))}
    {/* little clubhouse sign + lifeguard chair */}
    <g transform="translate(700 850)">
      <rect x={-110} y={-70} width={220} height={74} rx={14} fill={colors.coral} stroke={INK} strokeWidth={7} />
      <text x={0} y={-15} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={52} fill={colors.white} stroke={INK} strokeWidth={3} paintOrder="stroke">POOL</text>
      <path d="M -70 4 L -70 150 M 70 4 L 70 150" stroke={INK} strokeWidth={10} />
    </g>
    <g transform="translate(1180 1000)">
      <path d="M -50 0 L -26 -170 M 50 0 L 26 -170 M -40 -70 L 40 -70 M -32 -130 L 32 -130" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d="M -50 0 L -26 -170 M 50 0 L 26 -170" stroke={colors.white} strokeWidth={4} strokeLinecap="round" />
      <rect x={-42} y={-196} width={84} height={30} rx={8} fill={colors.sun} stroke={INK} strokeWidth={6} />
      <path d="M -40 -196 L -40 -250 L 40 -250 L 40 -196" fill="none" stroke={INK} strokeWidth={7} />
      <path d="M -60 -250 Q 0 -300 60 -250 Z" fill={colors.coral} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    </g>

    {/* far deck */}
    <Deck y={P.FAR_DECK_Y} h={P.WATER_TOP - P.FAR_DECK_Y} tile={36} color={colors.cream} grout={colors.sunLight} />
    {/* water */}
    <rect x={0} y={P.WATER_TOP} width={P.W} height={P.EDGE_Y - P.WATER_TOP + 10} fill="url(#pool-water)" />
    {/* far coping + its shadow on the water */}
    <rect x={0} y={P.WATER_TOP - 6} width={P.W} height={22} fill={colors.white} stroke={INK} strokeWidth={5} />
    <rect x={0} y={P.WATER_TOP + 16} width={P.W} height={16} fill={colors.skyDeep} opacity={0.45} />
    {/* lane-line tiles on the pool floor */}
    {[1180, 1300, 1420].map((y) => (
      <rect key={y} x={0} y={y} width={P.W} height={12} fill={colors.skyDeep} opacity={0.35} />
    ))}
    <Ripples frame={frame} />
    <LaneRope y={1150} frame={frame} s={0.75} />
    <LaneRope y={1270} frame={frame} s={0.88} phase={1.4} />
    <LaneRope y={1410} frame={frame} s={1} phase={2.6} />
    {ladder && <PoolLadder x={P.LADDER_X} />}
    {/* near coping: white stone lip + a deep-blue tile band under it */}
    <rect x={0} y={P.EDGE_Y - 18} width={P.W} height={18} fill={colors.skyDeep} />
    {Array.from({ length: 48 }).map((_, i) => (
      <rect key={i} x={i * 30} y={P.EDGE_Y - 18} width={30} height={18} fill={i % 2 ? colors.skyDeep : colors.sky} />
    ))}
    <rect x={-10} y={P.EDGE_Y} width={P.W + 20} height={P.DECK_Y - P.EDGE_Y} rx={10} fill={colors.white} stroke={INK} strokeWidth={6} />
    {/* near deck */}
    <Deck y={P.DECK_Y + 3} h={P.H - P.DECK_Y} tile={90} color={colors.skyPale} grout={colors.skyLight} />
    {/* wet patches */}
    <ellipse cx={640} cy={1690} rx={120} ry={22} fill={colors.skyLight} opacity={0.6} />
    <ellipse cx={980} cy={1860} rx={90} ry={16} fill={colors.skyLight} opacity={0.5} />
  </svg>
);

/** Splash: white water burst + droplets. `t` = frames since the splash. */
export const Splash: React.FC<{ x: number; y: number; t: number; s?: number; dur?: number }> = ({ x, y, t, s = 1, dur = 30 }) => {
  if (t < 0 || t > dur) return null;
  const k = t / dur;
  const o = k > 0.6 ? (1 - k) / 0.4 : 1;
  const crown = Math.sin(Math.min(1, k * 2.2) * Math.PI * 0.5);
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: x, top: y, overflow: "visible", opacity: o }}>
      <g transform={`scale(${s})`}>
        <path d={`M -150 0 Q -120 ${-90 * crown} -90 ${-30 * crown} Q -70 ${-170 * crown} -30 ${-50 * crown} Q 0 ${-200 * crown} 30 ${-50 * crown} Q 70 ${-170 * crown} 90 ${-30 * crown} Q 120 ${-90 * crown} 150 0 Z`}
          fill={colors.white} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {Array.from({ length: 9 }).map((_, i) => {
          const a = -Math.PI * (0.12 + (i / 8) * 0.76);
          const v = 16 + (i % 3) * 5;
          const px = Math.cos(a) * v * t * 1.1;
          const py = Math.sin(a) * v * t * 1.1 + 0.9 * t * t;
          return <circle key={i} cx={px} cy={py} r={12 - (i % 3) * 2} fill={colors.skyLight} stroke={INK} strokeWidth={4} />;
        })}
        <ellipse cx={0} cy={4} rx={170 + k * 60} ry={26 + k * 10} fill="none" stroke={colors.white} strokeWidth={8} />
      </g>
    </svg>
  );
};
