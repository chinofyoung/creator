import React from "react";
import { ink } from "../palette";
import { ell, fmt, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
import { Hand, useLn } from "./human";
import { HeadShape, Neck } from "./medieval";
import { Bicorne, BootLeg, dirOf, Facing, Sleeve } from "./napoleonic";

/**
 * Ep 6 beat 3 / 9: Marshal Berthier, Napoleon's chief of staff. Taller and lankier than Napoleon: a plumed bicorne,
 * a navy marshal's coat with mustard-embroidered collar and cuffs, a mustard sash, paper breeches, tall boots, curly hair,
 * a long nose, and a clipboard (anachronistic on purpose: he is the organiser). Scale 1 ≈ 350 px tall to the plume.
 */

export type BerthierPose = "stand" | "tick";

export type BerthierProps = {
  /** Foot centre. */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /** "stand": clipboard held to his chest, other arm at his side. "tick": quill on the list, ticking. */
  pose?: BerthierPose;
  /** 0..1 loop phase for "tick" (the quill flicks a tick), e.g. (f/18)%1. */
  phase?: number;
  /** How many list lines are ticked (0..5). Default 3. */
  ticks?: number;
};

const HIP_Y = -134;
const SH_Y = -222;
const HEAD: Pt = [0, -270];
const LINES = [-196, -180, -164, -148, -132];
/** Clipboard sheet, Berthier-local. */
const BOARD = { x0: 18, x1: 82, y0: -214, y1: -118 };

export const Berthier: React.FC<BerthierProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", phase = 0, ticks = 3 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const dir = dirOf(facing);
  const ln = useLn(w);
  const k = ink.outline;
  const shB: Pt = [-28, SH_Y];
  const shF: Pt = [28, SH_Y];
  const n = Math.max(0, Math.min(LINES.length, Math.round(ticks)));
  // quill tip rides the next unticked line; a little flick with the phase
  const flick = Math.sin(Math.PI * 2 * phase);
  const tipLine = LINES[Math.min(LINES.length - 1, n)];
  const tip: Pt = [BOARD.x0 + 14 + flick * 4, tipLine - 2 - Math.max(0, flick) * 6];

  const coat = "M-34,-226 L34,-226 Q44,-180 40,-140 L54,-70 L18,-70 L0,-128 L-18,-70 L-54,-70 L-40,-140 Q-44,-180 -34,-226Z";
  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {/* legs */}
      <BootLeg hip={[-11, HIP_Y]} knee={[-14, -72]} ankle={[-18, -12]} toe={-1} width={18} w={w} off={off} />
      <BootLeg hip={[11, HIP_Y]} knee={[15, -72]} ankle={[20, -12]} toe={1} width={18} w={w} off={off} />

      {/* back arm: holds the clipboard's left edge to his chest */}
      <Sleeve sh={shB} elbow={[-30, -150]} hand={[BOARD.x0 - 2, -152]} shape={null} width={19} color={ink.navy} ht="ht-navy" htOpacity={0.3} cuff={ink.mustard} w={w} off={off} handR={10} />

      {/* coat with tails, white waistcoat, mustard sash */}
      <Plate d={coat} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
      <Plate d="M-12,-222 L12,-222 L14,-132 L-14,-132Z" fill={ink.paper} w={w * 0.85} off={off * 0.5} />
      {!lod && [-210, -192, -174, -156].map((by) => <circle key={by} cx={0} cy={by} r={3} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />)}
      <Plate d="M-40,-150 Q0,-138 40,-150 L40,-134 Q0,-122 -40,-134Z" fill={ink.mustard} w={w * 0.8} off={off * 0.5} />
      {/* lapel embroidery */}
      {!lod && <path d="M-26,-218 Q-20,-196 -24,-170 M26,-218 Q20,-196 24,-170" stroke={ink.mustard} strokeWidth={w * 0.8} fill="none" strokeLinecap="round" />}
      {/* gold epaulettes */}
      <Plate d={ell(-30, -222, 15, 7)} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
      <Plate d={ell(30, -222, 15, 7)} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
      {!lod && <path d="M-42,-218 L-42,-206 M-36,-216 L-36,-204 M-30,-216 L-30,-204 M-24,-216 L-24,-204 M-18,-218 L-18,-206 M18,-218 L18,-206 M24,-216 L24,-204 M30,-216 L30,-204 M36,-216 L36,-204 M42,-218 L42,-206" stroke={ink.mustard} strokeWidth={2.4} />}

      <Neck headY={HEAD[1]} ry={36} collarY={-228} hw={10} w={w} off={off} />
      {/* high embroidered collar and cravat */}
      <Plate d="M-18,-246 L18,-246 L16,-226 L-16,-226Z" fill={ink.navy} w={w * 0.8} off={off * 0.4} />
      {!lod && <path d="M-14,-238 L14,-238" stroke={ink.mustard} strokeWidth={3} />}
      <Plate d={ell(0, -228, 12, 6)} fill={ink.paper} w={w * 0.7} off={off * 0.4} />

      {/* head: long face, curly hair, sideburns, a long nose */}
      <g transform={`translate(${HEAD[0]},${HEAD[1]}) rotate(4)`}>
        <path d="M-36,10 Q-46,-6 -38,-20 Q-44,-30 -30,-34 L-22,-6 Q-30,0 -36,10Z" fill={k} />
        <path d="M34,8 Q44,-6 36,-20 Q42,-30 28,-34 L22,-6Z" fill={k} />
        <HeadShape rx={27} ry={36} w={w} off={off} />
        {/* sideburns */}
        <path d="M-27,-8 L-20,-8 L-21,18 L-27,12Z M27,-8 L21,-8 L22,18 L27,12Z" fill={k} />
        {/* curls at the brow */}
        {[-16, -4, 8, 18].map((cx) => (
          <circle key={cx} cx={cx} cy={-26} r={6.5} fill={k} />
        ))}
        {/* busy, attentive eyes on the list */}
        <circle cx={-6} cy={-2} r={3.8} fill={k} />
        <circle cx={15} cy={-2} r={3.8} fill={k} />
        {ln("M-14,-12 Q-6,-16 1,-12 M8,-13 Q15,-17 22,-12", 0.8)}
        <path d="M4,0 Q18,18 14,22 Q8,24 4,20" fill={ink.skin} stroke={k} strokeWidth={w * 0.65} strokeLinejoin="round" />
        {ln("M-2,30 Q6,33 13,29", 0.75)}
        {!lod && <circle cx={22} cy={14} r={6} fill="url(#ht-brick)" />}
        <g transform="translate(0,-14) scale(0.92)">
          <Bicorne w={w / 0.92} off={off} lod={lod} plume />
        </g>
      </g>

      {/* the clipboard, held in front of the chest */}
      <Plate d={`M${BOARD.x0 - 6},${BOARD.y0 - 6} L${BOARD.x1 + 6},${BOARD.y0 - 6} L${BOARD.x1 + 6},${BOARD.y1 + 6} L${BOARD.x0 - 6},${BOARD.y1 + 6}Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
      <Plate d={`M${BOARD.x0},${BOARD.y0 + 4} L${BOARD.x1},${BOARD.y0 + 4} L${BOARD.x1},${BOARD.y1} L${BOARD.x0},${BOARD.y1}Z`} fill={ink.paper} w={w * 0.6} off={0} />
      <Plate d={`M${(BOARD.x0 + BOARD.x1) / 2 - 12},${BOARD.y0 - 10} L${(BOARD.x0 + BOARD.x1) / 2 + 12},${BOARD.y0 - 10} L${(BOARD.x0 + BOARD.x1) / 2 + 10},${BOARD.y0 + 2} L${(BOARD.x0 + BOARD.x1) / 2 - 10},${BOARD.y0 + 2}Z`} fill={ink.mustard} w={w * 0.6} off={0} />
      {LINES.map((ly, i) => (
        <g key={ly}>
          <rect x={BOARD.x0 + 6} y={ly - 5} width={9} height={9} fill="none" stroke={k} strokeWidth={w * 0.3} />
          <path d={`M${BOARD.x0 + 22},${ly} L${BOARD.x1 - 6},${ly}`} stroke={k} strokeWidth={w * 0.3} opacity={0.6} />
          {i < n && <path d={`M${BOARD.x0 + 5},${ly - 1} L${BOARD.x0 + 10},${ly + 5} L${BOARD.x0 + 19},${ly - 9}`} stroke={ink.brick} strokeWidth={Math.max(3, w * 0.55)} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        </g>
      ))}
      <Hand at={[BOARD.x0 - 2, -152]} deg={-90} shape="grip" w={w} off={off} r={10} />

      {/* front arm */}
      {pose === "tick" ? (
        <g>
          <path d={`M${fmt(tip[0])},${fmt(tip[1])} L${fmt(tip[0] + 10)},${fmt(tip[1] - 14)}`} stroke={k} strokeWidth={w * 0.6} strokeLinecap="round" />
          <path
            d={`M${fmt(tip[0] + 8)},${fmt(tip[1] - 12)} Q${fmt(tip[0] + 24)},${fmt(tip[1] - 44)} ${fmt(tip[0] + 62)},${fmt(tip[1] - 50)} Q${fmt(tip[0] + 40)},${fmt(tip[1] - 24)} ${fmt(tip[0] + 14)},${fmt(tip[1] - 8)}Z`}
            fill={ink.paper}
            stroke={k}
            strokeWidth={w * 0.6}
            strokeLinejoin="round"
          />
          <Sleeve sh={shF} elbow={[60, -160]} hand={[tip[0] + 18, tip[1] - 16]} shape="grip" handDeg={-150} width={19} color={ink.navy} ht="ht-navy" htOpacity={0.3} cuff={ink.mustard} w={w} off={off} handR={10} />
        </g>
      ) : (
        <Sleeve sh={shF} elbow={[48, -172]} hand={[50, -128]} shape="fist" width={19} color={ink.navy} ht="ht-navy" htOpacity={0.3} cuff={ink.mustard} w={w} off={off} handR={10} />
      )}
    </g>
  );
};
