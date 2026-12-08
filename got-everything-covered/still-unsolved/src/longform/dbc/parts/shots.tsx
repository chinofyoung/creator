import React from "react";
import { AbsoluteFill } from "remotion";
import { CamPose } from "../../kit/Camera";
import { LH, LW } from "../../kit/frame";
import { clampCam, lerpF } from "./stage";

/**
 * Small helpers for the Ch2/Ch3 scenes: in-beat dissolves between two shots, and mapping a point in a
 * full-frame print (1100 x 620 figure viewBox) to the screen under a PrintStage camera.
 */

/** viewBox unit -> world px for a full-frame figure (the 1100 x 620 box slices to fill 1920 x 1080). */
export const VB = LW / 1100;

/** Screen px of a figure point (viewBox units) under a PrintStage camera (same clamp PrintStage applies). */
export const vbToScreen = (cam: CamPose, p: [number, number]): [number, number] => {
  const c = clampCam(cam);
  return [(p[0] * VB - c.x) * c.scale + LW / 2, (p[1] * VB - c.y) * c.scale + LH / 2];
};

/** Screen px of a world point under a DeskStage camera. */
export const worldToScreen = (cam: CamPose, p: [number, number]): [number, number] => [(p[0] - cam.x) * cam.scale + LW / 2, (p[1] - cam.y) * cam.scale + LH / 2];

/**
 * Two shots in one beat: `a` until the dissolve ends, `b` from the dissolve start, `b` fading up over
 * [at, at + len]. Only the shot(s) on screen are rendered.
 */
export const Dissolve: React.FC<{ f: number; at: number; len?: number; a: React.ReactNode; b: React.ReactNode }> = ({ f, at, len = 12, a, b }) => {
  const o = lerpF(f, [at, at + len], [0, 1]);
  return (
    <AbsoluteFill>
      {o < 1 ? <AbsoluteFill>{a}</AbsoluteFill> : null}
      {o > 0 ? <AbsoluteFill style={{ opacity: o }}>{b}</AbsoluteFill> : null}
    </AbsoluteFill>
  );
};

/** Isolate red marks drawn over the dark desk or board so their multiply blend stays bright. */
export const OnDark: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", inset: 0, isolation: "isolate", pointerEvents: "none" }}>{children}</div>
);
