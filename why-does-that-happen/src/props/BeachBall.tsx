import React from "react";
import { colors } from "../theme";

const INK = colors.ink;

/** Striped beach ball (centre at 0,0, radius r). `spin` deg, `wet` adds a shine + drips, `squash` 0..1. */
export const BeachBallGlyph: React.FC<{ r?: number; spin?: number; wet?: boolean; squash?: number; frame?: number }> = ({ r = 60, spin = 0, wet = false, squash = 0, frame = 0 }) => {
  const gores = [colors.coral, colors.white, colors.sun, colors.white, colors.sky, colors.white];
  const sx = 1 + squash * 0.25;
  const sy = 1 - squash * 0.25;
  return (
    <g transform={`scale(${sx} ${sy})`}>
      <g transform={`rotate(${spin})`}>
        {gores.map((c, i) => {
          const a0 = (i / 6) * Math.PI * 2;
          const a1 = ((i + 1) / 6) * Math.PI * 2;
          return (
            <path key={i} d={`M 0 0 L ${Math.cos(a0) * r} ${Math.sin(a0) * r} A ${r} ${r} 0 0 1 ${Math.cos(a1) * r} ${Math.sin(a1) * r} Z`} fill={c} />
          );
        })}
        <circle r={r * 0.2} fill={colors.white} stroke={INK} strokeWidth={4} />
      </g>
      <circle r={r} fill="none" stroke={INK} strokeWidth={6} />
      <path d={`M ${-r * 0.55} ${-r * 0.35} Q ${-r * 0.4} ${-r * 0.65} ${-r * 0.05} ${-r * 0.72}`} fill="none" stroke={colors.white} strokeWidth={r * 0.12} strokeLinecap="round" opacity={0.9} />
      {wet && (
        <g>
          <circle cx={r * 0.35} cy={-r * 0.2} r={r * 0.07} fill={colors.white} />
          <circle cx={-r * 0.2} cy={r * 0.4} r={r * 0.05} fill={colors.white} />
          {[0, 1, 2].map((i) => {
            const t = (((frame + i * 9) % 22) + 22) % 22 / 22;
            const x = (i - 1) * r * 0.5;
            return <path key={i} transform={`translate(${x} ${r * 0.9 + t * t * 70})`} opacity={1 - t}
              d="M 0 -10 Q 6 -2 6 2 A 6 6 0 1 1 -6 2 Q -6 -2 0 -10 Z" fill={colors.skyLight} stroke={INK} strokeWidth={3} />;
          })}
        </g>
      )}
    </g>
  );
};
