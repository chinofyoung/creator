import React from "react";
import { AbsoluteFill } from "remotion";
import { ink } from "./palette";

const W = 1080;
const H = 1920;

/** Full-frame cream sheet with grain and an inset off-black frame. */
export const Paper: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ backgroundColor: ink.paper }}>
    {children}
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}
    >
      <defs>
        <filter id="paper-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={4} result="n" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0 0.1  0 0 0 -1.6 1.0"
          />
        </filter>
      </defs>
      <rect width={W} height={H} filter="url(#paper-grain)" opacity={0.28} />
      <rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke={ink.paper} strokeWidth={28} />
      <rect x={28} y={28} width={W - 56} height={H - 56} fill="none" stroke={ink.outline} strokeWidth={5} />
    </svg>
  </AbsoluteFill>
);
