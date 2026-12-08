import React from "react";

/**
 * Shared desk props and print geometry for every episode (Ep02 on; Ep01 keeps its own copies in
 * src/episodes/ep01/scenes/parts/DeskBase.tsx, which these mirror exactly).
 */

/** Fountain pen lying on the desk (no type). */
export const FountainPen: React.FC<{ x?: number; y?: number; rot?: number }> = ({ x = -60, y = 1730, rot = -14 }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: 560,
      height: 34,
      borderRadius: 17,
      transform: `rotate(${rot}deg)`,
      background: "linear-gradient(180deg, #3a3f46 0%, #0c0d0f 55%, #000 100%)",
      boxShadow: "0 18px 22px rgba(0,0,0,0.7)",
    }}
  >
    <div style={{ position: "absolute", right: 120, top: 0, width: 16, height: 34, background: "linear-gradient(180deg,#d9c79c,#7d6a44)" }} />
    <div
      style={{
        position: "absolute",
        right: -70,
        top: 7,
        width: 80,
        height: 20,
        clipPath: "polygon(0 0, 100% 50%, 0 100%)",
        background: "linear-gradient(180deg,#d9c79c,#6d5a36)",
      }}
    />
  </div>
);

/** Rotate point p about centre c by deg (CSS rotate direction: clockwise for positive deg on screen). */
export const rotPt = (p: [number, number], c: [number, number], deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  const dx = p[0] - c[0];
  const dy = p[1] - c[1];
  return [c[0] + dx * Math.cos(a) - dy * Math.sin(a), c[1] + dx * Math.sin(a) + dy * Math.cos(a)];
};

/**
 * Frame-coord point at fraction (fx, fy) of a Print's image area, for a print at rest.
 * Mirrors Print's geometry: image area = (x+b, y+b, w-2b, h-b-bottomMargin), rotated `rot` about the print centre.
 */
export const printPoint = (
  pr: { x: number; y: number; w: number; h: number; rot?: number; border?: number; bottom?: number },
  fx: number,
  fy: number,
): [number, number] => {
  const b = pr.border ?? 26;
  const bb = pr.bottom ?? b;
  const px = pr.x + b + fx * (pr.w - 2 * b);
  const py = pr.y + b + fy * (pr.h - b - bb);
  return rotPt([px, py], [pr.x + pr.w / 2, pr.y + pr.h / 2], pr.rot ?? 0);
};
