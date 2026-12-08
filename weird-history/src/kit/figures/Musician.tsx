import React from "react";
import { ink } from "../palette";
import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
import { Arm, ArmSpec, Motion } from "./human";
import { FeatherCap, HairSides, HeadShape, HoseLeg, MedFace, Neck } from "./medieval";

export type Instrument = "drum" | "fife" | "bagpipe";

export type MusicianProps = {
  /** Foot centre (ground point between the shoes), in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = hero size, about 320 px tall to the cap. */
  scale?: number;
  /** Which way he faces (the fife points this way). Default "right". */
  facing?: "left" | "right";
  instrument?: Instrument;
  /** 0..1 loop phase: drumsticks alternate, fingers and bag pulse, the front foot taps. Animate as (frame / 20) % 1. */
  phase?: number;
};

const HIP_Y = -112;
const SH: Pt = [32, -198];
const HEAD: Pt = [0, -250];
const RX = 30;
const RY = 34;
const MOUTH: Pt = [HEAD[0] + 2, HEAD[1] + 22];

const LOOK: Record<Instrument, { tunic: string; hose: string; cap: string }> = {
  drum: { tunic: ink.brick, hose: ink.navy, cap: ink.navy2 },
  fife: { tunic: ink.navy2, hose: ink.brick, cap: ink.brick },
  bagpipe: { tunic: ink.khaki, hose: ink.navy2, cap: ink.navy },
};

/** A hired town musician of 1518 (feathered cap, short tunic, hose) with a tabor drum, a fife or a bagpipe. */
export const Musician: React.FC<MusicianProps> = ({ x, y, scale = 1, facing = "right", instrument = "drum", phase = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const dir = facing === "left" ? -1 : 1;
  const look = LOOK[instrument];
  const p = ((phase % 1) + 1) % 1;
  const s = Math.sin(p * Math.PI * 2);
  const bob = Math.abs(s) * -5;
  const tap = Math.max(0, s) * 12;
  const SB: Pt = [-SH[0], SH[1]];
  const SF: Pt = [SH[0], SH[1]];

  let armB: ArmSpec;
  let armF: ArmSpec;
  let ex: "puff" | "neutral" = "puff";
  if (instrument === "drum") {
    ex = "neutral";
    armB = { elbow: [-52, -150], hand: [-26, -150 - 24 * Math.max(0, -s)], shape: "grip", handDeg: -20 };
    armF = { elbow: [56, -150], hand: [30, -150 - 24 * Math.max(0, s)], shape: "grip", handDeg: -160 };
  } else if (instrument === "fife") {
    armB = { elbow: [6, -196], hand: [46, -228 + s * 2], shape: "grip", handDeg: -10 };
    armF = { elbow: [70, -196], hand: [76, -232 - s * 2], shape: "grip", handDeg: -10 };
  } else {
    armB = { elbow: [-50, -168], hand: [-8, -150], shape: "grip", handDeg: 0 };
    armF = { elbow: [50, -164], hand: [18, -124 + s * 2], shape: "grip", handDeg: -100 };
  }
  const arm = (sh: Pt, a: ArmSpec) => <Arm sh={sh} a={a} width={18} color={look.tunic} cuff={ink.paper} w={w} off={off} handR={10} ht="ht-navy" />;
  const tunic = "M-30,-206 L30,-206 Q40,-184 36,-150 L46,-84 Q0,-76 -46,-84 L-36,-150 Q-40,-184 -30,-206Z";
  const bag = 1 + 0.06 * s;

  const drum = (
    <g>
      <path d={`M-40,-196 L40,-130`} stroke={ink.outline} strokeWidth={w * 0.8} />
      <Plate d={`M-34,-134 L34,-134 L34,-82 Q0,-74 -34,-82Z`} fill={ink.mustard} w={w} off={off} ht="ht-mustard" htOpacity={0.4} />
      {!lod && <path d="M-34,-126 L-17,-88 L0,-126 L17,-88 L34,-126" stroke={ink.outline} strokeWidth={w * 0.45} fill="none" strokeLinejoin="round" />}
      <Plate d={`M-34,-82 Q0,-74 34,-82 L34,-90 Q0,-82 -34,-90Z`} fill={ink.brick} w={w * 0.7} off={off * 0.4} />
      <Plate d={ell(0, -134, 34, 9)} fill={ink.paper} w={w} off={off * 0.4} />
    </g>
  );
  const stick = (a: ArmSpec, sideX: number) => (
    <Limb d={`M${fmt(a.hand[0])},${fmt(a.hand[1])} L${fmt(sideX)},${fmt(-140)}`} width={5} color={ink.paper} w={w * 0.6} off={off * 0.3} />
  );

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <HoseLeg hip={[-12, HIP_Y]} knee={[-14, -60]} ankle={[-16, -12]} toe={-1} width={16} color={look.hose} w={w * 0.9} off={off} ht="ht-navy" />
      <HoseLeg hip={[12, HIP_Y]} knee={[16, -62]} ankle={[18, -12 - tap * 0.4]} toe={1} footDeg={-tap * 1.5} width={16} color={look.hose} w={w * 0.9} off={off} ht="ht-navy" />
      <g transform={`translate(0,${fmt(bob)})`}>
        {instrument === "bagpipe" && (
          <g>
            {/* drones over the back shoulder */}
            <Limb d="M-16,-176 L-70,-300" width={8} color={ink.outline} w={w * 0.6} off={0} />
            <Limb d="M-10,-176 L-46,-318" width={8} color={ink.outline} w={w * 0.6} off={0} />
            <Plate d="M-78,-306 L-62,-306 L-60,-292 L-80,-292Z" fill={ink.mustard} w={w * 0.6} off={off * 0.3} />
            <Plate d="M-54,-324 L-38,-324 L-37,-310 L-56,-310Z" fill={ink.mustard} w={w * 0.6} off={off * 0.3} />
          </g>
        )}
        {arm(SB, armB)}
        <Neck headY={HEAD[1]} ry={RY} collarY={-202} hw={9} w={w} off={off} />
        <Plate d={tunic} fill={look.tunic} w={w} off={off} ht="ht-navy" htOpacity={0.2} />
        <path d="M20,-206 L30,-206 Q40,-184 36,-150 L46,-84 L28,-80Z" fill="url(#ht-navy)" opacity={0.45} />
        <Plate d="M-37,-130 L37,-130 L38,-118 L-38,-118Z" fill={ink.outline} w={w * 0.5} off={0} />
        <path d="M-14,-206 L0,-190 L14,-206" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
        {instrument === "drum" && drum}
        {instrument === "bagpipe" && (
          <g>
            {/* bag squeezed under the arm, blowpipe to the mouth, chanter down the front */}
            <g transform={`translate(-14,-162) scale(${fmt(bag)}) translate(14,162)`}>
              <Plate d="M-50,-186 Q-8,-200 12,-170 Q22,-140 -6,-128 Q-52,-122 -56,-156 Q-58,-178 -50,-186Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.5} />
            </g>
            <Limb d={`M-4,-180 L${MOUTH[0] + 2},${MOUTH[1] + 4}`} width={6} color={ink.outline} w={w * 0.5} off={0} />
            <Limb d="M4,-150 L22,-82" width={9} color={ink.khaki} w={w * 0.6} off={off * 0.3} />
            <Plate d="M14,-86 L30,-86 L34,-74 L12,-74Z" fill={ink.mustard} w={w * 0.6} off={off * 0.3} />
          </g>
        )}
        <g transform={`translate(${HEAD[0]},${HEAD[1]}) rotate(${instrument === "fife" ? 4 : -2 + s * 3})`}>
          <HeadShape rx={RX} ry={RY} w={w} off={off} />
          <HairSides rx={RX} w={w} />
          <MedFace ex={ex} w={w} lod={lod} rx={RX} />
          <g transform="translate(0,-4)">
            <FeatherCap color={look.cap} w={w} off={off} lod={lod} />
          </g>
        </g>
        {instrument === "fife" && (
          <g>
            <Limb d={`M${MOUTH[0] - 4},${MOUTH[1] - 2} L${MOUTH[0] + 98},${MOUTH[1] - 14}`} width={8} color={ink.mustard} w={w * 0.6} off={off * 0.3} />
            {!lod && [30, 44, 58, 72].map((fx) => <circle key={fx} cx={MOUTH[0] + fx} cy={MOUTH[1] - 2 - fx * 0.12} r={1.8} fill={ink.outline} />)}
          </g>
        )}
        {arm(SF, armF)}
        {instrument === "drum" && (
          <>
            {stick(armB, 4)}
            {stick(armF, 14)}
          </>
        )}
      </g>
      {!lod && (
        <g>
          <Motion d={`M${instrument === "fife" ? 116 : 56},${HEAD[1] - 24} q10,6 6,16`} w={w} />
          <Motion d={`M${instrument === "fife" ? 128 : 68},${HEAD[1] - 2} q10,6 6,16`} w={w} />
        </g>
      )}
    </g>
  );
};
