import React from "react";
import { colors } from "../theme";

const INK = colors.ink;
const st = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const };

/**
 * Jess's little red wagon, in two layers so a passenger (Fern's pot) can sit
 * inside it: <WagonBack/> (far side panel + bed) is drawn first, then the rider,
 * then <WagonFront/> (near side panel, wheels, pull handle).
 * Local px: (0, 0) = ground under the middle of the wagon; ~360 px long.
 * WAGON_BED_Y is the bed floor (where a rider's bottom sits), local px.
 */
export const WAGON_BED_Y = -84;

const Svg: React.FC<{ x: number; y: number; s: number; children: React.ReactNode }> = ({ x, y, s, children }) => (
  <svg width={1} height={1} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
    <g transform={`scale(${s})`}>{children}</g>
  </svg>
);

export const WagonBack: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <Svg x={x} y={y} s={s}>
    <ellipse cx={0} cy={4} rx={200} ry={18} fill="rgba(13,42,68,0.18)" />
    {/* far side panel peeks above the near one */}
    <path d="M -176 -186 L 176 -186 L 166 -96 L -166 -96 Z" fill={colors.coralDeep} {...st} />
    <rect x={-170} y={WAGON_BED_Y - 14} width={340} height={20} fill={colors.inkSoft} />
    {/* folded blanket in the bed (a rider can sit up on it) */}
    <rect x={-150} y={-166} width={300} height={90} rx={22} fill={colors.skyLight} {...st} strokeWidth={6} />
    <path d="M -140 -146 L 140 -146 M -140 -126 L 140 -126" stroke={colors.white} strokeWidth={7} strokeDasharray="18 12" />
  </Svg>
);

export const WagonFront: React.FC<{ x: number; y: number; s?: number; handleAngle?: number; frame?: number }> = ({ x, y, s = 1, handleAngle = -38 }) => {
  const wheel = (wx: number) => (
    <g transform={`translate(${wx} -38)`}>
      <circle r={40} fill={INK} />
      <circle r={20} fill={colors.white} stroke={INK} strokeWidth={5} />
      <circle r={6} fill={colors.inkSoft} />
    </g>
  );
  return (
    <Svg x={x} y={y} s={s}>
      {/* pull handle from the front axle, resting up at an angle */}
      <g transform={`translate(176 -60) rotate(${handleAngle})`}>
        <rect x={0} y={-8} width={230} height={16} rx={8} fill={INK} />
        <rect x={222} y={-30} width={18} height={60} rx={9} fill={INK} />
        <rect x={226} y={-24} width={10} height={48} rx={5} fill={colors.inkSoft} />
      </g>
      {/* near side panel */}
      <path d="M -186 -150 L 186 -150 Q 190 -150 188 -140 L 176 -70 Q 174 -62 166 -62 L -166 -62 Q -174 -62 -176 -70 L -188 -140 Q -190 -150 -186 -150 Z"
        fill={colors.coral} {...st} />
      <path d="M -170 -138 L 170 -138" stroke={colors.white} strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      {/* slats */}
      {[-90, 0, 90].map((sx) => (
        <path key={sx} d={`M ${sx} -126 L ${sx} -76`} stroke={colors.coralDeep} strokeWidth={8} strokeLinecap="round" />
      ))}
      {wheel(-120)}
      {wheel(120)}
    </Svg>
  );
};
