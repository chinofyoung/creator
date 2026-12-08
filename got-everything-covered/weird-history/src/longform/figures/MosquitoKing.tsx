import React from "react";
import { ink } from "../../kit/palette";
import { ell, fmt, Limb, Plate, Pt, rot } from "../../kit/figures/shared";
import { useLn } from "../../kit/figures/human";
import { BootLeg, Sleeve } from "../../kit/figures/napoleonic";
import { armTo, dirOf, Facing, legRig, RIG } from "../../kit/figures/pigwar";
import { SKIN_DEEP, useInk } from "./lfShared";
import { Epaulette } from "./macgregorBody";

/**
 * George Frederic Augustus I, King of the Mosquito Coast (crowned 1816), who granted MacGregor the Black River land
 * in 1820. Drawn as he was actually depicted: a British-style red coat with blue facings and gold epaulettes, a blue
 * sash, white breeches and boots, a gold crown over a red velvet cap. Calm, upright and dignified; never a joke.
 * Same RIG as MacGregor (scale 1 ≈ 300 px to the crown of the head; the crown adds ≈ 55 px).
 */

export type MosquitoKingPose = "stand" | "sign";

export type MosquitoKingProps = {
  /** Foot centre. */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /** "stand": upright, a gold-topped staff of office in the front hand. "sign": leaning a little, quill to a document at table height. */
  pose?: MosquitoKingPose;
};

/** Quill nib in "sign" (figure-local, facing right): put the GrantScroll / table top just under it (table top ≈ y -126). */
const QUILL: Pt = [92, -120];
export const MK_QUILL_AT: Pt = rot(QUILL, 7, [0, -140]);

const { HIP_Y, SH_Y, SH_X, HEAD_Y, RX, RY } = RIG;

export const MosquitoKing: React.FC<MosquitoKingProps> = ({ x, y, scale = 1, facing = "right", pose = "stand" }) => {
  const { w, off, lod } = useInk(scale);
  const dir = dirOf(facing);
  const k = ink.outline;
  const ln = useLn(w);
  const [legB, legF] = legRig("stand");
  const SB: Pt = [-SH_X, SH_Y];
  const SF: Pt = [SH_X, SH_Y];
  const sign = pose === "sign";
  const lean = sign ? 7 : 0;

  type A = { elbow: Pt; hand: Pt; shape: "fist" | "grip" | "open"; handDeg?: number };
  const handB: Pt = [-30, -150];
  const armB: A = { elbow: armTo(SB, handB, 1), hand: handB, shape: "fist" };
  const armF: A = sign
    ? { elbow: [62, -180], hand: [QUILL[0] - 18, QUILL[1] - 22], shape: "grip", handDeg: 20 }
    : { elbow: armTo(SF, [46, -168], -1), hand: [46, -168], shape: "grip", handDeg: 90 };
  const sleeve = (s: Pt, a: A) => (
    <Sleeve sh={s} elbow={a.elbow} hand={a.hand} shape={a.shape} handDeg={a.handDeg} width={20} color={ink.brick} ht="ht-brick" htOpacity={0.35} cuff={ink.navy} w={w} off={off} handR={10} glove={SKIN_DEEP} />
  );
  const top = SH_Y - 4;
  const coat = `M-34,${top} L34,${top} Q42,${top + 50} 38,${HIP_Y} L44,-92 L-44,-92 L-38,${HIP_Y} Q-42,${top + 50} -34,${top} Z`;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <BootLeg hip={legB.hip} knee={legB.knee} ankle={legB.ankle} toe={legB.toe} width={22} breeches={ink.paper} w={w} off={off} />
      <g transform={`rotate(${lean} 0 ${HIP_Y})`}>
        <Epaulette sx={-SH_X - 2} sy={SH_Y - 4} w={w} off={off} />
        {sleeve(SB, armB)}
      </g>
      <BootLeg hip={legF.hip} knee={legF.knee} ankle={legF.ankle} toe={legF.toe} width={22} breeches={ink.paper} w={w} off={off} />
      {!sign && (
        <g>
          <Limb d="M50,-262 L58,0" width={7} color={ink.outline} w={w * 0.6} off={0} />
          <circle cx={50} cy={-268} r={9} fill={ink.mustard} stroke={k} strokeWidth={w * 0.5} />
        </g>
      )}
      <g transform={`rotate(${lean} 0 ${HIP_Y})`}>
        {/* neck */}
        <Plate d={`M-11,${HEAD_Y + RY - 12} L11,${HEAD_Y + RY - 12} L11,${top + 6} L-11,${top + 6}Z`} fill={SKIN_DEEP} w={w * 0.8} off={off * 0.5} />
        {/* red coat with blue lapels, gold buttons, blue sash, white waistcoat */}
        <Plate d={coat} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
        <Plate d={`M-14,${top + 4} L14,${top + 4} L12,${HIP_Y - 6} L-12,${HIP_Y - 6}Z`} fill={ink.paper} w={w * 0.6} off={off * 0.3} />
        <Plate d={`M-14,${top + 4} L-24,${top + 6} L-20,${HIP_Y - 6} L-12,${HIP_Y - 6}Z M14,${top + 4} L24,${top + 6} L20,${HIP_Y - 6} L12,${HIP_Y - 6}Z`} fill={ink.navy} w={w * 0.6} off={off * 0.3} />
        {!lod && [top + 20, top + 40, top + 60, top + 80].map((by) => <circle key={by} cx={-18} cy={by} r={2.6} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />)}
        <path d={`M30,${top + 2} L-32,${HIP_Y + 2}`} stroke={k} strokeWidth={Math.max(w * 2.4 + 14, 20)} />
        <path d={`M30,${top + 2} L-32,${HIP_Y + 2}`} stroke={ink.navy2} strokeWidth={14} />
        <g transform={`translate(-30,${HIP_Y})`}>
          <Plate d="M-6,-6 L10,-10 L14,8 L-2,14Z" fill={ink.navy2} w={w * 0.5} off={0} />
          <circle cx={4} cy={2} r={6} fill={ink.mustard} stroke={k} strokeWidth={w * 0.4} />
        </g>
        <Plate d={`M-15,${top - 7} L15,${top - 7} L17,${top + 8} L-17,${top + 8}Z`} fill={ink.navy} w={w * 0.7} off={off * 0.4} />
        {!lod && <path d={`M-12,${top - 1} L12,${top - 1}`} stroke={ink.mustard} strokeWidth={3} />}
        {/* head */}
        <g transform={`translate(0,${HEAD_Y}) rotate(${sign ? 8 : 0})`}>
          <Plate d={ell(-RX - 1, 4, 5, 8)} fill={SKIN_DEEP} w={w * 0.55} off={off * 0.4} />
          {/* close-cropped hair under the crown */}
          <Plate d="M-28,8 Q-34,-28 0,-34 Q34,-28 28,8 Q24,-14 0,-16 Q-24,-14 -28,8Z" fill={k} w={w * 0.6} off={0} />
          <Plate d={ell(0, 2, RX, RY)} fill={SKIN_DEEP} w={w} off={off} />
          <path d="M-27,4 Q-30,-22 -12,-28 L-14,-18 Q-24,-10 -24,6Z" fill={k} />
          {!lod && (
            <g>
              <circle cx={-8} cy={sign ? 4 : 0} r={3.8} fill={k} />
              <circle cx={12} cy={sign ? 4 : 0} r={3.8} fill={k} />
              {ln("M-14,-10 L-3,-11 M6,-11 L18,-10", 0.7)}
              {ln("M2,4 Q9,12 5,14", 0.6)}
              {ln("M1,23 L9,23", 0.6)}
              {/* trim moustache */}
              <path d="M-1,17 Q5,14 12,17 Q5,19 -1,17Z" fill={k} />
            </g>
          )}
          {lod && (
            <g>
              <circle cx={-7} cy={0} r={3.6} fill={k} />
              <circle cx={10} cy={0} r={3.6} fill={k} />
            </g>
          )}
          {/* crown: red velvet cap, gold band with jewels, five points topped with pearls, an orb and cross */}
          <Plate d="M-24,-26 Q-26,-62 0,-66 Q26,-62 24,-26Z" fill={ink.brick} w={w * 0.8} off={off * 0.4} ht="ht-brick" htOpacity={0.4} />
          <Plate d="M-27,-22 L-30,-56 L-17,-40 L-9,-62 L0,-42 L9,-62 L17,-40 L30,-56 L27,-22Z" fill={ink.mustard} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.25} />
          <Plate d="M-28,-30 L28,-30 L28,-18 L-28,-18Z" fill={ink.mustard} w={w * 0.8} off={0} />
          {!lod && (
            <g>
              {[-30, -9, 9, 30].map((px, i) => (
                <circle key={px} cx={px} cy={i === 1 || i === 2 ? -64 : -58} r={3.6} fill={ink.paper} stroke={k} strokeWidth={w * 0.3} />
              ))}
              <circle cx={-14} cy={-24} r={3.4} fill={ink.brick} stroke={k} strokeWidth={w * 0.3} />
              <circle cx={0} cy={-24} r={3.8} fill={ink.navy2} stroke={k} strokeWidth={w * 0.3} />
              <circle cx={14} cy={-24} r={3.4} fill={ink.brick} stroke={k} strokeWidth={w * 0.3} />
            </g>
          )}
          <circle cx={0} cy={-72} r={6} fill={ink.mustard} stroke={k} strokeWidth={w * 0.45} />
          <path d="M0,-78 L0,-90 M-5,-85 L5,-85" stroke={k} strokeWidth={w * 0.6} strokeLinecap="round" />
        </g>
        {sign && (
          <g transform={`translate(${fmt(QUILL[0])},${fmt(QUILL[1])})`}>
            <path d="M0,0 L-26,-30" stroke={k} strokeWidth={w * 0.5} />
            <Plate d="M-14,-16 Q-34,-28 -42,-56 Q-20,-46 -12,-20Z" fill={ink.paper} w={w * 0.5} off={0} />
          </g>
        )}
        {sleeve(SF, armF)}
        <Epaulette sx={SH_X + 2} sy={SH_Y - 4} w={w} off={off} />
      </g>
    </g>
  );
};
