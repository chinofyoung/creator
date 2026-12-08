import React from "react";
import { Character } from "../characters/Character";
import { Fern } from "../characters/Fern";
import { colors, displayFont, fadeInk } from "../theme";

// Shared building blocks for the channel art (banner, cover, profile).

const INK = colors.ink;

/** Sky gradient with soft sun and clouds. Cloud list in composition px. */
export const Sky: React.FC<{
  width: number;
  height: number;
  sun?: { x: number; y: number; r: number };
  clouds?: [number, number, number][]; // x, y, scale
}> = ({ width, height, sun, clouds = [] }) => (
  <svg width={width} height={height} style={{ position: "absolute", left: 0, top: 0 }}>
    <defs>
      <linearGradient id="brandSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={colors.sky} />
        <stop offset="1" stopColor={colors.skyLight} />
      </linearGradient>
    </defs>
    <rect width={width} height={height} fill="url(#brandSky)" />
    {sun && (
      <g>
        <circle cx={sun.x} cy={sun.y} r={sun.r * 1.35} fill={colors.white} opacity={0.3} />
        <circle cx={sun.x} cy={sun.y} r={sun.r} fill={colors.sunLight} />
      </g>
    )}
    {clouds.map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill={colors.white} opacity={0.75}>
        <circle cx={0} cy={0} r={46} />
        <circle cx={50} cy={-18} r={58} />
        <circle cx={108} cy={2} r={42} />
        <rect x={0} y={0} width={110} height={44} />
      </g>
    ))}
  </svg>
);

/** Kitchen counter: yellow worktop slab + cabinet front, full width from `top` down. */
export const Counter: React.FC<{ width: number; height: number; top: number; k?: number }> = ({ width, height, top, k = 1 }) => {
  const slab = 40 * k;
  const doorW = 300 * k;
  const doors = Math.ceil(width / doorW) + 1;
  const off = (width / 2) % doorW; // keep doors symmetric about the centre
  return (
    <svg width={width} height={height} style={{ position: "absolute", left: 0, top: 0 }}>
      {/* cabinet front */}
      <rect x={-10} y={top + slab} width={width + 20} height={height - top} fill={colors.sunDeep} stroke={INK} strokeWidth={8 * k} />
      {Array.from({ length: doors }).map((_, i) => {
        const x = off - doorW + i * doorW;
        return (
          <g key={i}>
            <rect x={x + 18 * k} y={top + slab + 26 * k} width={doorW - 36 * k} height={height} rx={14 * k} fill={colors.sun} stroke={INK} strokeWidth={6 * k} opacity={0.9} />
            <rect x={x + doorW / 2 - 40 * k} y={top + slab + 52 * k} width={80 * k} height={16 * k} rx={8 * k} fill={colors.coral} stroke={INK} strokeWidth={5 * k} />
          </g>
        );
      })}
      {/* toe kick */}
      <rect x={-10} y={height - 56 * k} width={width + 20} height={70 * k} fill={colors.inkSoft} stroke={INK} strokeWidth={8 * k} />
      {/* shadow under the slab */}
      <rect x={0} y={top + slab} width={width} height={14 * k} fill={fadeInk(0.18)} />
      {/* worktop slab */}
      <rect x={-10} y={top} width={width + 20} height={slab} fill={colors.cream} stroke={INK} strokeWidth={8 * k} />
      <rect x={0} y={top + 8 * k} width={width} height={6 * k} fill={colors.white} />
    </svg>
  );
};

/** "Why Does / That Happen?" lockup, same style as CastVertical. (cx, top) = centre-top. */
export const TitleLockup: React.FC<{ cx: number; top: number; scale?: number; align?: "center" | "left" }> = ({
  cx,
  top,
  scale = 1,
}) => (
  <div
    style={{
      position: "absolute",
      left: cx - 1000,
      width: 2000,
      top,
      textAlign: "center",
      lineHeight: 0.95,
      fontFamily: displayFont,
      fontWeight: 800,
      filter: `drop-shadow(0 ${8 * scale}px 0 ${fadeInk(0.28)})`,
    }}
  >
    <div style={{ fontSize: 84 * scale, color: colors.white, WebkitTextStroke: `${10 * scale}px ${INK}`, paintOrder: "stroke fill" }}>Why Does</div>
    <div style={{ fontSize: 112 * scale, color: colors.sun, WebkitTextStroke: `${12 * scale}px ${INK}`, paintOrder: "stroke fill" }}>That Happen?</div>
  </div>
);

export const Tagline: React.FC<{ cx: number; top: number; scale?: number }> = ({ cx, top, scale = 1 }) => (
  <div style={{ position: "absolute", left: cx - 1000, width: 2000, top, display: "flex", justifyContent: "center" }}>
    <div
      style={{
        fontFamily: displayFont,
        fontWeight: 700,
        fontSize: 34 * scale,
        lineHeight: 1,
        color: INK,
        background: colors.white,
        border: `${5 * scale}px solid ${INK}`,
        borderRadius: 999,
        padding: `${12 * scale}px ${28 * scale}px ${8 * scale}px`,
        boxShadow: `0 ${6 * scale}px 0 ${fadeInk(0.22)}`,
        whiteSpace: "nowrap",
      }}
    >
      Everyday science, explained <span style={{ color: colors.coralDeep }}>(eventually)</span>.
    </div>
  </div>
);

/** A big "?" speech-bubble badge, centred on (x, y). */
export const QuestionBadge: React.FC<{ x: number; y: number; r: number; rotate?: number }> = ({ x, y, r, rotate = 0 }) => (
  <svg width={r * 3} height={r * 3} style={{ position: "absolute", left: x - r * 1.5, top: y - r * 1.5, overflow: "visible" }} viewBox="-150 -150 300 300">
    <g transform={`rotate(${rotate})`}>
      <path d="M -40 82 L -62 128 L 2 92 Z" fill={colors.white} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <circle cx={0} cy={0} r={100} fill={colors.white} stroke={INK} strokeWidth={10} />
      <path d="M -40 82 L -62 128 L 2 92" fill={colors.white} stroke="none" />
      <path d="M -36 80 L -58 120" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d="M -58 120 L 4 90" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <text x={0} y={52} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={170} fill={colors.coral} stroke={INK} strokeWidth={14} strokeLinejoin="round" paintOrder="stroke fill">
        ?
      </text>
    </g>
  </svg>
);

/**
 * The cast behind a counter: Jess (left, pointing up), Fern on the worktop
 * (centre), Max (right, smug). `cx` = Fern's centre, `counterTop` = worktop y,
 * `k` = overall scale (1 = banner size). Renders kids, then the counter, then Fern.
 */
export const CastBehindCounter: React.FC<{
  width: number;
  height: number;
  cx: number;
  counterTop: number;
  k: number;
  spread?: number;
}> = ({ width, height, cx, counterTop, k, spread = 262 }) => (
  <>
    <Character
      id="jess"
      pose="point"
      expression="amazed"
      facing="left"
      x={cx - spread * k}
      y={counterTop + 150 * k}
      scale={0.98 * k}
      armOverrides={{ front: { shoulder: 140, elbow: 4, hand: "point" } }}
      shadow={false}
    />
    <Character
      id="max"
      pose="hold"
      expression="smug"
      facing="left"
      x={cx + spread * k}
      y={counterTop + 210 * k}
      scale={0.98 * k}
      armOverrides={{
        front: { shoulder: 4, elbow: -112, fore: 0.75, hand: "mitt" },
        back: { shoulder: 8, elbow: -100, fore: 0.7, hand: "mitt" },
      }}
      shadow={false}
    />
    <Counter width={width} height={height} top={counterTop} k={k} />
    <Fern x={cx} y={counterTop + 4 * k} scale={0.8 * k} expression="sleepy" pose="idle" autoYawn={false} />
  </>
);
