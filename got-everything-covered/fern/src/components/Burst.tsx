import React from "react";
import { interpolate } from "remotion";
import { colors, displayFont } from "../theme";

/** Comic onomatopoeia ("CHOP!", "POP!") that pops in and fades. `t` = frames since trigger. */
export const Burst: React.FC<{ text: string; x: number; y: number; t: number; dur?: number; rotate?: number; size?: number; color?: string; star?: boolean }> = ({
  text,
  x,
  y,
  t,
  dur = 16,
  rotate = -8,
  size = 90,
  color = colors.sun,
  star = true,
}) => {
  if (t < 0 || t > dur) return null;
  const s = interpolate(t, [0, 3, 6], [0.3, 1.18, 1], { extrapolateRight: "clamp" });
  const o = interpolate(t, [dur - 4, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const R = size * 1.2;
  const pts = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    const r = i % 2 ? R * 0.72 : R;
    return `${Math.cos(a) * r * 1.35},${Math.sin(a) * r}`;
  }).join(" ");
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${s})`, opacity: o }}>
      {star && (
        <svg width={R * 3} height={R * 2.2} viewBox={`${-R * 1.5} ${-R * 1.1} ${R * 3} ${R * 2.2}`} style={{ position: "absolute", left: -R * 1.5, top: -R * 1.1 }}>
          <polygon points={pts} fill={colors.white} stroke={colors.ink} strokeWidth={7} strokeLinejoin="round" />
        </svg>
      )}
      <div style={{ position: "relative", transform: "translate(-50%, -50%)", left: 0, top: 0, whiteSpace: "nowrap", fontFamily: displayFont, fontWeight: 800, fontSize: size, color, WebkitTextStroke: `${size * 0.14}px ${colors.ink}`, paintOrder: "stroke fill", lineHeight: 1 }}>
        {text}
      </div>
    </div>
  );
};

/** Big red "wrong answer" X stamp. */
export const WrongX: React.FC<{ x: number; y: number; t: number; size?: number; dur?: number }> = ({ x, y, t, size = 260, dur = 26 }) => {
  if (t < 0 || t > dur) return null;
  const s = interpolate(t, [0, 4, 8], [1.8, 0.92, 1], { extrapolateRight: "clamp" });
  const o = interpolate(t, [dur - 5, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const h = size / 2;
  return (
    <svg width={size} height={size} viewBox={`${-h} ${-h} ${size} ${size}`}
      style={{ position: "absolute", left: x - h, top: y - h, transform: `scale(${s}) rotate(${(1 - s) * 20}deg)`, opacity: o, overflow: "visible" }}>
      {[45, -45].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <rect x={-h * 0.95} y={-h * 0.2} width={h * 1.9} height={h * 0.4} rx={h * 0.2} fill={colors.coralDeep} stroke={colors.ink} strokeWidth={12} />
        </g>
      ))}
      {[45, -45].map((a) => (
        <g key={`f${a}`} transform={`rotate(${a})`}>
          <rect x={-h * 0.95 + 6} y={-h * 0.2 + 6} width={h * 1.9 - 12} height={h * 0.4 - 12} rx={h * 0.14} fill={colors.coral} />
        </g>
      ))}
    </svg>
  );
};
