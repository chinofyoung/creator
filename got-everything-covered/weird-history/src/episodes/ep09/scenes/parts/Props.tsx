import React from "react";
import { bodyFont, titleFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";

/** A small paper tag with Oswald caps, centre (x, y), tilted -2°. Pops with `pop` (0..1 scale). */
export const Tag: React.FC<{ x: number; y: number; text: string; color: string; opacity?: number; pop?: number; size?: number }> = ({
  x,
  y,
  text,
  color,
  opacity = 1,
  pop = 1,
  size = 44,
}) => {
  const w = text.length * size * 0.62 + 48;
  const h = size + 30;
  if (opacity <= 0 || pop <= 0) return null;
  return (
    <g transform={`translate(${x},${y}) rotate(-2) scale(${pop})`} opacity={opacity}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={ink.outline} transform="translate(6,7)" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={3} fill={color}>
        {text}
      </text>
    </g>
  );
};

const CAL_W = 400;
const CAL_H = 300;

/** One tear-off calendar page: brick header strip with "LUBANG", the year in big navy Anton. Local (0,0) = top centre. */
const CalPage: React.FC<{ year: number }> = ({ year }) => (
  <g>
    <rect x={-CAL_W / 2} y={0} width={CAL_W} height={CAL_H} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
    <rect x={-CAL_W / 2} y={0} width={CAL_W} height={64} fill={ink.brick} stroke={ink.outline} strokeWidth={6} />
    <text x={0} y={46} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={34} letterSpacing={8} fill={ink.paper}>
      LUBANG
    </text>
    <text x={0} y={250} textAnchor="middle" fontFamily={titleFont} fontSize={180} fill={ink.navy}>
      {year}
    </text>
  </g>
);

/**
 * A tear-off year calendar, top centre (x, y). It shows `first` until flips[0]; page `first + i` is torn
 * off at flips[i] (beat-local) and whips away off the left edge, tipping, over FLY frames, while the
 * next year sits underneath. Drawn in the scene (the kit has no calendar for Ep 9).
 */
export const YearCalendar: React.FC<{ x: number; y: number; f: number; first: number; flips: number[] }> = ({ x, y, f, first, flips }) => {
  const FLY = 7;
  const torn = flips.filter((t) => f >= t).length;
  const current = first + torn;
  const flying = flips
    .map((t, i) => ({ t, year: first + i }))
    .filter(({ t }) => f >= t && f < t + FLY);
  return (
    <g transform={`translate(${x},${y})`}>
      {/* shadow and the stack edge under the pad */}
      <rect x={-CAL_W / 2} y={0} width={CAL_W} height={CAL_H} fill={ink.outline} transform="translate(12,14)" />
      <rect x={-CAL_W / 2 + 4} y={6} width={CAL_W} height={CAL_H} fill={ink.khaki} stroke={ink.outline} strokeWidth={5} />
      <CalPage year={current} />
      {flying.map(({ t, year }) => {
        const e = (f - t) / FLY;
        // torn off the rings: the page stays solid paper and whips away off the left edge, tipping and dropping
        const k = 1 - Math.pow(1 - e, 2);
        const dx = -760 * k;
        const dy = 160 * e * e;
        const rot = -32 * k;
        return (
          <g key={year} transform={`translate(${dx},${dy}) rotate(${rot}) scale(${1 - 0.2 * e})`}>
            <CalPage year={year} />
          </g>
        );
      })}
      {/* binding rings */}
      {[-170, -130, 130, 170].map((rx) => (
        <rect key={rx} x={rx - 9} y={-18} width={18} height={40} rx={9} fill={ink.navy} stroke={ink.outline} strokeWidth={5} />
      ))}
    </g>
  );
};

/** The year a YearCalendar shows at frame f, as a float that eases between flips (for Onoda's `age`). */
export const yearAt = (f: number, first: number, flips: number[]): number => {
  const torn = flips.filter((t) => f >= t).length;
  if (torn >= flips.length) return first + torn;
  const prev = torn === 0 ? 0 : flips[torn - 1];
  const next = flips[torn];
  return first + torn + Math.max(0, Math.min(1, (f - prev) / Math.max(1, next - prev)));
};
