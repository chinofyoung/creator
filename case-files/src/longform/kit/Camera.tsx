import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { LH, LW } from "./frame";

export type CamPose = {
  /** World point shown at the centre of the 1920x1080 frame. */
  x: number;
  y: number;
  /** Zoom: 1 = one world unit per pixel. */
  scale: number;
};

/**
 * Pan/zoom over a scene. Children are a "world" drawn in world units (a 1920x1080 SVG scene,
 * or a larger canvas sized by worldWidth/worldHeight). The camera looks at world point (x, y)
 * at the frame centre with the given scale, interpolating from -> to over frames start..end
 * (frame space of the enclosing Sequence). Clamped outside that range.
 * Identity for a 1920x1080 scene: { x: 960, y: 540, scale: 1 }.
 */
export const Camera: React.FC<{
  from: CamPose;
  to: CamPose;
  start: number;
  end: number;
  ease?: (t: number) => number;
  worldWidth?: number;
  worldHeight?: number;
  children?: React.ReactNode;
}> = ({ from, to, start, end, ease = Easing.inOut(Easing.cubic), worldWidth = LW, worldHeight = LH, children }) => {
  const frame = useCurrentFrame();
  const p = end > start ? interpolate(frame, [start, end], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease }) : 1;
  // Interpolate zoom geometrically so zoom speed feels constant.
  const scale = from.scale * Math.pow(to.scale / from.scale, p);
  const x = from.x + (to.x - from.x) * p;
  const y = from.y + (to.y - from.y) * p;
  const tx = LW / 2 - x * scale;
  const ty = LH / 2 - y * scale;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: worldWidth,
          height: worldHeight,
          transformOrigin: "0 0",
          transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
};
