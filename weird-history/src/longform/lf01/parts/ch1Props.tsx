import React from "react";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { starD } from "../../figures/lfShared";

/** Chapter 1 props (world units): distant troops, generic standards, a flag that droops, a calendar, frames. */

const W = 7;
const OFF = 3.5;

/**
 * A small soldier for distant ranks or a cheering crowd. Base (x,y), ~200 px tall at s=1.
 * coat = coat ink; cheer 0..1 raises the arm (with the musket/hat) up.
 */
export const TinySoldier: React.FC<{ x: number; y: number; s?: number; coat?: string; cheer?: number; facing?: 1 | -1 }> = ({
  x,
  y,
  s = 1,
  coat = ink.navy,
  cheer = 0,
  facing = 1,
}) => {
  const armAng = -20 - cheer * 140;
  return (
    <g transform={`translate(${x},${y}) scale(${s * facing},${s})`}>
      <path d="M-16,0 L-12,-70 M14,0 L10,-70" stroke={ink.outline} strokeWidth={22} strokeLinecap="round" />
      <path d="M-16,0 L-12,-70 M14,0 L10,-70" stroke={ink.paper} strokeWidth={12} strokeLinecap="round" />
      <Plate d="M-30,-66 L-26,-140 Q0,-152 26,-140 L30,-66Z" fill={coat} w={W * 0.8} off={OFF * 0.6} />
      <path d="M-24,-138 L24,-74 M24,-138 L-24,-74" stroke={ink.paper} strokeWidth={6} />
      <circle cx={0} cy={-162} r={20} fill={ink.skin} stroke={ink.outline} strokeWidth={W * 0.8} />
      <Plate d="M-20,-176 L-18,-212 L18,-212 L20,-176Z" fill={ink.outline} w={W * 0.6} off={0} />
      <path d="M10,-212 l6,-18" stroke={ink.brick} strokeWidth={8} strokeLinecap="round" />
      <g transform={`translate(22,-130) rotate(${armAng})`}>
        <path d="M0,0 L44,0" stroke={ink.outline} strokeWidth={20} strokeLinecap="round" />
        <path d="M0,0 L44,0" stroke={coat} strokeWidth={11} strokeLinecap="round" />
        <path d="M40,-40 L44,90" stroke={ink.outline} strokeWidth={7} />
        <path d="M42,-40 L40,-70" stroke={ink.paper} strokeWidth={3} />
      </g>
    </g>
  );
};

/** Generic patriot standard (NOT a real flag): three horizontal bands mustard/navy/brick with a paper star. */
export const Standard: React.FC<{ x: number; y: number; s?: number; t: number; droop?: number; pole?: number; bands?: string[]; star?: boolean }> = ({
  x,
  y,
  s = 1,
  t,
  droop = 0,
  pole = 380,
  bands = [ink.mustard, ink.navy, ink.brick],
  star = true,
}) => {
  const fw = 240;
  const fh = 150;
  // cloth: top edge waves; droop folds it down the pole
  const pts = 8;
  const edge = (yy: number) =>
    Array.from({ length: pts + 1 }, (_, i) => {
      const u = i / pts;
      const wave = Math.sin(t / 6 + u * 5) * 12 * u * (1 - droop);
      const px = u * fw * (1 - droop * 0.75);
      const py = yy + wave + droop * u * u * (fh * 1.4);
      return [px, py] as [number, number];
    });
  const band = (i: number) => {
    const top = edge((fh / bands.length) * i - pole);
    const bot = edge((fh / bands.length) * (i + 1) - pole);
    return `M${top.map((p) => p.join(",")).join(" L")} L${bot.reverse().map((p) => p.join(",")).join(" L")}Z`;
  };
  const outline = `M${edge(-pole).map((p) => p.join(",")).join(" L")} L${edge(fh - pole).reverse().map((p) => p.join(",")).join(" L")}Z`;
  const mid = edge(fh / 2 - pole)[Math.round(pts * 0.45)];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M0,0 L0,${-pole - 20}`} stroke={ink.outline} strokeWidth={14} strokeLinecap="round" />
      <path d={`M0,0 L0,${-pole - 20}`} stroke={ink.khaki} strokeWidth={6} />
      <circle cx={0} cy={-pole - 26} r={11} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
      <g transform={`translate(${OFF},${OFF * 0.7})`}>
        {bands.map((c, i) => (
          <path key={i} d={band(i)} fill={c} />
        ))}
      </g>
      {star && droop < 0.5 && <path d={starD(26)} transform={`translate(${mid[0]},${mid[1]})`} fill={ink.paper} stroke={ink.outline} strokeWidth={3} />}
      <path d={outline} fill="none" stroke={ink.outline} strokeWidth={W} strokeLinejoin="round" />
    </g>
  );
};

/** Tear-off wall calendar (x,y = centre). Shows `pages[idx]`; `flip` 0..1 peels the current page away. */
export const Calendar: React.FC<{ x: number; y: number; s?: number; year: string; month: string; next?: string; flip?: number }> = ({
  x,
  y,
  s = 1,
  year,
  month,
  next,
  flip = 0,
}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Plate d="M-120,-150 L120,-150 L120,150 L-120,150Z" fill={ink.paper} w={W} off={OFF} />
    <Plate d="M-120,-150 L120,-150 L120,-90 L-120,-90Z" fill={ink.brick} w={W} off={OFF} />
    <text x={0} y={-108} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={36} letterSpacing={4} fill={ink.paper}>
      {year}
    </text>
    {next && (
      <text x={0} y={40} textAnchor="middle" fontFamily={titleFont} fontSize={86} fill={ink.outline}>
        {next}
      </text>
    )}
    {flip < 1 && (
      <g transform={`translate(0,-90) rotate(${-flip * 70}) translate(0,${flip * 60})`} opacity={1 - flip * 0.6}>
        <Plate d="M-116,0 L116,0 L116,236 L-116,236Z" fill={ink.paper} w={W * 0.8} off={OFF * 0.5} />
        <text x={0} y={130} textAnchor="middle" fontFamily={titleFont} fontSize={86} fill={ink.outline}>
          {month}
        </text>
      </g>
    )}
    {[-70, 0, 70].map((rx) => (
      <circle key={rx} cx={rx} cy={-150} r={9} fill={ink.outline} />
    ))}
  </g>
);

/** Gilt oval portrait frame centred (x,y), radii rx, ry; children are clipped to the oval. */
export const OvalFrame: React.FC<{ x: number; y: number; rx: number; ry: number; id: string; bg?: string; children?: React.ReactNode }> = ({
  x,
  y,
  rx,
  ry,
  id,
  bg = ink.navy2,
  children,
}) => (
  <g transform={`translate(${x},${y})`}>
    <defs>
      <clipPath id={id}>
        <ellipse cx={0} cy={0} rx={rx} ry={ry} />
      </clipPath>
    </defs>
    <ellipse cx={14} cy={18} rx={rx + 46} ry={ry + 46} fill={ink.outline} opacity={0.5} />
    <ellipse cx={0} cy={0} rx={rx + 46} ry={ry + 46} fill={ink.mustard} stroke={ink.outline} strokeWidth={W} />
    <ellipse cx={0} cy={0} rx={rx + 46} ry={ry + 46} fill="url(#ht-khaki)" opacity={0.5} />
    <ellipse cx={0} cy={0} rx={rx + 22} ry={ry + 22} fill="none" stroke={ink.outline} strokeWidth={4} strokeDasharray="4 10" />
    <g clipPath={`url(#${id})`}>
      <rect x={-rx} y={-ry} width={rx * 2} height={ry * 2} fill={bg} />
      <rect x={-rx} y={-ry} width={rx * 2} height={ry * 2} fill="url(#ht-navy)" opacity={0.4} />
      {children}
    </g>
    <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="none" stroke={ink.outline} strokeWidth={W} />
  </g>
);

/** Wallpaper: brick ground with a mustard diamond lattice, filling w x h from (0,0). */
export const Wallpaper: React.FC<{ w: number; h: number; base?: string }> = ({ w, h, base = ink.brick }) => (
  <g>
    <rect x={-40} y={-40} width={w + 80} height={h + 80} fill={base} />
    {Array.from({ length: Math.ceil(w / 120) + 2 }, (_, i) => (
      <path key={i} d={`M${i * 120 - 600},-40 L${i * 120 + 600},${h + 40} M${i * 120 + 600},-40 L${i * 120 - 600},${h + 40}`} stroke={ink.mustard} strokeWidth={3} opacity={0.35} />
    ))}
    <rect x={-40} y={-40} width={w + 80} height={h + 80} fill="url(#ht-brick)" opacity={0.4} />
  </g>
);
