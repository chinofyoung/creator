import React from "react";
import { ink } from "../palette";
import { ell, fmt, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
import { Leg } from "./human";
import { HeadShape, MedFace } from "./medieval";
import { Sleeve } from "./napoleonic";
import { armTo, dirOf, Facing, legRig, Neck1859, RIG } from "./pigwar";

/**
 * Ep 9: Major Yoshimi Taniguchi in 1974, by then a bookseller. Londoner / 1859 rig (scale 1 ≈ 300 px).
 * Navy suit, paper shirt, brick tie, round spectacles, short grey hair (paper with a fine dark halftone),
 * a book held under his back arm. Plain, composed face.
 */

const { HIP_Y, SH_Y, SH_X, HEAD_Y, RX, RY } = RIG;

export type TaniguchiPose = "read" | "stand";

export type TaniguchiProps = {
  /** Foot centre. */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /** "read" (a sheet held up in his front hand, head bowed to it); "stand" (hands down, book under his arm). */
  pose?: TaniguchiPose;
};

type A = { elbow: Pt; hand: Pt; shape: "fist" | "grip"; handDeg?: number };

export const Taniguchi: React.FC<TaniguchiProps> = ({ x, y, scale = 1, facing = "right", pose = "stand" }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.42;
  const dir = dirOf(facing);
  const k = ink.outline;
  const greyId = useFigureId("taniGrey");
  const reading = pose === "read";

  const [lb, lf] = legRig("stand");
  const SB: Pt = [-SH_X, SH_Y];
  const SF: Pt = [SH_X, SH_Y];
  // back arm pinning the book to his side, hand under it
  const hb: Pt = [-12, -150];
  const armB: A = { elbow: [-40, -188], hand: hb, shape: "grip", handDeg: 0 };
  const hf: Pt = reading ? [68, -236] : [30, SH_Y + 86];
  const armF: A = reading ? { elbow: armTo(SF, hf, 1), hand: hf, shape: "grip", handDeg: -90 } : { elbow: armTo(SF, hf, -1), hand: hf, shape: "fist" };
  const sleeve = (s: Pt, sp: A) => (
    <Sleeve sh={s} elbow={sp.elbow} hand={sp.hand} shape={sp.shape} handDeg={sp.handDeg} width={20} color={ink.navy} ht="ht-navy" htOpacity={0.35} cuff={ink.paper} w={w} off={off} handR={10} />
  );

  const top = SH_Y - 4;
  const jacket = `M-33,${top} L33,${top} Q41,${top + 50} 37,${HIP_Y} L39,-106 L-39,-106 L-37,${HIP_Y} Q-41,${top + 50} -33,${top} Z`;
  const tilt = reading ? 8 : 0;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <Leg l={{ hip: lb.hip, knee: lb.knee, foot: lb.foot, toe: lb.toe }} width={22} color={ink.navy} w={w} off={off} shoe="oxford" ht="ht-navy" />
      {/* the book, under the back arm */}
      <g transform="translate(-44,-178) rotate(-10)">
        <Plate d="M-22,-32 L22,-32 L22,32 L-22,32Z" fill={ink.brick} w={w * 0.8} off={off * 0.5} ht="ht-brick" htOpacity={0.4} />
        <path d="M-22,-32 L-16,-36 L28,-36 L22,-32 M22,32 L28,28 L28,-36" fill={ink.paper} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
        {!lod && <path d="M-12,-14 L12,-14" stroke={ink.mustard} strokeWidth={4} />}
      </g>
      <Leg l={{ hip: lf.hip, knee: lf.knee, foot: lf.foot, toe: lf.toe }} width={22} color={ink.navy} w={w} off={off} shoe="oxford" ht="ht-navy" />
      <Neck1859 headY={HEAD_Y} collarY={top + 6} w={w} off={off} />
      <Plate d={jacket} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
      {/* shirt front, tie, lapels */}
      <Plate d={`M-12,${top} L12,${top} L2,${top + 54} L-2,${top + 54}Z`} fill={ink.paper} w={w * 0.6} off={0} />
      <Plate d={`M-4,${top + 4} L4,${top + 4} L6,${top + 46} L0,${top + 54} L-6,${top + 46}Z`} fill={ink.brick} w={w * 0.5} off={0} />
      <path d={`M-14,${top} L-2,${top + 58} M14,${top} L2,${top + 58}`} stroke={k} strokeWidth={w * 0.6} />
      {!lod && [top + 66, top + 86].map((by) => <circle key={by} cx={4} cy={by} r={3} fill={ink.navy2} stroke={k} strokeWidth={w * 0.3} />)}
      {sleeve(SB, armB)}
      <g transform={`translate(0,${HEAD_Y}) rotate(${tilt})`}>
        <defs>
          <pattern id={greyId} width={5} height={5} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <circle cx={2.5} cy={2.5} r={1.3} fill={k} />
          </pattern>
        </defs>
        <Plate d={ell(-RX - 1, 4, 5, 8)} fill={ink.skin} w={w * 0.55} off={off * 0.4} />
        <Plate d={ell(RX + 1, 4, 5, 8)} fill={ink.skin} w={w * 0.55} off={off * 0.4} />
        <HeadShape rx={RX} ry={RY} w={w} off={off} ears={false} />
        {!lod ? (
          <g transform="translate(3,0) scale(0.85)">
            <MedFace ex="neutral" w={w / 0.85} lod={lod} rx={RX / 0.85} spectacles sweat={false} />
          </g>
        ) : (
          <>
            <circle cx={-7} cy={0} r={3.6} fill={k} />
            <circle cx={13} cy={0} r={3.6} fill={k} />
          </>
        )}
        {/* short grey hair: sides and a neat top, parted */}
        {(() => {
          const hair = `M-29,10 Q-34,-26 -10,-30 Q12,-36 26,-24 Q31,-14 29,-4 L23,-8 Q20,-18 6,-20 Q-12,-22 -20,-12 Q-22,0 -22,10Z`;
          return (
            <g>
              <path d={hair} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} strokeLinejoin="round" />
              <path d={hair} fill={`url(#${greyId})`} />
              {!lod && <path d="M-6,-30 Q2,-24 10,-21" stroke={k} strokeWidth={w * 0.3} fill="none" />}
            </g>
          );
        })()}
      </g>
      {reading && (
        <g transform={`translate(${fmt(hf[0] + 6)},${fmt(hf[1] + 8)}) rotate(-6)`}>
          <Plate d="M-20,-14 L22,-14 L24,52 L-18,54Z" fill={ink.paper} w={w * 0.8} off={off * 0.5} />
          {!lod && <path d="M-10,4 L14,4 M-10,16 L12,16 M-10,28 L14,28" stroke={k} strokeWidth={3} strokeLinecap="round" opacity={0.6} />}
        </g>
      )}
      {sleeve(SF, armF)}
    </g>
  );
};
