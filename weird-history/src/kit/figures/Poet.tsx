import React from "react";
import { ink } from "../palette";
import { ell, fmt, Limb, offFor, Plate, Pt, rot, strokeFor, useFigureId, useScreenScale } from "./shared";
import { Arm, useLn } from "./human";
import { HeadShape, HoseLeg, mix, Neck } from "./medieval";

/**
 * Ep 5 beat 9: a 1600s poet (after Alessandro Tassoni, who wrote "La Secchia Rapita" in 1622) writing his mock epic
 * at a lectern. Millstone ruff, navy doublet, paned trunk hose, upturned moustache and a pointed beard, a quill.
 */

/** The title band at the top of the hanging scroll, poet-local (facing right, scale 1): letter "THE STOLEN BUCKET" here. */
export const POET_SCROLL_TITLE = { x: 88, y: -194, width: 132, height: 38 };

export type PoetProps = {
  /** Foot centre of the poet (the lectern stands in front of him, toward his facing side). */
  x: number;
  y: number;
  /** 1 = about 300 px tall; the lectern and scroll reach 230 px in front of him. */
  scale?: number;
  facing?: "left" | "right";
  /** 0..1 how much of the scroll is written; the quill rides the end of the newest line. Animate it with the voice-over. */
  writing?: number;
};

const HIP_Y = -112;
const SH: Pt = [30, -196];
const HEAD: Pt = [0, -252];
const LINES = [-138, -116, -94, -72];
const LX0 = 98;
const LX1 = 210;

/** A wavy line of handwriting from x0 to x1 at y. */
const scribble = (x0: number, x1: number, y: number) => {
  const n = 9;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const px = x0 + ((x1 - x0) * i) / n;
    const py = y + (i % 2 === 0 ? -3 : 3) * (i % 3 === 0 ? 0.5 : 1);
    pts.push(`${i ? "L" : "M"}${fmt(px)},${fmt(py)}`);
  }
  return pts.join(" ");
};

export const Poet: React.FC<PoetProps> = ({ x, y, scale = 1, facing = "right", writing = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const id = useFigureId("poet");
  const ln = useLn(w);
  const dir = facing === "left" ? -1 : 1;
  const wr = Math.max(0, Math.min(1, writing));

  // writing progress → which line, how far along it; the quill tip rides the end
  const lineLen = LX1 - LX0;
  const total = wr * LINES.length;
  const cur = Math.min(LINES.length - 1, Math.floor(total));
  const frac = wr >= 1 ? 1 : total - cur;
  const tip: Pt = [LX0 + lineLen * frac, LINES[cur] - 2];
  // small up-down scratch while writing
  const jig = wr > 0 && wr < 1 ? Math.sin(wr * 160) * 3 : 0;
  const hand: Pt = [tip[0] + 8, tip[1] - 22 + jig];
  // the body leans 6° toward the desk; the writing arm is drawn unrotated so the quill meets the page exactly
  const shF = rot(SH, 6, [0, HIP_Y]);
  const elbow: Pt = [mix(shF[0], hand[0], 0.45) - 4, mix(shF[1], hand[1], 0.45) + 36];

  const scroll = "M84,-200 L224,-200 L224,-46 Q224,-30 208,-30 L100,-30 Q84,-30 84,-46Z";
  const doublet = "M-32,-208 L32,-208 Q42,-180 38,-142 Q30,-118 6,-110 L0,-104 L-6,-110 Q-30,-118 -38,-142 Q-42,-180 -32,-208Z";
  const trunk = "M-40,-128 Q-60,-104 -44,-84 Q0,-74 44,-84 Q60,-104 40,-128Z";

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {/* lectern: a slanted desk on a turned post */}
      <Plate d="M120,0 L200,0 L196,-12 L124,-12Z" fill={ink.khaki} w={w} off={off} />
      <Plate d="M152,-12 L168,-12 L166,-196 L154,-196Z" fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
      <Plate d="M70,-196 L232,-222 L236,-206 L74,-182Z" fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.4} />
      {/* inkwell */}
      <Plate d={`M196,-218 L218,-222 L220,-240 L198,-236Z`} fill={ink.outline} w={w * 0.6} off={0} />
      <Plate d={ell(209, -239, 12, 4)} fill={ink.navy} w={w * 0.5} off={0} />

      {/* legs and shoes */}
      <HoseLeg hip={[-12, HIP_Y]} knee={[-14, -62]} ankle={[-18, -12]} toe={-1} width={15} color={ink.navy} w={w * 0.9} off={off} ht="ht-navy" />
      <HoseLeg hip={[12, HIP_Y]} knee={[16, -62]} ankle={[20, -12]} toe={1} width={15} color={ink.navy} w={w * 0.9} off={off} ht="ht-navy" />

      <g transform={`rotate(6 0 ${HIP_Y})`}>
        {/* back arm: fist on the hip */}
        <Arm sh={[-SH[0], SH[1]]} a={{ elbow: [-62, -160], hand: [-36, -128], shape: "fist" }} width={18} color={ink.navy} w={w} off={off} cuff={ink.paper} handR={10} ht="ht-navy" />
        {/* paned trunk hose */}
        <defs>
          <clipPath id={`${id}-tr`}>
            <path d={trunk} />
          </clipPath>
        </defs>
        <Plate d={trunk} fill={ink.navy2} w={w} off={off} />
        <g clipPath={`url(#${id}-tr)`} transform={`translate(${off},${off * 0.7})`}>
          {[-34, -14, 6, 26].map((px) => (
            <rect key={px} x={px} y={-130} width={8} height={50} fill={ink.mustard} />
          ))}
        </g>
        <path d={trunk} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
        <Neck headY={HEAD[1]} ry={34} collarY={-204} hw={9} w={w} off={off} />
        {/* peascod doublet with a row of mustard buttons */}
        <Plate d={doublet} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
        {[-196, -180, -164, -148, -132].map((by) => (
          <circle key={by} cx={0} cy={by} r={lod ? 4 : 3.4} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.3} />
        ))}
        <Plate d="M-36,-136 Q0,-118 36,-136 L34,-126 Q0,-108 -34,-126Z" fill={ink.mustard} w={w * 0.5} off={0} />
        {/* head */}
        <g transform={`translate(${HEAD[0]},${HEAD[1]}) rotate(10)`}>
          {/* hair at the back and sides, a high forehead */}
          <path d="M-34,14 Q-44,-24 -26,-38 Q-4,-48 10,-40 Q-14,-36 -20,-22 Q-26,-8 -24,12Z" fill={ink.outline} />
          <HeadShape rx={30} ry={34} w={w} off={off} />
          <path d="M-31,10 Q-36,-14 -26,-28 L-20,-6 Q-24,2 -31,10Z M31,10 Q34,-10 28,-22 L22,-4Z" fill={ink.outline} />
          {/* eyes on the page, one brow arched in concentration */}
          <circle cx={-10} cy={4} r={3.6} fill={ink.outline} />
          <circle cx={15} cy={4} r={3.6} fill={ink.outline} />
          {ln("M-19,-8 Q-11,-12 -3,-9 M7,-12 Q15,-20 23,-11", 0.8)}
          {ln("M-1,6 Q5,13 8,10", 0.6)}
          {!lod && <circle cx={20} cy={14} r={6} fill="url(#ht-brick)" />}
        </g>
        {/* the millstone ruff */}
        <Plate d={ell(2, -208, 50, 17)} fill={ink.paper} w={w} off={off * 0.5} />
        {!lod && (
          <g stroke={ink.outline} strokeWidth={w * 0.35} fill="none">
            {Array.from({ length: 11 }).map((_, i) => {
              const a = Math.PI * (0.08 + (0.84 * i) / 10);
              const px = 2 - Math.cos(a) * 46;
              const py = -208 + Math.sin(a) * 14;
              return <path key={i} d={`M${fmt(px)},${fmt(py - 10)} Q${fmt(px + 4)},${fmt(py - 3)} ${fmt(px)},${fmt(py + 2)}`} />;
            })}
            <path d={`M-40,-212 Q2,-196 44,-212`} opacity={0.6} />
          </g>
        )}
        {/* upturned moustache and pointed beard over the ruff */}
        <g transform={`translate(${HEAD[0]},${HEAD[1]}) rotate(10)`}>
          <path d="M-18,22 Q-6,30 0,46 Q6,30 18,22 Q10,24 0,24 Q-10,24 -18,22Z" fill={ink.outline} />
          <path d="M-2,16 Q-14,12 -20,18 Q-26,22 -26,14 Q-22,22 -14,18 Q-8,16 -2,20Z M4,16 Q16,12 22,18 Q28,22 28,13 Q24,22 16,18 Q10,16 4,20Z" fill={ink.outline} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
        </g>
      </g>

      {/* the scroll spilling over the desk, written as he goes */}
      <Plate d={scroll} fill={ink.paper} w={w} off={off} />
      <path d={scroll} fill="url(#ht-khaki)" opacity={0.18} />
      <Plate d="M78,-206 L230,-206 L230,-192 L78,-192Z" fill={ink.mustard} w={w * 0.8} off={off * 0.4} />
      <Plate d="M80,-38 L228,-38 L228,-22 L80,-22Z" fill={ink.mustard} w={w * 0.8} off={off * 0.4} />
      {!lod && <path d={`M${POET_SCROLL_TITLE.x + 6},-150 L${POET_SCROLL_TITLE.x + POET_SCROLL_TITLE.width - 6},-150`} stroke={ink.brick} strokeWidth={3} />}
      {LINES.map((ly, i) => {
        const shown = i < cur ? 1 : i === cur ? frac : 0;
        if (shown <= 0) return null;
        return (
          <path
            key={ly}
            d={scribble(LX0, LX1, ly)}
            stroke={ink.outline}
            strokeWidth={w * 0.45}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={`${fmt(shown)} 2`}
          />
        );
      })}

      {/* front arm with the quill */}
      <g>
        <Limb d={`M${fmt(tip[0])},${fmt(tip[1])} L${fmt(tip[0] + 34)},${fmt(tip[1] - 74)}`} width={3} color={ink.outline} w={w * 0.4} off={0} />
        <path
          d={`M${fmt(tip[0] + 12)},${fmt(tip[1] - 26)} Q${fmt(tip[0] + 10)},${fmt(tip[1] - 70)} ${fmt(tip[0] + 44)},${fmt(tip[1] - 96)} Q${fmt(tip[0] + 40)},${fmt(tip[1] - 50)} ${fmt(tip[0] + 18)},${fmt(tip[1] - 24)}Z`}
          fill={ink.paper}
          stroke={ink.outline}
          strokeWidth={w * 0.6}
          strokeLinejoin="round"
        />
        {!lod && <path d={`M${fmt(tip[0] + 15)},${fmt(tip[1] - 28)} Q${fmt(tip[0] + 22)},${fmt(tip[1] - 64)} ${fmt(tip[0] + 42)},${fmt(tip[1] - 92)}`} stroke={ink.brick} strokeWidth={2.2} fill="none" />}
        <Arm sh={shF} a={{ elbow, hand, shape: "grip", handDeg: -60 }} width={18} color={ink.navy} w={w} off={off} cuff={ink.paper} handR={10} ht="ht-navy" />
      </g>
    </g>
  );
};
