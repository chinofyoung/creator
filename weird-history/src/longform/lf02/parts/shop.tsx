import React from "react";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { rnd } from "../../figures/lfShared";

/**
 * Benjamin Day's print shop, 1833 (world 1920 × 1080, floor at y 960): plank wall, a window onto the street,
 * type cases on a bench, freshly printed sheets drying on a line that sways with `f`.
 */
export const PrintShop: React.FC<{ f: number; w?: number }> = ({ f, w = 1920 }) => {
  const k = ink.outline;
  return (
    <g>
      {/* plank wall */}
      <rect x={-200} y={-200} width={w + 400} height={1160} fill={ink.khaki} />
      <rect x={-200} y={-200} width={w + 400} height={1160} fill="url(#ht-khaki)" opacity={0.6} />
      {Array.from({ length: Math.ceil((w + 400) / 120) }, (_, i) => (
        <path key={i} d={`M${-200 + i * 120},-200 L${-200 + i * 120},960`} stroke={k} strokeWidth={4} opacity={0.35} />
      ))}
      {/* window onto the street */}
      <g transform="translate(330,190)">
        <Plate d="M-170,-110 L170,-110 L170,170 L-170,170Z" fill={ink.paper} w={7} off={0} ht="ht-khaki" htOpacity={0.3} />
        <path d="M-170,30 L170,30 M0,-110 L0,170 M-85,-110 L-85,170 M85,-110 L85,170" stroke={k} strokeWidth={6} />
        <path d="M-180,172 L180,172" stroke={k} strokeWidth={14} />
        {/* a brick house across the street */}
        <rect x={-150} y={40} width={110} height={128} fill={ink.brick} opacity={0.8} />
        <rect x={30} y={-60} width={130} height={228} fill={ink.brick} opacity={0.8} />
      </g>
      {/* drying line with fresh sheets */}
      <path d={`M-100,110 Q${w / 2},${150 + Math.sin(f / 30) * 6} ${w + 100},110`} stroke={k} strokeWidth={4} fill="none" />
      {Array.from({ length: 7 }, (_, i) => {
        const x = 640 + i * 190;
        const sway = Math.sin(f / 22 + i) * 3;
        return (
          <g key={i} transform={`translate(${x},${136 + Math.sin((i / 6) * Math.PI) * 10}) rotate(${sway})`}>
            <Plate d="M-62,0 L62,0 L62,150 L-62,150Z" fill={ink.paper} w={4} off={2} />
            {Array.from({ length: 9 }, (_, j) => (
              <path key={j} d={`M-50,${26 + j * 13} L${-50 + 40 + rnd(i * 9 + j, 3) * 20},${26 + j * 13} M${4},${26 + j * 13} L50,${26 + j * 13}`} stroke={k} strokeWidth={3} opacity={0.4} />
            ))}
            <path d="M-50,12 L50,12" stroke={k} strokeWidth={6} />
          </g>
        );
      })}
      {/* type-case bench on the right */}
      <g transform="translate(1560,960)">
        <Plate d="M-220,0 L-220,-200 L220,-200 L220,0Z" fill={ink.brick} w={6} off={3} ht="ht-brick" htOpacity={0.5} />
        <Plate d="M-240,-200 L240,-200 L240,-180 L-240,-180Z" fill={ink.navy2} w={6} off={0} />
        {Array.from({ length: 3 }, (_, r) =>
          Array.from({ length: 4 }, (_, c) => <rect key={`${r}-${c}`} x={-200 + c * 102} y={-170 + r * 54} width={92} height={44} fill={ink.navy} stroke={k} strokeWidth={4} />),
        )}
      </g>
      {/* floor */}
      <rect x={-200} y={960} width={w + 400} height={320} fill={ink.navy} />
      <rect x={-200} y={960} width={w + 400} height={320} fill="url(#ht-navy)" opacity={0.6} />
      <path d={`M-200,960 L${w + 200},960`} stroke={k} strokeWidth={7} />
    </g>
  );
};
