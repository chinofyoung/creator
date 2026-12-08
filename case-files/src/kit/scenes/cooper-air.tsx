import React from "react";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { Rain } from "./flannan-shapes";
import { FacelessFigure, ForestLine, FuelTruck, JET_STAIR_HINGE, Jet727, jetStairFoot } from "./cooper-shapes";

/**
 * Beat 1 hook: the 727 in side view against a night sky in the rain, rear airstair lowered and lit.
 * stairs 0..1 swings the stair down (default 1). drift 0..1 slides the cloud deck.
 */
export const JetNightStairs: React.FC<SceneProps & { stairs?: number }> = ({ w, h, drift = 0, stairs = 1 }) => {
  const id = useIds("cpjet");
  const dx = drift * 60;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D0} />
          <stop offset="0.6" stopColor={D2} />
          <stop offset="1" stopColor={D3} />
        </linearGradient>
        <Blur id={id("b")} sd={14} />
        <Blur id={id("b4")} sd={4} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={7} maxR={3} minR={0.6} color={D0} opacity={0.45} />
      {/* pale break in the cloud behind the plane, so the silhouette reads */}
      <ellipse cx={420} cy={300} rx={380} ry={120} fill={D4} opacity={0.75} filter={`url(#${id("b")})`} />
      <ellipse cx={380} cy={300} rx={220} ry={60} fill={D5} opacity={0.5} filter={`url(#${id("b")})`} />
      {/* cloud deck below */}
      <g filter={`url(#${id("b4")})`} fill={D1}>
        <path d={`M-60,520 Q${60 - dx},470 ${180 - dx},500 Q${300 - dx},450 ${430 - dx},494 Q${560 - dx},456 ${690 - dx},498 Q${780 - dx},470 900,500 L900,620 L-60,620 Z`} />
      </g>
      <path d="M0,560 Q200,530 400,556 Q600,580 800,550 L800,620 L0,620 Z" fill={D0} />
      <g transform="translate(436,290) scale(1.08) rotate(-3)">
        <Jet727 fill={D0} edge={D2} windows stairs={stairs} />
      </g>
      <Rain seed={501} n={110} opacity={0.32} slant={0.3} />
    </svg>
  );
};

/**
 * Beat 5: Seattle–Tacoma at night. The 727 on its gear on wet tarmac under a floodlight, a fuel truck
 * beside it with its hose up to the wing. drift 0..1 shimmers the reflections.
 */
export const TarmacFuelTruck: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("cptarmac");
  const hz = 400;
  const sh = drift * 8;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D0} />
          <stop offset="1" stopColor={D2} />
        </linearGradient>
        <linearGradient id={id("tar")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <radialGradient id={id("flood")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={0.95} />
          <stop offset="0.5" stopColor={D5} stopOpacity={0.45} />
          <stop offset="1" stopColor={D5} stopOpacity={0} />
        </radialGradient>
        <Blur id={id("b")} sd={10} />
        <Blur id={id("b3")} sd={3} />
      </defs>
      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={hz} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.4} />
      {/* floodlight haze behind the plane */}
      <ellipse cx={470} cy={300} rx={420} ry={190} fill={`url(#${id("flood")})`} />
      {/* terminal and light mast far off */}
      <rect x={0} y={hz - 34} width={800} height={34} fill={D1} />
      <g fill={D5} opacity={0.6}>
        {Array.from({ length: 18 }).map((_, i) => (
          <rect key={i} x={20 + i * 44} y={hz - 24} width={14} height={6} />
        ))}
      </g>
      <rect x={714} y={110} width={6} height={hz - 110} fill={D0} />
      <rect x={690} y={100} width={54} height={14} fill={D0} />
      <circle cx={717} cy={118} r={22} fill={`url(#${id("flood")})`} />
      {/* wet tarmac */}
      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("tar")})`} />
      <HalftoneBands id={id("tarht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
      {/* reflections of the plane and the flood */}
      <g opacity={0.35} filter={`url(#${id("b3")})`}>
        <ellipse cx={470} cy={hz + 90 + sh} rx={280} ry={16} fill={D5} />
        <rect x={190} y={hz + 30} width={560} height={10} fill={D0} />
      </g>
      <path d={`M0,${hz + 120} L800,${hz + 110}`} stroke={D4} strokeWidth={3} strokeDasharray="40 30" opacity={0.5} />
      <g transform={`translate(470,${hz - 74 * 0.95 + 6}) scale(0.95)`}>
        <Jet727 fill={D0} edge={D2} windows gear />
      </g>
      {/* fuel truck in the foreground, hose up to the wing */}
      <path d={`M138,${hz + 118} Q200,${hz + 30} 360,${hz + 5}`} stroke={D0} strokeWidth={5} fill="none" />
      <g transform={`translate(270,${hz + 150}) scale(0.82)`}>
        <FuelTruck fill={D0} edge={D2} lamp={D6} />
      </g>
      <Rain seed={511} n={60} opacity={0.22} slant={0.2} />
    </svg>
  );
};

/** Where the faceless figure stands in AirstairForest (fractions of the 800 x 620 box). */
export const AIRSTAIR_FIGURE = (() => {
  const s = 2.4;
  const tx = 780;
  const ty = 170;
  const [fx, fy] = jetStairFoot(1);
  const k = 0.62;
  const x = tx + s * (JET_STAIR_HINGE[0] + k * (fx - JET_STAIR_HINGE[0]));
  const y = ty + s * (JET_STAIR_HINGE[1] + k * (fy - JET_STAIR_HINGE[1]));
  return { x: x / 800, y: y / 620 };
})();

/**
 * Beat 6, the reveal: close on the 727's tail, the rear airstair hanging open and lit above a dark
 * rain-soaked forest. figure (default true) puts a tiny faceless silhouette on the stair; never larger.
 * stairs 0..1 swings the stair down (default 1). drift 0..1 moves the rain and mist.
 */
export const AirstairForest: React.FC<SceneProps & { stairs?: number; figure?: boolean }> = ({ w, h, drift = 0, stairs = 1, figure = true }) => {
  const id = useIds("cpstair");
  const s = 2.4;
  const tx = 780;
  const ty = 170;
  const mx = drift * 50;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D1} />
          <stop offset="0.55" stopColor={D3} />
          <stop offset="1" stopColor={D2} />
        </linearGradient>
        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={0.7} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
        <Blur id={id("b")} sd={12} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={7} maxR={3} minR={0.6} color={D0} opacity={0.42} />
      {/* far ridges of forest, fading into mist */}
      <ForestLine seed={521} x0={-20} x1={820} y={470} hMin={30} hMax={60} fill={D2} gap={18} />
      <ellipse cx={400 + mx} cy={470} rx={520} ry={34} fill={D4} opacity={0.5} filter={`url(#${id("b")})`} />
      <ForestLine seed={522} x0={-20} x1={820} y={540} hMin={60} hMax={110} fill={D0} gap={26} />
      {/* light spilling from the open stair */}
      <ellipse cx={tx + s * (JET_STAIR_HINGE[0] - 60)} cy={ty + s * 60} rx={230} ry={150} fill={`url(#${id("glow")})`} opacity={stairs} />
      <g transform={`translate(${tx},${ty}) scale(${s})`}>
        <Jet727 fill={D0} edge={D2} stairs={stairs} />
      </g>
      {figure && stairs >= 0.95 ? (
        <g transform={`translate(${AIRSTAIR_FIGURE.x * 800},${AIRSTAIR_FIGURE.y * 620 - 10}) scale(1.25)`}>
          <FacelessFigure fill={D0} />
        </g>
      ) : null}
      <Rain seed={523} n={130} opacity={0.36} slant={0.42} />
    </svg>
  );
};
