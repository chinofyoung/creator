import React, { createContext } from "react";
import { AbsoluteFill } from "remotion";
import { CastArm, Person, PersonProps } from "../../kit/Person";
import { WorldPiece } from "../../kit/WorldPiece";
import { Frame } from "../../kit/transform";
import { blinkAt, lerp, wave } from "../../episode/anim";
import { HAMMER_DOWN, HAMMER_UP } from "../../sheets/Ep03DesignSheet";

// Shared bits for the Ep03 scenes (beats 0-6 by Task 4, beats 7-E by Task 5). The generic stage helpers live in
// src/episode/stage.tsx (re-exported here so the scenes import from "./common"); the Ep03 rigs that Task 2 built in
// the design sheet (Ark, CubitArm, poses, the family line-ups) are re-exported from src/sheets/Ep03DesignSheet.tsx.
// Below: the dry land, God's light from above, a soft "sad" dimming, family/animal rigs and a hammer swing.
//
// Signatures here are stable (Task 5 uses them); add new helpers rather than changing these.

export {
  Bloom,
  clampCam,
  H,
  LAND_BOUNDS,
  Layer,
  PaperTwig,
  PieceFilter,
  PopPiece,
  SKY_BOUNDS,
  Vignette,
  W,
} from "../../episode/stage";
export type { Bounds } from "../../episode/stage";

export { Ark, CubitArm, CUBIT_ARM, elbowOf, FAMILY, HAMMER_DOWN, HAMMER_UP, LIGHT_AT, READY_FAMILY } from "../../sheets/Ep03DesignSheet";
export { Elephant, Giraffe, Lamb, Lion, Rabbit } from "../../ep01/scenes/B7Day6Animals";

// ------------------------------------------------------------------ the land

/**
 * The dry plain (back layers of every land shot): sky (day or golden), far hills, optional far houses (beat 1's
 * "lots of families"), the field. No clouds (spec: the sky stays clear), no water. Draw inside the Camera.
 */
/** Shorts only (src/ep03/ShortPipAsks.tsx, as Ep02's): caps the scene camera's zoom and (when set) holds the camera at
 * stage x 960, so frame x = stage x and a vertical window can be placed on a group wider than the episode's zoomed
 * framing allows. Read by B3GodSpeaks. The episode never sets it (Infinity = no cap, output unchanged). */
export const ShortZoomCap = createContext(Infinity);

export const DryLand: React.FC<{ golden?: boolean; houses?: boolean; housesOpacity?: number }> = ({
  golden = false,
  houses = false,
  housesOpacity = 1,
}) => (
  <>
    <WorldPiece name={golden ? "dryland/sky-golden" : "sky/day"} />
    <WorldPiece name="dryland/hills-far" />
    {houses ? <WorldPiece name="dryland/houses-far" opacity={housesOpacity} /> : null}
    <WorldPiece name="dryland/field" />
  </>
);

/** The near field lip (the nearest layer; draw last inside the Camera, or outside it for a fixed foreground). */
export const FieldNear: React.FC<{ dy?: number }> = ({ dy = 0 }) => <WorldPiece name="dryland/field-near" y={dy} />;

// ------------------------------------------------------------------ God's light (only ever light, from above)

/**
 * God speaking / caring: warm rays from above (light/ray-fan with its hub off frame at the top) and a soft glow,
 * plus an optional warm pool on the ground around Noah (`pool` = stage point, `poolScale`). `k` 0..1 fades it all.
 * The rays breathe slowly. Never centre Pip in it: keep him beside the pool.
 */
export const GodLight: React.FC<{
  f: number;
  k: number;
  x: number;
  /** hub height (stage px; default -120 = above the frame) */
  y?: number;
  scale?: number;
  pool?: [number, number];
  poolScale?: number;
}> = ({ f, k, x, y = -120, scale = 0.85, pool, poolScale = 0.5 }) => {
  if (k <= 0.001) return null;
  const breathe = 1 + wave(f, 150, 0.025);
  return (
    <>
      <WorldPiece name="light/ray-fan" x={x} y={y} scale={scale * breathe} opacity={0.55 * k} rotate={wave(f, 260, 1.2)} />
      <WorldPiece name="light/glow-disc" x={x} y={y + 60} scale={0.9 * breathe} opacity={0.8 * k} />
      {pool ? <WorldPiece name="light/glow-disc" x={pool[0]} y={pool[1]} scale={poolScale * breathe} opacity={0.45 * k} /> : null}
    </>
  );
};

/**
 * Beat 1's soft sadness (6:6): the daylight lowers, a quiet dusky-lilac veil (never a grey storm palette).
 * `k` 0..1. Draw on top of the land, inside or outside the Camera.
 */
export const SoftDim: React.FC<{ k: number }> = ({ k }) =>
  k <= 0.001 ? null : (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "rgb(112,88,132)", opacity: 0.3 * k, mixBlendMode: "multiply" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(70,52,96,0.2) 0%, rgba(70,52,96,0) 70%)", opacity: k }} />
    </AbsoluteFill>
  );

// ------------------------------------------------------------------ people

/** A family member (Person kit) with a blink and a slow breathing bob (`f` = the scene frame; `phase` staggers). */
export const Fam: React.FC<PersonProps & { f: number; phase?: number }> = ({ f, phase = 0, y, blink, ...p }) => (
  <Person {...p} y={y + wave(f, 90, 1.2 * (p.scale ?? 1), phase)} blink={blink ?? blinkAt(f, 113, phase * 31)} />
);

/**
 * Noah's hammer swing (far arm, 3q view facing viewer-right): `period` frames per tap, eased up and a quicker down.
 * Spread into the Person: armR={h.arm} held={{ name: "family/hammer", tilt: h.tilt }}. `t` (0..1) = the tap moment.
 */
export function hammerSwing(f: number, period = 22, phase = 0): { arm: CastArm; tilt: number; t: number } {
  const u = (((f + phase) % period) + period) % period / period; // 0..1
  // 0..0.6 lift (slow), 0.6..0.8 strike (fast), 0.8..1 rest on the plank
  const up = u < 0.6 ? Math.sin((u / 0.6) * (Math.PI / 2)) : u < 0.8 ? 1 - (u - 0.6) / 0.2 : 0;
  return {
    arm: {
      shoulder: lerp(HAMMER_DOWN.shoulder, HAMMER_UP.shoulder, up),
      elbow: lerp(HAMMER_DOWN.elbow, HAMMER_UP.elbow, up),
      hand: "grip",
    },
    tilt: lerp(95, 20, up),
    t: u >= 0.8 ? 1 : 0,
  };
}

// ------------------------------------------------------------------ animals (rig origin = ground under the body)

export type RigProps = { x: number; y: number; s?: number; flipX?: boolean; f: number; head?: number; shadow?: boolean };

const Shadow: React.FC<{ w: number }> = ({ w }) => <WorldPiece name="land/contact-shadow" scale={w} />;

export const Zebra: React.FC<RigProps> = ({ x, y, s = 1, flipX, f, head = 0, shadow = true }) => (
  <Frame x={x} y={y} scale={s} flipX={flipX}>
    {shadow ? <Shadow w={1.1} /> : null}
    <WorldPiece name="pairs/zebra-legs-far" />
    <WorldPiece name="pairs/zebra-tail" rotate={wave(f, 70, 10)} />
    <WorldPiece name="pairs/zebra-body" scaleY={1 + 0.01 * Math.sin(f / 15)} />
    <WorldPiece name="pairs/zebra-legs" />
    <WorldPiece name="pairs/zebra-head" rotate={head + wave(f, 140, 2.5)} />
  </Frame>
);

export const Bear: React.FC<RigProps> = ({ x, y, s = 1, flipX, f, head = 0, shadow = true }) => (
  <Frame x={x} y={y} scale={s} flipX={flipX}>
    {shadow ? <Shadow w={1} /> : null}
    <WorldPiece name="pairs/bear-body" scaleY={1 + 0.012 * Math.sin(f / 16)} />
    <WorldPiece name="pairs/bear-head" rotate={head + wave(f, 150, 2.5)} />
  </Frame>
);

/** A bird flapping across (alternates the a/b wing pieces). kind: coral | teal | gold | dove. */
export const FlyBird: React.FC<{ kind: "coral" | "teal" | "gold" | "dove"; x: number; y: number; f: number; scale?: number; flipX?: boolean; rotate?: number; phase?: number }> = ({
  kind,
  x,
  y,
  f,
  scale = 1,
  flipX,
  rotate = -8,
  phase = 0,
}) => (
  <WorldPiece name={`birds/${kind}-${Math.floor((f + phase) / 5) % 2 ? "a" : "b"}`} x={x} y={y} scale={scale} flipX={flipX} rotate={rotate} />
);

/** A walking step: a small bob (px) for something that walks (`f` frames, `period` per step). */
export const stepBob = (f: number, period = 14, amp = 6) => -Math.abs(Math.sin((Math.PI * f) / period)) * amp;
