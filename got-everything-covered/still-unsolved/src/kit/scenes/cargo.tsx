import React from "react";
import { INK } from "../inks";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

/** Barrel side profile path, centred on x=0, from y=0 (top) to y=hh, bulging to half-width bw. */
const barrelPath = (tw: number, bw: number, hh: number) =>
  `M${-tw},0 Q${-bw - 6},${hh / 2} ${-tw},${hh} L${tw},${hh} Q${bw + 6},${hh / 2} ${tw},0 Z`;

/** Theory 1: one cask of alcohol, faint vapour curling up from its bung into the dark. */
export const BarrelVapour: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("vap");
  const tw = 120;
  const bw = 160;
  const hh = 320;
  const wisps = [-60, -20, 18, 58];
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("bg")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D0} />
          <stop offset="0.45" stopColor={D1} />
          <stop offset="1" stopColor={D3} />
        </linearGradient>
        <radialGradient id={id("back")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={0.95} />
          <stop offset="0.6" stopColor={D5} stopOpacity={0.5} />
          <stop offset="1" stopColor={D4} stopOpacity={0} />
        </radialGradient>
        <Blur id={id("b")} sd={5} />
        <Blur id={id("b2")} sd={2} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("bg")})`} />
      <ellipse cx={400} cy={470} rx={380} ry={240} fill={`url(#${id("back")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={7} maxR={2.8} minR={0.5} color={D0} opacity={0.4} />
      {/* floor */}
      <rect y={566} width={800} height={54} fill={D1} />
      <ellipse cx={400} cy={572} rx={200} ry={16} fill={D0} opacity={0.7} />
      {/* the cask */}
      <g transform={`translate(400,250)`}>
        <path d={barrelPath(tw, bw, hh)} fill={D0} />
        {[34, 92, hh - 92, hh - 34].map((y) => {
          const k = 1 - Math.pow((y - hh / 2) / (hh / 2), 2);
          const half = tw + (bw - tw) * k + 4;
          return <rect key={y} x={-half} y={y - 7} width={half * 2} height={14} fill={D2} />;
        })}
        {[-0.6, -0.2, 0.2, 0.6].map((s) => (
          <path key={s} d={`M${s * tw},4 Q${s * (bw + 6)},${hh / 2} ${s * tw},${hh - 4}`} stroke={D1} strokeWidth={3} fill="none" />
        ))}
        <ellipse cx={0} cy={0} rx={tw} ry={22} fill={D1} stroke={D2} strokeWidth={6} />
        <ellipse cx={34} cy={-2} rx={14} ry={5} fill={D0} />
        <path d={`M${-bw + 18},${hh * 0.3} Q${-bw - 2},${hh / 2} ${-bw + 18},${hh * 0.7}`} stroke={D4} strokeWidth={4} fill="none" opacity={0.7} />
      </g>
      {/* vapour */}
      {wisps.map((x, i) => {
        const sx = 434 + x * 0.5 + drift * (i % 2 ? 14 : -14);
        return (
          <path
            key={x}
            d={`M${434 + x * 0.15},244 C${sx - 40},200 ${sx + 50},160 ${sx},110 S${sx - 30 + i * 12},40 ${sx + 20},-10`}
            stroke={D5}
            strokeWidth={8 - i}
            fill="none"
            strokeLinecap="round"
            opacity={0.55 - i * 0.07}
            filter={`url(#${i % 2 ? id("b") : id("b2")})`}
          />
        );
      })}
    </svg>
  );
};

/** Small flat barrel icon (for typed cards), in ink. */
export const BarrelGlyph: React.FC<{ w?: number; h?: number; color?: string }> = ({ w = 90, h = 110, color = INK }) => (
  <svg viewBox="-60 -6 120 132" width={w} height={h} style={{ display: "block", overflow: "visible" }}>
    <path d={barrelPath(42, 54, 120)} fill={color} />
    {[18, 102].map((y) => (
      <rect key={y} x={-52} y={y - 4} width={104} height={8} fill="#efe9dc" opacity={0.9} />
    ))}
    <ellipse cx={0} cy={0} rx={42} ry={8} fill={color} stroke="#efe9dc" strokeWidth={3} />
  </svg>
);

/** Small lifeboat (rowing boat) silhouette, side-on, for cards and arrows. */
export const LifeboatGlyph: React.FC<{ w?: number; h?: number; color?: string }> = ({ w = 140, h = 56, color = INK }) => (
  <svg viewBox="0 0 140 56" width={w} height={h} style={{ display: "block", overflow: "visible" }}>
    <path d="M4,18 L136,18 Q128,46 104,50 L34,50 Q12,46 4,18 Z" fill={color} />
    <path d="M30,18 L22,4 M110,18 L118,4" stroke={color} strokeWidth={4} strokeLinecap="round" />
    <path d="M40,30 L-4,52 M100,30 L144,52" stroke={color} strokeWidth={3.5} strokeLinecap="round" />
  </svg>
);
