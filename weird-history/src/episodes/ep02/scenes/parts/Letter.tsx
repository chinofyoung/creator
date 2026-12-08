import React from "react";
import { interpolate } from "remotion";
import { ink } from "../../../../kit/palette";
import { bodyFont, titleFont } from "../../../../kit/fonts";
import { enter } from "../../../ep01/scenes/parts/Backdrop";

const LX = 175;
const LY = 300;
const LW = 600;
const LH = 820;
const LINES = 9;
const LINE_Y0 = LY + 330;
const LINE_GAP = 46;

/** Width of handwritten line i (deterministic, ragged right). */
const lineW = (i: number) => (i === LINES - 1 ? 260 : 470 - ((i * 37) % 90));

/**
 * The forged official letter on a desk, letter-local frame `f`: the handwriting writes itself
 * line by line behind a quill until `writeEnd`; at `sealAt` a brick wax seal drops on.
 */
export const ForgedLetter: React.FC<{ f: number; writeEnd: number; sealAt: number }> = ({ f, writeEnd, sealAt }) => {
  const prog = interpolate(f, [4, writeEnd], [0, LINES], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cur = Math.min(LINES - 1, Math.floor(prog));
  const frac = prog >= LINES ? 1 : prog - cur;
  const quillX = LX + 60 + lineW(cur) * frac;
  const quillY = LINE_Y0 + cur * LINE_GAP;
  const pSeal = enter(f, sealAt, 9, 240);
  const sealS = f >= sealAt ? interpolate(pSeal, [0, 1], [2.2, 1]) : 0;
  const lines: React.ReactNode[] = [];
  for (let i = 0; i < LINES; i++) {
    const shown = i < cur ? 1 : i === cur ? frac : 0;
    if (shown <= 0) continue;
    const len = lineW(i) * shown;
    // a looping "handwriting" squiggle clipped to the written length
    let d = `M${LX + 60},${LINE_Y0 + i * LINE_GAP}`;
    for (let x = 0; x < len; x += 14) d += ` q7,${(x / 14) % 2 ? 9 : -12} 14,0`;
    lines.push(<path key={i} d={d} stroke={ink.navy} strokeWidth={4} fill="none" strokeLinecap="round" />);
  }
  const writing = f < writeEnd + 4;
  return (
    <g>
      {/* desk */}
      <rect x={0} y={0} width={1080} height={1920} fill={ink.brick} />
      <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.22} />
      {[260, 620, 980, 1340, 1700].map((y) => (
        <path key={y} d={`M0,${y} Q540,${y + 40} 1080,${y - 10}`} stroke={ink.outline} strokeWidth={4} opacity={0.3} fill="none" />
      ))}
      {/* blotter */}
      <rect x={95} y={220} width={760} height={1040} rx={10} fill={ink.navy} stroke={ink.outline} strokeWidth={7} />
      {/* the letter */}
      <g transform={`rotate(-2.5 ${LX + LW / 2} ${LY + LH / 2})`}>
        <rect x={LX + 12} y={LY + 14} width={LW} height={LH} fill={ink.outline} />
        <rect x={LX} y={LY} width={LW} height={LH} fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
        {/* letterhead */}
        <circle cx={LX + LW / 2} cy={LY + 90} r={44} fill="none" stroke={ink.navy} strokeWidth={6} />
        <path d={`M${LX + LW / 2},${LY + 58} l10,22 l24,2 l-18,16 l6,24 l-22,-13 l-22,13 l6,-24 l-18,-16 l24,-2 Z`} fill={ink.navy} />
        <text x={LX + LW / 2} y={LY + 190} textAnchor="middle" fontFamily={titleFont} fontSize={50} letterSpacing={3} fill={ink.navy}>
          RÉPUBLIQUE FRANÇAISE
        </text>
        <text x={LX + LW / 2} y={LY + 236} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={28} letterSpacing={6} fill={ink.brick}>
          OFFICIAL · CONFIDENTIAL
        </text>
        <path d={`M${LX + 50},${LY + 266} L${LX + LW - 50},${LY + 266}`} stroke={ink.navy} strokeWidth={4} />
        {lines}
        {/* signature line */}
        <path d={`M${LX + 330},${LY + LH - 80} L${LX + LW - 50},${LY + LH - 80}`} stroke={ink.outline} strokeWidth={3} opacity={0.6} />
        {/* wax seal */}
        {f >= sealAt && (
          <g transform={`translate(${LX + 150},${LY + LH - 110}) scale(${sealS})`}>
            <path d="M-50,4 Q-56,-40 -14,-52 Q30,-62 50,-24 Q66,14 34,44 Q0,66 -30,46 Q-60,32 -50,4 Z" fill={ink.outline} transform="translate(6,7)" />
            <path d="M-50,4 Q-56,-40 -14,-52 Q30,-62 50,-24 Q66,14 34,44 Q0,66 -30,46 Q-60,32 -50,4 Z" fill={ink.brick} stroke={ink.outline} strokeWidth={5} />
            <circle r={30} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.6} />
            <path d="M0,-18 l5,11 l12,1 l-9,8 l3,12 l-11,-7 l-11,7 l3,-12 l-9,-8 l12,-1 Z" fill={ink.outline} opacity={0.6} />
            <path d="M-26,48 l-10,40 l18,-8 l8,16 l6,-44 Z M20,48 l14,38 l-18,-6 l-8,14 l-4,-42 Z" fill={ink.brick} stroke={ink.outline} strokeWidth={4} strokeLinejoin="round" />
          </g>
        )}
      </g>
      {/* the quill, writing */}
      {writing && (
        <g transform={`translate(${quillX},${quillY + Math.sin(f * 1.3) * 4}) rotate(-28) scale(1.35)`}>
          <path d="M0,0 L-6,-30 Q-20,-150 30,-300 Q46,-170 8,-30 Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
          <path d="M0,-10 Q4,-150 26,-280" stroke={ink.outline} strokeWidth={3} fill="none" />
          {[-60, -100, -140, -180, -220].map((y) => (
            <path key={y} d={`M${2 + (-y - 60) * 0.06},${y} l-16,-18 M${4 + (-y - 60) * 0.08},${y} l16,-24`} stroke={ink.outline} strokeWidth={2.5} />
          ))}
          <path d="M0,0 L-6,-30 L8,-30 Z" fill={ink.outline} />
        </g>
      )}
    </g>
  );
};
