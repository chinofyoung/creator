import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "./inks";
import { clamp01 } from "./anim";
import { Desk, Grain, LampAndVignette } from "./desk";

export type CameraOpts = {
  /** Total push-in over the beat (0.035 = 3.5% closer by the last frame). */
  push?: number;
  /** Drift amplitude in px (slow sine sway, x and y on different periods). */
  drift?: number;
  /** Scale origin in frame coords. */
  origin?: [number, number];
  /** Phase offset so consecutive beats don't sway in lockstep. */
  seed?: number;
};

/** Default camera: a gentle push and sway. SLOW_CAMERA is for the quiet beats (hook, held pause). */
export const CAMERA: Required<Omit<CameraOpts, "seed">> = { push: 0.035, drift: 8, origin: [475, 820] };
export const SLOW_CAMERA: CameraOpts = { push: 0.018, drift: 4 };

/**
 * Camera transform for a beat-local frame. Linear push (so motion never stalls at a cut) plus a slow
 * two-axis sine drift. Type placed in scene coords inside x <= 915 and 190 <= y <= 1330 stays inside
 * the safe area (x <= 950, 154 <= y <= 1498) at the default push/drift around the default origin.
 */
export const cameraTransform = (frame: number, duration: number, o: CameraOpts = {}) => {
  const push = o.push ?? CAMERA.push;
  const drift = o.drift ?? CAMERA.drift;
  const seed = o.seed ?? 0;
  const t = clamp01(frame / Math.max(1, duration));
  const s = 1 + push * t;
  const dx = drift * Math.sin((2 * Math.PI * frame) / 210 + seed);
  const dy = drift * 0.6 * Math.sin((2 * Math.PI * frame) / 270 + seed * 1.7);
  return { transform: `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) scale(${s.toFixed(5)})`, scale: s, dx, dy };
};

/** Wraps desk content in the beat camera. */
export const DeskCamera: React.FC<{ frame: number; duration: number; children?: React.ReactNode } & CameraOpts> = ({
  frame,
  duration,
  children,
  ...o
}) => {
  const origin = o.origin ?? CAMERA.origin;
  const { transform } = cameraTransform(frame, duration, o);
  return (
    <AbsoluteFill style={{ transform, transformOrigin: `${origin[0]}px ${origin[1]}px` }}>{children}</AbsoluteFill>
  );
};

/**
 * One beat's stage: dark desk + lamp pool under the camera, children on the desk (frame coords),
 * then screen-space lamp light/vignette and live grain on top. `overlay` renders above the light
 * (rarely needed; captions are drawn by the episode, not the scene).
 */
export const DeskStage: React.FC<
  {
    frame: number;
    duration: number;
    lamp?: { cx: number; cy: number };
    flicker?: number;
    children?: React.ReactNode;
    overlay?: React.ReactNode;
  } & CameraOpts
> = ({ frame, duration, lamp = { cx: 540, cy: 980 }, flicker = 0, children, overlay, ...cam }) => (
  <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
    <DeskCamera frame={frame} duration={duration} {...cam}>
      <Desk {...lamp} />
      {children}
    </DeskCamera>
    <LampAndVignette {...lamp} flicker={flicker} />
    <Grain seed={1 + (Math.floor(frame / 2) % 12)} />
    {overlay}
  </AbsoluteFill>
);
