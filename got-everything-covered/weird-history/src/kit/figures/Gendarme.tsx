import React from "react";
import { ink } from "../palette";
import { ell, fmt, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
import { add, Arm, ArmSpec, Leg, LegSpec, Motion, useLn } from "./human";

export type GendarmePose = "stand" | "blowWhistle" | "run";
export type GendarmeExpression = "neutral" | "angry" | "shocked";

export type GendarmeProps = {
  /** Foot centre (ground point between the boots), in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = hero size, about 350 px tall to the kepi top. */
  scale?: number;
  /** Which way he runs / blows. Default "right". */
  facing?: "left" | "right";
  pose?: GendarmePose;
  expression?: GendarmeExpression;
};

const HIP_Y = -136;
const SH: Pt = [46, -204];
const HEAD: Pt = [0, -258];
const RX = 37;
const RY = 38;

type Spec = {
  lean: number;
  drop: number;
  headRot: number;
  legB: LegSpec;
  legF: LegSpec;
  armB: ArmSpec;
  armF: ArmSpec;
  armFTop?: boolean;
  whistle?: boolean;
  run?: boolean;
};

const spec = (pose: GendarmePose): Spec => {
  const SB: Pt = [-SH[0], SH[1]];
  const SF: Pt = [SH[0], SH[1]];
  const legB: LegSpec = { hip: [-18, HIP_Y], knee: [-20, -70], foot: [-19, 0] };
  const legF: LegSpec = { hip: [18, HIP_Y], knee: [20, -70], foot: [19, 0] };
  switch (pose) {
    case "blowWhistle":
      return {
        lean: -3,
        drop: 0,
        headRot: -4,
        legB,
        legF: { ...legF, knee: [26, -70], foot: [30, 0] },
        armB: { elbow: add(SB, [-30, 40]), hand: [-38, -142], shape: "fist" },
        armF: { elbow: add(SF, [30, 46]), hand: add(HEAD, [30, 40]), shape: "grip", handDeg: -100 },
        armFTop: true,
        whistle: true,
      };
    case "run":
      return {
        lean: 11,
        drop: 4,
        headRot: 4,
        legB: { hip: [-18, HIP_Y], knee: [-46, -64], foot: [-88, -34], toe: 1 },
        legF: { hip: [18, HIP_Y], knee: [58, -88], foot: [52, 0], toe: 1 },
        armB: { elbow: add(SB, [-30, 36]), hand: add(SB, [-58, 12]), shape: "fist" },
        armF: { elbow: add(SF, [36, 20]), hand: add(SF, [70, -12]), shape: "grip", handDeg: -60 },
        armFTop: true,
        run: true,
      };
    case "stand":
    default:
      return {
        lean: 0,
        drop: 0,
        headRot: 0,
        legB,
        legF,
        armB: { elbow: add(SB, [-12, 44]), hand: add(SB, [-8, 88]) },
        armF: { elbow: add(SF, [12, 44]), hand: add(SF, [8, 88]) },
      };
  }
};

const Face: React.FC<{ ex: GendarmeExpression; whistle: boolean; w: number; lod: boolean }> = ({ ex, whistle, w, lod }) => {
  const ln = useLn(w);
  const k = ink.outline;
  const L = -13;
  const R = 13;
  const ey = -3;
  return (
    <g>
      {!lod && (
        <>
          <circle cx={-23} cy={12} r={whistle ? 11 : 7} fill="url(#ht-brick)" />
          <circle cx={23} cy={12} r={whistle ? 11 : 7} fill="url(#ht-brick)" />
        </>
      )}
      {whistle && (
        <path d={`M${-RX + 1},6 Q${-RX - 5},18 ${-RX + 8},26 M${RX - 1},6 Q${RX + 5},18 ${RX - 8},26`} stroke={k} strokeWidth={w * 0.7} fill="none" strokeLinecap="round" />
      )}
      {ex === "neutral" && (
        <>
          <circle cx={L} cy={ey} r={4.6} fill={k} />
          <circle cx={R} cy={ey} r={4.6} fill={k} />
        </>
      )}
      {ex === "angry" && (
        <>
          <path d={`M${L - 8},${ey - 4} L${L + 7},${ey} Q${L + 5},${ey + 7} ${L - 1},${ey + 7} Q${L - 7},${ey + 6} ${L - 8},${ey - 4}Z`} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
          <path d={`M${R + 8},${ey - 4} L${R - 7},${ey} Q${R - 5},${ey + 7} ${R + 1},${ey + 7} Q${R + 7},${ey + 6} ${R + 8},${ey - 4}Z`} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
          <circle cx={L} cy={ey + 2} r={2.8} fill={k} />
          <circle cx={R} cy={ey + 2} r={2.8} fill={k} />
        </>
      )}
      {ex === "shocked" && (
        <>
          <circle cx={L} cy={ey - 2} r={10.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.75} />
          <circle cx={R} cy={ey - 2} r={10.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.75} />
          <circle cx={L} cy={ey - 2} r={3.4} fill={k} />
          <circle cx={R} cy={ey - 2} r={3.4} fill={k} />
        </>
      )}
      {/* bushy brows */}
      {ex === "angry" ? (
        <path d={`M${L - 12},${ey - 16} L${L + 9},${ey - 6} L${L + 8},${ey - 1} L${L - 12},${ey - 10}Z M${R + 12},${ey - 16} L${R - 9},${ey - 6} L${R - 8},${ey - 1} L${R + 12},${ey - 10}Z`} fill={k} />
      ) : (
        <path
          d={
            ex === "shocked"
              ? `M${L - 11},${ey - 20} Q${L},${ey - 30} ${L + 10},${ey - 21} L${L + 9},${ey - 17} Q${L},${ey - 24} ${L - 10},${ey - 16}Z M${R + 11},${ey - 20} Q${R},${ey - 30} ${R - 10},${ey - 21} L${R - 9},${ey - 17} Q${R},${ey - 24} ${R + 10},${ey - 16}Z`
              : `M${L - 11},${ey - 11} Q${L},${ey - 18} ${L + 10},${ey - 12} L${L + 9},${ey - 8} Q${L},${ey - 13} ${L - 10},${ey - 7}Z M${R + 11},${ey - 11} Q${R},${ey - 18} ${R - 10},${ey - 12} L${R - 9},${ey - 8} Q${R},${ey - 13} ${R + 10},${ey - 7}Z`
          }
          fill={k}
        />
      )}
      {/* big nose */}
      <Plate d={ell(1, 7, 7.5, 7)} fill={ink.skin} w={w * 0.7} off={0} />
      {/* mouth under the moustache */}
      {!whistle && ex === "neutral" && ln("M-7,27 L7,27", 0.7)}
      {!whistle && ex === "angry" && (
        <>
          <rect x={-11} y={22} width={22} height={9} rx={2} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
          {ln("M-11,26.5 L11,26.5 M-4,22 L-4,31 M4,22 L4,31", 0.35)}
        </>
      )}
      {!whistle && ex === "shocked" && <path d={ell(0, 28, 7, 8)} fill={k} />}
      {/* handlebar moustache */}
      <path d="M0,14 Q-12,8 -22,14 Q-29,18 -33,10 Q-34,21 -24,22 Q-12,22 0,18 Q12,22 24,22 Q34,21 33,10 Q29,18 22,14 Q12,8 0,14Z" fill={k} />
    </g>
  );
};

const Kepi: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
  <g>
    <Plate d="M-29,-4 L-25,-50 Q0,-56 25,-50 L29,-4 Q0,-9 -29,-4Z" fill={ink.navy} w={w} off={off} />
    <path d="M10,-53 L25,-50 L29,-4 L14,-6Z" fill={ink.outline} opacity={0.3} />
    <Plate d="M-25,-50 Q0,-58 25,-50 Q0,-44 -25,-50Z" fill={ink.brick} w={w * 0.7} off={off * 0.5} />
    <Plate d="M-29,-20 Q0,-26 29,-20 L29,-4 Q0,-9 -29,-4Z" fill={ink.brick} w={w * 0.8} off={off * 0.5} />
    <path d="M-28,-22 Q0,-28 28,-22" stroke={ink.mustard} strokeWidth={3.4} fill="none" />
    {!lod && <path d="M-26,-43 Q0,-49 26,-43" stroke={ink.mustard} strokeWidth={2.4} fill="none" opacity={0.9} />}
    <circle cx={0} cy={-32} r={7} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
    {/* visor */}
    <Plate d="M-31,-4 Q0,-10 31,-4 Q33,7 0,11 Q-33,7 -31,-4Z" fill={ink.outline} w={w * 0.6} off={0} />
    {!lod && <path d="M-18,2 Q0,5 18,2" stroke={ink.paper} strokeWidth={2.4} fill="none" opacity={0.45} />}
  </g>
);

/** A 1920s Paris policeman: kepi, short cape, handlebar moustache, whistle and white baton. */
export const Gendarme: React.FC<GendarmeProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", expression = "neutral" }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const dir = facing === "left" ? -1 : 1;
  const sp = spec(pose);
  const SB: Pt = [-SH[0], SH[1]];
  const SF: Pt = [SH[0], SH[1]];
  const upper = `translate(0,${sp.drop}) rotate(${sp.lean} 0 ${HIP_Y})`;
  const headT = `translate(${HEAD[0]},${HEAD[1]}) rotate(${sp.headRot})`;

  const tunic = "M-44,-210 L44,-210 Q56,-186 52,-148 L54,-110 L-54,-110 L-52,-148 Q-56,-186 -44,-210Z";
  const cape = sp.run
    ? "M-22,-222 Q-70,-214 -104,-150 Q-118,-130 -92,-128 Q-20,-120 50,-140 Q60,-200 22,-222Z"
    : "M-22,-222 Q-62,-214 -68,-132 Q0,-120 68,-132 Q62,-214 22,-222Z";
  const arm = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={26} color={ink.navy} w={w} off={off} cuff={ink.navy2} />;
  const baton = sp.run ? (
    <g>
      <path d={`M${fmt(sp.armF.hand[0] - 6)},${fmt(sp.armF.hand[1] + 10)} L${fmt(sp.armF.hand[0] + 26)},${fmt(sp.armF.hand[1] - 52)}`} stroke={ink.outline} strokeWidth={9 + 2 * w} strokeLinecap="round" />
      <path d={`M${fmt(sp.armF.hand[0] - 6)},${fmt(sp.armF.hand[1] + 10)} L${fmt(sp.armF.hand[0] + 26)},${fmt(sp.armF.hand[1] - 52)}`} stroke={ink.paper} strokeWidth={9} strokeLinecap="round" />
    </g>
  ) : null;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {sp.run && <Motion d="M-112,-240 L-156,-240 M-118,-200 L-170,-200 M-112,-160 L-146,-160" w={w} />}
      <Leg l={sp.legB} width={29} color={ink.navy2} w={w} off={off} shoe="boot" />
      <Leg l={sp.legF} width={29} color={ink.navy2} w={w} off={off} shoe="boot" />
      {/* trouser side stripes */}
      {!lod &&
        [sp.legB, sp.legF].map((l, i) => (
          <path
            key={i}
            d={`M${l.hip[0]},${l.hip[1]} L${l.knee[0]},${l.knee[1]} L${l.foot[0]},${l.foot[1] - 18}`}
            stroke={ink.brick}
            strokeWidth={4}
            fill="none"
            strokeLinejoin="round"
            transform={`translate(${l.hip[0] < 0 ? -9 : 9},0)`}
          />
        ))}
      <g transform={upper}>
        {arm(SB, sp.armB)}
        {!sp.armFTop && arm(SF, sp.armF)}
        <Plate d={`M-12,${HEAD[1] + RY - 12} L12,${HEAD[1] + RY - 12} L12,-206 L-12,-206Z`} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
        <Plate d={tunic} fill={ink.navy} w={w} off={off} />
        <Plate d="M-54,-142 L54,-142 L54,-128 L-54,-128Z" fill={ink.outline} w={w * 0.6} off={0} />
        <rect x={-9} y={-144} width={18} height={18} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
        {[-120].map((by) => (
          <circle key={by} cx={0} cy={by} r={3.4} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} />
        ))}
        {/* cape */}
        <Plate d={cape} fill={ink.navy} w={w} off={off} />
        <path d={sp.run ? "M10,-220 Q56,-200 50,-140 L30,-136 Q38,-190 10,-220Z" : "M22,-222 Q62,-214 68,-132 L44,-128 Q44,-200 22,-222Z"} fill={ink.navy2} opacity={0.75} />
        {!lod && <path d={sp.run ? "M-60,-196 Q-80,-170 -88,-136 M-30,-200 Q-40,-170 -40,-128" : "M-36,-200 Q-48,-170 -50,-132 M36,-200 Q48,-170 50,-132"} stroke={ink.outline} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />}
        {/* collar with insignia */}
        <Plate d="M-24,-224 L24,-224 L20,-204 L0,-196 L-20,-204Z" fill={ink.navy} w={w * 0.8} off={off * 0.5} />
        <path d="M-17,-218 L-8,-218 L-8,-208 L-17,-208Z M17,-218 L8,-218 L8,-208 L17,-208Z" fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.35} />
        <circle cx={0} cy={-202} r={3.6} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} />
        {/* head */}
        <g transform={headT}>
          <Plate d={ell(-RX - 2, 4, 7, 10)} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
          <Plate d={ell(RX + 2, 4, 7, 10)} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
          <Plate d={ell(0, 2, RX, RY)} fill={ink.skin} w={w} off={off} />
          <Face ex={expression} whistle={!!sp.whistle} w={w} lod={lod} />
          <g transform={`translate(0,${-RY * 0.5}) scale(${RX / 32})`}>
            <Kepi w={w * (32 / RX)} off={off} lod={lod} />
          </g>
          {sp.whistle && (
            <g>
              <path d="M2,22 L34,26" stroke={ink.outline} strokeWidth={11 + 2 * w} strokeLinecap="round" />
              <path d="M2,22 L34,26" stroke={ink.mustard} strokeWidth={11} strokeLinecap="round" />
              <circle cx={30} cy={31} r={7} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
              <g stroke={ink.outline} strokeWidth={w * 0.8} strokeLinecap="round">
                <path d="M50,14 L66,6 M52,28 L72,28 M50,42 L66,50" />
              </g>
            </g>
          )}
        </g>
        {baton}
        {sp.armFTop && arm(SF, sp.armF)}
      </g>
    </g>
  );
};
