import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, W, H } from "./inks";
import { clamp01, useSvgId } from "./anim";

type Size = { w?: number; h?: number };

/** Dark desk with a warm lamp pool centred at (cx, cy). */
export const Desk: React.FC<{ cx?: number; cy?: number } & Size> = ({ cx = 540, cy = 980, w = W, h = H }) => {
  const id = useSvgId("deskgrain");
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse ${760 * (w / W)}px ${980 * (h / H)}px at ${cx}px ${cy}px, #4a4236 0%, #2c2924 38%, #17181a 70%, ${INK} 100%)`,
      }}
    >
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity: 0.35, mixBlendMode: "overlay" }}>
        <filter id={id}>
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.18" numOctaves={3} seed={4} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={w} height={h} filter={`url(#${id})`} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Lamp light + vignette, laid over everything.
 * flicker 0 = steady lamp; 1 = the deepest dip of a flicker (drive it with a short pulse).
 */
export const LampAndVignette: React.FC<{ cx?: number; cy?: number; flicker?: number } & Size> = ({
  cx = 540,
  cy = 980,
  flicker = 0,
  w = W,
  h = H,
}) => {
  const f = clamp01(flicker);
  const sx = w / W;
  const sy = h / H;
  const glow = 1 - 0.6 * f;
  return (
    <>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse ${620 * sx}px ${760 * sy}px at ${cx}px ${cy}px, rgba(255,222,165,${0.22 * glow}) 0%, rgba(255,222,165,${0.07 * glow}) 55%, rgba(0,0,0,0) 80%)`,
          mixBlendMode: "screen",
          pointerEvents: "none",
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse ${820 * sx}px ${1150 * sy}px at ${cx}px ${cy}px, rgba(0,0,0,0) ${45 - 12 * f}%, rgba(4,5,8,${0.55 + 0.2 * f}) 80%, rgba(4,5,8,${0.88 + 0.08 * f}) 100%)`,
          pointerEvents: "none",
        }}
      />
      {f > 0 ? <AbsoluteFill style={{ background: `rgba(4,5,8,${0.32 * f})`, pointerEvents: "none" }} /> : null}
    </>
  );
};

/** Film grain. Vary `seed` per frame (e.g. frame % 8) for live grain. */
export const Grain: React.FC<{ seed?: number; opacity?: number } & Size> = ({ seed = 1, opacity = 0.22, w = W, h = H }) => {
  const id = useSvgId("grain");
  return (
    <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
        <feComponentTransfer>
          <feFuncR type="linear" slope="1.6" intercept="-0.3" />
          <feFuncG type="linear" slope="1.6" intercept="-0.3" />
          <feFuncB type="linear" slope="1.6" intercept="-0.3" />
        </feComponentTransfer>
      </filter>
      <rect width={w} height={h} filter={`url(#${id})`} />
    </svg>
  );
};

/** Paper fibre texture for a w x h sheet (multiply over its colour). */
export const Fibres: React.FC<{ w: number; h: number; id?: string; strength?: number }> = ({ w, h, strength = 0.5 }) => {
  const id = useSvgId("fib");
  return (
    <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity: strength, mixBlendMode: "multiply", pointerEvents: "none" }}>
      <filter id={id} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.004 0.09" numOctaves={4} seed={Math.round(w) % 97} result="f" />
        <feColorMatrix in="f" type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.3  -1.3 0 0 0 0.85" />
      </filter>
      <filter id={`${id}s`} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={3} seed={Math.round(w + h) % 53} />
        <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 0 0.2  0 0 0 -1.2 0.75" />
      </filter>
      <rect width={w} height={h} filter={`url(#${id})`} />
      <rect width={w} height={h} filter={`url(#${id}s)`} opacity={0.6} />
    </svg>
  );
};
