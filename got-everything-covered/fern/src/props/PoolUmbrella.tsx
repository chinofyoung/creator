import React from "react";
import { colors } from "../theme";

const INK = colors.ink;

/**
 * Striped beach/patio umbrella (side view). (x, y) = foot of the pole on the
 * ground; `h` = pole height to the canopy; canopy `w` wide. `sway` adds a
 * gentle flutter to the scalloped edge.
 */
export const Umbrella: React.FC<{ x: number; y: number; h?: number; w?: number; tilt?: number; frame?: number; a?: string; b?: string }> = ({
  x, y, h = 640, w = 560, tilt = -6, frame = 0, a = colors.coral, b = colors.white,
}) => {
  const top = -h;
  const hw = w / 2;
  const dome = w * 0.28;
  const n = 8;
  const flutter = Math.sin(frame * 0.15) * 3;
  const edge = (i: number) => -hw + (i / n) * w;
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      {/* base */}
      <ellipse cx={0} cy={-6} rx={58} ry={16} fill={colors.inkSoft} stroke={INK} strokeWidth={6} />
      <g transform={`rotate(${tilt} 0 0)`}>
        <rect x={-8} y={top} width={16} height={h} rx={6} fill={colors.white} stroke={INK} strokeWidth={6} />
        <g transform={`translate(0 ${top})`}>
          {/* canopy panels */}
          {Array.from({ length: n }).map((_, i) => {
            const x0 = edge(i);
            const x1 = edge(i + 1);
            const mid = (x0 + x1) / 2;
            return (
              <path key={i}
                d={`M 0 ${-dome} Q ${(x0 * 0.55)} ${-dome * 0.92} ${x0} 0 Q ${mid} ${34 + flutter * (i % 2 ? 1 : -1)} ${x1} 0 Q ${x1 * 0.55} ${-dome * 0.92} 0 ${-dome} Z`}
                fill={i % 2 ? b : a} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            );
          })}
          <circle cx={0} cy={-dome - 8} r={14} fill={colors.sun} stroke={INK} strokeWidth={6} />
          {/* underside shadow hint */}
          <path d={`M ${-hw + 10} 4 Q 0 ${30} ${hw - 10} 4`} fill="none" stroke={INK} strokeWidth={4} opacity={0.25} />
        </g>
      </g>
    </svg>
  );
};

/** Small round poolside table (side view). (x, y) = foot on the ground; top surface at y - h. */
export const SideTable: React.FC<{ x: number; y: number; h?: number; w?: number }> = ({ x, y, h = 190, w = 250 }) => (
  <svg width={1} height={1} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
    <ellipse cx={0} cy={0} rx={w * 0.32} ry={12} fill={colors.inkSoft} opacity={0.25} />
    <path d={`M -10 ${-h + 10} L -14 -8 L 14 -8 L 10 ${-h + 10} Z`} fill={colors.white} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <ellipse cx={0} cy={-6} rx={w * 0.24} ry={10} fill={colors.white} stroke={INK} strokeWidth={6} />
    <rect x={-w / 2} y={-h - 4} width={w} height={22} rx={11} fill={colors.sun} stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={-h - 4} rx={w / 2} ry={14} fill={colors.sunLight} stroke={INK} strokeWidth={6} />
  </svg>
);
