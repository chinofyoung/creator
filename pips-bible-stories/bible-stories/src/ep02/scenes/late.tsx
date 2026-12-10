import React from "react";
import { AbsoluteFill } from "remotion";
import { Piece } from "../../kit/Piece";
import { ArmPose, PERSON_LF, PERSON_LU, PERSON_SHOULDERS, PersonView } from "../../kit/ShouldersUpPerson";
import { UNIT } from "../../kit/pieces";
import { WorldPiece } from "../../kit/WorldPiece";
import { Frame } from "../../kit/transform";
import { wave } from "../../episode/anim";
import { Bloom, GardenSky, PieceFilter, Tree } from "./common";

// Helpers for the Ep02 scenes of beats 7-E (Task 5). Kept out of common.tsx (Task 4's file).

/** A hand lifted beside the face. For the person's FRONT hand (armR unflipped = toward the way they face). */
export const LIFT_FRONT: ArmPose = { shoulder: -50, elbow: -138, hand: "open" };

/** Scale an arm pose from hanging (t = 0) to `a` (t = 1), as Ep01's lift(). */
export const liftPose = (t: number, a: ArmPose): ArmPose | null =>
  t <= 0.01 ? null : { shoulder: a.shoulder * t, elbow: a.elbow * t, hand: a.hand };

/**
 * Where a ShouldersUpPerson's hand is (stage px), for holding a prop: the wrist plus `along` px further along the
 * forearm (the middle of the palm). Mirrors the arm rig in ShouldersUpPerson (shoulder frame rotated by
 * `shoulder`, elbow frame by `shoulder + elbow`, flipX mirrors, then scale).
 */
export function handAt(
  view: PersonView,
  side: "L" | "R",
  pose: ArmPose,
  x: number,
  y: number,
  s: number,
  flipX: boolean,
  along = 34,
): [number, number] {
  const [sx, sy] = PERSON_SHOULDERS[view][side];
  const r = (d: number) => (d * Math.PI) / 180;
  const t1 = r(pose.shoulder);
  const t2 = r(pose.shoulder + pose.elbow);
  let hx = sx * UNIT - PERSON_LU * UNIT * Math.sin(t1) - (PERSON_LF * UNIT + along) * Math.sin(t2);
  const hy = sy * UNIT + PERSON_LU * UNIT * Math.cos(t1) + (PERSON_LF * UNIT + along) * Math.cos(t2);
  if (flipX) hx = -hx;
  return [x + hx * s, y + hy * s];
}

/**
 * The sewn fig-leaf coverings (Gen 3:7) as an overlay with an opacity, for the moments they appear (7.4) or are
 * replaced by the clothes God made (10.2). Exactly what ShouldersUpPerson's `figLeaves` prop draws (the same piece in
 * the person's frame); use the prop itself once they are fully there.
 */
export const FigCover: React.FC<{ x: number; y: number; s?: number; flipX?: boolean; opacity: number; grow?: number }> = ({
  x,
  y,
  s = 1,
  flipX = false,
  opacity,
  grow = 1,
}) =>
  opacity > 0.001 ? (
    <Frame x={x} y={y} scale={s * grow} flipX={flipX} opacity={opacity}>
      <Piece name="people/fig-leaves" x={0} y={0} />
    </Frame>
  ) : null;

/**
 * A paper "turn": the person (children) squashes to nothing about x and opens out mirrored. `t` 0..1; the caller
 * swaps flipX at t = 0.5 (use turnFlip). The Hedge in front stays put.
 */
export const PaperTurn: React.FC<{ x: number; t: number; children: React.ReactNode }> = ({ x, t, children }) => {
  if (t <= 0 || t >= 1) return <>{children}</>;
  const k = Math.max(0.04, Math.abs(Math.cos(Math.PI * t)));
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, transformOrigin: `${x}px 0px`, transform: `scaleX(${k})` }}>
      {children}
    </div>
  );
};
export const turnFlip = (base: boolean, t: number) => (t >= 0.5 ? !base : base);

/** "The cool of the day" / the sadder light of beats 7-9: a screen-fixed cool blue veil, k = 0..1. */
export const CoolTint: React.FC<{ k: number }> = ({ k }) =>
  k > 0.001 ? (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "#6A7FB2", mixBlendMode: "multiply", opacity: 0.22 * k }} />
      <AbsoluteFill style={{ background: "#7D93C4", opacity: 0.06 * k }} />
    </AbsoluteFill>
  ) : null;

/** A small paper heart, drawn live with the locked #piece paper filter (Ep01 B10BigIdea's). Origin = its centre. */
export const PaperHeart: React.FC<{ x: number; y: number; s: number; id: string; rotate?: number }> = ({ x, y, s, id, rotate = 0 }) => {
  if (s <= 0.001) return null;
  const fid = `heart-${id}`;
  return (
    <svg
      width={160}
      height={150}
      viewBox="-80 -75 160 150"
      style={{
        position: "absolute",
        left: x - 80,
        top: y - 75,
        overflow: "visible",
        transformOrigin: "80px 75px",
        transform: `rotate(${rotate}deg) scale(${s})`,
      }}
    >
      <defs>
        <PieceFilter id={fid} />
      </defs>
      <g filter={`url(#${fid})`}>
        <path d="M0,52 C-22,34 -58,12 -58,-16 C-58,-40 -38,-54 -20,-52 C-8,-51 -2,-44 0,-36 C2,-44 8,-51 20,-52 C38,-54 58,-40 58,-16 C58,12 22,34 0,52 Z" fill="#E36E7E" />
        <path d="M0,36 C-16,22 -42,6 -42,-14 C-42,-30 -30,-39 -18,-38 C-8,-37 -3,-31 0,-25 C3,-31 8,-37 18,-38 C30,-39 42,-30 42,-14 C42,6 16,22 0,36 Z" fill="#F08F9C" />
        <ellipse cx={-26} cy={-26} rx={9} ry={6} transform="rotate(-30 -26 -26)" fill="#FBD3D8" />
      </g>
    </svg>
  );
};

/**
 * Small leaves stirring / drifting across (8.1 the light walking in the garden; 7.4 fig leaves floating down).
 * Each leaf: [start x, start y, dx, dy over the drift, scale, phase]; `t` 0..1 along the drift.
 */
export const DriftLeaves: React.FC<{
  f: number;
  t: number;
  name: string;
  list: [number, number, number, number, number, number][];
  opacity?: number;
}> = ({ f, t, name, list, opacity = 1 }) => {
  if (t <= 0 || opacity <= 0) return null;
  return (
    <>
      {list.map(([x, y, dx, dy, s, ph], i) => {
        const tt = Math.max(0, Math.min(1, t * 1.25 - ph * 0.25));
        if (tt <= 0) return null;
        return (
          <WorldPiece
            key={i}
            name={name}
            x={x + dx * tt + wave(f, 50 + i * 7, 18, ph * 3)}
            y={y + dy * tt}
            scale={s}
            rotate={wave(f, 44 + i * 5, 28, ph * 2) + 40 * tt}
            opacity={opacity * Math.min(1, tt * 6) * Math.min(1, (1 - tt) * 6)}
          />
        );
      })}
    </>
  );
};

/** The quiet two-shot of beats 9-10 (Adam left, Eve right, in the garden): the back layers only. */
export const PAIR = { adam: { x: 800, y: 884 }, eve: { x: 1170, y: 890 } };
export const PairBackdrop: React.FC<{ f: number }> = ({ f }) => (
  <>
    <GardenSky f={f} />
    <WorldPiece name="garden/ground" />
    <Tree kind="fruit-tree-c" x={150} y={770} scale={0.55} f={f} phase={3} />
    <Tree kind="tree-life" x={420} y={800} scale={0.66} f={f} phase={1} />
    <Tree kind="fruit-tree-b" x={1730} y={740} scale={0.5} f={f} phase={4} />
    <Tree kind="fruit-tree-a" x={1930} y={800} scale={0.66} f={f} phase={6} />
  </>
);

/** Screen-fixed warm light from above (God only as light): a soft ray fan and glow at the top of the frame. */
export const LightFromAbove: React.FC<{ f: number; k: number; x?: number }> = ({ f, k, x = 960 }) =>
  k > 0.001 ? (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <Bloom x={x} y={-60} r={900} squashY={0.7} opacity={0.75 * k} inner="255,240,204" outer="255,214,150" />
      <WorldPiece name="light/ray-fan" x={x} y={-470} scale={0.9} rotate={wave(f, 300, 3)} opacity={0.55 * k} />
    </AbsoluteFill>
  ) : null;
