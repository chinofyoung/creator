import React from "react";
import { ink } from "../palette";
import { ell, fmt, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
import { add, Arm, ArmSpec, Leg, LegSpec, Motion, useLn } from "./human";

export type LadyPose = "stand" | "armsCrossed" | "sit" | "nod";
export type LadyExpression = "neutral" | "suspicious" | "convinced";

export type LadyProps = {
  /** Foot centre (ground point between the shoes), in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = hero size, about 320 px tall to the hat crown. */
  scale?: number;
  /** Which way she looks (raised brow, side glance, seated legs). Default "right". */
  facing?: "left" | "right";
  pose?: LadyPose;
  expression?: LadyExpression;
  /** "sit": draw the café chair. Default true. */
  chair?: boolean;
};

const HIP_Y = -134;
const SH: Pt = [33, -202];
const HEAD: Pt = [0, -256];
const RX = 31;
const RY = 36;
const SEAT_Y = -96;
const DRESS = ink.brick;

type Spec = {
  lean: number;
  drop: number;
  headRot: number;
  headDy: number;
  legB: LegSpec;
  legF: LegSpec;
  armB: ArmSpec;
  armF: ArmSpec;
  sit?: boolean;
  purse?: boolean;
  nod?: boolean;
};

const spec = (pose: LadyPose): Spec => {
  const SB: Pt = [-SH[0], SH[1]];
  const SF: Pt = [SH[0], SH[1]];
  const legB: LegSpec = { hip: [-10, -104], knee: [-10, -60], foot: [-11, 0] };
  const legF: LegSpec = { hip: [10, -104], knee: [10, -60], foot: [11, 0] };
  switch (pose) {
    case "armsCrossed":
      return {
        lean: -2,
        drop: 0,
        headRot: -5,
        headDy: 0,
        legB,
        legF: { ...legF, knee: [14, -60], foot: [20, 0] },
        armB: { elbow: [-42, -156], hand: [20, -168], shape: "fist" },
        armF: { elbow: [42, -150], hand: [-22, -160], shape: "fist" },
      };
    case "sit": {
      const drop = SEAT_Y - 6 - HIP_Y;
      return {
        lean: 0,
        drop,
        headRot: 0,
        headDy: 0,
        legB: { hip: [-4, SEAT_Y - 10], knee: [56, SEAT_Y - 8], foot: [58, 0], toe: 1 },
        legF: { hip: [10, SEAT_Y - 6], knee: [68, SEAT_Y - 4], foot: [72, 0], toe: 1 },
        armB: { elbow: add(SB, [4, 44]), hand: [40, SEAT_Y - 16 - drop], shape: "fist" },
        armF: { elbow: add(SF, [12, 42]), hand: [58, SEAT_Y - 14 - drop], shape: "fist" },
        sit: true,
      };
    }
    case "nod":
      return {
        lean: 2,
        drop: 0,
        headRot: 10,
        headDy: 6,
        legB,
        legF,
        armB: { elbow: add(SB, [-6, 46]), hand: [-4, -140], shape: "fist" },
        armF: { elbow: add(SF, [6, 46]), hand: [6, -142], shape: "fist" },
        nod: true,
      };
    case "stand":
    default:
      return {
        lean: 0,
        drop: 0,
        headRot: 0,
        headDy: 0,
        legB,
        legF,
        armB: { elbow: add(SB, [-8, 44]), hand: add(SB, [-4, 84]) },
        armF: { elbow: add(SF, [10, 42]), hand: add(SF, [8, 82]), shape: "grip" },
        purse: true,
      };
  }
};

const Face: React.FC<{ ex: LadyExpression; w: number; lod: boolean }> = ({ ex, w, lod }) => {
  const ln = useLn(w);
  const k = ink.outline;
  const L = -12;
  const R = 12;
  const ey = 0;
  return (
    <g>
      {!lod && (
        <>
          <circle cx={-21} cy={13} r={7} fill="url(#ht-brick)" />
          <circle cx={21} cy={13} r={7} fill="url(#ht-brick)" />
        </>
      )}
      {ex === "neutral" && (
        <>
          <circle cx={L} cy={ey} r={4.4} fill={k} />
          <circle cx={R} cy={ey} r={4.4} fill={k} />
          {ln(`M${L - 4},${ey - 3} l-5,-4 M${R + 4},${ey - 3} l5,-4`, 0.6)}
          {ln(`M${L - 8},${ey - 11} Q${L},${ey - 17} ${L + 7},${ey - 12} M${R - 7},${ey - 12} Q${R},${ey - 17} ${R + 8},${ey - 11}`, 0.75)}
        </>
      )}
      {ex === "suspicious" && (
        <>
          {/* heavy lids, eyes sliding sideways */}
          {ln(`M${L - 8},${ey - 1} Q${L},${ey - 4} ${L + 7},${ey - 1} M${R - 7},${ey - 2} Q${R},${ey - 5} ${R + 8},${ey - 2}`, 1.05)}
          <circle cx={L + 3} cy={ey + 3} r={3.4} fill={k} />
          <circle cx={R + 4} cy={ey + 2} r={3.4} fill={k} />
          {ln(`M${L - 8},${ey - 1} l-4,-3 M${R + 8},${ey - 2} l4,-4`, 0.6)}
          {/* one brow flat and low, the other arched high */}
          {ln(`M${L - 9},${ey - 9} L${L + 7},${ey - 6}`, 1)}
          {ln(`M${R - 8},${ey - 14} Q${R},${ey - 26} ${R + 10},${ey - 16}`, 1)}
          {/* pursed lips pulled to one side */}
          <path d={ell(5, 21, 5, 3.6)} fill={ink.brick} stroke={k} strokeWidth={w * 0.45} />
          {ln(`M-2,19 L-6,18`, 0.5)}
        </>
      )}
      {ex === "convinced" && (
        <>
          {ln(`M${L - 7},${ey + 2} Q${L},${ey - 7} ${L + 7},${ey + 2} M${R - 7},${ey + 2} Q${R},${ey - 7} ${R + 7},${ey + 2}`, 1.05)}
          {ln(`M${L - 7},${ey + 2} l-4,-2 M${R + 7},${ey + 2} l4,-2`, 0.6)}
          {ln(`M${L - 8},${ey - 13} Q${L},${ey - 20} ${L + 7},${ey - 15} M${R - 7},${ey - 15} Q${R},${ey - 20} ${R + 8},${ey - 13}`, 0.75)}
          <path d="M-9,17 Q0,30 9,17 Q0,20 -9,17Z" fill={ink.brick} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
        </>
      )}
      {ln("M-1,5 Q3,11 5,8", 0.6)}
      {ex === "neutral" && <path d="M-7,20 Q-3,17 0,19 Q3,17 7,20 Q3,24 0,24 Q-3,24 -7,20Z" fill={ink.brick} stroke={k} strokeWidth={w * 0.45} />}
    </g>
  );
};

const Cloche: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
  <g>
    <Plate d="M-37,-2 Q-42,-46 0,-50 Q42,-46 37,-2 Q20,-7 0,-7 Q-20,-7 -37,-2Z" fill={ink.navy2} w={w} off={off} />
    <path d="M14,-46 Q40,-40 37,-4 L22,-6 Q24,-30 14,-46Z" fill="url(#ht-navy)" opacity={0.7} />
    <Plate d="M-37,-19 Q0,-25 37,-19 L37,-9 Q0,-15 -37,-9Z" fill={ink.mustard} w={w * 0.7} off={off * 0.5} />
    <Plate d="M-41,3 Q-42,-7 -36,-6 Q0,-12 36,-6 Q42,-7 41,3 Q20,-2 0,-2 Q-20,-2 -41,3Z" fill={ink.navy2} w={w} off={off} />
    <circle cx={25} cy={-15} r={8.5} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.6} />
    {!lod && <path d="M25,-20 Q30,-15 25,-11 Q21,-15 25,-18" stroke={ink.outline} strokeWidth={w * 0.4} fill="none" />}
  </g>
);

/** Madame Poisson: a 1920s lady in a cloche hat and a drop-waist dress. */
export const Lady: React.FC<LadyProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", expression = "neutral", chair = true }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const id = useFigureId("lady");
  const dir = facing === "left" ? -1 : 1;
  const sp = spec(pose);
  const SB: Pt = [-SH[0], SH[1]];
  const SF: Pt = [SH[0], SH[1]];
  const upper = `translate(0,${sp.drop}) rotate(${sp.lean} 0 ${HIP_Y})`;
  const headT = `translate(${HEAD[0]},${HEAD[1] + sp.headDy}) rotate(${sp.headRot})`;

  const bodice = "M-30,-206 L30,-206 Q38,-188 36,-150 L37,-134 L-37,-134 L-36,-150 Q-38,-188 -30,-206Z";
  const skirt = sp.sit
    ? `M-38,-136 L38,-136 Q40,${SEAT_Y - 16 - sp.drop} 60,${SEAT_Y - 18 - sp.drop} L76,${SEAT_Y - 18 - sp.drop} Q94,${SEAT_Y - 14 - sp.drop} 92,${SEAT_Y + 4 - sp.drop} L94,${SEAT_Y + 18 - sp.drop} Q40,${SEAT_Y + 20 - sp.drop} -42,${SEAT_Y + 10 - sp.drop}Z`
    : "M-38,-136 L38,-136 L52,-94 Q26,-90 0,-94 Q-26,-90 -52,-94Z";

  const arm = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={18} color={DRESS} forearm={ink.skin} w={w} off={off} handR={10} />;
  const legs = (
    <>
      <Leg l={sp.legB} width={13} color={ink.skin} w={w * 0.85} off={off} shoe="tbar" smallShoe />
      <Leg l={sp.legF} width={13} color={ink.skin} w={w * 0.85} off={off} shoe="tbar" smallShoe />
    </>
  );

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {sp.sit && chair && (
        <g>
          <path d={`M-40,${SEAT_Y} L-46,0 M46,${SEAT_Y} L52,0`} stroke={ink.outline} strokeWidth={9 + 2 * w} strokeLinecap="round" />
          <path d={`M-40,${SEAT_Y} L-46,0 M46,${SEAT_Y} L52,0`} stroke={ink.navy} strokeWidth={9} strokeLinecap="round" />
          <path d={`M-40,${SEAT_Y} Q-50,-170 -44,-236 Q-36,-262 -22,-236`} stroke={ink.outline} strokeWidth={10 + 2 * w} fill="none" strokeLinecap="round" />
          <path d={`M-40,${SEAT_Y} Q-50,-170 -44,-236 Q-36,-262 -22,-236`} stroke={ink.navy} strokeWidth={10} fill="none" strokeLinecap="round" />
          <Plate d={`M-50,${SEAT_Y - 4} L56,${SEAT_Y - 4} L54,${SEAT_Y + 10} L-48,${SEAT_Y + 10}Z`} fill={ink.navy2} w={w * 0.8} off={off * 0.5} />
        </g>
      )}
      {legs}
      <g transform={upper}>
        {pose !== "armsCrossed" && arm(SB, sp.armB)}
        {/* neck */}
        <Plate d={`M-9,${HEAD[1] + RY - 12} L9,${HEAD[1] + RY - 12} L9,-200 L-9,-200Z`} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
        {/* dress */}
        <defs>
          <clipPath id={`${id}-sk`}>
            <path d={skirt} />
          </clipPath>
        </defs>
        <Plate d={skirt} fill={DRESS} w={w} off={off} />
        {!lod && !sp.sit && (
          <g clipPath={`url(#${id}-sk)`} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinecap="round">
            {[-30, -15, 0, 15, 30].map((px) => (
              <path key={px} d={`M${px * 0.8},-134 L${px * 1.3},-92`} />
            ))}
          </g>
        )}
        <path d={sp.sit ? "M20,-136 L38,-136 L36,-110 L22,-110Z" : "M22,-136 L38,-136 L52,-94 L32,-92Z"} fill="url(#ht-navy)" opacity={0.45} />
        <Plate d={bodice} fill={DRESS} w={w} off={off} />
        <path d="M20,-206 L30,-206 Q38,-188 36,-150 L37,-136 L24,-136Z" fill="url(#ht-navy)" opacity={0.45} />
        {/* drop-waist sash with a side bow */}
        <Plate d="M-39,-152 L39,-152 L39,-134 L-39,-134Z" fill={ink.mustard} w={w * 0.8} off={off * 0.5} />
        <path d="M24,-143 L14,-154 L14,-132Z M24,-143 L34,-154 L34,-132Z M22,-140 L16,-116 M26,-140 L32,-118" fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" strokeLinecap="round" />
        {/* Peter Pan collar */}
        <path d="M0,-204 Q-6,-192 -18,-194 Q-26,-200 -20,-208 Z M0,-204 Q6,-192 18,-194 Q26,-200 20,-208 Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.55} strokeLinejoin="round" />
        {/* long pearls */}
        {!lod &&
          Array.from({ length: 13 }).map((_, i) => {
            const t = i / 12;
            const px = -19 + 38 * t;
            const py = -197 + 30 * Math.sin(Math.PI * t);
            return <circle key={i} cx={fmt(px)} cy={fmt(py)} r={2.8} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.3} />;
          })}
        {pose === "armsCrossed" && arm(SB, sp.armB)}
        {arm(SF, sp.armF)}
        {sp.purse && (
          <g>
            <path d={`M${sp.armF.hand[0] - 4},${sp.armF.hand[1] + 4} L${sp.armF.hand[0] - 4},${sp.armF.hand[1] + 14}`} stroke={ink.outline} strokeWidth={w * 0.6} />
            <Plate
              d={`M${sp.armF.hand[0] - 20},${sp.armF.hand[1] + 14} L${sp.armF.hand[0] + 12},${sp.armF.hand[1] + 14} L${sp.armF.hand[0] + 10},${sp.armF.hand[1] + 36} L${sp.armF.hand[0] - 18},${sp.armF.hand[1] + 36}Z`}
              fill={ink.navy2}
              w={w * 0.8}
              off={off * 0.5}
            />
            <circle cx={sp.armF.hand[0] - 4} cy={sp.armF.hand[1] + 15} r={3} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.3} />
          </g>
        )}
        {/* head */}
        <g transform={headT}>
          {/* bob, finger-waved */}
          <Plate d="M-39,20 Q-46,-28 0,-40 Q46,-28 39,20 Q31,27 23,18 L-23,18 Q-31,27 -39,20Z" fill={ink.outline} w={w * 0.6} off={0} />
          <Plate d={ell(0, 2, RX, RY)} fill={ink.skin} w={w} off={off} />
          <Face ex={expression} w={w} lod={lod} />
          <path d={`M${-RX - 2},-8 Q${-RX + 10},2 ${-RX + 4},14 Q${-RX - 4},6 ${-RX - 2},-8Z M${RX + 2},-8 Q${RX - 10},2 ${RX - 4},14 Q${RX + 4},6 ${RX + 2},-8Z`} fill={ink.outline} />
          <g transform={`translate(0,${-RY * 0.5}) scale(${RX / 32})`}>
            <Cloche w={w * (32 / RX)} off={off} lod={lod} />
          </g>
        </g>
        {sp.nod && (
          <g>
            <Motion d={`M-44,${HEAD[1] - 60} Q-52,${HEAD[1] - 40} -46,${HEAD[1] - 20}`} w={w} />
            <Motion d={`M50,${HEAD[1] - 56} Q58,${HEAD[1] - 36} 52,${HEAD[1] - 16}`} w={w} />
          </g>
        )}
      </g>
    </g>
  );
};
