import React from "react";
import { ink } from "../palette";
import { ell, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
import { Arm, ArmSpec } from "./human";
import { HeadShape, HoseLeg, MedFace, Neck } from "./medieval";
import { DANCER_ARMPIT } from "./Dancer";

export type StrongManPose = "stand" | "hold";

export type StrongManProps = {
  /** Foot centre (ground point between the boots), in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = hero size, about 345 px tall: a head taller and much broader than a Dancer at the same scale. */
  scale?: number;
  /** Which way he faces (and grips, in "hold"). Default "right". */
  facing?: "left" | "right";
  pose?: StrongManPose;
};

const HIP_Y = -138;
const SH: Pt = [54, -232];
const HEAD: Pt = [0, -296];
const RX = 36;
const RY = 36;

/** His gripping hand in "hold", relative to his foot point at scale 1 (facing right; mirror for left). */
export const STRONGMAN_GRIP: Pt = [116, DANCER_ARMPIT[1]];

/**
 * Foot-to-foot distance from a "held" Dancer to each StrongMan, at scale 1. Multiply by the shared scale:
 *   <StrongMan x={cx - HELD_SPACING * s} y={gy} scale={s} facing="right" pose="hold" />
 *   <StrongMan x={cx + HELD_SPACING * s} y={gy} scale={s} facing="left"  pose="hold" />
 *   <Dancer    x={cx} y={gy} scale={s} pose="held" ... />   // draw the Dancer LAST
 * His hand then tucks under her armpit and her arm drapes over his shoulder.
 */
export const HELD_SPACING = STRONGMAN_GRIP[0] + DANCER_ARMPIT[0];

type Spec = { armB: ArmSpec; armF: ArmSpec; lean: number; armFTop: boolean };

const spec = (pose: StrongManPose): Spec => {
  const SB: Pt = [-SH[0], SH[1]];
  const SF: Pt = [SH[0], SH[1]];
  if (pose === "hold") {
    return {
      lean: 3,
      // back fist braced on the hip, front hand hooked up under the dancer's arm
      armB: { elbow: [-92, -190], hand: [-50, -146], shape: "fist" },
      armF: { elbow: [76, -170], hand: STRONGMAN_GRIP, shape: "cup", handDeg: -35 },
      armFTop: true,
    };
  }
  return {
    lean: 0,
    armB: { elbow: [SB[0] - 22, SB[1] + 52], hand: [SB[0] - 14, SB[1] + 100], shape: "fist" },
    armF: { elbow: [SF[0] + 22, SF[1] + 52], hand: [SF[0] + 14, SF[1] + 100], shape: "fist" },
    armFTop: true,
  };
};

/** A burly hired strong man: rolled sleeves, leather jerkin, cropped hair and a big beard. */
export const StrongMan: React.FC<StrongManProps> = ({ x, y, scale = 1, facing = "right", pose = "stand" }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const dir = facing === "left" ? -1 : 1;
  const sp = spec(pose);
  const SB: Pt = [-SH[0], SH[1]];
  const SF: Pt = [SH[0], SH[1]];
  const arm = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={32} color={ink.brick} forearm={ink.skin} w={w} off={off} handR={15} ht="ht-brick" />;
  const torso = "M-52,-244 L52,-244 Q70,-214 64,-170 L58,-128 L-58,-128 L-64,-170 Q-70,-214 -52,-244Z";
  const jerkin = "M-46,-242 L-14,-242 L-10,-130 L-58,-130 L-62,-170 Q-66,-212 -46,-242Z M46,-242 L14,-242 L10,-130 L58,-130 L62,-170 Q66,-212 46,-242Z";

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <HoseLeg hip={[-24, HIP_Y]} knee={[-28, -72]} ankle={[-28, -12]} toe={-1} width={30} color={ink.navy} w={w} off={off} ht="ht-navy" />
      <HoseLeg hip={[24, HIP_Y]} knee={[30, -72]} ankle={[30, -12]} toe={1} width={30} color={ink.navy} w={w} off={off} ht="ht-navy" />
      <g transform={`rotate(${sp.lean} 0 ${HIP_Y})`}>
        {arm(SB, sp.armB)}
        {!sp.armFTop && arm(SF, sp.armF)}
        <Neck headY={HEAD[1]} ry={RY} collarY={-236} hw={20} w={w} off={off} />
        <Plate d={torso} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.3} />
        <Plate d={jerkin} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
        {!lod && <path d="M-14,-226 L14,-214 M-14,-206 L14,-194 M-14,-186 L14,-174" stroke={ink.outline} strokeWidth={w * 0.5} strokeLinecap="round" />}
        <Plate d="M-60,-142 L60,-142 L60,-124 L-60,-124Z" fill={ink.outline} w={w * 0.5} off={0} />
        <rect x={-10} y={-144} width={20} height={22} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.5} />
        {/* short skirt of the tunic below the belt */}
        <Plate d="M-58,-124 L58,-124 L64,-100 L-64,-100Z" fill={ink.brick} w={w} off={off} />
        <g transform={`translate(${HEAD[0]},${HEAD[1]})`}>
          <HeadShape rx={RX} ry={RY} w={w} off={off} />
          {/* cropped hair */}
          <path d={`M${-RX + 1},-6 Q${-RX - 2},${-RY - 6} 0,${-RY - 6} Q${RX + 2},${-RY - 6} ${RX - 1},-6 Q${RX - 6},-20 ${RX - 12},-24 Q0,-30 ${-RX + 12},-24 Q${-RX + 6},-20 ${-RX + 1},-6Z`} fill={ink.outline} />
          <MedFace ex={pose === "hold" ? "strain" : "stern"} w={w} lod={lod} rx={RX} sweat={pose === "hold"} />
          {/* full beard around the mouth */}
          <path d={`M${-RX + 2},6 Q${-RX + 2},44 0,48 Q${RX - 2},44 ${RX - 2},6 Q${RX - 10},18 ${RX - 16},16 Q14,12 10,16 L10,30 L-10,30 L-10,16 Q-14,12 ${-RX + 16},16 Q${-RX + 10},18 ${-RX + 2},6Z`} fill={ink.outline} />
          <path d={`M-16,14 Q-8,8 0,12 Q8,8 16,14 Q8,16 0,15 Q-8,16 -16,14Z`} fill={ink.outline} />
          {!lod && <Plate d={ell(0, 8, 7, 6)} fill={ink.skin} w={w * 0.6} off={0} />}
        </g>
        {sp.armFTop && arm(SF, sp.armF)}
      </g>
    </g>
  );
};
