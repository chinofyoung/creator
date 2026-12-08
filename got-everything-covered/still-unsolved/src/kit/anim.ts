import { useId } from "react";

// Pure easing helpers. Every animated kit prop is a 0..1 number the caller
// derives from its own frame math; components never read the frame.

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
/** Map p from [a, b] to 0..1, clamped. */
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const easeInCubic = (t: number) => Math.pow(clamp01(t), 3);
export const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const easeOutBack = (t: number, s = 1.4) => {
  const x = clamp01(t) - 1;
  return 1 + (s + 1) * x * x * x + s * x * x;
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Frame -> 0..1 progress helper for callers: progressAt(frame, start, durationFrames). */
export const progressAt = (frame: number, start: number, duration: number) => clamp01((frame - start) / duration);

/** A unique, url()-safe id for SVG defs (filters, gradients, clip paths). */
export const useSvgId = (prefix: string) => `${prefix}${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

export type SlideFrom = "left" | "right" | "bottom" | "top";

/**
 * Slide-in-and-settle for paper (prints, cards). enter 0 = off to the side and lifted,
 * 1 = at rest. Returns an extra transform (prepend before the resting rotate),
 * opacity and a shadow multiplier (lifted paper casts a bigger, softer shadow).
 */
export const slideIn = (enter: number, from: SlideFrom = "right", dist = 520) => {
  const e = clamp01(enter);
  const travel = easeOutCubic(seg(e, 0, 0.82));
  const settle = seg(e, 0.72, 1);
  const off = 1 - travel;
  const dx = from === "left" ? -dist : from === "right" ? dist : 0;
  const dy = from === "top" ? -dist : from === "bottom" ? dist : dist * 0.12;
  // extra spin while sliding, a small counter-wobble while settling
  const spin = off * (from === "left" ? -9 : 9) + Math.sin(settle * Math.PI) * (from === "left" ? 1.1 : -1.1);
  const scale = 1 + off * 0.05 + Math.sin(settle * Math.PI) * 0.008;
  return {
    transform: `translate(${dx * off}px, ${dy * off}px) rotate(${spin}deg) scale(${scale})`,
    opacity: clamp01(e * 5),
    lift: 1 + off * 1.4,
    settled: e >= 1,
  };
};
