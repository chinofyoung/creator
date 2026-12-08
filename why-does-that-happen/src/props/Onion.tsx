import React from "react";
import { colors } from "../theme";

const INK = colors.ink;
// Golden onion: skin in the sunshine family, flesh cream.
const SKIN = colors.sunDeep;
const SKIN_LIGHT = colors.sun;
const FLESH = colors.cream;
const RING = colors.sunLight;

export type OnionFace = "none" | "brave" | "worried" | "happy";

/**
 * Onion glyph as an SVG <g>, bottom centre at (0, 0), ~120 px tall at scale 1.
 * variant: "whole" | "half" (cut face showing rings, facing the viewer)
 */
export const OnionGlyph: React.FC<{ variant?: "whole" | "half"; face?: OnionFace; frame?: number; frost?: number }> = ({
  variant = "whole",
  face = "none",
  frame = 0,
  frost = 0,
}) => {
  const stroke = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const };
  const body = "M 0 -118 C 14 -96 62 -84 62 -44 C 62 -14 36 0 0 0 C -36 0 -62 -14 -62 -44 C -62 -84 -14 -96 0 -118 Z";
  const blink = ((frame % 90) + 90) % 90 < 5;
  return (
    <g>
      {/* roots */}
      <path d="M -10 -2 q -6 10 -14 12 M 0 0 q 0 10 -2 14 M 10 -2 q 6 10 14 11" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      {variant === "whole" ? (
        <>
          <path d={body} fill={SKIN_LIGHT} {...stroke} />
          <path d="M -6 -100 C -40 -80 -44 -40 -26 -8" fill="none" stroke={SKIN} strokeWidth={5} strokeLinecap="round" />
          <path d="M 8 -100 C 36 -80 40 -40 24 -8" fill="none" stroke={SKIN} strokeWidth={5} strokeLinecap="round" />
          <path d="M -40 -70 C -46 -56 -46 -44 -42 -34" fill="none" stroke={colors.sunLight} strokeWidth={7} strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d={body} fill={FLESH} {...stroke} />
          {[0.78, 0.56, 0.34].map((k) => (
            <path key={k} d={`M 0 ${-118 * k - 6} C ${10 * k} ${-96 * k} ${54 * k} ${-84 * k} ${54 * k} ${-44 * k - 2} C ${54 * k} ${-14 * k} ${32 * k} ${-4} 0 ${-4} C ${-32 * k} ${-4} ${-54 * k} ${-14 * k} ${-54 * k} ${-44 * k - 2} C ${-54 * k} ${-84 * k} ${-10 * k} ${-96 * k} 0 ${-118 * k - 6} Z`}
              fill="none" stroke={RING} strokeWidth={5} />
          ))}
          <path d={body} fill="none" stroke={SKIN} strokeWidth={4} transform="scale(0.96) translate(0 -2)" />
        </>
      )}
      {/* sprout */}
      <path d="M 0 -116 q -4 -18 4 -30" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <path d="M 0 -116 q -4 -18 4 -30" fill="none" stroke={colors.leaf} strokeWidth={7} strokeLinecap="round" />
      {face !== "none" && (
        <g>
          {[-20, 20].map((ex) => (
            <g key={ex}>
              {blink ? (
                <path d={`M ${ex - 7} -50 q 7 4 14 0`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
              ) : (
                <>
                  <ellipse cx={ex} cy={-52} rx={7} ry={9} fill={INK} />
                  <circle cx={ex + 2} cy={-55} r={2.6} fill={colors.white} />
                </>
              )}
            </g>
          ))}
          {face === "brave" && (
            <>
              <path d="M -30 -68 L -10 -62 M 30 -68 L 10 -62" stroke={INK} strokeWidth={5} strokeLinecap="round" />
              <path d="M -10 -32 Q 0 -26 10 -32" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
            </>
          )}
          {face === "worried" && (
            <>
              <path d="M -30 -64 L -12 -70 M 30 -64 L 12 -70" stroke={INK} strokeWidth={5} strokeLinecap="round" />
              <ellipse cx={0} cy={-30} rx={6} ry={7} fill={colors.coralDeep} stroke={INK} strokeWidth={3.5} />
            </>
          )}
          {face === "happy" && <path d="M -12 -34 Q 0 -22 12 -34" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />}
          <ellipse cx={-34} cy={-38} rx={8} ry={5} fill={colors.coral} opacity={0.5} />
          <ellipse cx={34} cy={-38} rx={8} ry={5} fill={colors.coral} opacity={0.5} />
        </g>
      )}
      {frost > 0 && (
        <g opacity={frost}>
          <path d="M -50 -84 C -30 -110 30 -110 50 -84" fill="none" stroke={colors.white} strokeWidth={9} strokeLinecap="round" />
          {[[-46, -20], [44, -60], [-10, -96]].map(([x, y], i) => (
            <path key={i} d={`M ${x - 8} ${y} L ${x + 8} ${y} M ${x} ${y - 8} L ${x} ${y + 8} M ${x - 6} ${y - 6} L ${x + 6} ${y + 6} M ${x - 6} ${y + 6} L ${x + 6} ${y - 6}`}
              stroke={colors.skyDeep} strokeWidth={3} strokeLinecap="round" />
          ))}
        </g>
      )}
    </g>
  );
};

/** A small crescent slice of onion (SVG <g>, centred). */
export const OnionSlice: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -20 0 Q 0 -22 20 0 Q 0 -12 -20 0 Z" fill={FLESH} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -12 -4 Q 0 -14 12 -4" fill="none" stroke={RING} strokeWidth={3} />
  </g>
);

/** Positioned onion in composition px (bottom centre at x, y). */
export const Onion: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  variant?: "whole" | "half";
  face?: OnionFace;
  frame?: number;
  frost?: number;
}> = ({ x, y, scale = 1, rotate = 0, ...rest }) => (
  <svg width={200 * scale} height={200 * scale} viewBox="-100 -170 200 200"
    style={{ position: "absolute", left: x - 100 * scale, top: y - 170 * scale, overflow: "visible" }}>
    <g transform={`rotate(${rotate} 0 -55)`}>
      <OnionGlyph {...rest} />
    </g>
  </svg>
);
