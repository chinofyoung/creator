import React from "react";
import { colors } from "../theme";
import { PhoneGlyph } from "./Phone";

const INK = colors.ink;

/**
 * Ring light on a tripod with a phone clipped in the middle, seen at 3/4 so the
 * ring faces screen-left (toward whoever is filming themselves). We see the back
 * of the phone. Positioned in world px: (x, y) = ring centre, `floorY` = feet.
 * `recording` 0..1 shows a pulsing red REC light; `glow` 0..1 the light cone.
 */
export const RingLight: React.FC<{
  x: number;
  y: number;
  floorY: number;
  frame?: number;
  recording?: number;
  glow?: number;
  /** Ring faces this way (default "left"). */
  faces?: "left" | "right";
  scale?: number;
  /** Pulse the phone (e.g. when tapped), 0..1. */
  tap?: number;
  /** Draw the soft light cone toward the subject (default true). */
  cone?: boolean;
}> = ({ x, y, floorY, frame = 0, recording = 0, glow = 1, faces = "left", scale = 1, tap = 0, cone = true }) => {
  const rx = 78;
  const ry = 128;
  const poleTop = ry + 10;
  const legTop = (floorY - y) / scale - 90;
  const legBot = (floorY - y) / scale;
  const flip = faces === "right" ? -1 : 1;
  const blink = recording > 0 ? (Math.floor(frame / 12) % 2 === 0 ? 1 : 0.35) * recording : 0;
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      <g transform={`scale(${scale * flip} ${scale})`}>
        {/* light cone toward the subject */}
        {cone && glow > 0 && (
          <path d={`M ${-rx * 0.3} ${-ry * 0.95} L -520 -330 L -520 420 L ${-rx * 0.3} ${ry * 0.95} Z`} fill={colors.sunLight} opacity={0.18 * glow} />
        )}
        {/* tripod */}
        <path d={`M 0 ${poleTop} L 0 ${legTop}`} stroke={INK} strokeWidth={18} strokeLinecap="round" />
        <path d={`M 0 ${poleTop} L 0 ${legTop}`} stroke={colors.inkSoft} strokeWidth={8} strokeLinecap="round" />
        {[-1, 0, 1].map((s) => (
          <g key={s}>
            <path d={`M 0 ${legTop} L ${s * 110} ${legBot - (s === 0 ? 24 : 0)}`} stroke={INK} strokeWidth={16} strokeLinecap="round" />
            <path d={`M 0 ${legTop} L ${s * 110} ${legBot - (s === 0 ? 24 : 0)}`} stroke={colors.inkSoft} strokeWidth={7} strokeLinecap="round" />
          </g>
        ))}
        <rect x={-16} y={legTop - 18} width={32} height={30} rx={8} fill={colors.sky} stroke={INK} strokeWidth={5} />
        {/* ring: outer glow, tube, inner lit face */}
        <ellipse cx={0} cy={0} rx={rx + 34} ry={ry + 34} fill={colors.sunLight} opacity={0.3 * glow} />
        <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth={42} />
        <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="none" stroke={colors.white} strokeWidth={28} />
        <ellipse cx={-4} cy={0} rx={rx - 6} ry={ry - 6} fill="none" stroke={colors.sunLight} strokeWidth={8} opacity={0.9 * glow} />
        {/* back housing edge (3/4 view) */}
        <path d={`M ${rx * 0.2} ${-ry - 14} A ${rx + 14} ${ry + 14} 0 0 1 ${rx * 0.2} ${ry + 14}`} fill="none" stroke={colors.skyLight} strokeWidth={10} />
        {/* phone holder arm + phone */}
        <path d={`M 0 ${ry - 6} L 0 64`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
        <g transform={`scale(${1 + tap * 0.08})`}>
          <rect x={-46} y={-6} width={92} height={18} rx={6} fill={colors.inkSoft} stroke={INK} strokeWidth={4} />
          <g transform="scale(-1 1)">
            <PhoneGlyph w={70} h={128} side="back" caseColor={colors.coral} />
          </g>
        </g>
        {/* REC light on the ring housing */}
        {recording > 0 && (
          <g transform={`translate(${rx * 0.2} ${-ry - 40})`}>
            <circle r={20} fill={colors.coral} opacity={0.35 * blink} />
            <circle r={11} fill={colors.coralDeep} stroke={INK} strokeWidth={4} opacity={0.4 + 0.6 * blink} />
          </g>
        )}
      </g>
    </svg>
  );
};
