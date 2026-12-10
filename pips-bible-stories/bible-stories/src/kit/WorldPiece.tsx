import React from "react";
import { Piece } from "./Piece";
import { getPiece, isHidden, UNIT } from "./pieces";

// World pieces (Task 5, D/pieces/world.py, listed in D/pieces/WORLD.md).
// Each world piece is drawn in style-frame px around a drawing origin, and pieces.json carries
//   stageScale  the <Piece scale> that shows it at its style-frame size
//   at          its pivot in the drawing frame (piece units; x UNIT x stageScale = stage px)
// <WorldPiece name x y /> puts the drawing ORIGIN at (x, y):
//   stage layers (sky, land, water, clouds, light/beams, light/vignette): origin = stage top-left,
//     so x = y = 0 places them exactly where the Creation style frame has them;
//   rigs (animals, fish, whale, turtle, tree, sun): every part of one rig shares the origin;
//   props and ui: origin = centre.
// rotate / scaleX / scaleY act about the piece's own pivot; scale multiplies stageScale.

export function stageScaleOf(name: string): number {
  const p = getPiece(name);
  if (isHidden(p)) return 1;
  const s = p.stageScale;
  return typeof s === "number" ? s : 1;
}

/** Where the pivot sits relative to the drawing origin, in stage px at scale 1. */
export function pivotOffset(name: string): [number, number] {
  const p = getPiece(name);
  if (isHidden(p) || !p.at) return [0, 0];
  const s = stageScaleOf(name);
  return [p.at[0] * UNIT * s, p.at[1] * UNIT * s];
}

export type WorldPieceProps = {
  name: string;
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
  flipX?: boolean;
  scaleX?: number;
  scaleY?: number;
  children?: React.ReactNode;
};

export const WorldPiece: React.FC<WorldPieceProps> = ({ name, x = 0, y = 0, scale = 1, flipX = false, ...rest }) => {
  const [ox, oy] = pivotOffset(name);
  const k = scale * (flipX ? -1 : 1);
  return (
    <Piece name={name} x={x + ox * k} y={y + oy * scale} scale={scale * stageScaleOf(name)} flipX={flipX} {...rest} />
  );
};
