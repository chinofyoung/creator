import React from "react";
import { ink } from "../palette";
import { ell, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
import { useLn } from "./human";
import { HeadShape, Neck } from "./medieval";
import { BootLeg, dirOf, Facing, Musket, Sleeve } from "./napoleonic";

/**
 * Ep 6 beat 4: an imperial hunt servant in a brick hunting coat, khaki waistcoat, paper breeches, cuffed boots and a
 * navy round hat with a mustard band, a brass powder horn. His musket is ALWAYS upright ("ready", butt on the ground)
 * or shouldered, never levelled, never aimed at a rabbit. Scale 1 ≈ 300 px to the hat (musket muzzle ≈ 350 px).
 */

export type HunterPose = "ready" | "shoulder";
export type HunterExpression = "neutral" | "startled";

export type HunterProps = {
  /** Foot centre. */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  pose?: HunterPose;
  expression?: HunterExpression;
  /** 0 = moustache, 1 = clean-shaven, 2 = side whiskers. Vary it along a line of hunters. Default 0. */
  variant?: 0 | 1 | 2;
};

const HIP_Y = -122;
const SH_Y = -204;
const HEAD: Pt = [0, -248];

export const Hunter: React.FC<HunterProps> = ({ x, y, scale = 1, facing = "right", pose = "ready", expression = "neutral", variant = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const dir = dirOf(facing);
  const ln = useLn(w);
  const k = ink.outline;
  const shB: Pt = [-30, SH_Y];
  const shF: Pt = [30, SH_Y];
  const ready = pose === "ready";
  // ready: musket upright beside the front foot; shoulder: resting on the front shoulder, muzzle up and back
  const butt: Pt = ready ? [52, -2] : [44, -134];
  const muzzle: Pt = ready ? [56, -350] : [-6, -372];
  const startled = expression === "startled";

  const coat = "M-36,-210 L36,-210 Q46,-170 42,-130 L52,-66 L16,-66 L0,-120 L-16,-66 L-52,-66 L-42,-130 Q-46,-170 -36,-210Z";
  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <BootLeg hip={[-12, HIP_Y]} knee={[-14, -66]} ankle={[-18, -12]} toe={-1} width={19} w={w} off={off} cuff={ink.khaki} />
      <BootLeg hip={[12, HIP_Y]} knee={[15, -66]} ankle={[20, -12]} toe={1} width={19} w={w} off={off} cuff={ink.khaki} />

      {/* back arm hangs at his side */}
      <Sleeve sh={shB} elbow={[-46, -162]} hand={[-46, -122]} shape="fist" width={20} color={ink.brick} ht="ht-brick" htOpacity={0.35} cuff={ink.mustard} w={w} off={off} handR={10} />

      {/* powder horn on a strap */}
      <Plate d="M-50,-128 Q-40,-108 -16,-112 L-14,-122 Q-36,-120 -44,-134Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />

      <Plate d={coat} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
      <Plate d="M-14,-206 L14,-206 L16,-124 L-16,-124Z" fill={ink.khaki} w={w * 0.85} off={off * 0.5} ht="ht-khaki" htOpacity={0.4} />
      {!lod && [-194, -176, -158, -140].map((by) => <circle key={by} cx={0} cy={by} r={3} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />)}
      <Plate d="M-36,-210 L-14,-210 L-20,-178Z M36,-210 L14,-210 L20,-178Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
      {!lod && <path d="M-26,-210 L30,-128" stroke={ink.outline} strokeWidth={w * 1.4} strokeLinecap="round" opacity={0.85} />}

      <Neck headY={HEAD[1]} ry={33} collarY={-212} hw={10} w={w} off={off} />
      <Plate d={ell(0, -212, 12, 6)} fill={ink.paper} w={w * 0.7} off={off * 0.4} />

      <g transform={`translate(${HEAD[0]},${HEAD[1]})`}>
        <HeadShape rx={29} ry={33} w={w} off={off} />
        {variant === 2 && <path d="M-29,-6 L-20,-6 Q-18,14 -24,22 L-29,14Z M29,-6 L20,-6 Q18,14 24,22 L29,14Z" fill={k} />}
        {!lod && <circle cx={-18} cy={14} r={6} fill="url(#ht-brick)" />}
        {!lod && <circle cx={20} cy={14} r={6} fill="url(#ht-brick)" />}
        {startled ? (
          <>
            <circle cx={-9} cy={0} r={7} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
            <circle cx={13} cy={0} r={7} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
            <circle cx={-8} cy={0} r={2.6} fill={k} />
            <circle cx={14} cy={0} r={2.6} fill={k} />
            {ln("M-16,-14 Q-9,-19 -2,-14 M6,-14 Q13,-19 20,-14", 0.8)}
            <path d={ell(3, 24, 4.5, 5.5)} fill={k} />
          </>
        ) : (
          <>
            <circle cx={-9} cy={0} r={3.8} fill={k} />
            <circle cx={13} cy={0} r={3.8} fill={k} />
            {ln("M-16,-10 L-2,-10 M6,-10 L20,-10", 0.85)}
            {variant === 1 && ln("M-4,24 Q3,27 10,24", 0.75)}
          </>
        )}
        {ln("M1,4 Q7,12 5,15", 0.6)}
        {variant === 0 && <path d="M-12,20 Q-4,14 3,18 Q10,14 18,20 Q12,24 3,21 Q-6,24 -12,20Z" fill={k} stroke={k} strokeWidth={w * 0.4} strokeLinejoin="round" />}
        {/* navy round hat with a mustard band */}
        <Plate d="M-44,-14 Q0,-26 44,-14 Q46,-6 38,-6 Q0,-16 -38,-6 Q-46,-6 -44,-14Z" fill={ink.navy} w={w * 0.9} off={off * 0.5} />
        <Plate d="M-28,-18 Q-32,-58 0,-60 Q32,-58 28,-18 Q0,-26 -28,-18Z" fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
        <Plate d="M-29,-20 Q0,-28 29,-20 L29,-30 Q0,-38 -29,-30Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
      </g>

      {/* the musket, then the front arm holding it */}
      <Musket butt={butt} muzzle={muzzle} w={w} off={off} lod={lod} />
      {ready ? (
        <Sleeve sh={shF} elbow={[48, -150]} hand={[55, -182]} shape="grip" handDeg={-90} width={20} color={ink.brick} ht="ht-brick" htOpacity={0.35} cuff={ink.mustard} w={w} off={off} handR={10} />
      ) : (
        <Sleeve sh={shF} elbow={[52, -158]} hand={[42, -140]} shape="grip" handDeg={-100} width={20} color={ink.brick} ht="ht-brick" htOpacity={0.35} cuff={ink.mustard} w={w} off={off} handR={10} />
      )}
    </g>
  );
};
