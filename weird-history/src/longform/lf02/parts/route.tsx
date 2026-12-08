import React from "react";
import { ink } from "../../../kit/palette";

/** Route helpers (copied from LF01 parts/AtlanticMap.tsx, not shared, per the plan). */

/** A dotted route along points (world coords), drawn up to `progress` 0..1 of its length (by segment count). */
export const DottedRoute: React.FC<{ pts: [number, number][]; progress: number; color?: string; width?: number }> = ({
  pts,
  progress,
  color = ink.mustard,
  width = 10,
}) => {
  const n = 120;
  const segLen = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = segLen.reduce((a, b) => a + b, 0);
  const dots: [number, number][] = [];
  for (let k = 0; k <= n * progress; k++) {
    let d = (k / n) * total;
    let i = 0;
    while (i < segLen.length - 1 && d > segLen[i]) d -= segLen[i++];
    const u = Math.min(1, d / segLen[i]);
    dots.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]);
  }
  return (
    <g>
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={width / 2} fill={color} stroke={ink.outline} strokeWidth={2.5} />
      ))}
    </g>
  );
};

/** Smooth point along a polyline at progress p (0..1), plus heading in degrees. */
export const alongRoute = (pts: [number, number][], p: number): { x: number; y: number; deg: number } => {
  const segLen = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  const total = segLen.reduce((a, b) => a + b, 0);
  let d = Math.max(0, Math.min(1, p)) * total;
  let i = 0;
  while (i < segLen.length - 1 && d > segLen[i]) d -= segLen[i++];
  const u = Math.min(1, d / segLen[i]);
  const [ax, ay] = pts[i];
  const [bx, by] = pts[i + 1];
  return { x: ax + (bx - ax) * u, y: ay + (by - ay) * u, deg: (Math.atan2(by - ay, bx - ax) * 180) / Math.PI };
};
