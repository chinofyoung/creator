import React from "react";
import { AbsoluteFill } from "remotion";
import { Piece } from "../../kit/Piece";
import { pivotOffset, stageScaleOf, WorldPiece } from "../../kit/WorldPiece";
import { clamp01, dropY, ramp } from "../anim";

// Shared bits for the Ep01 scenes.

export const W = 1920;
export const H = 1080;

/** A full-stage layer (inside or outside the Camera). */
export const Layer: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode }> = ({ style, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, ...style }}>{children}</div>
);

/** The frame's warm-dark vignette, screen-fixed (draw outside the Camera, under the UI). */
export const Vignette: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <WorldPiece name="light/vignette" opacity={opacity} />
  </AbsoluteFill>
);

/**
 * Soft CSS bloom of light (God is only ever light). A radial gradient with many stops plus a blur, so it has no
 * banding rings and no hard core: it reads as light, never as an object or a face.
 */
export const Bloom: React.FC<{
  x: number;
  y: number;
  r: number;
  opacity?: number;
  /** inner / outer colour, as "r,g,b" */
  inner?: string;
  outer?: string;
  blend?: React.CSSProperties["mixBlendMode"];
  squashY?: number;
}> = ({ x, y, r, opacity = 1, inner = "255,247,224", outer = "255,214,150", blend = "screen", squashY = 1 }) => {
  if (r <= 0 || opacity <= 0) return null;
  // smooth falloff: alpha = (1 - d)^2.2, sampled at 12 stops
  const stops: string[] = [];
  for (let i = 0; i <= 12; i++) {
    const d = i / 12;
    const a = Math.pow(1 - d, 2.2);
    const col = d < 0.25 ? inner : outer;
    stops.push(`rgba(${col},${a.toFixed(3)}) ${(d * 100).toFixed(1)}%`);
  }
  return (
    <div
      style={{
        position: "absolute",
        left: x - r,
        top: y - r * squashY,
        width: 2 * r,
        height: 2 * r * squashY,
        borderRadius: "50%",
        background: `radial-gradient(closest-side, ${stops.join(", ")})`,
        opacity,
        mixBlendMode: blend,
        filter: "blur(6px)",
        pointerEvents: "none",
      }}
    />
  );
};

/**
 * The paper day number ("Day 1".."Day 7"), screen-fixed and title-safe at (370, 205), ~445 x 224 px.
 * `windows` = [[in, out], ...] in the caller's frames: it drops in (spring, lands ~12 frames after `in`)
 * and lifts away up over 18 frames from `out`.
 */
export const DAYCARD_POS: [number, number] = [370, 205];
export const DayCard: React.FC<{ n: number; f: number; windows: [number, number][]; scale?: number }> = ({
  n,
  f,
  windows,
  scale = 0.85,
}) => {
  const w = windows.find(([a, b]) => f >= a && f < b + 20);
  if (!w) return null;
  const [a, b] = w;
  const y = DAYCARD_POS[1] + dropY(f, a, -480) - ramp(f, b, b + 18) * 480;
  const rot = -4 + (1 - clamp01((f - a) / 24)) * 6;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <WorldPiece name={`ui/day-${n}`} x={DAYCARD_POS[0]} y={y} scale={scale} rotate={rot} />
    </AbsoluteFill>
  );
};

/**
 * "There was evening and there was morning": e (0..1) dims the page to a soft lavender dusk; m (0..1) is the
 * warm morning glow after it. No stars or moon before Day 4. Draw over the scene, under the vignette.
 */
export const EveningMorning: React.FC<{ e: number; m: number }> = ({ e, m }) => (
  <>
    {e > 0 ? (
      <AbsoluteFill style={{ background: "#5A4C8E", mixBlendMode: "multiply", opacity: 0.55 * e, pointerEvents: "none" }} />
    ) : null}
    {m > 0 ? (
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse 80% 70% at 50% 15%, rgba(255,214,150,0.9), rgba(255,214,150,0) 70%)",
          mixBlendMode: "soft-light",
          opacity: m,
          pointerEvents: "none",
        }}
      />
    ) : null}
  </>
);

/** e/m envelopes for an evening -> morning pass: evening from a to b, morning from b to c. */
export function eveningMorning(f: number, a: number, b: number, c: number): { e: number; m: number } {
  const e = ramp(f, a, a + (b - a) * 0.6) * (1 - ramp(f, b - 8, b + (c - b) * 0.5));
  const m = ramp(f, b - 8, b + (c - b) * 0.4) * (1 - ramp(f, c - 10, c + 30));
  return { e, m };
}

// The locked #piece paper filter (D/generators/a-people-gen.py / D/pieces/paper.py), verbatim, for the one
// live-drawn piece (Pip's twig). Its id is scoped so several twigs can coexist.
export const PieceFilter: React.FC<{ id: string }> = ({ id }) => (
  <filter id={id} x="-30%" y="-30%" width="160%" height="170%" colorInterpolationFilters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={2} seed={4} result="w" />
    <feDisplacementMap in="SourceGraphic" in2="w" scale={2.5} xChannelSelector="R" yChannelSelector="G" result="cut" />
    <feTurbulence type="fractalNoise" baseFrequency="0.9 0.35" numOctaves={3} seed={17} result="n" />
    <feColorMatrix in="n" type="saturate" values="0" result="g" />
    <feComponentTransfer in="g" result="g2">
      <feFuncR type="linear" slope={0.24} intercept={0.85} />
      <feFuncG type="linear" slope={0.24} intercept={0.85} />
      <feFuncB type="linear" slope={0.24} intercept={0.85} />
      <feFuncA type="linear" slope={0} intercept={1} />
    </feComponentTransfer>
    <feBlend in="cut" in2="g2" mode="multiply" result="tex" />
    <feComposite in="tex" in2="cut" operator="in" result="paper" />
    <feGaussianBlur in="SourceAlpha" stdDeviation={3.5} result="b" />
    <feOffset in="b" dx={-2} dy={4} result="bo" />
    <feFlood floodColor="#3A2418" floodOpacity={0.38} />
    <feComposite in2="bo" operator="in" result="sh" />
    <feMerge>
      <feMergeNode in="sh" />
      <feMergeNode in="paper" />
    </feMerge>
  </filter>
);

/**
 * The perching twig from pip-gen's "PERCHED" pose (same path, colours and leaves), drawn live with the #piece filter.
 * Origin = Pip's perch point (where <Pip feet="perch"> stands). `flip` mirrors it (twig end to the left).
 */
export const PaperTwig: React.FC<{ x: number; y: number; scale?: number; flip?: boolean; id: string }> = ({
  x,
  y,
  scale = 1,
  flip = false,
  id,
}) => {
  const fid = `twig-${id}`;
  return (
    <svg
      width={320}
      height={120}
      viewBox="-150 -70 320 120"
      style={{
        position: "absolute",
        left: x - 150,
        top: y - 70,
        overflow: "visible",
        transformOrigin: "150px 70px",
        transform: `scale(${flip ? -scale : scale}, ${scale})`,
      }}
    >
      <defs>
        <PieceFilter id={fid} />
      </defs>
      <g filter={`url(#${fid})`}>
        <path d="M-101,4 C-36,-6 44,-2 114,-12" fill="none" stroke="#7E5233" strokeWidth={9} strokeLinecap="round" />
        <path d="M64,-6 q18,-14 30,-30" fill="none" stroke="#7E5233" strokeWidth={5} strokeLinecap="round" />
        <ellipse cx={96} cy={-40} rx={13} ry={6} transform="rotate(-50 96 -40)" fill="#7D9B4A" />
        <ellipse cx={-78} cy={14} rx={14} ry={6} transform="rotate(30 -78 14)" fill="#8FAE5A" />
      </g>
    </svg>
  );
};

/** Stage area each scene's layers actually cover (the camera must never show past it). */
export type Bounds = { x0: number; x1: number; y0: number; y1: number };
export const SKY_BOUNDS: Bounds = { x0: -96, x1: 2016, y0: -54, y1: 1134 };
export const LAND_BOUNDS: Bounds = { x0: -96, x1: 2016, y0: -54, y1: 1100 };

/** Clamp a camera look-at point so the visible window (zoom >= 1) stays inside `b`. */
export function clampCam(zoom: number, x: number, y: number, b: Bounds = SKY_BOUNDS): { zoom: number; x: number; y: number } {
  const z = Math.max(1, Math.min(1.6, zoom));
  const hw = W / 2 / z;
  const hh = H / 2 / z;
  return {
    zoom: z,
    x: Math.max(b.x0 + hw, Math.min(b.x1 - hw, x)),
    y: Math.max(b.y0 + hh, Math.min(b.y1 - hh, y)),
  };
}

/** A world piece scaled about its own pivot (pop-ins, growth), at its home position + (dx, dy). */
export const PopPiece: React.FC<{
  name: string;
  s: number;
  dx?: number;
  dy?: number;
  x?: number;
  y?: number;
  sx?: number;
  sy?: number;
  rotate?: number;
  opacity?: number;
  flipX?: boolean;
}> = ({ name, s, dx = 0, dy = 0, x = 0, y = 0, sx = 1, sy = 1, rotate, opacity, flipX }) => {
  if (s <= 0.001) return null;
  const [ox, oy] = pivotOffset(name);
  return (
    <Piece
      name={name}
      x={x + (flipX ? -ox : ox) + dx}
      y={y + oy + dy}
      scale={stageScaleOf(name) * s}
      scaleX={sx}
      scaleY={sy}
      rotate={rotate}
      opacity={opacity}
      flipX={flipX}
    />
  );
};
