import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";

export type CamKey = { cx: number; cy: number; z: number };

export type Shot = {
  /** First frame (inclusive) of the shot, global frames. */
  from: number;
  /** Camera at the start of the shot. */
  a: CamKey;
  /** Optional camera at the end of the move (defaults to `a`: locked-off shot). */
  b?: CamKey;
  /** Move timing, frames relative to the shot start (defaults: whole shot). */
  moveStart?: number;
  moveDur?: number;
};

/** Keep the view inside the world rectangle so no edge is ever exposed. */
export const clampCam = (k: CamKey, W: number, H: number, worldW: number, worldH: number): CamKey => {
  const z = Math.max(1, k.z);
  const hw = W / 2 / z;
  const hh = H / 2 / z;
  return { z, cx: Math.min(worldW - hw, Math.max(hw, k.cx)), cy: Math.min(worldH - hh, Math.max(hh, k.cy)) };
};

/** Resolve the camera for `frame` from a list of shots (sorted by `from`, cuts between shots). */
export const cameraAt = (shots: Shot[], frame: number, nextFrom?: number): CamKey => {
  let i = 0;
  for (let k = 0; k < shots.length; k++) if (shots[k].from <= frame) i = k;
  const s = shots[i];
  if (!s.b) return s.a;
  const end = shots[i + 1]?.from ?? nextFrom ?? s.from + 60;
  const ms = s.moveStart ?? 0;
  const md = s.moveDur ?? end - s.from - ms;
  const t = interpolate(frame - s.from, [ms, ms + Math.max(1, md)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  return { cx: s.a.cx + (s.b.cx - s.a.cx) * t, cy: s.a.cy + (s.b.cy - s.a.cy) * t, z: s.a.z + (s.b.z - s.a.z) * t };
};

/** World-space camera: centres (cx, cy) of a worldW x worldH world on screen at zoom z. */
export const Camera: React.FC<{
  cam: CamKey;
  worldW?: number;
  worldH?: number;
  width?: number;
  height?: number;
  shake?: { x: number; y: number };
  children: React.ReactNode;
}> = ({ cam, worldW = 1080, worldH = 1920, width = 1080, height = 1920, shake, children }) => {
  const c = clampCam(cam, width, height, worldW, worldH);
  const tx = width / 2 - c.cx * c.z + (shake?.x ?? 0);
  const ty = height / 2 - c.cy * c.z + (shake?.y ?? 0);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: worldW, height: worldH, transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${c.z})` }}>
        {children}
      </div>
    </AbsoluteFill>
  );
};
