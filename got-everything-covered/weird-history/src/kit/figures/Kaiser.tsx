import React from "react";
import { ink } from "../palette";
import { ell, fmt, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
import { Sleeve } from "./napoleonic";
import { armTo, dirOf, Facing, Head1859, legRig, Neck1859, RIG, TrouserLeg } from "./pigwar";

/**
 * Ep 8 beat 10: Kaiser Wilhelm I, arbiter of 1872. Spiked Pickelhaube (black, brass spike and eagle plate),
 * huge white mutton-chop whiskers joined to the moustache (chin shaved), Prussian navy tunic with a brick collar and
 * piping, a mustard sash, dark trousers with a brick stripe. Same rig as the other Ep 8 figures (scale 1 ≈ 300 px
 * to the crown; the spike adds about 60).
 */

const { HIP_Y, SH_Y, SH_X, HEAD_Y } = RIG;

export type KaiserPose = "stand" | "tap";

export type KaiserProps = {
  /** Foot centre. */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /** "stand" (hands at his sides, very upright); "tap" (pointing finger down onto a map in front of him). */
  pose?: KaiserPose;
  /** 0..1 loop for "tap": one tap (finger lifts and comes down). */
  phase?: number;
};

/** Fingertip of the "tap" pose at the bottom of the tap, kaiser-local (facing right): put the map here. */
export const KAISER_TAP_AT: Pt = [122, -150];

export const Kaiser: React.FC<KaiserProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", phase = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const dir = dirOf(facing);
  const k = ink.outline;
  const [legB, legF] = legRig("stand");
  const shY = SH_Y;
  const SB: Pt = [-SH_X - 2, shY];
  const SF: Pt = [SH_X + 2, shY];
  const lift = pose === "tap" ? Math.max(0, Math.sin(phase * Math.PI * 2)) * 14 : 0;

  const handB: Pt = [-32, shY + 84];
  const tapHand: Pt = [KAISER_TAP_AT[0] - 18, KAISER_TAP_AT[1] - 6 - lift];
  const handF: Pt = pose === "tap" ? tapHand : [32, shY + 84];

  const top = shY - 4;
  const tunic = `M-35,${top} L35,${top} Q43,${top + 50} 39,${HIP_Y} L42,-96 L-42,-96 L-39,${HIP_Y} Q-43,${top + 50} -35,${top} Z`;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <TrouserLeg l={legB} width={23} color={k} stripe={ink.brick} w={w} off={off} />
      <TrouserLeg l={legF} width={23} color={k} stripe={ink.brick} w={w} off={off} />
      <Sleeve sh={SB} elbow={armTo(SB, handB, 1)} hand={handB} shape="fist" width={21} color={ink.navy} ht="ht-navy" htOpacity={0.35} cuff={ink.brick} w={w} off={off} handR={10} />
      <Neck1859 headY={HEAD_Y} collarY={top + 6} w={w} off={off} />
      <Plate d={tunic} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
      {/* brick piping down the front, brass buttons, a mustard sash and a belt */}
      <path d={`M3,${top + 8} L3,-96`} stroke={ink.brick} strokeWidth={w * 0.7} />
      {!lod && [top + 22, top + 40, top + 58, top + 76].map((by) => <circle key={by} cx={9} cy={by} r={3} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />)}
      <path d={`M-30,${top + 4} L34,${HIP_Y - 14}`} stroke={k} strokeWidth={Math.max(w * 2.2, 11)} strokeLinecap="round" />
      <path d={`M-30,${top + 4} L34,${HIP_Y - 14}`} stroke={ink.mustard} strokeWidth={Math.max(w * 1.3, 7)} strokeLinecap="round" />
      <Plate d={`M-40,${HIP_Y - 10} L40,${HIP_Y - 10} L40,${HIP_Y + 2} L-40,${HIP_Y + 2}Z`} fill={ink.paper} w={w * 0.6} off={0} />
      {/* a star of an order on the chest */}
      {!lod && <path d={`M-18,${top + 30} l4,8 l9,1 l-7,6 l2,9 l-8,-5 l-8,5 l2,-9 l-7,-6 l9,-1z`} fill={ink.paper} stroke={k} strokeWidth={w * 0.3} strokeLinejoin="round" />}
      <Plate d={`M-16,${top - 8} L16,${top - 8} L18,${top + 8} L-18,${top + 8}Z`} fill={ink.brick} w={w * 0.7} off={off * 0.3} />
      {!lod && <path d={`M-14,${top - 1} L-6,${top - 1} M6,${top - 1} L14,${top - 1}`} stroke={ink.mustard} strokeWidth={w * 0.7} strokeLinecap="round" />}
      <g transform={`translate(0,${HEAD_Y})`}>
        <Head1859 ex={pose === "tap" ? "stern" : "neutral"} w={w} off={off} lod={lod}>
          {/* white mutton chops sweeping into the moustache, chin shaved */}
          <path
            d="M-28,-10 L-18,-10 Q-16,10 -6,15 Q0,13 6,15 Q16,10 18,-10 L28,-10 Q34,18 26,38 Q16,30 10,22 Q0,26 -10,22 Q-16,30 -26,38 Q-34,18 -28,-10Z"
            fill={ink.paper}
            stroke={k}
            strokeWidth={w * 0.6}
            strokeLinejoin="round"
          />
          {!lod && <path d="M-22,8 Q-24,20 -20,30 M22,8 Q24,20 20,30" stroke={k} strokeWidth={w * 0.3} fill="none" opacity={0.5} />}
          {/* Pickelhaube */}
          <Plate d="M-30,-14 Q-34,-60 0,-62 Q34,-60 30,-14 Q0,-22 -30,-14Z" fill={k} w={w} off={0} />
          <path d="M-22,-24 Q-24,-50 -6,-56" stroke={ink.navy2} strokeWidth={w * 0.8} fill="none" opacity={0.85} />
          <Plate d="M-6,-58 L-4,-70 L0,-112 L4,-70 L6,-58Z" fill={ink.mustard} w={w * 0.6} off={off * 0.3} />
          <Plate d={ell(0, -62, 10, 5)} fill={ink.mustard} w={w * 0.6} off={off * 0.3} />
          <Plate d="M2,-26 Q4,-48 14,-50 Q24,-48 26,-26 Q14,-18 2,-26Z" fill={ink.mustard} w={w * 0.5} off={off * 0.3} />
          <Plate d="M4,-16 Q30,-18 42,-8 Q30,-4 4,-10Z" fill={k} w={w * 0.7} off={0} />
          <path d="M-30,-16 Q0,-24 30,-16" stroke={ink.mustard} strokeWidth={w * 0.5} fill="none" />
        </Head1859>
      </g>
      <Sleeve
        sh={SF}
        elbow={pose === "tap" ? [64, shY + 36] : armTo(SF, handF, -1)}
        hand={handF}
        shape={pose === "tap" ? "point" : "fist"}
        handDeg={pose === "tap" ? 30 : undefined}
        width={21}
        color={ink.navy}
        ht="ht-navy"
        htOpacity={0.35}
        cuff={ink.brick}
        w={w}
        off={off}
        handR={10}
      />
      {pose === "tap" && lift < 2 && !lod && (
        <path d={`M${fmt(KAISER_TAP_AT[0] - 14)},${KAISER_TAP_AT[1] + 14} l-8,8 M${KAISER_TAP_AT[0]},${KAISER_TAP_AT[1] + 16} l0,12 M${fmt(KAISER_TAP_AT[0] + 14)},${KAISER_TAP_AT[1] + 14} l8,8`} stroke={k} strokeWidth={w * 0.6} strokeLinecap="round" />
      )}
    </g>
  );
};
