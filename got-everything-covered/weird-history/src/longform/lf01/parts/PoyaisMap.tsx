import React from "react";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { starD } from "../../figures/lfShared";

/**
 * The invented "Map of Poyais": a parchment sheet (MAP_PW x MAP_PH, top-left at x,y) with a khaki coast,
 * a river, the promised capital ST JOSEPH, a compass rose and a dotted frontier. `unroll` 0..1 reveals it
 * left to right with a rolled-up cylinder at the edge (recurring prop: C.6, and later chapters' paperwork).
 */
export const MAP_PW = 800;
export const MAP_PH = 560;

export const PoyaisMap: React.FC<{ x: number; y: number; unroll?: number; scale?: number; rot?: number }> = ({ x, y, unroll = 1, scale = 1, rot = 0 }) => {
  const u = Math.max(0, Math.min(1, unroll));
  const shown = 40 + (MAP_PW - 40) * u;
  const clip = `pm-clip-${Math.round(x)}-${Math.round(y)}`;
  const coast = "M470,0 C430,70 520,120 480,190 C440,260 540,300 500,370 C470,430 540,480 520,560";
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      <defs>
        <clipPath id={clip}>
          <rect x={0} y={-20} width={shown} height={MAP_PH + 40} />
        </clipPath>
      </defs>
      <rect x={14} y={18} width={shown} height={MAP_PH} fill={ink.outline} opacity={0.45} />
      <g clipPath={`url(#${clip})`}>
        <Plate d={`M0,0 L${MAP_PW},0 L${MAP_PW},${MAP_PH} L0,${MAP_PH}Z`} fill={ink.paper} w={6} off={3} ht="ht-khaki" htOpacity={0.25} />
        {/* sea (right) and land (left) */}
        <path d={`${coast} L${MAP_PW - 24},${MAP_PH - 24} L${MAP_PW - 24},24 L470,24Z`} fill={ink.navy2} opacity={0.85} transform="translate(0,0)" />
        <path d={`${coast} L${MAP_PW - 24},${MAP_PH - 24} L${MAP_PW - 24},24 L470,24Z`} fill="url(#ht-navy)" opacity={0.6} />
        <path d={`M24,24 L480,24 ${coast.replace(/^M470,0/, "L470,24")} L24,${MAP_PH - 24}Z`} fill={ink.khaki} opacity={0.5} />
        <path d={coast} fill="none" stroke={ink.outline} strokeWidth={5} />
        {/* waves */}
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${580 + (i % 2) * 60},${110 + i * 110} q14,-12 28,0 t28,0`} stroke={ink.paper} strokeWidth={3} fill="none" opacity={0.7} />
        ))}
        {/* river */}
        <path d="M486,280 C400,300 360,240 280,260 C210,280 170,220 90,240" stroke={ink.navy2} strokeWidth={9} fill="none" />
        {/* mountains */}
        {[[90, 120], [150, 100], [210, 130], [130, 430], [200, 460]].map(([mx, my], i) => (
          <path key={i} d={`M${mx - 34},${my + 26} L${mx},${my - 22} L${mx + 34},${my + 26}`} fill="none" stroke={ink.outline} strokeWidth={4} />
        ))}
        {/* frontier */}
        <path d="M40,330 C140,350 240,330 330,380 C380,410 420,470 440,540" stroke={ink.brick} strokeWidth={4} strokeDasharray="12 9" fill="none" />
        {/* capital */}
        <g transform="translate(400,250)">
          <path d={starD(22)} fill={ink.brick} stroke={ink.outline} strokeWidth={3} />
        </g>
        <text x={398} y={222} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={22} letterSpacing={2} fill={ink.outline}>
          ST JOSEPH
        </text>
        <text x={250} y={360} textAnchor="middle" fontFamily={titleFont} fontSize={70} letterSpacing={10} fill={ink.brick}>
          POYAIS
        </text>
        <text x={650} y={520} textAnchor="middle" fontFamily={bodyFont} fontWeight={500} fontSize={18} letterSpacing={3} fill={ink.paper}>
          BAY OF HONDURAS
        </text>
        {/* compass */}
        <g transform="translate(680,410)">
          <path d="M0,-46 L10,0 L0,46 L-10,0Z M-46,0 L0,-10 L46,0 L0,10Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={3} />
          <text x={0} y={-54} textAnchor="middle" fontFamily={titleFont} fontSize={22} fill={ink.paper}>
            N
          </text>
        </g>
        {/* cartouche */}
        <rect x={40} y={36} width={300} height={56} fill={ink.paper} stroke={ink.outline} strokeWidth={4} />
        <text x={190} y={74} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={24} letterSpacing={3} fill={ink.outline}>
          TERRITORY OF POYAIS
        </text>
        <rect x={24} y={24} width={MAP_PW - 48} height={MAP_PH - 48} fill="none" stroke={ink.outline} strokeWidth={3} />
      </g>
      {/* the rolled part */}
      {u < 1 && (
        <g transform={`translate(${shown},0)`}>
          <rect x={-18} y={-14} width={46} height={MAP_PH + 28} rx={22} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
          <rect x={-4} y={-14} width={10} height={MAP_PH + 28} fill="url(#ht-khaki)" opacity={0.7} />
        </g>
      )}
    </g>
  );
};
