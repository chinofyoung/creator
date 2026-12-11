import React from "react";
import { AbsoluteFill } from "remotion";
import { CastArm } from "../../kit/Person";
import { WorldPiece } from "../../kit/WorldPiece";
import { Bloom } from "../../episode/stage";
import { clamp01, lerp, sp } from "../../episode/anim";
import { Bear, Elephant, Giraffe, Lamb, Lion, Rabbit, Zebra } from "./common";

// Task 5's own helpers for the Ep03 beats 7-E (Task 4's common.tsx is left alone):
//   ArkBuild     the ark rig with every build part on its own 0..1 progress (frame -> planks -> roof -> door)
//   hammerPose   Noah's hammer arm, eased up/down so the hammer lands exactly on given tap frames
//   Animal, WalkIn  one switch over the animal rigs (common.tsx / Ep01) and a walk-in to a spot
//   Bird         a flapping paper bird (birds/<kind>-a|b)
//   DryBackdrop  the clear dry-land page (sky, far hills, field); never any water or clouds
//   Glint, ViewerGlow  a warm bloom pulse; the big idea's screen-fixed glow (God only as light: common GodLight)


// ------------------------------------------------------------------ the ark, part by part
/** Progress of each build part, 0 (absent) .. 1 (in place). The ark rig's origin = ground under the keel middle. */
export type ArkParts = {
  ribs: number;
  low: number;
  high: number;
  pitch: number;
  door: number;
  cabin: number;
  roof: number;
  ramp: number;
  open?: boolean;
};
export const ARK_DONE: ArkParts = { ribs: 1, low: 1, high: 1, pitch: 0.85, door: 1, cabin: 1, roof: 1, ramp: 1, open: true };
export const ARK_ROOFED: ArkParts = { ribs: 1, low: 1, high: 1, pitch: 0.6, door: 1, cabin: 1, roof: 1, ramp: 0, open: false };

/** Parts grow up out of the ground (scaleY about their ground pivot) or drop in from above (cabin, roof), paper-pop style. */
export const ArkBuild: React.FC<{ x: number; y: number; scale?: number; parts: ArkParts }> = ({ x, y, scale = 1, parts }) => {
  const p = parts;
  const grow = (k: number) => (k <= 0.001 ? 0 : k);
  const drop = (k: number) => (1 - clamp01(k)) * -260 * scale;
  return (
    <>
      <WorldPiece name="ark/shadow" x={x} y={y} scale={scale} opacity={0.35 + 0.65 * clamp01(p.ribs)} />
      <WorldPiece name="ark/blocks" x={x} y={y} scale={scale} />
      {p.cabin > 0.001 ? <WorldPiece name="ark/cabin" x={x} y={y + drop(p.cabin)} scale={scale} opacity={clamp01(p.cabin * 3)} /> : null}
      {p.roof > 0.001 ? <WorldPiece name="ark/roof" x={x} y={y + drop(p.roof)} scale={scale} opacity={clamp01(p.roof * 3)} /> : null}
      {p.ribs > 0.001 ? <WorldPiece name="ark/ribs" x={x} y={y} scale={scale} scaleY={grow(p.ribs)} /> : null}
      {p.low > 0.001 ? <WorldPiece name="ark/planks-low" x={x} y={y} scale={scale} scaleY={grow(p.low)} /> : null}
      {p.high > 0.001 ? <WorldPiece name="ark/planks-high" x={x} y={y} scale={scale} scaleY={grow(p.high)} /> : null}
      {p.high > 0.99 && p.pitch > 0.001 ? <WorldPiece name="ark/pitch-coat" x={x} y={y} scale={scale} opacity={p.pitch} /> : null}
      {p.door > 0.001 ? (
        <WorldPiece name={p.open ? "ark/door-open" : "ark/door-closed"} x={x} y={y} scale={scale} opacity={clamp01(p.door * 2)} />
      ) : null}
      {p.ramp > 0.001 ? <WorldPiece name="ark/ramp" x={x} y={y} scale={scale} opacity={clamp01(p.ramp * 2)} /> : null}
    </>
  );
};

/** A part's progress: a springy pop that starts at frame `at`. */
export const partAt = (f: number, at: number) => (f < at ? 0 : sp(f, at, 12, 140, 0.7));

// ------------------------------------------------------------------ Noah's hammer
/** Noah's hammering pose (3q facing viewer-right, far arm = armR): same numbers as Ep03DesignSheet's HAMMER_UP/DOWN. */
export const HAMMER_UP: CastArm = { shoulder: -125, elbow: -25, hand: "grip" };
export const HAMMER_DOWN: CastArm = { shoulder: -80, elbow: -20, hand: "grip" };
const ease = (t: number) => t * t * (3 - 2 * t);

/** 0 = hammer up, 1 = hammer down (the impact). The swing reaches 1 exactly on each tap frame. */
export function hammerT(f: number, taps: number[]): number {
  let best = 0;
  for (let i = 0; i < taps.length; i++) {
    const T = taps[i];
    const gapPrev = i > 0 ? T - taps[i - 1] : 99;
    const gapNext = i < taps.length - 1 ? taps[i + 1] - T : 99;
    const lead = Math.max(2, Math.min(6, gapPrev * 0.45));
    const back = Math.max(2, Math.min(9, gapNext * 0.5));
    if (f >= T - lead && f <= T) best = Math.max(best, ease((f - (T - lead)) / lead));
    else if (f > T && f <= T + back) best = Math.max(best, 1 - ease((f - T) / back));
  }
  return best;
}

/** The hammer arm and the hammer's tilt for a swing value (0 up .. 1 down); `rest` lowers the idle arm a little. */
export function hammerPose(t: number): { arm: CastArm; tilt: number } {
  return {
    arm: { shoulder: lerp(HAMMER_UP.shoulder, HAMMER_DOWN.shoulder, t), elbow: lerp(HAMMER_UP.elbow, HAMMER_DOWN.elbow, t), hand: "grip" },
    tilt: lerp(20, 95, t),
  };
}

// ------------------------------------------------------------------ the pairs (rigs from common.tsx / Ep01)
type RigProps = { x: number; y: number; s?: number; flipX?: boolean; f: number; head?: number };

export type AnimalKind = "elephant" | "giraffe" | "lion" | "lamb" | "rabbit" | "zebra" | "bear";
export const Animal: React.FC<RigProps & { kind: AnimalKind }> = ({ kind, ...p }) => {
  switch (kind) {
    case "elephant":
      return <Elephant {...p} />;
    case "giraffe":
      return <Giraffe {...p} />;
    case "lion":
      return <Lion {...p} />;
    case "lamb":
      return <Lamb {...p} />;
    case "rabbit":
      return <Rabbit {...p} />;
    case "zebra":
      return <Zebra {...p} />;
    case "bear":
      return <Bear {...p} />;
  }
};

/**
 * An animal walking in to its spot: from (x + from, y) to (x, y) over [at, at + dur], with a little step bob, then
 * standing (a gentle breathing bob). Returns null before `at`.
 */
export const WalkIn: React.FC<{
  kind: AnimalKind;
  f: number;
  at: number;
  dur?: number;
  x: number;
  y: number;
  from: number;
  s: number;
  flipX?: boolean;
  phase?: number;
}> = ({ kind, f, at, dur = 70, x, y, from, s, flipX, phase = 0 }) => {
  if (f < at) return null;
  const t = clamp01((f - at) / dur);
  const e = 1 - Math.pow(1 - t, 2);
  const walking = t < 1;
  const bob = walking ? -Math.abs(Math.sin((f - at) / 4 + phase)) * 10 * s : 0;
  return <Animal kind={kind} x={x + from * (1 - e)} y={y + bob} s={s} flipX={flipX} f={f + phase * 13} />;
};

// ------------------------------------------------------------------ birds
export type BirdKind = "dove" | "coral" | "gold" | "teal";
/** A paper bird flapping (a/b wing frames). Origin = its centre. Faces viewer-right unless flipX. */
export const Bird: React.FC<{ kind: BirdKind; x: number; y: number; f: number; s?: number; flipX?: boolean; rate?: number; phase?: number; rotate?: number; opacity?: number }> = ({
  kind,
  x,
  y,
  f,
  s = 1,
  flipX,
  rate = 5,
  phase = 0,
  rotate = 0,
  opacity = 1,
}) => {
  const up = Math.floor((f + phase) / rate) % 2 === 0;
  return <WorldPiece name={`birds/${kind}-${up ? "a" : "b"}`} x={x} y={y} scale={s} flipX={flipX} rotate={rotate} opacity={opacity} />;
};

// ------------------------------------------------------------------ backdrop + light
/** The clear dry-land page: sky (day, crossfading to the golden afternoon by `golden`), far hills, the field. */
export const DryBackdrop: React.FC<{ golden?: number; houses?: boolean }> = ({ golden = 0, houses = false }) => (
  <>
    <WorldPiece name="sky/day" />
    {golden > 0.001 ? <WorldPiece name="dryland/sky-golden" opacity={clamp01(golden)} /> : null}
    <WorldPiece name="dryland/hills-far" />
    {houses ? <WorldPiece name="dryland/houses-far" /> : null}
    <WorldPiece name="dryland/field" />
  </>
);

/** A small sparkle burst of warm light (no shape, just a bloom pulse) at (x, y), peaking `len` frames after `at`. */
export const Glint: React.FC<{ f: number; at: number; x: number; y: number; r?: number; len?: number }> = ({ f, at, x, y, r = 160, len = 30 }) => {
  if (f < at || f > at + 2 * len) return null;
  const k = Math.sin((Math.PI * (f - at)) / (2 * len));
  return <Bloom x={x} y={y} r={r * (0.7 + 0.3 * k)} opacity={0.75 * k} inner="255,248,226" outer="255,222,160" />;
};

/** Screen-fixed soft warm glow toward the viewer (the big idea), as Ep02's. */
export const ViewerGlow: React.FC<{ k: number; x?: number; y?: number }> = ({ k, x = 1260, y = 600 }) =>
  k > 0.001 ? (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <Bloom x={x} y={y} r={1000} squashY={0.7} opacity={0.32 * k} inner="255,236,200" outer="255,214,160" />
    </AbsoluteFill>
  ) : null;
