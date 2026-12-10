import React from "react";
import { AbsoluteFill } from "remotion";
import { WorldPiece } from "../../kit/WorldPiece";
import { clamp01, dropY, ramp } from "../../episode/anim";

// Shared bits for the Ep01 scenes. The generic stage helpers live in src/episode/stage.tsx (re-exported here so
// the scenes keep importing from "./common"); the Creation-specific ones (day cards, evening/morning) are below.

export {
  Bloom,
  clampCam,
  H,
  LAND_BOUNDS,
  Layer,
  PaperTwig,
  PieceFilter,
  PopPiece,
  SKY_BOUNDS,
  Vignette,
  W,
} from "../../episode/stage";
export type { Bounds } from "../../episode/stage";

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
