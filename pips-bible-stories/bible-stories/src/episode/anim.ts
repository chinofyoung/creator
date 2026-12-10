// Small, deterministic motion helpers for episode scenes and Shorts (all pure functions of the frame).
import { Easing, interpolate, spring } from "remotion";
import { FPS } from "./timeline";

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** 0 -> 1 between frames a and b, eased in-out (cubic). */
export function ramp(f: number, a: number, b: number, easing: (t: number) => number = Easing.inOut(Easing.cubic)): number {
  if (b <= a) return f >= b ? 1 : 0;
  return interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });
}

/** Linear 0 -> 1 between a and b. */
export const lin = (f: number, a: number, b: number) => ramp(f, a, b, (t) => t);

/** Piecewise-linear lookup with clamped ends, eased in-out between keys. */
export function keys(f: number, frames: number[], values: number[]): number {
  return interpolate(f, frames, values, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });
}

/** Paper-piece spring (slight overshoot, settles in ~20 frames). 0 before `at`. */
export function sp(f: number, at: number, damping = 11, stiffness = 120, mass = 0.8): number {
  if (f < at) return 0;
  return spring({ frame: f - at, fps: FPS, config: { damping, stiffness, mass } });
}

/** A piece dropping from `dist` px above (negative) into place: returns the y offset. */
export const dropY = (f: number, at: number, dist = -700) => (1 - sp(f, at, 13, 110)) * dist;

/** Pop-in scale 0 -> 1 with a little overshoot. */
export const popScale = (f: number, at: number) => sp(f, at, 9, 150, 0.6);

/** sin wave: amp * sin(2*pi*f/period + phase) */
export const wave = (f: number, period: number, amp: number, phase = 0) =>
  amp * Math.sin((2 * Math.PI * f) / period + phase);

/** Blink for 4 frames every `every` frames (offset staggers characters). */
export const blinkAt = (f: number, every = 104, offset = 0) => ((f + offset) % every + every) % every < 4;

/** Wing flap angle between lo and hi, `period` frames per beat. */
export const flap = (f: number, period: number, lo: number, hi: number, phase = 0) =>
  lo + (hi - lo) * (0.5 + 0.5 * Math.sin((2 * Math.PI * f) / period + phase));

/** Quadratic bezier point. */
export function qbez(t: number, p0: [number, number], p1: [number, number], p2: [number, number]): [number, number] {
  const u = 1 - t;
  return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]];
}
