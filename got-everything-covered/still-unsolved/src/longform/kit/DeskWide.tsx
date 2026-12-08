import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { INK } from "../../kit/inks";
import { clamp01, useSvgId } from "../../kit/anim";
import { Grain } from "../../kit/desk";
import { LH, LW } from "./frame";

type Lamp = { lampX?: number; lampY?: number };

/**
 * The bare desk top: near-black wood with a warm lamp pool baked in and a faint wood-grain overlay.
 * Sized w x h (default 1920x1080), so it can also be a larger world under a <Camera>.
 * Lamp position is in this surface's own coordinates.
 */
export const DeskSurface: React.FC<{ w?: number; h?: number } & Lamp> = ({ w = LW, h = LH, lampX = w / 2, lampY = h * 0.55 }) => {
  const id = useSvgId("dwgrain");
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: w,
        height: h,
        background: `radial-gradient(ellipse ${1250 * (w / LW)}px ${860 * (h / LH)}px at ${lampX}px ${lampY}px, #4a4236 0%, #2c2924 36%, #17181a 68%, ${INK} 100%)`,
      }}
    >
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity: 0.35, mixBlendMode: "overlay" }}>
        <filter id={id}>
          <feTurbulence type="fractalNoise" baseFrequency="0.18 0.012" numOctaves={3} seed={4} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={w} height={h} filter={`url(#${id})`} />
      </svg>
    </div>
  );
};

/**
 * Screen-space light over a 1920x1080 frame: warm lamp glow, heavy vignette and live film grain.
 * lamp 0..1 = lamp intensity (1 = full pool, 0 = lamp off, room nearly black).
 * vignette 0..1 = vignette strength. flicker 0..1 = depth of a flicker dip (drive it with a short pulse).
 * grain = grain opacity (0 or false = none); the grain seed changes every 2 frames.
 */
export const DeskLight: React.FC<
  { lamp?: number; vignette?: number; flicker?: number; grain?: number | false } & Lamp
> = ({ lamp = 1, vignette = 1, flicker = 0, grain = 0.22, lampX = LW / 2, lampY = LH * 0.55 }) => {
  const frame = useCurrentFrame();
  const f = clamp01(flicker);
  const glow = clamp01(lamp) * (1 - 0.6 * f);
  const v = clamp01(vignette);
  const dark = 1 - clamp01(lamp);
  return (
    <>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 980px 640px at ${lampX}px ${lampY}px, rgba(255,222,165,${0.2 * glow}) 0%, rgba(255,222,165,${0.07 * glow}) 55%, rgba(0,0,0,0) 80%)`,
          mixBlendMode: "screen",
          pointerEvents: "none",
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 1300px 900px at ${lampX}px ${lampY}px, rgba(0,0,0,0) ${46 - 12 * f}%, rgba(4,5,8,${(0.55 + 0.2 * f) * v}) 80%, rgba(4,5,8,${(0.9 + 0.06 * f) * v}) 100%)`,
          pointerEvents: "none",
        }}
      />
      {f > 0 || dark > 0 ? (
        <AbsoluteFill style={{ background: `rgba(4,5,8,${Math.min(0.92, 0.32 * f + 0.78 * dark)})`, pointerEvents: "none" }} />
      ) : null}
      {grain ? <Grain seed={1 + (Math.floor(frame / 2) % 12)} opacity={grain} w={LW} h={LH} /> : null}
    </>
  );
};

/**
 * The 1920x1080 dark desk: surface, then children (desk content in frame coords), then the
 * screen-space lamp, vignette and grain on top. When the content sits under a <Camera>, pass
 * surface={false} and put a <DeskSurface> inside the camera's world instead, so the desk moves
 * with the camera while the light stays put.
 */
export const DeskWide: React.FC<
  {
    lamp?: number;
    vignette?: number;
    flicker?: number;
    grain?: number | false;
    surface?: boolean;
    children?: React.ReactNode;
    /** Rendered above the light and grain (rarely needed). */
    overlay?: React.ReactNode;
  } & Lamp
> = ({ lamp, vignette, flicker, grain, surface = true, lampX, lampY, children, overlay }) => (
  <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
    {surface ? <DeskSurface lampX={lampX} lampY={lampY} /> : null}
    {children}
    <DeskLight lamp={lamp} vignette={vignette} flicker={flicker} grain={grain} lampX={lampX} lampY={lampY} />
    {overlay}
  </AbsoluteFill>
);
