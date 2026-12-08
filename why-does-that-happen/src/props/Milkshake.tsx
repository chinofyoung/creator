import React from "react";
import { colors } from "../theme";

const INK = colors.ink;
const st = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const };

/**
 * A giant strawberry milkshake: clear cup, whipped-cream dome, cherry and a
 * striped bendy straw. Drawn with the holding hand at (0, 0) (cup centre), in
 * the units of whoever embeds it (e.g. a Character hand prop).
 * - `level` 0..1: how full the cup is (drops while slurping)
 * - `strawTip`: where the straw's top end is, same units as the embed (e.g. the mouth)
 * - `sucking` 0..1: pink shake visibly travelling up the straw
 * - `s`: overall size multiplier (cup is ~110 x 180 at s = 1)
 */
export const MilkshakeGlyph: React.FC<{
  level?: number; strawTip?: { x: number; y: number }; sucking?: number; frame?: number; s?: number; id?: string;
}> = ({ level = 0.9, strawTip, sucking = 0, frame = 0, s = 1, id = "shake" }) => {
  const top = -100, bot = 76, wT = 58, wB = 40;
  const fillTop = bot - 8 - Math.max(0, Math.min(1, level)) * (bot - top - 14);
  const cup = `M ${-wT} ${top} L ${wT} ${top} L ${wB} ${bot} Q ${wB - 2} ${bot + 8} ${wB - 10} ${bot + 8} L ${-wB + 10} ${bot + 8} Q ${-wB + 2} ${bot + 8} ${-wB} ${bot} Z`;
  const tip = strawTip ? { x: strawTip.x / s, y: strawTip.y / s } : { x: 30, y: -230 };
  const base = { x: 8, y: top - 30 };
  const bend = { x: base.x + (tip.x - base.x) * 0.15, y: Math.max(tip.y + 24, base.y - 40) };
  const strawD = `M ${base.x} ${base.y + 60} L ${base.x} ${base.y} Q ${bend.x} ${bend.y} ${tip.x} ${tip.y}`;
  const clip = `${id}-cup`;
  return (
    <g transform={`scale(${s})`}>
      <defs>
        <clipPath id={clip}>
          <path d={cup} />
        </clipPath>
      </defs>
      {/* straw (behind the dome) */}
      <path d={strawD} fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
      <path d={strawD} fill="none" stroke={colors.white} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
      <path d={strawD} fill="none" stroke={colors.coral} strokeWidth={13} strokeDasharray="10 14" strokeDashoffset={-frame * 2 * sucking} />
      {sucking > 0 && (
        <path d={strawD} fill="none" stroke={colors.coralLight} strokeWidth={7} strokeLinecap="round" opacity={sucking} />
      )}
      {/* cup */}
      <path d={cup} fill={colors.skyPale} opacity={0.85} />
      <g clipPath={`url(#${clip})`}>
        <rect x={-80} y={fillTop} width={160} height={bot - fillTop + 20} fill={colors.coralLight} />
        <path d={`M -80 ${fillTop} Q -40 ${fillTop + 8 + Math.sin(frame * 0.5) * 3} 0 ${fillTop} T 80 ${fillTop}`} fill={colors.white} opacity={0.5} />
        {/* the straw inside the cup */}
        <rect x={base.x - 6} y={base.y} width={12} height={bot - base.y} fill={colors.white} opacity={0.75} />
        <rect x={-52} y={top + 10} width={14} height={bot - top - 20} fill={colors.white} opacity={0.5} />
      </g>
      <path d={cup} fill="none" {...st} />
      {/* condensation */}
      {[[-30, -40], [28, -10], [-14, 30], [34, 46]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={4} ry={6} fill={colors.white} opacity={0.85} />
      ))}
      {/* sleeve band */}
      <path d={`M ${-wT + 6} ${-30} L ${wT - 6} ${-30} L ${wT - 12} ${10} L ${-wT + 12} ${10} Z`} fill={colors.sun} {...st} strokeWidth={5} />
      <circle cx={0} cy={-10} r={9} fill={colors.coral} stroke={INK} strokeWidth={4} />
      {/* whipped cream dome + cherry */}
      <path d={`M ${-wT - 4} ${top + 2} Q ${-wT - 10} ${top - 26} ${-30} ${top - 24} Q ${-26} ${top - 52} 2 ${top - 46} Q 30 ${top - 60} 40 ${top - 30} Q ${wT + 12} ${top - 26} ${wT + 4} ${top + 2} Z`}
        fill={colors.white} {...st} />
      <circle cx={-18} cy={top - 52} r={13} fill={colors.coralDeep} {...st} strokeWidth={5} />
      <path d={`M -18 ${top - 64} Q -14 ${top - 82} -2 ${top - 88}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <circle cx={-22} cy={top - 56} r={4} fill={colors.white} />
    </g>
  );
};
