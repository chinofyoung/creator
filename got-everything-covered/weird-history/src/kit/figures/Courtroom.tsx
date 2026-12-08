import React from "react";
import { ink } from "../palette";
import { bodyFont } from "../fonts";
import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
import { Arm, ArmSpec } from "./human";
import { HeadShape, ik, Neck } from "./medieval";

/**
 * Ep 4 courtroom props: the judge's bench, the judge with a falling gavel, and the tank blueprint.
 *
 * Layering: draw <JudgeBench/> first, then <Judge/> on the bench top:
 *   <JudgeBench x={bx} y={by} scale={s} />
 *   <Judge x={bx} y={by - BENCH_TOP * s} scale={s} gavel={g} />
 * The judge's robe ends flat at the desk line, so he reads as seated behind it; the gavel and
 * sound block sit on the desk.
 */

/** Height of the bench's desk top above its base, in bench-local units. */
export const BENCH_TOP = 300;

export type JudgeBenchProps = {
  /** Base centre (floor point), in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 560 px wide and 300 px tall. */
  scale?: number;
};

/** A raised courtroom bench: dark panelled wood, a desk ledge and a seal. */
export const JudgeBench: React.FC<JudgeBenchProps> = ({ x, y, scale = 1 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const sw = Math.max(1.4, 2 * Math.sqrt(screen)) / Math.abs(scale);
  const W = 270;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* back wall panel and the flag-less wainscot behind */}
      <Plate d={`M${-W},0 L${-W},${-BENCH_TOP + 10} L${W},${-BENCH_TOP + 10} L${W},0 Z`} fill={ink.brick} w={w} off={off} ht="ht-navy" htOpacity={0.55} />
      {/* recessed panels */}
      {[-180, -60, 60, 180].map((px) => (
        <g key={px}>
          <Plate d={`M${px - 48},-30 L${px + 48},-30 L${px + 48},-230 L${px - 48},-230 Z`} fill={ink.brick} w={w * 0.6} off={off * 0.4} ht="ht-brick" htOpacity={0.4} />
          {!lod && <path d={`M${px - 40},-38 L${px - 40},-222 L${px + 40},-222`} stroke={ink.mustard} strokeWidth={sw * 1.4} fill="none" opacity={0.6} />}
        </g>
      ))}
      {/* seal */}
      <circle cx={0} cy={-140} r={44} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.8} />
      <circle cx={0} cy={-140} r={32} fill="none" stroke={ink.outline} strokeWidth={sw * 1.4} />
      <path d="M0,-162 L6,-146 L22,-146 L9,-136 L14,-120 L0,-130 L-14,-120 L-9,-136 L-22,-146 L-6,-146 Z" fill={ink.brick} stroke={ink.outline} strokeWidth={sw} strokeLinejoin="round" />
      {/* plinth */}
      <Plate d={`M${-W - 12},0 L${W + 12},0 L${W + 12},-22 L${-W - 12},-22 Z`} fill={ink.navy} w={w * 0.8} off={off * 0.5} />
      {/* desk ledge */}
      <Plate d={`M${-W - 20},${-BENCH_TOP + 16} L${W + 20},${-BENCH_TOP + 16} L${W + 20},${-BENCH_TOP} L${-W - 20},${-BENCH_TOP} Z`} fill={ink.navy} w={w * 0.9} off={off * 0.5} />
      {!lod && <path d={`M${-W - 12},${-BENCH_TOP + 4} L${W + 12},${-BENCH_TOP + 4}`} stroke={ink.paper} strokeWidth={3} opacity={0.4} />}
    </g>
  );
};

export type JudgeProps = {
  /** Centre of the desk line he sits behind (his robe ends here), in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 300 px from the desk to the top of his chair (match the bench scale). */
  scale?: number;
  /** Which way he faces / strikes. Default "right". */
  facing?: "left" | "right";
  /** 0 = gavel raised high, 1 = struck down on the sound block (impact lines from 0.9). */
  gavel?: number;
};

/** The judge is drawn 1.3× his local units so he fills a bench of the same scale. */
const JUDGE_K = 1.3;
const J_SH: Pt = [44, -130];
const J_HEAD: Pt = [0, -186];

/** An elderly judge in a black robe with white bands, gavel in hand. */
export const Judge: React.FC<JudgeProps> = ({ x, y, scale = 1, facing = "right", gavel = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen * JUDGE_K, Math.abs(scale) * JUDGE_K);
  const off = offFor(screen * JUDGE_K, Math.abs(scale) * JUDGE_K);
  const lod = screen * JUDGE_K < 0.45;
  const dir = facing === "left" ? -1 : 1;
  const g = Math.max(0, Math.min(1, gavel));
  const ease = g * g; // accelerates into the strike
  const SB: Pt = [-J_SH[0], J_SH[1]];
  const SF: Pt = J_SH;
  // front hand swings from raised (up and back) to the block
  const th = ((-62 + 112 * ease) * Math.PI) / 180;
  const reach = 96;
  const hand: Pt = [SF[0] + 18 + Math.cos(th) * reach, SF[1] + Math.sin(th) * reach];
  const elbow = ik(SF, hand, 56, 52, th < -0.4 ? -1 : 1);
  const armF: ArmSpec = { elbow, hand, shape: "grip", handDeg: (th * 180) / Math.PI + 90 };
  const armB: ArmSpec = { elbow: [SB[0] + 6, -40], hand: [SB[0] + 46, -10], shape: "open", handDeg: 10 };
  // gavel along the hand's grip direction (perpendicular to the swing radius)
  const gd = th + Math.PI / 2;
  const gEnd: Pt = [hand[0] + Math.cos(gd) * 46, hand[1] + Math.sin(gd) * 46];
  const block: Pt = [SF[0] + 18 + Math.cos((50 * Math.PI) / 180) * reach + Math.cos((140 * Math.PI) / 180) * 46, -2];
  const robe = "M-58,0 L-60,-110 Q-56,-142 -32,-146 L32,-146 Q56,-142 60,-110 L58,0 Z";
  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir * JUDGE_K},${scale * JUDGE_K})`}>
      {/* high-backed chair */}
      <Plate d="M-74,0 L-74,-210 Q0,-246 74,-210 L74,0 Z" fill={ink.brick} w={w} off={off} ht="ht-navy" htOpacity={0.6} />
      <Arm sh={SB} a={armB} width={30} color={ink.outline} w={w} off={off} cuff={ink.paper} handR={12} />
      <Neck headY={J_HEAD[1]} ry={34} collarY={-144} hw={15} w={w} off={off} />
      <Plate d={robe} fill={ink.outline} w={w} off={0} />
      {!lod && <path d="M-30,-130 Q-38,-60 -34,-4 M30,-130 Q38,-60 34,-4" stroke={ink.navy2} strokeWidth={4} fill="none" opacity={0.8} />}
      {/* white bands */}
      <path d="M-24,-148 L0,-118 L24,-148 Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
      <path d="M-8,-124 L-10,-92 L-1,-92 L-1,-120 Z M8,-124 L10,-92 L1,-92 L1,-120 Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinejoin="round" />
      <g transform={`translate(${J_HEAD[0]},${J_HEAD[1]})`}>
        <HeadShape rx={30} ry={34} w={w} off={off} />
        {/* white hair at the sides, bald crown, white brows */}
        <path d="M-32,10 Q-38,-22 -20,-28 L-20,-6 Q-26,0 -32,10Z M32,10 Q38,-22 20,-28 L20,-6 Q26,0 32,10Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
        {/* a calm, dignified face: skin-ink head, neutral eyes, thin paper-lensed spectacles */}
        {!lod ? (
          <g stroke={ink.outline} strokeLinecap="round" fill="none">
            <circle cx={-20} cy={14} r={6} fill="url(#ht-brick)" stroke="none" />
            <circle cx={20} cy={14} r={6} fill="url(#ht-brick)" stroke="none" />
            <circle cx={-12} cy={1} r={3.4} fill={ink.outline} stroke="none" />
            <circle cx={12} cy={1} r={3.4} fill={ink.outline} stroke="none" />
            <path d="M-19,-13 Q-12,-16 -5,-13 M5,-13 Q12,-16 19,-13" strokeWidth={w * 0.3} />
            <path d="M-1,6 Q4,12 6,9" strokeWidth={w * 0.3} />
            <path d="M-7,22 Q0,24 7,22" strokeWidth={w * 0.32} />
          </g>
        ) : (
          <circle cx={14} cy={0} r={4} fill={ink.outline} />
        )}
        {!lod && (
          <g stroke={ink.outline} strokeWidth={w * 0.28} strokeLinecap="round">
            <circle cx={-12} cy={1} r={8.5} fill={ink.paper} fillOpacity={0.3} />
            <circle cx={12} cy={1} r={8.5} fill={ink.paper} fillOpacity={0.3} />
            <path d="M-3.5,0 Q0,-3 3.5,0 M-20.5,0 L-29,-3 M20.5,0 L29,-3" fill="none" />
          </g>
        )}
      </g>
      {/* sound block on the desk */}
      <Plate d={ell(block[0], -8, 26, 9)} fill={ink.khaki} w={w * 0.7} off={off * 0.4} />
      <Plate d={`M${fmt(block[0] - 26)},-8 L${fmt(block[0] + 26)},-8 L${fmt(block[0] + 26)},0 L${fmt(block[0] - 26)},0 Z`} fill={ink.khaki} w={w * 0.6} off={off * 0.3} />
      {/* front arm with gavel */}
      <Arm sh={SF} a={armF} width={30} color={ink.outline} w={w} off={off} cuff={ink.paper} handR={12} />
      <Limb d={`M${fmt(hand[0])},${fmt(hand[1])} L${fmt(gEnd[0])},${fmt(gEnd[1])}`} width={8} color={ink.mustard} w={w * 0.7} off={off * 0.3} />
      <g transform={`translate(${fmt(gEnd[0])},${fmt(gEnd[1])}) rotate(${fmt((gd * 180) / Math.PI)})`}>
        <Plate d="M-6,-24 L16,-24 L16,24 L-6,24 Z" fill={ink.brick} w={w * 0.8} off={off * 0.4} />
        <path d="M-6,-14 L16,-14 M-6,14 L16,14" stroke={ink.mustard} strokeWidth={4} />
      </g>
      {g > 0.9 && (
        <g stroke={ink.outline} strokeWidth={w * 0.8} strokeLinecap="round" opacity={Math.min(1, (g - 0.9) * 10)}>
          <path d={`M${fmt(block[0] - 44)},-22 L${fmt(block[0] - 66)},-40 M${fmt(block[0])},-30 L${fmt(block[0])},-56 M${fmt(block[0] + 44)},-22 L${fmt(block[0] + 66)},-40`} />
        </g>
      )}
    </g>
  );
};

export type BlueprintProps = {
  /** Bottom centre of the sheet, in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 400 × 290 px. */
  scale?: number;
  /** Stamp text across the drawing (true = "UNSAFE"). Omit for a clean sheet. */
  stamp?: string | boolean;
  /** 0..1 stamp slam: grows from 1.5× to 1× and fades in. Default 1. */
  stampProgress?: number;
  /** Small caption in the title block. Default "MOLASSES TANK · 1915". */
  title?: string;
};

/** A blueprint of the tank: navy sheet, paper line drawing, a title block and an optional stamp. */
export const Blueprint: React.FC<BlueprintProps> = ({ x, y, scale = 1, stamp, stampProgress = 1, title = "MOLASSES TANK · 1915" }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const id = useFigureId("bp");
  const lw = Math.max(1.4, 2.2 * Math.sqrt(screen)) / Math.abs(scale);
  const W = 200;
  const H = 290;
  const sheet = `M${-W},0 L${-W},${-H} L${W},${-H} L${W},0 Z`;
  const text = stamp === true ? "UNSAFE" : typeof stamp === "string" ? stamp : "";
  const sp = Math.max(0, Math.min(1, stampProgress));
  const sScale = 1.5 - 0.5 * sp;
  const sw = text.length * 34 + 50;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <defs>
        <clipPath id={`${id}-sheet`}>
          <path d={sheet} />
        </clipPath>
      </defs>
      <Plate d={sheet} fill={ink.navy2} w={w} off={off} />
      <g clipPath={`url(#${id}-sheet)`}>
        {/* grid */}
        <g stroke={ink.paper} strokeWidth={lw * 0.5} opacity={0.22}>
          {Array.from({ length: 20 }).map((_, i) => (
            <path key={`v${i}`} d={`M${-W + i * 20},${-H} L${-W + i * 20},0`} />
          ))}
          {Array.from({ length: 15 }).map((_, i) => (
            <path key={`h${i}`} d={`M${-W},${-H + i * 20} L${W},${-H + i * 20}`} />
          ))}
        </g>
        {/* tank elevation */}
        <g stroke={ink.paper} fill="none" strokeWidth={lw * 1.3} strokeLinejoin="round">
          <path d="M-130,-50 L-130,-200 Q-60,-188 10,-200 L10,-50 Q-60,-38 -130,-50 Z" />
          <path d="M-136,-200 L-66,-236 L16,-200" />
          {[-80, -110, -140, -170].map((yy) => (
            <path key={yy} d={`M-130,${yy} Q-60,${yy + 10} 10,${yy}`} strokeWidth={lw * 0.7} />
          ))}
          {!lod &&
            [-100, -60, -20].map((xx) => <path key={xx} d={`M${xx},-200 L${xx},-50`} strokeWidth={lw * 0.5} strokeDasharray="4 4" />)}
          {/* dimension lines */}
          <path d="M-130,-30 L10,-30 M-130,-36 L-130,-24 M10,-36 L10,-24" strokeWidth={lw * 0.7} />
          <path d="M30,-50 L30,-200 M24,-50 L36,-50 M24,-200 L36,-200" strokeWidth={lw * 0.7} />
        </g>
        {!lod && (
          <g fontFamily={bodyFont} fontWeight={500} fill={ink.paper}>
            <text x={-60} y={-14} textAnchor="middle" fontSize={15}>
              90 FT
            </text>
            <text x={42} y={-120} fontSize={15}>
              50 FT
            </text>
          </g>
        )}
        {/* title block */}
        <path d={`M60,-70 L${W - 14},-70 L${W - 14},-14 L60,-14 Z M60,-42 L${W - 14},-42`} stroke={ink.paper} strokeWidth={lw} fill="none" />
        {!lod && (
          <text x={(60 + W - 14) / 2} y={-50} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={13} fill={ink.paper}>
            {title}
          </text>
        )}
        {!lod && <path d={`M70,-28 L${W - 30},-28`} stroke={ink.paper} strokeWidth={lw * 0.7} strokeDasharray="10 4" />}
        {/* curled corner shadow */}
        <path d={`M${W - 40},${-H} L${W},${-H} L${W},${-H + 40} Z`} fill="url(#ht-navy)" opacity={0.8} />
      </g>
      <path d={`M${W - 34},${-H} L${W},${-H + 34} L${W - 34},${-H + 34} Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.7} strokeLinejoin="round" />
      {/* drawing pins */}
      {[[-W + 16, -H + 16], [W - 50, -H + 16], [-W + 16, -16], [W - 16, -16]].map(([px, py]) => (
        <circle key={`${px}${py}`} cx={px} cy={py} r={7} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.5} />
      ))}
      {text && sp > 0 && (
        <g transform={`translate(0,${-H / 2}) rotate(-12) scale(${fmt(sScale)})`} opacity={Math.min(0.95, sp * 2)}>
          <rect x={-sw / 2} y={-42} width={sw} height={84} fill="none" stroke={ink.brick} strokeWidth={9} />
          <rect x={-sw / 2 + 10} y={-32} width={sw - 20} height={64} fill="none" stroke={ink.brick} strokeWidth={3} />
          <text x={0} y={22} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={60} letterSpacing={3} fill={ink.brick}>
            {text}
          </text>
        </g>
      )}
    </g>
  );
};
