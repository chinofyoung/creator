import React from "react";
import { colors } from "../theme";

const INK = colors.ink;

/** Tiny heater shield (SVG <g>), centred at (0, 0), ~60 px tall at scale 1. */
export const ShieldGlyph: React.FC<{ glint?: number }> = ({ glint = 0 }) => (
  <g>
    <path d="M 0 -32 Q 16 -24 28 -26 Q 30 10 0 32 Q -30 10 -28 -26 Q -16 -24 0 -32 Z" fill={colors.sky} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 0 -22 Q 10 -17 19 -18 Q 20 6 0 22 Q -20 6 -19 -18 Q -10 -17 0 -22 Z" fill={colors.skyDeep} />
    <path d="M 0 -12 L 4 -3 L 13 -3 L 6 3 L 9 12 L 0 7 L -9 12 L -6 3 L -13 -3 L -4 -3 Z" fill={colors.sun} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
    {glint > 0 && (
      <path d="M -18 -16 L -10 -22" stroke={colors.white} strokeWidth={5} strokeLinecap="round" opacity={glint} />
    )}
  </g>
);
