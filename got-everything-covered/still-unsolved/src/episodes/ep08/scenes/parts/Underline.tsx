import React from "react";
import { clamp01, RED } from "../../../../kit";

/**
 * Hand-drawn red marker underline from (x, y) across `w` px (parent coords), with a slight wobble
 * and an upward flick at the end. progress 0..1 draws it left to right.
 */
export const MarkerUnderline: React.FC<{ x: number; y: number; w: number; progress?: number; strokeWidth?: number }> = ({
  x,
  y,
  w,
  progress = 1,
  strokeWidth = 7,
}) => {
  if (progress <= 0) return null;
  const d = `M4,14 C${w * 0.25},${9} ${w * 0.5},${18} ${w * 0.75},${12} S${w - 10},${10} ${w},${4}`;
  return (
    <svg
      width={w + 8}
      height={28}
      style={{ position: "absolute", left: x - 4, top: y - 14, overflow: "visible", mixBlendMode: "multiply", pointerEvents: "none" }}
    >
      <path
        d={d}
        pathLength={1}
        fill="none"
        stroke={RED}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={`${clamp01(progress)} 2`}
        opacity={0.92}
      />
    </svg>
  );
};
