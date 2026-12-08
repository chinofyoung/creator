import React from "react";
import { colors } from "../theme";

const INK = colors.ink;

/** Seat height of the lounger (px above the ground at s = 1). */
export const LOUNGER_SEAT_H = 150;

/**
 * Pool lounge chair (side view). (x, y) = ground point under the seat centre.
 * `back` = which side the reclined backrest is on. `layer="back"` draws the
 * frame, backrest and cushion (behind a sitter); `layer="front"` draws only the
 * near legs (in front of a sitter's dangling legs).
 */
export const LoungeChair: React.FC<{ x: number; y: number; s?: number; back?: "left" | "right"; layer?: "back" | "front" | "all" }> = ({
  x, y, s = 1, back = "right", layer = "all",
}) => {
  const dir = back === "right" ? 1 : -1;
  const H = LOUNGER_SEAT_H;
  const L = 300; // seat length from centre to each end
  const showBack = layer !== "front";
  const showFront = layer !== "back";
  const leg = (lx: number) => (
    <g key={lx}>
      <path d={`M ${lx} ${-H + 10} L ${lx + 6 * Math.sign(lx || 1)} -4`} stroke={INK} strokeWidth={16} strokeLinecap="round" />
      <path d={`M ${lx} ${-H + 10} L ${lx + 6 * Math.sign(lx || 1)} -4`} stroke={colors.white} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      <g transform={`scale(${s * dir} ${s})`}>
        {showBack && (
          <g>
            <ellipse cx={0} cy={0} rx={L + 20} ry={14} fill={colors.inkSoft} opacity={0.2} />
            {/* far legs */}
            {[-L + 30, L - 30].map((lx) => (
              <path key={lx} d={`M ${lx - 14} ${-H + 10} L ${lx - 12} -8`} stroke={INK} strokeWidth={12} strokeLinecap="round" opacity={0.7} />
            ))}
            {/* backrest frame + cushion (reclined toward +x) */}
            <path d={`M ${L - 70} ${-H} L ${L + 30} ${-H - 330}`} stroke={INK} strokeWidth={18} strokeLinecap="round" />
            <path d={`M ${L - 70} ${-H} L ${L + 30} ${-H - 330}`} stroke={colors.white} strokeWidth={8} strokeLinecap="round" />
            <path d={`M ${L - 110} ${-H - 8} L ${L - 6} ${-H - 352} Q ${L + 16} ${-H - 366} ${L + 38} ${-H - 346} L ${L - 36} ${-H - 8} Z`}
              fill={colors.sky} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            {[0.2, 0.4, 0.6, 0.8].map((k) => (
              <path key={k} d={`M ${L - 110 + 104 * k} ${-H - 8 - 344 * k} L ${L - 36 + 74 * k} ${-H - 8 - 338 * k}`} stroke={colors.white} strokeWidth={9} />
            ))}
            {/* seat cushion */}
            <rect x={-L} y={-H - 26} width={2 * L - 60} height={30} rx={14} fill={colors.sky} stroke={INK} strokeWidth={6} />
            {Array.from({ length: 8 }).map((_, i) => (
              <path key={i} d={`M ${-L + 30 + i * 64} ${-H - 22} L ${-L + 30 + i * 64} ${-H}`} stroke={colors.white} strokeWidth={10} />
            ))}
            <rect x={-L} y={-H - 26} width={2 * L - 60} height={30} rx={14} fill="none" stroke={INK} strokeWidth={6} />
            {/* frame rail */}
            <rect x={-L - 6} y={-H + 2} width={2 * L} height={14} rx={7} fill={colors.white} stroke={INK} strokeWidth={5} />
          </g>
        )}
        {showFront && [-L + 20, L - 40].map(leg)}
      </g>
    </svg>
  );
};
