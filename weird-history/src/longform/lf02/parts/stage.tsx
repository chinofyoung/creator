import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Camera, CamPose } from "../../kit/Camera";
import { LH, LW } from "../../kit/frame";
import { PaperWide } from "../../kit/PaperWide";

/**
 * Shared scene scaffolding for LF02 (parts, not scenes: any scene may import these).
 *
 *  <Stage cam={pose} world={[w,h]} overlay={<Tag .../>}>  ...world SVG children...  </Stage>
 *
 * PaperWide (grain + frame line) stays OUTSIDE the camera so the grain never scales; the world is one
 * SVG (with HalftoneDefs) inside the camera; overlays (Tags, stamps) sit above in frame pixels.
 */

export type CamKey = [frame: number, pose: CamPose];

const ease = Easing.inOut(Easing.cubic);

/** Pose at `frame` along keyframes (eased in-out per leg, geometric zoom). Clamped at both ends. */
export const camAt = (keys: CamKey[], frame: number, easing: (t: number) => number = ease): CamPose => {
  if (frame <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f1, b] = keys[i];
    const [f0, a] = keys[i - 1];
    if (frame <= f1) {
      const p = easing(f1 > f0 ? (frame - f0) / (f1 - f0) : 1);
      return { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, scale: a.scale * Math.pow(b.scale / a.scale, p) };
    }
  }
  return keys[keys.length - 1][1];
};

export const Stage: React.FC<{
  cam: CamPose;
  world?: [number, number];
  bg?: string;
  grain?: number;
  overlay?: React.ReactNode;
  children?: React.ReactNode;
}> = ({ cam, world = [LW, LH], bg, grain, overlay, children }) => (
  <PaperWide color={bg} grain={grain}>
    <Camera from={cam} to={cam} start={0} end={0} worldWidth={world[0]} worldHeight={world[1]}>
      <svg width={world[0]} height={world[1]} viewBox={`0 0 ${world[0]} ${world[1]}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <HalftoneDefs />
        {children}
      </svg>
    </Camera>
    {overlay && <AbsoluteFill>{overlay}</AbsoluteFill>}
  </PaperWide>
);

/** Clamped interpolate (the common case). */
export const lerpF = (f: number, input: number[], output: number[], easing?: (t: number) => number) =>
  interpolate(f, input, output, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });

/** Pop-in 0..1 with a small overshoot, starting at frame `at`, lasting `len` frames. */
export const pop = (f: number, at: number, len = 10) => lerpF(f, [at, at + len], [0, 1], Easing.out(Easing.back(1.8)));

/** Plain 0..1 ramp. */
export const ramp = (f: number, at: number, len = 12, easing: (t: number) => number = ease) => lerpF(f, [at, at + len], [0, 1], easing);
