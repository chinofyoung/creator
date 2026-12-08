import React from "react";
import { ink } from "../palette";
import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
import { Arm, Shoe } from "./human";
import { HairSides, HeadShape, ik, MedFace, Neck, SoftCap } from "./medieval";

export type BostonianVariant = "man" | "woman";
export type BostonianPose = "run" | "stroll" | "stand";
export type BostonianTint = "navy" | "khaki" | "brick" | "navy2";

export type BostonianProps = {
  /** Foot centre (ground point under the hips), in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 300 px tall to the hat top. Built to read as a distant runner at 0.2–0.3. */
  scale?: number;
  /** Direction of travel. Default "right". */
  facing?: "left" | "right";
  /** "man": 1919 overcoat and flat cap; "woman": long belted coat and a brimmed hat. */
  variant?: BostonianVariant;
  pose?: BostonianPose;
  /** 0..1 loop phase for "run" and "stroll". Use (frame / 14) % 1 for a run, (frame / 30) % 1 for a stroll. */
  phase?: number;
  /** Coat colour. Default navy for the man, brick for the woman. */
  tint?: BostonianTint;
};

const HIP_Y = -140;
const SH_Y = -232;
const SH_X = 30;
const HEAD: Pt = [0, -270];
const RX = 26;
const RY = 30;
const THIGH = 72;
const SHIN = 70;
const UPPER = 46;
const FORE = 44;

type Gait = { stride: number; lift: number; lean: number; bob: number; armSwing: number; elbowBend: number };
const GAITS: Record<BostonianPose, Gait> = {
  run: { stride: 82, lift: 62, lean: 16, bob: 8, armSwing: 50, elbowBend: 1 },
  stroll: { stride: 28, lift: 12, lean: 2, bob: 2, armSwing: 18, elbowBend: 0.2 },
  stand: { stride: 0, lift: 0, lean: 0, bob: 0, armSwing: 0, elbowBend: 0 },
};

/** A 1919 Bostonian in a winter coat: running from far away, strolling, or standing. */
export const Bostonian: React.FC<BostonianProps> = ({ x, y, scale = 1, facing = "right", variant = "man", pose = "stand", phase = 0, tint }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const dir = facing === "left" ? -1 : 1;
  const g = GAITS[pose];
  const man = variant === "man";
  const coat = ink[tint ?? (man ? "navy" : "brick")];
  const coatHt = coat === ink.brick ? "ht-brick" : coat === ink.khaki ? "ht-khaki" : "ht-navy";
  const a = phase * Math.PI * 2;
  const bob = pose === "stand" ? 0 : -Math.abs(Math.cos(a)) * g.bob;
  const hipY = HIP_Y + bob + (pose === "run" ? 2 : 0);

  // legs: front (+) and back (−) half a cycle apart
  const foot = (o: number): Pt => {
    if (pose === "stand") return [o > 0 ? 12 : -12, 0];
    const s = Math.sin(a + o);
    const c = Math.cos(a + o);
    const fx = g.stride * s;
    const fy = c > 0 ? -c * g.lift : 0; // the swinging leg lifts as it comes forward
    return [fx, fy];
  };
  const fF = foot(0);
  const fB = foot(Math.PI);
  const hipF: Pt = [8, hipY];
  const hipB: Pt = [-8, hipY];
  const ankleF: Pt = [fF[0] - 2, fF[1] - 12];
  const ankleB: Pt = [fB[0] - 2, fB[1] - 12];
  const kneeF = ik(hipF, ankleF, THIGH, SHIN, -1);
  const kneeB = ik(hipB, ankleB, THIGH, SHIN, -1);

  // arms counter-swing
  const lean = g.lean;
  const arm = (s: Pt, o: number) => {
    const sw = pose === "stand" ? 0 : Math.sin(a + o);
    const hand: Pt =
      pose === "run"
        ? [s[0] - sw * g.armSwing + 10, s[1] + 52 - Math.abs(sw) * 16]
        : [s[0] - sw * g.armSwing + (o ? -4 : 4), s[1] + UPPER + FORE - 6];
    const elbow = ik(s, hand, UPPER, FORE, pose === "run" ? 1 : 1);
    return { elbow, hand, shape: "fist" as const };
  };
  const SB: Pt = [-SH_X + 8, SH_Y + bob];
  const SF: Pt = [SH_X - 8, SH_Y + bob];
  const armB = arm(SB, 0); // back arm swings with the front leg
  const armF = arm(SF, Math.PI);

  const legW = man ? 24 : 18;
  const legColor = man ? (coat === ink.navy ? ink.khaki : ink.navy) : ink.outline;
  const leg = (hip: Pt, knee: Pt, ankle: Pt, f: Pt, back: boolean) => (
    <g>
      <Limb d={`M${fmt(hip[0])},${fmt(hip[1])} L${fmt(knee[0])},${fmt(knee[1])} L${fmt(ankle[0])},${fmt(ankle[1])}`} width={legW} color={back && man ? ink.navy : legColor} w={w} off={off} />
      <Shoe f={f} t={1} kind="boot" w={w} off={off} />
    </g>
  );

  // coat: hem flares back when running
  const flap = pose === "run" ? 22 + 6 * Math.sin(a * 2) : pose === "stroll" ? 4 * Math.sin(a) : 0;
  const hemY = man ? -70 : -42;
  const hemX = man ? 44 : 58;
  const top = SH_Y + bob - 4;
  const coatD = `M-34,${top} L34,${top} Q46,${top + 50} 40,${hipY} L${fmt(hemX - flap * 0.4)},${fmt(hemY + bob * 0.5)} Q0,${fmt(hemY + 8 + bob * 0.5)} ${fmt(-hemX - flap)},${fmt(hemY + bob * 0.5 - flap * 0.3)} L-40,${hipY} Q-46,${top + 50} -34,${top} Z`;

  const upper = `rotate(${lean} 0 ${hipY})`;
  const armNode = (s: Pt, sp: { elbow: Pt; hand: Pt; shape: "fist" }) => (
    <Arm sh={s} a={sp} width={20} color={coat} w={w} off={off} ht={coatHt} cuff={null} handR={10} />
  );
  const headY = HEAD[1] + bob;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {leg(hipB, kneeB, ankleB, fB, true)}
      <g transform={upper}>{armNode(SB, armB)}</g>
      {leg(hipF, kneeF, ankleF, fF, false)}
      <g transform={upper}>
        <Neck headY={headY} ry={RY} collarY={top + 6} hw={12} w={w} off={off} />
        <Plate d={coatD} fill={coat} w={w} off={off} ht={coatHt} htOpacity={0.35} />
        {/* collar and buttons / belt */}
        <path d={`M-20,${top} L0,${top + 44} L20,${top} L12,${top + 22} L0,${top + 30} L-12,${top + 22} Z`} fill={man ? ink.khaki : ink.navy} stroke={ink.outline} strokeWidth={w * 0.55} strokeLinejoin="round" />
        {man ? (
          !lod && [top + 58, top + 82, top + 106].map((by) => <circle key={by} cx={4} cy={by} r={3.2} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.35} />)
        ) : (
          <Plate d={`M-41,${hipY - 34} L41,${hipY - 34} L41,${hipY - 22} L-41,${hipY - 22} Z`} fill={ink.navy} w={w * 0.5} off={0} />
        )}
        {/* head */}
        <g transform={`translate(${HEAD[0]},${headY})`}>
          {!man && <Plate d={ell(-24, 4, 11, 10)} fill={ink.outline} w={w * 0.6} off={0} />}
          <HeadShape rx={RX} ry={RY} w={w} off={off} ears={man} />
          {man ? <HairSides rx={RX} w={w} /> : <path d={`M${-RX},6 Q${-RX - 4},-24 0,-26 Q${RX + 4},-24 ${RX},6 Q${RX - 6},-12 0,-14 Q${-RX + 6},-12 ${-RX},6Z`} fill={ink.outline} />}
          {!lod && (
            <g transform="scale(0.85)">
              <MedFace ex={pose === "run" ? "dazed" : "neutral"} w={w / 0.85} lod={lod} rx={RX / 0.85} />
            </g>
          )}
          {lod && <circle cx={14} cy={0} r={4} fill={ink.outline} />}
          {man ? (
            <g transform="translate(2,-4) scale(0.88)">
              <SoftCap color={ink.khaki} w={w / 0.88} off={off / 0.88} />
            </g>
          ) : (
            <g>
              <Plate d="M-22,-20 Q-24,-50 0,-52 Q24,-50 22,-20 Z" fill={ink.navy} w={w} off={off * 0.6} />
              <path d="M-23,-24 L23,-24 L23,-32 L-23,-32 Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.5} />
              <Plate d="M-50,-16 Q-48,-26 -22,-24 L22,-24 Q48,-26 52,-18 Q40,-12 0,-14 Q-40,-12 -50,-16 Z" fill={ink.navy} w={w} off={off * 0.5} />
            </g>
          )}
        </g>
        {armNode(SF, armF)}
      </g>
      {/* speed ticks behind a runner */}
      {pose === "run" && (
        <path d={`M-70,${hipY - 70} L-110,${hipY - 70} M-62,${hipY - 30} L-96,${hipY - 30} M-74,${hipY + 10} L-104,${hipY + 10}`} stroke={ink.outline} strokeWidth={w * 0.8} strokeLinecap="round" />
      )}
    </g>
  );
};
