import React from "react";
import { bodyFont, titleFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";

export type CalPage = { month: string; day: number };

/** The campaign's days: 2 Nov 1932 to 10 Dec 1932. */
export const CAMPAIGN_DAYS: CalPage[] = [
  ...Array.from({ length: 29 }, (_, i) => ({ month: "NOV 1932", day: i + 2 })),
  ...Array.from({ length: 10 }, (_, i) => ({ month: "DEC 1932", day: i + 1 })),
];

const Page: React.FC<{ p: CalPage; w: number; h: number }> = ({ p, w, h }) => (
  <g>
    <rect x={0} y={0} width={w} height={h} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
    <rect x={0} y={0} width={w} height={62} fill={ink.brick} stroke={ink.outline} strokeWidth={6} />
    <text x={w / 2} y={46} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={38} letterSpacing={3} fill={ink.paper}>
      {p.month}
    </text>
    <text x={w / 2} y={h - 30} textAnchor="middle" fontFamily={titleFont} fontSize={h - 120} fill={ink.navy}>
      {p.day}
    </text>
  </g>
);

/**
 * A wall calendar block whose pages tear off and flip away. `index` is the (fractional)
 * page being torn: page floor(index) is mid-flip with progress frac(index); the next one sits under it.
 * Top-left corner at (x, y).
 */
export const FlipCalendar: React.FC<{ x: number; y: number; index: number; w?: number; h?: number }> = ({ x, y, index, w = 260, h = 270 }) => {
  const last = CAMPAIGN_DAYS.length - 1;
  const i = Math.max(0, Math.min(last, Math.floor(index)));
  const t = i >= last ? 0 : index - i;
  const cur = CAMPAIGN_DAYS[i];
  const next = CAMPAIGN_DAYS[Math.min(last, i + 1)];
  // the torn page swings up over the binding and falls off to the left
  const sy = Math.cos(t * Math.PI);
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={10} y={14} width={w} height={h} fill={ink.outline} />
      {/* page stack edge */}
      <rect x={4} y={6} width={w} height={h} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
      <Page p={t > 0 ? next : cur} w={w} h={h} />
      {t > 0 && (
        <g transform={`translate(${-t * 24},${-t * 8}) rotate(${-t * 8}) scale(1,${sy})`} opacity={1 - t * 0.6}>
          {sy > 0 ? <Page p={cur} w={w} h={h} /> : <rect x={0} y={0} width={w} height={h} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />}
        </g>
      )}
      {/* binding rings */}
      {[0.25, 0.5, 0.75].map((k) => (
        <rect key={k} x={w * k - 8} y={-18} width={16} height={36} rx={8} fill={ink.navy2} stroke={ink.outline} strokeWidth={5} />
      ))}
    </g>
  );
};
