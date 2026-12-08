import React from "react";
import { ink } from "../palette";
import { fmt, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
import { Arm, ArmSpec, Motion } from "./human";
import { HairSides, HeadShape, MedExpression, MedFace, Neck, ScholarCap, shoePath } from "./medieval";

export type DoctorPose = "stand" | "readScroll" | "point" | "scratchHead";

export type DoctorProps = {
  /** Foot centre (ground point under the robe), in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = hero size, about 330 px tall to the cap tuft. */
  scale?: number;
  /** Which way he points / glances. Default "right". */
  facing?: "left" | "right";
  pose?: DoctorPose;
  /** Robe colour, to tell two doctors apart. Default "brick" (physician's scarlet). */
  tint?: "brick" | "navy2";
  /** Round reading spectacles. Default false. */
  spectacles?: boolean;
};

const SH: Pt = [34, -206];
const HEAD: Pt = [0, -258];
const RX = 31;
const RY = 35;

type Spec = { armB: ArmSpec; armF: ArmSpec; armFTop: boolean; headRot: number; ex: MedExpression; scroll?: boolean };

const spec = (pose: DoctorPose): Spec => {
  const SB: Pt = [-SH[0], SH[1]];
  const SF: Pt = [SH[0], SH[1]];
  switch (pose) {
    case "readScroll":
      return {
        armB: { elbow: [-70, -150], hand: [-54, -184], shape: "grip", handDeg: -90 },
        armF: { elbow: [70, -150], hand: [54, -184], shape: "grip", handDeg: -90 },
        armFTop: true,
        headRot: 6,
        ex: "stern",
        scroll: true,
      };
    case "point":
      return {
        armB: { elbow: [SB[0] - 6, SB[1] + 50], hand: [-10, -140], shape: "fist" },
        armF: { elbow: [SF[0] + 32, SF[1] + 10], hand: [SF[0] + 40, SF[1] - 52], shape: "up", handDeg: -90 },
        armFTop: true,
        headRot: -4,
        ex: "stern",
      };
    case "scratchHead":
      return {
        armB: { elbow: [SB[0] - 26, SB[1] + 40], hand: [-36, -132], shape: "fist" },
        armF: { elbow: [SF[0] + 34, SF[1] - 8], hand: [HEAD[0] + RX + 6, HEAD[1] - 22], shape: "point", handDeg: -150 },
        armFTop: true,
        headRot: -10,
        ex: "puzzled",
      };
    case "stand":
    default:
      return {
        armB: { elbow: [SB[0] - 6, SB[1] + 50], hand: [-8, -142], shape: "fist" },
        armF: { elbow: [SF[0] + 6, SF[1] + 50], hand: [8, -140], shape: "fist" },
        armFTop: true,
        headRot: 0,
        ex: "neutral",
      };
  }
};

/** A Strasbourg physician of 1518: long robe with a fur-trimmed collar, scholar cap, grey beard. No beak mask. */
export const Doctor: React.FC<DoctorProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", tint = "brick", spectacles = false }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const dir = facing === "left" ? -1 : 1;
  const sp = spec(pose);
  const robe = tint === "navy2" ? ink.navy2 : ink.brick;
  const ht = tint === "navy2" ? "ht-navy" : "ht-brick";
  const SB: Pt = [-SH[0], SH[1]];
  const SF: Pt = [SH[0], SH[1]];
  // wide hanging sleeves: drawn as a thick limb in robe colour, with a paper cuff
  const arm = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={30} color={robe} cuff={ink.khaki} w={w} off={off} handR={11} ht={ht} />;
  const gown = "M-32,-216 L32,-216 Q46,-180 46,-120 L58,-10 Q0,0 -58,-10 L-46,-120 Q-46,-180 -32,-216Z";

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {/* shoes peeking under the hem */}
      <g transform="translate(-16,-12)">
        <Plate d={shoePath(-1)} fill={ink.outline} w={w * 0.8} off={0} />
      </g>
      <g transform="translate(18,-12)">
        <Plate d={shoePath(1)} fill={ink.outline} w={w * 0.8} off={0} />
      </g>
      {!sp.scroll && arm(SB, sp.armB)}
      {!sp.armFTop && arm(SF, sp.armF)}
      <Neck headY={HEAD[1]} ry={RY} collarY={-208} hw={10} w={w} off={off} />
      <Plate d={gown} fill={robe} w={w} off={off} />
      <path d="M20,-216 L32,-216 Q46,-180 46,-120 L58,-10 L34,-6 Q30,-120 20,-216Z" fill={`url(#${ht})`} opacity={0.5} />
      {!lod && <path d="M-20,-150 L-30,-14 M0,-150 L0,-6 M20,-150 L30,-14" stroke={ink.outline} strokeWidth={w * 0.45} opacity={0.7} strokeLinecap="round" />}
      {/* fur-trimmed front edges and collar */}
      <Plate d="M-10,-212 L10,-212 L14,-6 L-14,-6Z" fill={ink.khaki} w={w * 0.7} off={off * 0.5} ht="ht-khaki" htOpacity={0.6} />
      <Plate d="M-36,-222 Q0,-196 36,-222 L40,-204 Q0,-178 -40,-204Z" fill={ink.khaki} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.6} />
      <Plate d="M-46,-132 L46,-132 L46,-122 L-46,-122Z" fill={ink.outline} w={w * 0.4} off={0} />
      {/* head */}
      <g transform={`translate(${HEAD[0]},${HEAD[1]}) rotate(${sp.headRot})`}>
        <HeadShape rx={RX} ry={RY} w={w} off={off} />
        <HairSides rx={RX} w={w} />
        <MedFace ex={sp.ex} w={w} lod={lod} rx={RX} spectacles={spectacles} />
        {/* short paper-grey beard */}
        <path d={`M${-RX + 3},10 Q${-RX + 6},48 0,52 Q${RX - 6},48 ${RX - 3},10 Q${RX - 8},28 12,28 L-12,28 Q${-RX + 8},28 ${-RX + 3},10Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
        <path d="M-14,18 Q0,12 14,18 Q0,22 -14,18Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.45} />
        <ScholarCap w={w} off={off} lod={lod} />
      </g>
      {sp.scroll && (
        <g>
          {/* an unrolled scroll held at chest height, its foot curling down */}
          <Plate d="M-46,-180 L46,-180 L46,-96 Q30,-84 18,-96 L-46,-96Z" fill={ink.paper} w={w} off={off * 0.5} />
          {!lod && (
            <g stroke={ink.outline} strokeWidth={w * 0.4} strokeLinecap="round" opacity={0.75}>
              {[-164, -152, -140, -128, -116].map((ly) => (
                <path key={ly} d={`M-34,${ly} L${ly === -128 ? 4 : 32},${ly}`} />
              ))}
            </g>
          )}
          <Plate d="M-52,-188 L52,-188 L52,-176 L-52,-176Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
          <path d="M-48,-100 L-28,-100 L-28,-88 L-48,-88Z" fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.5} />
        </g>
      )}
      {sp.scroll && arm(SB, sp.armB)}
      {sp.armFTop && arm(SF, sp.armF)}
      {pose === "scratchHead" && !lod && (
        <g>
          <Motion d={`M${RX + 26},${HEAD[1] - 52} q8,6 4,14`} w={w} />
          <Motion d={`M${RX + 40},${HEAD[1] - 36} q8,6 4,14`} w={w} />
        </g>
      )}
      {pose === "point" && !lod && (
        <g>
          <Motion d={`M${fmt(SF[0] + 22)},${fmt(SF[1] - 86)} l-8,-10 M${fmt(SF[0] + 40)},${fmt(SF[1] - 92)} l0,-14 M${fmt(SF[0] + 58)},${fmt(SF[1] - 86)} l8,-10`} w={w} />
        </g>
      )}
    </g>
  );
};
