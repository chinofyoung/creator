import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { INK } from "../../../kit/inks";
import { Grain } from "../../../kit/desk";
import { HalftoneScreen } from "../../../kit/paper";
import { Camera, CamPose } from "../../kit/Camera";
import { DeskLight, DeskSurface } from "../../kit/DeskWide";
import { LH, LW } from "../../kit/frame";

/**
 * Shared scene scaffolding for LF01 (parts, not scenes: any scene may import these).
 *
 *  <DeskStage cam={pose} overlay={...}>  ...desk content in world px (prints, cards, tags)...  </DeskStage>
 *      the lamp-lit desk under a camera; the desk surface moves with the camera, the lamp light,
 *      vignette and grain stay in screen space.
 *  <PrintStage cam={pose} overlay={...}>  <Figure /> (fills 1920x1080)  </PrintStage>
 *      "inside the print": a full-frame duotone figure under the camera, with the print's halftone
 *      screen, aged tint, vignette and grain on top in screen space. Pose is clamped so the world
 *      always covers the frame.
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

/** Keep a pose inside a w x h world (no frame edge ever shows past the world). */
export const clampCam = (c: CamPose, w = LW, h = LH): CamPose => {
  const s = Math.max(c.scale, LW / w, LH / h);
  const hw = LW / 2 / s;
  const hh = LH / 2 / s;
  return { scale: s, x: Math.min(w - hw, Math.max(hw, c.x)), y: Math.min(h - hh, Math.max(hh, c.y)) };
};

/** Clamped interpolate (the common case). */
export const lerpF = (f: number, input: number[], output: number[], easing?: (t: number) => number) =>
  interpolate(f, input, output, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });

/** Plain 0..1 ramp starting at `at`, lasting `len` frames (eased in-out). */
export const ramp = (f: number, at: number, len = 12, easing: (t: number) => number = ease) => lerpF(f, [at, at + len], [0, 1], easing);

/** Slow 0..1 drift for figure `drift` props: `speed` units per 100 frames, offset `from`. */
export const driftAt = (f: number, speed = 0.25, from = 0) => from + (f / 100) * speed;

/**
 * Global type-on progress (0..1 over all characters, as kit Typed / IndexCard / Ticket expect) for lines that
 * each start typing at their own beat-local frame, `fpc` frames per character.
 */
export const typedLines = (f: number, lines: string[], starts: number[], fpc = 0.8) => {
  const total = lines.reduce((n, l) => n + l.length, 0);
  let done = 0;
  lines.forEach((l, i) => {
    done += Math.max(0, Math.min(l.length, (f - starts[i]) / fpc));
  });
  return total ? done / total : 1;
};

/** Frames a line of `n` characters takes to type at `fpc`. */
export const typeLen = (n: number, fpc = 0.8) => Math.ceil(n * fpc);

/** The lamp-lit desk under a moving camera. World = w x h desk px (default one frame). */
export const DeskStage: React.FC<{
  cam: CamPose;
  world?: [number, number];
  lamp?: number;
  lampX?: number;
  lampY?: number;
  flicker?: number;
  overlay?: React.ReactNode;
  children?: React.ReactNode;
}> = ({ cam, world = [LW, LH], lamp = 1, lampX = LW / 2, lampY = LH * 0.55, flicker = 0, overlay, children }) => (
  <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
    <Camera from={cam} to={cam} start={0} end={0} worldWidth={world[0]} worldHeight={world[1]}>
      <DeskSurface w={world[0]} h={world[1]} lampX={world[0] / 2} lampY={world[1] * 0.55} />
      {children}
    </Camera>
    <DeskLight lamp={lamp} lampX={lampX} lampY={lampY} flicker={flicker} />
    {overlay ? <AbsoluteFill>{overlay}</AbsoluteFill> : null}
  </AbsoluteFill>
);

/** Inside a print: a full-frame duotone figure, with the print screen, tint, vignette and grain over it. */
export const PrintStage: React.FC<{ cam: CamPose; vignette?: number; overlay?: React.ReactNode; world?: React.ReactNode; children?: React.ReactNode }> = ({
  cam,
  vignette = 1,
  overlay,
  world,
  children,
}) => {
  const f = useCurrentFrame();
  const c = clampCam(cam);
  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <Camera from={c} to={c} start={0} end={0}>
        {children}
        <HalftoneScreen w={LW} h={LH} />
        {world}
      </Camera>
      <AbsoluteFill style={{ background: "rgba(214,190,140,0.12)", mixBlendMode: "multiply" }} />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 1250px 820px at 50% 48%, rgba(0,0,0,0) 50%, rgba(10,12,15,${0.55 * vignette}) 88%, rgba(6,7,9,${0.85 * vignette}) 100%)`,
        }}
      />
      <Grain seed={1 + (Math.floor(f / 2) % 12)} opacity={0.2} w={LW} h={LH} />
      {overlay ? <AbsoluteFill>{overlay}</AbsoluteFill> : null}
    </AbsoluteFill>
  );
};

/** Short dip-to-black at the head of a beat (hides a hard cut between very different shots). */
export const FadeIn: React.FC<{ len?: number; from?: number }> = ({ len = 8, from = 1 }) => {
  const f = useCurrentFrame();
  const o = lerpF(f, [0, len], [from, 0]);
  return o > 0 ? <AbsoluteFill style={{ background: INK, opacity: o, pointerEvents: "none" }} /> : null;
};
