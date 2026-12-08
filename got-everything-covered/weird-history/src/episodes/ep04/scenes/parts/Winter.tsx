import React from "react";
import { bodyFont, titleFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";
import { rng, W, H } from "../../../ep01/scenes/parts/Backdrop";

/** A cold dusk sky: navy at the top, navy2 halftone toward a pale khaki band at the horizon. */
export const DuskSky: React.FC<{ horizon: number }> = ({ horizon }) => (
  <g>
    <rect x={0} y={0} width={W} height={horizon + 4} fill={ink.navy2} />
    <rect x={0} y={0} width={W} height={horizon * 0.55} fill={ink.navy} opacity={0.75} />
    <rect x={0} y={horizon - 300} width={W} height={300} fill="url(#ht-paper)" opacity={0.35} />
    <rect x={0} y={horizon - 140} width={W} height={140} fill="url(#ht-paper)" opacity={0.45} />
  </g>
);

/** A six-armed frost crystal, centre (x, y), arm length r. */
const Crystal: React.FC<{ x: number; y: number; r: number; rot?: number }> = ({ x, y, r, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} stroke={ink.paper} strokeLinecap="round">
    {[0, 60, 120].map((a) => (
      <path key={a} d={`M${-r},0 L${r},0`} transform={`rotate(${a})`} strokeWidth={Math.max(2.5, r / 7)} />
    ))}
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <path key={`b${a}`} d={`M${r * 0.55},0 l${r * 0.22},${-r * 0.22} M${r * 0.55},0 l${r * 0.22},${r * 0.22}`} transform={`rotate(${a})`} strokeWidth={Math.max(2, r / 10)} />
    ))}
  </g>
);

/**
 * Frost creeping in from the frame edges: jagged paper ice along all four sides (heavier in the
 * corners), a dotted rime band inside it, and a few crystals. `grow` 0..1 pushes it inward.
 */
export const FrostEdges: React.FC<{ grow: number; seed?: number }> = ({ grow, seed = 3 }) => {
  const r = rng(seed);
  const depth = (base: number, corner: number, u: number) => (base + corner * Math.pow(Math.abs(u - 0.5) * 2, 4)) * (0.55 + 0.45 * grow);
  const edge = (side: "top" | "bottom" | "left" | "right") => {
    const horiz = side === "top" || side === "bottom";
    const len = horiz ? W : H;
    const n = horiz ? 26 : 40;
    const pts: string[] = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      const dd = depth(26, 150, u) * (i % 2 ? 0.5 + r() * 0.3 : 1 + r() * 0.4);
      const a = u * len;
      if (side === "top") pts.push(`${a.toFixed(0)},${dd.toFixed(0)}`);
      if (side === "bottom") pts.push(`${a.toFixed(0)},${(H - dd).toFixed(0)}`);
      if (side === "left") pts.push(`${dd.toFixed(0)},${a.toFixed(0)}`);
      if (side === "right") pts.push(`${(W - dd).toFixed(0)},${a.toFixed(0)}`);
    }
    const close =
      side === "top" ? `L${W},0 L0,0 Z` : side === "bottom" ? `L${W},${H} L0,${H} Z` : side === "left" ? `L0,${H} L0,0 Z` : `L${W},${H} L${W},0 Z`;
    return `M${pts.join(" L")} ${close}`;
  };
  const crystals: [number, number, number][] = [
    [80, 120, 34],
    [210, 70, 20],
    [990, 140, 30],
    [870, 60, 18],
    [60, 1780, 30],
    [1010, 1820, 34],
    [70, 960, 16],
    [1015, 760, 18],
  ];
  return (
    <g>
      {(["top", "bottom", "left", "right"] as const).map((s) => (
        <g key={s}>
          <path d={edge(s)} fill="url(#ht-paper)" opacity={0.6} transform={s === "top" ? "translate(0,18)" : s === "bottom" ? "translate(0,-18)" : s === "left" ? "translate(18,0)" : "translate(-18,0)"} />
          <path d={edge(s)} fill={ink.paper} opacity={0.92} stroke={ink.navy2} strokeWidth={3} strokeLinejoin="round" />
        </g>
      ))}
      <g opacity={0.5 + 0.5 * grow}>
        {crystals.map(([x, y, cr], i) => (
          <Crystal key={i} x={x} y={y} r={cr} rot={i * 17} />
        ))}
      </g>
    </g>
  );
};

/**
 * A wall thermometer in °F: a paper plate with ticks from 20° to 60°, a glass tube and a brick
 * bulb. `temp` sets the column. The 32° line is marked FREEZING. Top-left anchor; ~170×560.
 */
export const Thermometer: React.FC<{ x: number; y: number; temp: number }> = ({ x, y, temp }) => {
  const t0 = 20;
  const t1 = 60;
  const yTop = 70;
  const yBot = 450;
  const ty = (t: number) => yBot - ((t - t0) / (t1 - t0)) * (yBot - yTop);
  const tubeX = 70;
  const col = Math.max(t0 - 4, Math.min(t1, temp));
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={10} y={12} width={170} height={560} rx={26} fill={ink.outline} />
      <rect x={0} y={0} width={170} height={560} rx={26} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
      <text x={85} y={50} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={34} fill={ink.navy}>
        °F
      </text>
      {/* ticks */}
      {Array.from({ length: (t1 - t0) / 2 + 1 }).map((_, i) => {
        const t = t0 + i * 2;
        const major = t % 10 === 0;
        return <path key={t} d={`M${tubeX + 22},${ty(t)} l${major ? 28 : 14},0`} stroke={ink.outline} strokeWidth={major ? 4 : 2.5} />;
      })}
      {[20, 40, 50, 60].map((t) => (
        <text key={t} x={tubeX + 56} y={ty(t) + 11} fontFamily={bodyFont} fontWeight={500} fontSize={30} fill={ink.outline}>
          {t}
        </text>
      ))}
      {/* freezing mark */}
      <path d={`M${tubeX - 34},${ty(32)} L${tubeX + 62},${ty(32)}`} stroke={ink.navy2} strokeWidth={6} />
      <text x={tubeX + 66} y={ty(32) + 12} fontFamily={titleFont} fontSize={36} fill={ink.navy2}>
        32
      </text>
      {/* tube */}
      <rect x={tubeX - 14} y={yTop - 24} width={28} height={yBot - yTop + 40} rx={14} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
      <rect x={tubeX - 7} y={ty(col)} width={14} height={yBot + 16 - ty(col)} fill={ink.brick} />
      <circle cx={tubeX} cy={yBot + 42} r={34} fill={ink.brick} stroke={ink.outline} strokeWidth={6} />
      <circle cx={tubeX - 10} cy={yBot + 32} r={8} fill={ink.paper} opacity={0.6} />
      <g transform={`translate(85,${yBot + 104})`}>
        <text x={0} y={0} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={26} letterSpacing={2} fill={ink.navy2}>
          FREEZING
        </text>
      </g>
    </g>
  );
};

/**
 * A tear-off day counter plate: "DAY n", where the number rolls up to the next value over 8
 * frames at each tick. `day` may be fractional (2.5 = halfway from 2 to 3). Centre-top anchor.
 */
export const DayCounter: React.FC<{ x: number; y: number; day: number; opacity?: number }> = ({ x, y, day, opacity = 1 }) => {
  const n = Math.floor(day);
  const frac = day - n;
  const cardW = 150;
  const cardH = 170;
  return (
    <g transform={`translate(${x},${y})`} opacity={opacity}>
      <rect x={-200 + 10} y={12} width={400} height={230} rx={14} fill={ink.outline} />
      <rect x={-200} y={0} width={400} height={230} rx={14} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
      <text x={-88} y={150} textAnchor="middle" fontFamily={titleFont} fontSize={96} letterSpacing={2} fill={ink.paper}>
        DAY
      </text>
      <defs>
        <clipPath id="ep04-daycard">
          <rect x={30} y={30} width={cardW} height={cardH} rx={8} />
        </clipPath>
      </defs>
      <rect x={30} y={30} width={cardW} height={cardH} rx={8} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
      <g clipPath="url(#ep04-daycard)">
        {[n, n + 1].map((v, i) => (
          <text
            key={v}
            x={30 + cardW / 2}
            y={30 + cardH / 2 + 50 + (i - frac) * cardH}
            textAnchor="middle"
            fontFamily={titleFont}
            fontSize={140}
            fill={ink.brick}
          >
            {v}
          </text>
        ))}
      </g>
      <path d={`M36,${30 + cardH / 2} L${24 + cardW},${30 + cardH / 2}`} stroke={ink.outline} strokeWidth={2} opacity={0.4} />
    </g>
  );
};
