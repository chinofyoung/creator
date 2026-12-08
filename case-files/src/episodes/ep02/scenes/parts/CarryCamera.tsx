import React from "react";
import { AbsoluteFill } from "remotion";
import { CAMERA, CameraOpts, cameraTransform } from "../../../../kit";

type Cam = CameraOpts & { frame: number; duration: number };

/**
 * Holds the previous beat's last camera framing across a cut. Children are drawn as if still under
 * `prev`'s camera while inside `cur`'s; `release` 0..1 eases that hold away to the current camera.
 * Both cameras must share the default origin. (Only the children are held; the desk texture is not.)
 */
export const CarryCamera: React.FC<{ prev: Cam; cur: Cam; release: number; children?: React.ReactNode }> = ({
  prev,
  cur,
  release,
  children,
}) => {
  const a = cameraTransform(prev.frame, prev.duration, prev);
  const b = cameraTransform(cur.frame, cur.duration, cur);
  const k = 1 - release;
  // screen = O + T + s (p - O). Want cur ∘ W == prev, so W = translate((Ta - Tb) / sb) scale(sa / sb) about O.
  const tx = (k * (a.dx - b.dx)) / b.scale;
  const ty = (k * (a.dy - b.dy)) / b.scale;
  const s = 1 + k * (a.scale / b.scale - 1);
  const [ox, oy] = CAMERA.origin;
  return (
    <AbsoluteFill style={{ transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(5)})`, transformOrigin: `${ox}px ${oy}px` }}>
      {children}
    </AbsoluteFill>
  );
};
