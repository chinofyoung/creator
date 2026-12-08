import React from "react";
import { colors } from "../theme";

// Irritant gas: pale sunny-green wisps (leaf light + sun light).
const GAS = "rgba(108, 196, 119, 0.55)";
const GAS_EDGE = "rgba(43, 125, 55, 0.7)";

/**
 * Wispy gas cloud drifting from `from` to `to` (composition px) as `progress`
 * goes 0..1. Puffs trail along a wavy path; little "sting" sparks appear at
 * the end when `sting` > 0. Renders as an absolutely positioned full-size SVG.
 */
export const GasCloud: React.FC<{
  from: { x: number; y: number };
  to: { x: number; y: number };
  progress: number;
  frame: number;
  width?: number;
  height?: number;
  sting?: number;
  opacity?: number;
}> = ({ from, to, progress, frame, width = 1080, height = 1920, sting = 0, opacity = 1 }) => {
  const N = 9;
  const puffs = [];
  for (let i = 0; i < N; i++) {
    const t = Math.max(0, Math.min(1, progress * 1.25 - i * 0.03));
    const k = (i / (N - 1)) * 0.9; // spread along the trail
    const along = Math.max(0, t - k * 0.55);
    if (along <= 0) continue;
    const x = from.x + (to.x - from.x) * along + Math.sin(frame * 0.12 + i * 1.3) * 26 * (1 - along * 0.5);
    const y = from.y + (to.y - from.y) * along + Math.cos(frame * 0.1 + i) * 8;
    const r = 26 + i * 3 + Math.sin(frame * 0.2 + i) * 4;
    puffs.push({ x, y, r, o: Math.min(1, along * 4) * (1 - Math.max(0, along - 0.92) * 6) });
  }
  return (
    <svg width={width} height={height} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity }}>
      {puffs.map((p, i) => (
        <g key={i} opacity={Math.max(0, p.o)}>
          <circle cx={p.x} cy={p.y} r={p.r} fill={GAS} stroke={GAS_EDGE} strokeWidth={4} strokeDasharray="10 8" />
          <path d={`M ${p.x - p.r * 0.5} ${p.y} q ${p.r * 0.25} ${-p.r * 0.35} ${p.r * 0.5} 0 t ${p.r * 0.5} 0`} fill="none" stroke={GAS_EDGE} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      ))}
      {sting > 0 &&
        [0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2 + frame * 0.05;
          const r0 = 40 + sting * 30;
          const x = to.x + Math.cos(a) * r0;
          const y = to.y + Math.sin(a) * r0 * 0.7;
          return (
            <path key={i} d={`M ${x} ${y} l ${Math.cos(a) * 22} ${Math.sin(a) * 22}`} stroke={colors.coral} strokeWidth={7} strokeLinecap="round" opacity={sting}
              />
          );
        })}
    </svg>
  );
};
