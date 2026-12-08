import React from "react";
import { colors } from "../theme";

const INK = colors.ink;

/**
 * Beanbag in two layers so someone can sink into it:
 * <BeanbagBack/> behind the sitter, <BeanbagFront/> in front (covers hips + legs).
 * (x, y) = bottom centre in world px; w = width.
 */
export const BeanbagBack: React.FC<{ x: number; y: number; w?: number; color?: string; shade?: string }> = ({
  x,
  y,
  w = 470,
  color = colors.coral,
  shade = colors.coralDeep,
}) => {
  const h = w;
  const d = `M ${-w * 0.5} ${-h * 0.1} C ${-w * 0.56} ${-h * 0.6} ${-w * 0.3} ${-h * 0.98} ${w * 0.02} ${-h * 0.98}
    C ${w * 0.34} ${-h * 0.98} ${w * 0.5} ${-h * 0.62} ${w * 0.5} ${-h * 0.2} L ${w * 0.5} 0 L ${-w * 0.5} 0 Z`;
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      <ellipse cx={0} cy={0} rx={w * 0.56} ry={26} fill="rgba(13, 42, 68, 0.16)" />
      <path d={d} fill={color} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M ${-w * 0.36} ${-h * 0.5} C ${-w * 0.34} ${-h * 0.78} ${-w * 0.16} ${-h * 0.9} ${w * 0.02} ${-h * 0.9}`} fill="none" stroke={colors.coralLight} strokeWidth={14} strokeLinecap="round" />
      <path d={`M ${w * 0.36} ${-h * 0.35} C ${w * 0.38} ${-h * 0.55} ${w * 0.32} ${-h * 0.72} ${w * 0.2} ${-h * 0.82}`} fill="none" stroke={shade} strokeWidth={8} strokeLinecap="round" opacity={0.6} />
    </svg>
  );
};

export const BeanbagFront: React.FC<{ x: number; y: number; w?: number; color?: string; shade?: string; dip?: number }> = ({
  x,
  y,
  w = 470,
  color = colors.coral,
  shade = colors.coralDeep,
  dip = 40,
}) => {
  const top = -w * 0.62;
  const d = `M ${-w * 0.58} ${-20} C ${-w * 0.62} ${top * 0.7} ${-w * 0.48} ${top} ${-w * 0.3} ${top}
    Q ${0} ${top + dip} ${w * 0.3} ${top} C ${w * 0.5} ${top} ${w * 0.62} ${top * 0.7} ${w * 0.58} ${-20}
    Q ${w * 0.56} ${30} ${w * 0.4} ${34} L ${-w * 0.4} ${34} Q ${-w * 0.56} ${30} ${-w * 0.58} ${-20} Z`;
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      <path d={d} fill={color} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {/* seams + highlight */}
      <path d={`M ${-w * 0.42} ${top * 0.55} Q ${0} ${top * 0.3} ${w * 0.42} ${top * 0.55}`} fill="none" stroke={shade} strokeWidth={6} strokeLinecap="round" opacity={0.55} />
      <path d={`M ${-w * 0.46} ${top * 0.3} C ${-w * 0.48} ${top * 0.6} ${-w * 0.4} ${top * 0.85} ${-w * 0.28} ${top * 0.9}`} fill="none" stroke={colors.coralLight} strokeWidth={12} strokeLinecap="round" />
    </svg>
  );
};
