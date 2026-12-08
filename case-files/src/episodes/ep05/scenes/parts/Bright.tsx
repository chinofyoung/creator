import React from "react";

/**
 * Full-frame isolated layer (frame coords). The kit marker marks (MarkerArrow, MarkerCircle,
 * MarkerNote) blend with multiply, which sinks RED into the dark slate prints; inside an isolated
 * group they blend against transparency instead, so they composite as plain RED (normal blend).
 */
export const Bright: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", inset: 0, isolation: "isolate", pointerEvents: "none" }}>{children}</div>
);
