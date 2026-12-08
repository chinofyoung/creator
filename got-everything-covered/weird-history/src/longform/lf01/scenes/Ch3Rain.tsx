import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { MosquitoKing } from "../../figures/MosquitoKing";
import { Banknote } from "../../figures/Poyais";
import { GrantScroll } from "../../figures/PoyaisDocs";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, ramp, Stage } from "../parts/stage";
import { Beach, nz, Rain, Shelter } from "../parts/ch3Parts";

/**
 * 3.7 the rainy season; 3.8 the notes in the mud; 3.8a the Mosquito King disowns the grant.
 * SOBER: no comic SFX or poses, no figures in close-up, nobody shown ill. Slow cameras, still compositions.
 */

/** Low rain clouds, a navy-and-paper band across the top, drifting slowly. */
const StormSky: React.FC<{ x0: number; w: number; t: number; p: number }> = ({ x0, w, t, p }) => (
  <g opacity={p}>
    <rect x={x0} y={-300} width={w} height={720} fill={ink.navy} opacity={0.55} />
    {Array.from({ length: 7 }, (_, i) => {
      const cx = x0 + i * (w / 6) + ((t * 0.3) % 200);
      const cy = 60 + (i % 3) * 70;
      return (
        <g key={i} transform={`translate(${cx},${cy}) scale(${1.4 + (i % 2) * 0.5})`}>
          <Plate d="M-180,40 Q-190,-10 -120,-14 Q-100,-80 -30,-66 Q20,-110 80,-60 Q150,-70 160,-6 Q210,0 200,40Z" fill={ink.navy2} w={5} off={2.5} ht="ht-navy" htOpacity={0.6} />
        </g>
      );
    })}
  </g>
);

/** 3.7 "Then the rainy season came, and with it, malaria and yellow fever." */
export const B37Rains: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const rainy = wordAt("3.7", "rainy");
  const malaria = wordAt("3.7", "malaria");
  const storm = ramp(f, 0, rainy + 10, Easing.inOut(Easing.quad));
  const heavy = lerpF(f, [0, rainy + 10, malaria, 157], [0.15, 0.45, 0.6, 0.7]);
  const cam = camAt(
    [
      [0, { x: 960, y: 520, scale: 1.0 }],
      [157, { x: 960, y: 560, scale: 1.07 }],
    ],
    f,
    (t) => t,
  );
  return (
    <Stage cam={cam}>
      <Beach x0={-400} x1={2400} horizon={420} shore={640} t={f} grey={storm} jungleTo={900} />
      <StormSky x0={-400} w={2800} t={f} p={storm} />
      {[420, 720, 1020, 1300].map((x, i) => (
        <Shelter key={x} x={x} y={760 - (i % 2) * 20} s={0.62} flip={i % 2 === 1} t={f} />
      ))}
      {/* one lamp still lit inside a shelter */}
      <circle cx={735} cy={720} r={10} fill={ink.mustard} opacity={0.4 + 0.2 * Math.sin(f / 9)} />
      <rect x={-400} y={-300} width={2800} height={1800} fill={ink.navy} opacity={storm * 0.28} />
      <Rain x0={-400} y0={-300} w={2800} h={1700} t={f} density={7} opacity={heavy} len={110} />
      <Rain x0={-400} y0={-300} w={2800} h={1700} t={f * 1.3 + 400} density={3} opacity={heavy * 0.7} len={180} />
    </Stage>
  );
};

/** Expanding raindrop rings on wet ground / a puddle. */
const Drops: React.FC<{ f: number; n: number; x0: number; y0: number; w: number; h: number }> = ({ f, n, x0, y0, w, h }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const period = 26 + Math.round(nz(i, 1) * 20);
      const p = ((f + nz(i, 2) * period) % period) / period;
      const cyc = Math.floor((f + nz(i, 2) * period) / period);
      const x = x0 + nz(i * 7 + cyc, 3) * w;
      const y = y0 + nz(i * 5 + cyc, 4) * h;
      return <ellipse key={i} cx={x} cy={y} rx={10 + p * 46} ry={4 + p * 16} fill="none" stroke={ink.paper} strokeWidth={4} opacity={0.6 * (1 - p)} />;
    })}
  </g>
);

/** 3.8 "Their Poyais dollars were worthless. There was nothing to buy, and no one to buy it from." */
export const B38Mud: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const dollars = wordAt("3.8", "dollars");
  const wet = lerpF(f, [0, dollars + 10, 181], [0.35, 0.7, 1]);
  const cam = camAt(
    [
      [0, { x: 980, y: 520, scale: 1.2 }],
      [181, { x: 960, y: 560, scale: 1.0 }],
    ],
    f,
    (t) => t,
  );
  return (
    <Stage cam={cam}>
      {/* the mud */}
      <rect x={-300} y={-300} width={2520} height={1700} fill={ink.khaki} />
      <rect x={-300} y={-300} width={2520} height={1700} fill="url(#ht-navy)" opacity={0.55} />
      <rect x={-300} y={-300} width={2520} height={1700} fill={ink.outline} opacity={0.3} />
      {Array.from({ length: 22 }, (_, i) => (
        <path key={i} d={`M${-200 + nz(i, 8) * 2300},${-200 + nz(i, 9) * 1500} q60,-14 120,0 t120,0`} stroke={ink.outline} strokeWidth={6} fill="none" opacity={0.35} />
      ))}
      {/* a puddle across the lower half */}
      <path d="M-200,760 Q300,640 900,700 Q1500,760 2100,660 L2100,1400 L-200,1400Z" fill={ink.navy} stroke={ink.outline} strokeWidth={7} />
      <path d="M-200,760 Q300,640 900,700 Q1500,760 2100,660 L2100,1400 L-200,1400Z" fill="url(#ht-navy)" opacity={0.6} />
      <Drops f={f} n={14} x0={-100} y0={780} w={2100} h={400} />
      {/* the notes, soaking */}
      <Banknote x={420} y={420} scale={0.95} rot={14} wet={Math.min(1, wet + 0.2)} />
      <Banknote x={1560} y={360} scale={0.85} rot={-20} wet={Math.min(1, wet + 0.3)} />
      <g opacity={0.85}>
        <Banknote x={1450} y={820} scale={0.9} rot={8} wet={1} />
      </g>
      <Banknote x={960} y={540} scale={1.55} rot={-6} wet={wet} />
      <Drops f={f + 13} n={6} x0={600} y0={380} w={700} h={320} />
      <rect x={-300} y={-300} width={2520} height={1700} fill={ink.navy} opacity={0.18} />
      <Rain x0={-300} y0={-300} w={2520} h={1700} t={f} density={4} opacity={0.35} len={120} />
    </Stage>
  );
};

/** The grant scroll split along a ragged tear: `side` -1 = left half, 1 = right half. */
const ScrollHalf: React.FC<{ side: -1 | 1; x: number; y: number; s: number; dx: number; rot: number; dy: number; id: string }> = ({ side, x, y, s, dx, rot, dy, id }) => {
  const zig = Array.from({ length: 13 }, (_, i) => `L${(i % 2 ? 16 : -14) + Math.sin(i * 3.1) * 8},${-190 + i * 32}`).join(" ");
  const d = side < 0 ? `M-400,-200 L0,-200 ${zig} L0,230 L-400,230Z` : `M400,-200 L0,-200 ${zig} L0,230 L400,230Z`;
  return (
    <g transform={`translate(${x + dx * side},${y + dy}) rotate(${rot * side}) scale(${s})`}>
      <defs>
        <clipPath id={id}>
          <path d={d} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <GrantScroll x={0} y={0} scale={1} />
      </g>
      {dx > 0 && <path d={`M0,-200 ${zig}`} transform={`translate(${side * 3},0)`} fill="none" stroke={ink.paper} strokeWidth={8} />}
    </g>
  );
};

/** 3.8a "Then came worse news. The Mosquito King said he had never made MacGregor a prince, and that the settlers were on his land illegally." */
export const B38aKing: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const mosquito = wordAt("3.8a", "Mosquito");
  const never = wordAt("3.8a", "never");
  const settlers = wordAt("3.8a", "settlers");
  const tear = lerpF(f, [never + 2, never + 14], [0, 1], Easing.out(Easing.cubic));
  const drift = lerpF(f, [never + 14, 257], [0, 1], Easing.inOut(Easing.quad));
  const halo = ramp(f, mosquito - 10, 30);
  const cam = camAt(
    [
      [0, { x: 1300, y: 500, scale: 1.45 }],
      [mosquito - 4, { x: 1300, y: 520, scale: 1.4 }],
      [mosquito + 20, { x: 700, y: 560, scale: 1.25 }],
      [never - 6, { x: 1120, y: 540, scale: 1.2 }],
      [settlers, { x: 960, y: 540, scale: 1.0 }],
      [257, { x: 960, y: 550, scale: 1.04 }],
    ],
    f,
  );
  const SX = 1320;
  const SY = 480;
  return (
    <Stage cam={cam}>
      <rect x={-300} y={-300} width={2520} height={1700} fill={ink.navy} />
      <rect x={-300} y={-300} width={2520} height={1700} fill="url(#ht-navy)" opacity={0.5} />
      {/* a soft halo behind the king, not a sunburst */}
      <circle cx={600} cy={560} r={420} fill={ink.navy2} opacity={0.4 + halo * 0.6} />
      <circle cx={600} cy={560} r={420} fill="url(#ht-mustard)" opacity={halo * 0.45} />
      <rect x={-300} y={960} width={2520} height={400} fill={ink.outline} opacity={0.5} />
      <MosquitoKing x={600} y={1010} scale={2.0} pose="stand" facing="right" />
      {tear <= 0 ? (
        <GrantScroll x={SX} y={SY} scale={1.45} />
      ) : (
        <>
          <ScrollHalf side={-1} x={SX} y={SY} s={1.45} dx={tear * 70 + drift * 90} rot={tear * 5 + drift * 6} dy={drift * 260} id="lf01-tear-l" />
          <ScrollHalf side={1} x={SX} y={SY} s={1.45} dx={tear * 70 + drift * 140} rot={tear * 7 + drift * 10} dy={drift * 340} id="lf01-tear-r" />
        </>
      )}
    </Stage>
  );
};
