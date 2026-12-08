import React from "react";
import { RED, seg } from "../../../../kit";

/**
 * A hand-drawn red marker cross centred on (x, y), in the parent's coords. progress 0..1 draws the
 * upright stroke, then the crossbar.
 */
export const MarkerCross: React.FC<{ x: number; y: number; size?: number; rot?: number; progress?: number }> = ({
  x,
  y,
  size = 120,
  rot = -6,
  progress = 1,
}) => {
  if (progress <= 0) return null;
  const h = size / 2;
  const strokes = [
    { d: `M${-h * 0.04},${-h} Q${h * 0.06},0 ${h * 0.02},${h}`, p: seg(progress, 0, 0.5) },
    { d: `M${-h * 0.78},${-h * 0.24} Q0,${-h * 0.32} ${h * 0.8},${-h * 0.2}`, p: seg(progress, 0.5, 1) },
  ];
  return (
    <svg
      width={size * 1.4}
      height={size * 1.4}
      viewBox={`${-size * 0.7} ${-size * 0.7} ${size * 1.4} ${size * 1.4}`}
      style={{ position: "absolute", left: x - size * 0.7, top: y - size * 0.7, transform: `rotate(${rot}deg)`, overflow: "visible", mixBlendMode: "multiply" }}
    >
      {strokes.map((st, i) =>
        st.p > 0 ? (
          <path key={i} d={st.d} pathLength={1} fill="none" stroke={RED} strokeWidth={size * 0.1} strokeLinecap="round" strokeDasharray={`${st.p} 2`} opacity={0.92} />
        ) : null,
      )}
    </svg>
  );
};
