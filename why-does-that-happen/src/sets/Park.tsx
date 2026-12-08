import React from "react";
import { colors } from "../theme";

// ---------------------------------------------------------------------------
// The park on a hot day (world px, 1440 x 1920: wider than the frame, the
// camera pans). Reusable across episodes. <ParkBack/> draws everything behind
// the cast: hot sky, a big blazing sun, distant hills and trees, a winding path,
// grass with tufts and flowers, plus animated heat shimmer.
// Props standing in the park (ice cream truck, wagon) live in src/props/.
// ---------------------------------------------------------------------------

export const PARK = {
  W: 1440,
  H: 1920,
  /** Far edge of the grass (horizon line behind the hills). */
  HORIZON_Y: 1210,
  SUN: { x: 250, y: 330, r: 150 },
  /** Where the path meets the foreground (centre x at the bottom). */
  PATH_X: 760,
};

const INK = colors.ink;
const P = PARK;

const Tree: React.FC<{ x: number; y: number; s: number; tone?: number }> = ({ x, y, s, tone = 0 }) => {
  const leaf = tone ? colors.leaf : colors.leafLight;
  const shade = tone ? colors.leafDeep : colors.leaf;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -16 0 L -12 -120 Q 0 -128 12 -120 L 16 0 Z" fill="#a8693c" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -6 -60 L -30 -96 M 4 -80 L 28 -110" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d="M -100 -150 C -130 -210 -90 -280 -30 -270 C -10 -330 80 -320 90 -260 C 150 -250 150 -170 100 -140 C 80 -100 -60 -100 -100 -150 Z"
        fill={leaf} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M -70 -150 C -40 -128 30 -126 80 -148" fill="none" stroke={shade} strokeWidth={14} strokeLinecap="round" opacity={0.7} />
      <circle cx={-40} cy={-220} r={14} fill={colors.white} opacity={0.35} />
    </g>
  );
};

const Bush: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 0 C -110 -40 -70 -80 -30 -66 C -10 -100 50 -96 60 -60 C 100 -64 116 -20 92 0 Z" fill={colors.leaf} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={-30} cy={-40} r={8} fill={colors.coral} stroke={INK} strokeWidth={3} />
    <circle cx={30} cy={-50} r={8} fill={colors.sun} stroke={INK} strokeWidth={3} />
  </g>
);

const Flower: React.FC<{ x: number; y: number; c: string; s?: number }> = ({ x, y, c, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 L 0 -26" stroke={colors.leafDeep} strokeWidth={5} strokeLinecap="round" />
    {[0, 72, 144, 216, 288].map((a) => (
      <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 9} cy={-30 + Math.sin((a * Math.PI) / 180) * 9} r={7} fill={c} stroke={INK} strokeWidth={3} />
    ))}
    <circle cx={0} cy={-30} r={6} fill={colors.sun} stroke={INK} strokeWidth={3} />
  </g>
);

const Tuft: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M -18 0 L -12 -26 L -4 -6 L 2 -34 L 8 -6 L 16 -24 L 20 0 Z" fill={colors.leafDeep} opacity={0.75} />
);

/** Big blazing sun with rotating rays, a hot glow and a sweaty little face. */
export const BlazingSun: React.FC<{ x: number; y: number; r: number; frame: number }> = ({ x, y, r, frame }) => {
  const pulse = 1 + Math.sin(frame * 0.18) * 0.04;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 2.3 * pulse} fill="url(#park-sunglow)" />
      <g transform={`rotate(${frame * 0.8})`}>
        {Array.from({ length: 14 }).map((_, i) => (
          <path key={i} transform={`rotate(${i * (360 / 14)})`}
            d={`M ${-r * 0.2} ${-r * 1.1} L 0 ${-r * (1.62 + (i % 2) * 0.22) * pulse} L ${r * 0.2} ${-r * 1.1} Z`}
            fill={i % 2 ? colors.sunDeep : colors.coral} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        ))}
      </g>
      <circle r={r} fill={colors.sun} stroke={INK} strokeWidth={8} />
      <circle r={r * 0.82} fill={colors.sunLight} opacity={0.55} />
      {/* face: squinting, hot, a bead of sweat */}
      <path d={`M ${-r * 0.42} ${-r * 0.08} Q ${-r * 0.28} ${-r * 0.24} ${-r * 0.14} ${-r * 0.08}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d={`M ${r * 0.14} ${-r * 0.08} Q ${r * 0.28} ${-r * 0.24} ${r * 0.42} ${-r * 0.08}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d={`M ${-r * 0.26} ${r * 0.22} Q 0 ${r * 0.48} ${r * 0.26} ${r * 0.22}`} fill={colors.coralDeep} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <ellipse cx={-r * 0.5} cy={r * 0.16} rx={r * 0.13} ry={r * 0.08} fill={colors.coral} opacity={0.6} />
      <ellipse cx={r * 0.5} cy={r * 0.16} rx={r * 0.13} ry={r * 0.08} fill={colors.coral} opacity={0.6} />
      <path transform={`translate(${r * 0.66} ${-r * 0.34 + ((frame * 1.5) % 30)})`} d="M 0 -18 Q 10 -2 9 4 A 9 9 0 1 1 -9 4 Q -10 -2 0 -18 Z"
        fill={colors.skyLight} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
};

/** Wavy heat-shimmer lines rising from the ground (screen or world px band). */
export const HeatShimmer: React.FC<{ frame: number; x?: number; y: number; w: number; h: number; opacity?: number }> = ({ frame, x = 0, y, w, h, opacity = 0.55 }) => (
  <g opacity={opacity}>
    {Array.from({ length: 9 }).map((_, i) => {
      const t = ((frame / 70 + i / 9) % 1 + 1) % 1;
      const yy = y + h - t * h;
      const x0 = x + ((i * 173) % w);
      const len = 140 + (i % 3) * 50;
      const ph = frame * 0.25 + i;
      const d = Array.from({ length: 13 }, (_, k) => {
        const px = x0 + (k / 12) * len;
        const py = yy + Math.sin(ph + k * 0.9) * 7;
        return `${k ? "L" : "M"} ${px} ${py}`;
      }).join(" ");
      return <path key={i} d={d} fill="none" stroke={colors.white} strokeWidth={6} strokeLinecap="round" opacity={Math.sin(t * Math.PI)} />;
    })}
  </g>
);

/** Sky, sun, hills, trees, path, grass, flowers and heat shimmer. */
export const ParkBack: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <svg width={P.W} height={P.H} viewBox={`0 0 ${P.W} ${P.H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <defs>
      <linearGradient id="park-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={colors.sky} />
        <stop offset="0.55" stopColor={colors.skyLight} />
        <stop offset="1" stopColor={colors.sunLight} />
      </linearGradient>
      <radialGradient id="park-sunglow">
        <stop offset="0" stopColor={colors.sunLight} stopOpacity={0.95} />
        <stop offset="0.5" stopColor={colors.sun} stopOpacity={0.35} />
        <stop offset="1" stopColor={colors.sun} stopOpacity={0} />
      </radialGradient>
      <pattern id="park-mow" width={1440} height={120} patternUnits="userSpaceOnUse">
        <rect width={1440} height={120} fill={colors.leafLight} />
        <rect y={60} width={1440} height={60} fill={colors.leaf} opacity={0.22} />
      </pattern>
    </defs>
    {/* overscan so camera shake never shows an edge */}
    <rect x={-200} y={-200} width={P.W + 400} height={P.HORIZON_Y + 300} fill="url(#park-sky)" />
    <BlazingSun x={P.SUN.x} y={P.SUN.y} r={P.SUN.r} frame={frame} />
    {/* a couple of thin, wilting clouds */}
    <g opacity={0.85} transform={`translate(${980 + Math.sin(frame * 0.01) * 10} 300)`}>
      <path d="M -120 0 Q -110 -50 -50 -40 Q -20 -90 40 -60 Q 100 -70 110 -20 Q 150 -10 130 10 Z" fill={colors.white} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    </g>
    {/* distant hills */}
    <path d={`M -200 ${P.HORIZON_Y - 40} Q 200 ${P.HORIZON_Y - 190} 600 ${P.HORIZON_Y - 60} Q 1000 ${P.HORIZON_Y - 230} 1640 ${P.HORIZON_Y - 70} L 1640 ${P.HORIZON_Y + 40} L -200 ${P.HORIZON_Y + 40} Z`}
      fill={colors.leaf} stroke={INK} strokeWidth={6} strokeLinejoin="round" opacity={0.9} />
    <Tree x={80} y={P.HORIZON_Y + 10} s={1.1} tone={1} />
    <Tree x={560} y={P.HORIZON_Y - 10} s={0.8} tone={1} />
    <Tree x={1340} y={P.HORIZON_Y + 20} s={1.2} tone={1} />
    <Tree x={880} y={P.HORIZON_Y - 20} s={0.65} />
    {/* grass */}
    <rect x={-200} y={P.HORIZON_Y} width={P.W + 400} height={P.H - P.HORIZON_Y + 200} fill="url(#park-mow)" />
    <path d={`M -200 ${P.HORIZON_Y} L 1640 ${P.HORIZON_Y}`} stroke={INK} strokeWidth={6} />
    {/* winding path toward the horizon */}
    <path d={`M ${P.PATH_X - 420} ${P.H + 50} C ${P.PATH_X - 300} 1620 ${P.PATH_X + 300} 1480 ${P.PATH_X + 120} ${P.HORIZON_Y + 4}
             L ${P.PATH_X + 190} ${P.HORIZON_Y + 4} C ${P.PATH_X + 480} 1480 ${P.PATH_X + 200} 1640 ${P.PATH_X + 420} ${P.H + 50} Z`}
      fill="#f6dfa6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {[0, 1, 2, 3, 4].map((i) => (
      <ellipse key={i} cx={P.PATH_X + 120 - i * 40 + Math.sin(i) * 60} cy={1300 + i * 120} rx={14 + i * 4} ry={6 + i * 2} fill={colors.sunDeep} opacity={0.3} />
    ))}
    <Bush x={-10} y={1330} s={1.1} />
    <Bush x={420} y={1300} s={0.8} />
    {/* tufts + flowers */}
    {[[90, 1500], [300, 1420], [520, 1840], [180, 1880], [1180, 1560], [1380, 1700], [980, 1880], [1260, 1860], [60, 1700]].map(([x, y], i) => (
      <Tuft key={i} x={x} y={y} s={1 + (i % 3) * 0.3} />
    ))}
    {[[150, 1560, colors.coral], [360, 1480, colors.white], [1220, 1640, colors.sun], [1400, 1800, colors.coral], [120, 1820, colors.sun], [1100, 1820, colors.white]].map(([x, y, c], i) => (
      <Flower key={i} x={x as number} y={y as number} c={c as string} s={1.2} />
    ))}
    <HeatShimmer frame={frame} y={P.HORIZON_Y - 260} w={P.W} h={300} />
  </svg>
);
