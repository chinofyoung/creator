import React from "react";
import { ink } from "./palette";

/** Alternating rays radiating from (cx, cy), drawn in SVG. Place inside an <svg>. */
export const Sunburst: React.FC<{
  cx: number;
  cy: number;
  rays?: number;
  color?: string;
  altColor?: string;
  rotateDeg?: number;
  radius?: number;
}> = ({ cx, cy, rays = 24, color = ink.navy, altColor = ink.paper, rotateDeg = 0, radius = 2600 }) => {
  const step = (Math.PI * 2) / rays;
  const rot = (rotateDeg * Math.PI) / 180;
  const paths = [];
  for (let i = 0; i < rays; i++) {
    const a0 = rot + i * step;
    const a1 = a0 + step / 2;
    paths.push(
      <path
        key={i}
        d={`M${cx},${cy} L${cx + Math.cos(a0) * radius},${cy + Math.sin(a0) * radius} L${cx + Math.cos(a1) * radius},${cy + Math.sin(a1) * radius}Z`}
        fill={color}
      />,
    );
  }
  return (
    <g>
      <circle cx={cx} cy={cy} r={radius} fill={altColor} />
      {paths}
    </g>
  );
};
