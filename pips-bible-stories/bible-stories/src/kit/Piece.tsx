import React from "react";
import { Img, staticFile } from "remotion";
import { getPiece, isHidden } from "./pieces";
import { mul, rotation, scaling, screenFixedOffset, useXform, XformContext } from "./transform";

export type PieceProps = {
  name: string;
  /** where the pivot goes, in the parent's px */
  x: number;
  y: number;
  /** degrees, about the pivot */
  rotate?: number;
  scale?: number;
  opacity?: number;
  flipX?: boolean;
  /** extra non-uniform multipliers (beak mouth opening, far-eye squash); default 1 */
  scaleX?: number;
  scaleY?: number;
  children?: React.ReactNode;
};

/**
 * One pre-rendered paper piece. The PNG is drawn at half its pixel size (scale 2 -> 1 on
 * screen) with its pivot at (x, y). If the piece has a baked shadow, the shadow PNG is
 * drawn just under it, offset so it falls the same way on screen whatever the rotation.
 * Children (optional) are attached in the piece's own frame, origin at its pivot.
 * Hidden manifest parts render nothing.
 */
export const Piece: React.FC<PieceProps> = ({
  name,
  x,
  y,
  rotate = 0,
  scale = 1,
  opacity = 1,
  flipX = false,
  scaleX = 1,
  scaleY = 1,
  children,
}) => {
  const parent = useXform();
  const p = getPiece(name);
  if (isHidden(p)) return null;

  const s = p.scale;
  const w = p.w / s;
  const h = p.h / s;
  const px = p.pivot[0] / s;
  const py = p.pivot[1] / s;
  const sx = scale * scaleX * (flipX ? -1 : 1);
  const sy = scale * scaleY;
  const m = mul(parent, mul(rotation(rotate), scaling(sx, sy)));

  let shadow: React.ReactNode = null;
  if (p.shadow) {
    const [ox, oy] = screenFixedOffset(m, [p.shadow.dx / s, p.shadow.dy / s]);
    shadow = (
      <Img
        src={staticFile(p.shadow.file)}
        style={{ position: "absolute", left: ox, top: oy, width: w, height: h, pointerEvents: "none" }}
      />
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        left: x - px,
        top: y - py,
        width: w,
        height: h,
        transformOrigin: `${px}px ${py}px`,
        transform: `rotate(${rotate}deg) scale(${sx}, ${sy})`,
        opacity,
      }}
    >
      {shadow}
      <Img
        src={staticFile(p.file)}
        style={{ position: "absolute", left: 0, top: 0, width: w, height: h, pointerEvents: "none" }}
      />
      {children ? (
        <XformContext.Provider value={m}>
          <div style={{ position: "absolute", left: px, top: py, width: 0, height: 0 }}>{children}</div>
        </XformContext.Provider>
      ) : null}
    </div>
  );
};
