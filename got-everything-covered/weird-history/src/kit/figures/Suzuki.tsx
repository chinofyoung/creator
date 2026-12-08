import React from "react";
import { ink } from "../palette";
import { fmt, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
import { Arm } from "./human";
import { armTo, dirOf, Facing, Head1859, legRig, Neck1859, RIG, TrouserLeg } from "./pigwar";

/**
 * Ep 9: Norio Suzuki, the young traveller who found Onoda in 1974. Londoner / 1859 rig (scale 1 ≈ 300 px).
 * Paper sunhat with a brick band, mustard shirt with rolled sleeves, navy trousers, hiking boots,
 * a brick backpack with a khaki bedroll. Plain, friendly face.
 */

const { HIP_Y, SH_Y, SH_X, HEAD_Y } = RIG;

export type SuzukiPose = "walk" | "stand";

export type SuzukiProps = {
  /** Foot centre. */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /** "walk" (pushing through the fronds: front hand forward, walk cycle on `phase`); "stand" (thumb on his pack strap). */
  pose?: SuzukiPose;
  /** 0..1 walk loop ((frame / 30) % 1). */
  phase?: number;
};

type A = { elbow: Pt; hand: Pt; shape: "fist" | "open" | "grip"; handDeg?: number };

export const Suzuki: React.FC<SuzukiProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", phase = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.42;
  const dir = dirOf(facing);
  const k = ink.outline;
  const a = phase * Math.PI * 2;
  const walk = pose === "walk";
  const bob = walk ? -Math.abs(Math.cos(a)) * 3 : 0;
  const [legB, legF] = legRig(walk ? "walk" : "stand", phase, HIP_Y + bob);
  const SB: Pt = [-SH_X, SH_Y];
  const SF: Pt = [SH_X, SH_Y];

  let armB: A;
  let armF: A;
  if (walk) {
    const sw = -Math.sin(a) * 16;
    const hb: Pt = [SB[0] - 4 + sw, SB[1] + 84];
    armB = { elbow: armTo(SB, hb, 1), hand: hb, shape: "fist" };
    armF = { elbow: [62, -226], hand: [96, -250], shape: "open", handDeg: -20 };
  } else {
    const hb: Pt = [-30, SB[1] + 86];
    armB = { elbow: armTo(SB, hb, 1), hand: hb, shape: "fist" };
    armF = { elbow: armTo(SF, [20, -190], -1), hand: [20, -190], shape: "grip", handDeg: -80 };
  }
  const arm = (s: Pt, sp: A) => (
    <Arm sh={s} a={sp} width={20} color={ink.mustard} forearm={ink.skin} w={w} off={off} ht="ht-khaki" handR={10} />
  );

  const top = SH_Y - 4;
  const shirt = `M-31,${top} L31,${top} Q38,${top + 50} 35,${HIP_Y + 4} L-35,${HIP_Y + 4} Q-38,${top + 50} -31,${top} Z`;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {/* backpack and bedroll behind */}
      <g transform={`translate(0,${fmt(bob)})`}>
        <Plate d="M-64,-246 L-24,-246 Q-14,-246 -14,-234 L-14,-138 L-66,-138 Q-72,-138 -72,-150 L-72,-236 Q-72,-246 -64,-246Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.4} />
        <Plate d="M-74,-262 L-18,-262 Q-10,-254 -18,-246 L-74,-246 Q-82,-254 -74,-262Z" fill={ink.khaki} w={w * 0.8} off={off * 0.5} />
        {!lod && <path d="M-70,-200 L-30,-200 L-30,-170 L-70,-170Z" fill="none" stroke={k} strokeWidth={w * 0.4} />}
      </g>
      <TrouserLeg l={legB} width={23} color={ink.navy} ht="ht-navy" w={w} off={off} />
      <g transform={`translate(0,${fmt(bob)})`}>{arm(SB, armB)}</g>
      <TrouserLeg l={legF} width={23} color={ink.navy} ht="ht-navy" w={w} off={off} />
      <g transform={`translate(0,${fmt(bob)})`}>
        <Neck1859 headY={HEAD_Y} collarY={top + 6} w={w} off={off} />
        <Plate d={shirt} fill={ink.mustard} w={w} off={off} ht="ht-khaki" htOpacity={0.3} />
        {/* open collar, pocket, belt */}
        <Plate d={`M-14,${top - 4} L0,${top + 16} L14,${top - 4} L18,${top + 6} L0,${top + 26} L-18,${top + 6}Z`} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
        {!lod && <path d={`M6,${top + 34} L24,${top + 34} L24,${top + 54} L6,${top + 54}`} stroke={k} strokeWidth={w * 0.4} fill="none" />}
        <Plate d={`M-36,${HIP_Y - 6} L36,${HIP_Y - 6} L36,${HIP_Y + 4} L-36,${HIP_Y + 4}Z`} fill={ink.outline} w={w * 0.5} off={0} />
        {/* pack strap over the front shoulder */}
        <path d={`M14,${top} Q20,${top + 50} 12,${HIP_Y - 8}`} stroke={k} strokeWidth={w * 0.5 + 7} fill="none" strokeLinecap="round" />
        <path d={`M14,${top} Q20,${top + 50} 12,${HIP_Y - 8}`} stroke={ink.brick} strokeWidth={7} fill="none" strokeLinecap="round" />
        <g transform={`translate(0,${HEAD_Y}) rotate(${walk ? 3 : 0})`}>
          <Head1859 ex="neutral" w={w} off={off} lod={lod} look={3}>
            <path d="M-29,-12 Q-31,4 -25,12 L-18,6 Q-20,-2 -16,-12Z M19,-12 L27,-12 Q28,-4 25,2 L20,-2Z" fill={k} />
            {/* sunhat: soft crown, wide brim, brick band */}
            <Plate d="M-25,-16 Q-28,-50 0,-52 Q28,-50 25,-16Z" fill={ink.paper} w={w} off={off} />
            <path d="M-25,-22 Q0,-28 25,-22 L25,-15 Q0,-21 -25,-15Z" fill={ink.brick} stroke={k} strokeWidth={w * 0.4} />
            <Plate d="M-50,-12 Q0,-30 52,-12 Q54,-4 44,-4 Q0,-18 -42,-4 Q-52,-4 -50,-12Z" fill={ink.paper} w={w} off={off * 0.5} />
          </Head1859>
        </g>
        {arm(SF, armF)}
      </g>
    </g>
  );
};
