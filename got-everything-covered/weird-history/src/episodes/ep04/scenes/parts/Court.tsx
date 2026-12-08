import React from "react";
import { titleFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";
import { W } from "../../../ep01/scenes/parts/Backdrop";

/**
 * A plain 1919 courtroom wall: paper plaster with a khaki halftone, two navy pilasters, a dark
 * brick wainscot with panels from `dado` down to the `floor`, and a navy floor.
 */
export const CourtWall: React.FC<{ dado: number; floor: number }> = ({ dado, floor }) => (
  <g>
    <rect x={0} y={0} width={W} height={floor} fill={ink.paper} />
    <rect x={0} y={0} width={W} height={floor} fill="url(#ht-khaki)" opacity={0.35} />
    <rect x={0} y={0} width={W} height={260} fill="url(#ht-navy)" opacity={0.18} />
    {[90, 990].map((px) => (
      <g key={px}>
        <rect x={px - 50} y={0} width={100} height={dado} fill={ink.navy2} stroke={ink.outline} strokeWidth={6} />
        <rect x={px - 50} y={0} width={100} height={dado} fill="url(#ht-navy)" opacity={0.5} />
        <path d={`M${px - 26},0 L${px - 26},${dado} M${px + 26},0 L${px + 26},${dado}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
      </g>
    ))}
    {/* wainscot */}
    <rect x={0} y={dado} width={W} height={floor - dado} fill={ink.brick} />
    <rect x={0} y={dado} width={W} height={floor - dado} fill="url(#ht-navy)" opacity={0.55} />
    {Array.from({ length: 6 }).map((_, i) => (
      <rect key={i} x={30 + i * 175} y={dado + 34} width={140} height={floor - dado - 68} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.6} />
    ))}
    <path d={`M0,${dado} L${W},${dado}`} stroke={ink.outline} strokeWidth={10} />
    <path d={`M0,${dado + 8} L${W},${dado + 8}`} stroke={ink.mustard} strokeWidth={3} opacity={0.6} />
    {/* floor */}
    <rect x={0} y={floor} width={W} height={1920 - floor} fill={ink.navy} />
    <rect x={0} y={floor} width={W} height={1920 - floor} fill="url(#ht-ink)" opacity={0.3} />
    {Array.from({ length: 9 }).map((_, i) => (
      <path key={i} d={`M${-200 + i * 180},1920 L${120 + i * 120},${floor}`} stroke={ink.outline} strokeWidth={3} opacity={0.45} />
    ))}
    <path d={`M0,${floor} L${W},${floor}`} stroke={ink.outline} strokeWidth={8} />
  </g>
);

/** A wooden easel: two splayed legs and a back leg, a ledge at `ledgeY`. Feet on `y`, centre `x`. */
export const Easel: React.FC<{ x: number; y: number; top: number; ledgeY: number }> = ({ x, y, top, ledgeY }) => (
  <g stroke={ink.outline} strokeLinecap="round">
    <path d={`M${x},${top} L${x + 30},${y}`} strokeWidth={22} />
    <path d={`M${x},${top} L${x + 30},${y}`} strokeWidth={12} stroke={ink.navy2} />
    {[-1, 1].map((s) => (
      <g key={s}>
        <path d={`M${x + s * 40},${top} L${x + s * 150},${y}`} strokeWidth={26} />
        <path d={`M${x + s * 40},${top} L${x + s * 150},${y}`} strokeWidth={15} stroke={ink.khaki} />
      </g>
    ))}
    <rect x={x - 200} y={ledgeY} width={400} height={26} fill={ink.khaki} strokeWidth={6} />
  </g>
);

/**
 * The company's exhibit: a pinned paper poster with a round black bomb, a lit fuse, and "BOMB?".
 * Bottom centre at (x, y); about 340 × 420.
 */
export const BombPoster: React.FC<{ x: number; y: number; spark: number; scale?: number }> = ({ x, y, spark, scale = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <rect x={-170 + 10} y={-420 + 12} width={340} height={420} fill={ink.outline} opacity={0.85} />
    <rect x={-170} y={-420} width={340} height={420} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
    <rect x={-150} y={-400} width={300} height={380} fill="none" stroke={ink.brick} strokeWidth={4} />
    {/* bomb */}
    <circle cx={8} cy={-268} r={86} fill={ink.outline} />
    <circle cx={-22} cy={-298} r={22} fill={ink.paper} opacity={0.35} />
    <rect x={-22} y={-372} width={52} height={30} rx={4} fill={ink.navy2} stroke={ink.outline} strokeWidth={5} transform="rotate(20 4 -357)" />
    <path d="M30,-372 Q60,-404 92,-380" stroke={ink.outline} strokeWidth={7} fill="none" strokeLinecap="round" />
    {/* fuse spark */}
    <g transform={`translate(96,-384) scale(${0.8 + 0.3 * spark})`}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <path key={a} d="M0,0 L22,0" transform={`rotate(${a})`} stroke={a % 90 ? ink.mustard : ink.brick} strokeWidth={6} strokeLinecap="round" />
      ))}
      <circle r={8} fill={ink.mustard} stroke={ink.outline} strokeWidth={3} />
    </g>
    <text x={0} y={-56} textAnchor="middle" fontFamily={titleFont} fontSize={118} letterSpacing={3} fill={ink.brick}>
      BOMB?
    </text>
    {[[-150, -400], [150, -400]].map(([px, py]) => (
      <circle key={px} cx={px} cy={py} r={9} fill={ink.brick} stroke={ink.outline} strokeWidth={3} />
    ))}
  </g>
);
