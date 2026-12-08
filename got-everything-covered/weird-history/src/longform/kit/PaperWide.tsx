import React from "react";
import { AbsoluteFill } from "remotion";
import { ink } from "../../kit/palette";
import { LH, LW } from "./frame";

/**
 * Widescreen twin of kit/Paper (which is hard-sized to 1080x1920): cream sheet, grain,
 * paper margin and an inset off-black frame line. Children render beneath the grain.
 */
export const PaperWide: React.FC<{ children?: React.ReactNode; color?: string; grain?: number }> = ({
  children,
  color = ink.paper,
  grain = 0.28,
}) => (
  <AbsoluteFill style={{ backgroundColor: color }}>
    {children}
    <svg width={LW} height={LH} viewBox={`0 0 ${LW} ${LH}`} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
      <defs>
        <filter id="paper-grain-wide" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={4} result="n" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0 0.1  0 0 0 -1.6 1.0" />
        </filter>
      </defs>
      <rect width={LW} height={LH} filter="url(#paper-grain-wide)" opacity={grain} />
      <rect x={14} y={14} width={LW - 28} height={LH - 28} fill="none" stroke={ink.paper} strokeWidth={28} />
      <rect x={28} y={28} width={LW - 56} height={LH - 56} fill="none" stroke={ink.outline} strokeWidth={5} />
    </svg>
  </AbsoluteFill>
);
