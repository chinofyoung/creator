import React from "react";
import { AbsoluteFill } from "remotion";
import { SAFE, W, H } from "./inks";

/** Review overlay: the safe-area lines (top 154, bottom 1498, right 950, left 130). Never in a final render. */
export const SafeAreaGuide: React.FC<{ show?: boolean }> = ({ show = true }) => {
  if (!show) return null;
  const line = "rgba(0,229,255,0.85)";
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <g stroke={line} strokeWidth={2} strokeDasharray="14 10">
          <line x1={0} y1={SAFE.top} x2={W} y2={SAFE.top} />
          <line x1={0} y1={SAFE.bottom} x2={W} y2={SAFE.bottom} />
          <line x1={SAFE.right} y1={0} x2={SAFE.right} y2={H} />
          <line x1={SAFE.left} y1={0} x2={SAFE.left} y2={H} opacity={0.4} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
