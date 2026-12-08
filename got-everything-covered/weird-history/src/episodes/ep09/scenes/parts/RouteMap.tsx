import React from "react";
import { bodyFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";

type Pt = [number, number];

/** Card half-size, local units (card spans -HW..HW, -HH..HH). */
const HW = 380;
const HH = 270;

/** The Philippine islands, as in the kit map (Luzon, Mindoro, Lubang, Palawan, Panay, Negros, Samar), drawn small. */
const PH = [
  "M-60,-300 L-20,-312 L10,-296 L14,-250 L0,-214 L24,-180 L10,-150 L30,-120 L70,-110 L118,-86 L150,-54 L140,-34 L104,-50 L80,-70 L50,-60 L30,-80 L0,-60 L-30,-74 L-60,-60 L-78,-90 L-66,-130 L-86,-170 L-74,-220 L-80,-262Z",
  "M-96,-12 L-64,-24 L-40,-6 L-36,30 L-56,62 L-84,58 L-98,24Z",
  "M-128,-44 L-110,-46 L-106,-34 L-124,-30Z",
  "M-108,58 L-94,72 L-136,150 L-184,224 L-218,270 L-240,258 L-214,206 L-166,134Z",
  "M-20,40 L22,34 L30,60 L2,90 L-24,76Z",
  "M36,70 L54,74 L58,120 L44,170 L26,160 L34,118Z",
  "M120,0 L168,-4 L176,40 L150,70 L120,60Z",
];
const PH_AT: Pt = [-120, 150];
const PH_S = 0.42;
/** Lubang on the card (kit MAP_LUBANG through the PH transform). */
const LUBANG: Pt = [PH_AT[0] - 118 * PH_S, PH_AT[1] - 38 * PH_S];

/** Japan, simplified: Kyushu, Shikoku, Honshu, Hokkaido (card-local). */
const JP = [
  "M150,-6 L176,-22 L188,2 L172,32 L148,24Z",
  "M196,-26 L236,-36 L242,-16 L204,-10Z",
  "M168,-38 L208,-58 L248,-70 L276,-100 L290,-142 L298,-182 L318,-194 L326,-160 L316,-118 L302,-80 L272,-48 L240,-42 L206,-40 L180,-26Z",
  "M302,-214 L330,-244 L360,-238 L352,-206 L322,-200Z",
];
const TOKYO: Pt = [294, -98];
const CTRL: Pt = [40, -150];

const bez = (t: number): Pt => {
  const u = 1 - t;
  return [
    u * u * LUBANG[0] + 2 * u * t * CTRL[0] + t * t * TOKYO[0],
    u * u * LUBANG[1] + 2 * u * t * CTRL[1] + t * t * TOKYO[1],
  ];
};
const DOTS = 30;

const Label: React.FC<{ x: number; y: number; text: string; color: string; size?: number; anchor?: "middle" | "end" }> = ({ x, y, text, color, size = 34, anchor = "middle" }) => (
  <text
    x={x}
    y={y}
    textAnchor={anchor}
    fontFamily={bodyFont}
    fontWeight={700}
    fontSize={size}
    letterSpacing={3}
    fill={color}
    stroke={ink.paper}
    strokeWidth={8}
    paintOrder="stroke"
    strokeLinejoin="round"
  >
    {text}
  </text>
);

/**
 * A poster map card, centre (x, y): the Philippines bottom left with Lubang ringed in brick, Japan top right
 * with a mustard star at Tokyo, and a dotted brick line that draws itself from the island back to Japan as
 * `route` goes 0 → 1. Drawn in the scene (the kit map has no Japan).
 */
export const RouteMap: React.FC<{ x: number; y: number; route: number; rot?: number; scale?: number }> = ({ x, y, route, rot = 0, scale = 1 }) => {
  const shown = Math.floor(route * DOTS + 1e-6);
  const k = ink.outline;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      <defs>
        <clipPath id="ep09-route-card">
          <rect x={-HW + 16} y={-HH + 16} width={HW * 2 - 32} height={HH * 2 - 32} />
        </clipPath>
      </defs>
      <rect x={-HW} y={-HH} width={HW * 2} height={HH * 2} fill={k} transform="translate(14,16)" />
      <rect x={-HW} y={-HH} width={HW * 2} height={HH * 2} fill={ink.paper} stroke={k} strokeWidth={7} />
      <rect x={-HW} y={-HH} width={HW * 2} height={HH * 2} fill="url(#ht-navy)" opacity={0.22} />
      <rect x={-HW + 16} y={-HH + 16} width={HW * 2 - 32} height={HH * 2 - 32} fill="none" stroke={ink.navy} strokeWidth={4} />
      <g clipPath="url(#ep09-route-card)">
        <g stroke={ink.navy} strokeWidth={2} opacity={0.35}>
          {[-200, 0, 200].map((gx) => (
            <path key={gx} d={`M${gx},${-HH} L${gx},${HH}`} />
          ))}
          {[-120, 60, 200].map((gy) => (
            <path key={gy} d={`M${-HW},${gy} L${HW},${gy}`} />
          ))}
        </g>
        <g transform={`translate(${PH_AT[0]},${PH_AT[1]}) scale(${PH_S})`}>
          {PH.map((d, i) => (
            <path key={i} d={d} fill={ink.khaki} stroke={k} strokeWidth={i === 2 ? 8 : 12} strokeLinejoin="round" />
          ))}
        </g>
        {JP.map((d, i) => (
          <path key={i} d={d} fill={ink.khaki} stroke={k} strokeWidth={5} strokeLinejoin="round" />
        ))}
      </g>
      {/* the dotted route, island → Japan */}
      {Array.from({ length: shown }, (_, i) => {
        const [px, py] = bez((i + 1) / (DOTS + 1));
        return <circle key={i} cx={px} cy={py} r={6.5} fill={ink.brick} stroke={k} strokeWidth={2.5} />;
      })}
      <circle cx={LUBANG[0]} cy={LUBANG[1]} r={24} fill="none" stroke={ink.brick} strokeWidth={7} />
      <Label x={LUBANG[0] - 34} y={LUBANG[1] + 12} text="LUBANG" color={ink.brick} anchor="end" />
      {route > 0.97 && (
        <path
          d={`M${TOKYO[0]},${TOKYO[1] - 22} L${TOKYO[0] + 6},${TOKYO[1] - 7} L${TOKYO[0] + 21},${TOKYO[1] - 7} L${TOKYO[0] + 9},${TOKYO[1] + 3} L${TOKYO[0] + 14},${TOKYO[1] + 19} L${TOKYO[0]},${TOKYO[1] + 9} L${TOKYO[0] - 14},${TOKYO[1] + 19} L${TOKYO[0] - 9},${TOKYO[1] + 3} L${TOKYO[0] - 21},${TOKYO[1] - 7} L${TOKYO[0] - 6},${TOKYO[1] - 7}Z`}
          fill={ink.mustard}
          stroke={k}
          strokeWidth={3}
          strokeLinejoin="round"
        />
      )}
      <Label x={236} y={78} text="JAPAN" color={ink.navy} />
    </g>
  );
};
