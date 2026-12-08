import React from "react";

/**
 * In-scene face / prop overrides for Onoda, without touching the kit. The kit draws face lines and the "read"
 * orders card as plain <path>/<circle> elements with fixed geometry, so a scoped stylesheet can restyle them:
 * Chrome supports the CSS `d: path(...)` property on SVG paths. Every rule is scoped to its wrapper class, so
 * nothing outside the wrapped figure is affected.
 *
 * - "wary": the kit's "stern" face with the brows eased almost level (no scowl); the flat mouth is kept.
 * - "calm": as "wary", plus the stern mouth softened to a faint, closed curve.
 * - "present": "calm", and the "read" pose's orders card (sheet, text lines, seal) hidden, so the two
 *   forward hands are free to hold a sword drawn by the scene.
 *
 * Geometry it matches (kit MedFace "stern", head-local): brows "M-20,-12 L-5,-7 M5,-7 L20,-12", mouth
 * "M-7,22 L7,22". Kit Onoda "read" prop: sheet "M-26,-34 L26,-34 L26,34 L-26,34Z", lines
 * "M-16,-18 L16,-18 M-16,-4 L12,-4 M-16,10 L16,10", seal circle (14, 22) r 7. If the kit geometry changes,
 * the override silently stops applying (the kit face shows instead), it never breaks the render.
 */
export type CalmMode = "wary" | "calm" | "present";

const BROWS = 'path[d="M-20,-12 L-5,-7 M5,-7 L20,-12"]{d:path("M-20,-11 L-5,-10 M5,-10 L20,-11")}';
const MOUTH = 'path[d="M-7,22 L7,22"]{d:path("M-6,22 Q0,23.2 6,22")}';
const CARD =
  'path[d="M-26,-34 L26,-34 L26,34 L-26,34Z"],path[d="M-16,-18 L16,-18 M-16,-4 L12,-4 M-16,10 L16,10"],circle[cx="14"][cy="22"][r="7"]{display:none}';

export const Calm: React.FC<{ mode: CalmMode; children: React.ReactNode }> = ({ mode, children }) => {
  const cls = `ep09-calm-${mode}`;
  const rules = [BROWS, ...(mode === "wary" ? [] : [MOUTH]), ...(mode === "present" ? [CARD] : [])];
  const css = rules.map((r) => `.${cls} ${r.replace(/,(?=(path|circle)\[)/g, `,.${cls} `)}`).join("\n");
  return (
    <g className={cls}>
      <style>{css}</style>
      {children}
    </g>
  );
};
