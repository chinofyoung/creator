import React from "react";
import { rng } from "../inks";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { WaveDashes } from "./flannan-shapes";

// West landing stair: one long flight down the cliff face, then a short turn onto the landing.
const S0: [number, number] = [150, 92];
const S1: [number, number] = [540, 404];
const S2: [number, number] = [590, 452];
const CREVICE = { x: 330, y: 142 };

/**
 * The high crevice (where the equipment box was torn away) in WestLanding, as fractions of the
 * 800 x 620 scene box, plus a radius, for a MarkerCircle or a tag.
 */
export const WEST_LANDING_CREVICE = { x: CREVICE.x / 800, y: CREVICE.y / 620, r: 62 / 800 };

const lerpPts = (a: [number, number], b: [number, number], n: number) =>
  Array.from({ length: n + 1 }).map((_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n] as [number, number]);

/** Beat 8: the west landing. Cliff face, a zig-zag stair down to the landing, railings bent, the high crevice emptied. */
export const WestLanding: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("flwest");
  const sw = drift * 18;
  const stair = `M${S0} L${S1} L${S2} L700,452`;
  // one flight: straight railing at the top, a bent and twisted span, straight again at the foot
  const all = lerpPts(S0, S1, 14);
  const railA = all.slice(0, 6);
  const railB = all.slice(5);
  const RO = -24; // railing height above the stair line
  const bentFrom = railB[3];
  const bentTo = railB[7];
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
        <linearGradient id={id("cliff")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={D0} />
          <stop offset="1" stopColor={D2} />
        </linearGradient>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <Blur id={id("b")} sd={12} />
        <Blur id={id("b4")} sd={4} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={360} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.4} />
      {/* sea horizon behind */}
      <rect y={360} width={800} height={260} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("seaht")} x={0} y={360} w={800} h={260} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
      <WaveDashes seed={441} hz={360} depth={240} n={40} />
      {/* the cliff */}
      <path d="M0,620 L0,62 L120,56 L250,70 L400,62 L500,78 L548,92 L566,150 L590,196 L600,262 L630,318 L650,400 L690,452 L716,620 Z" fill={`url(#${id("cliff")})`} />
      <HalftoneBands id={id("cht")} x={0} y={40} w={720} h={580} bands={6} maxR={2.4} minR={0.6} color={D0} opacity={0.35} dir="up" />
      {/* rock strata, sloping with the bedding */}
      <g stroke={D0} strokeWidth={3} fill="none" opacity={0.6}>
        <path d="M0,170 L120,160 L260,190 M0,260 L90,250 L200,290 M0,360 L110,350 L300,400 M0,460 L160,450 L380,500 M360,250 L470,270 L580,300 M400,360 L520,380 M80,540 L300,560" />
        <path d="M60,170 L80,250 M220,290 L240,360 M420,270 L440,350 M140,450 L120,540" />
      </g>
      {/* turf on top, torn up in clods at the right */}
      <path d="M0,62 L120,56 L250,70 L400,62 L440,68 L440,80 L400,74 L250,82 L120,68 L0,74 Z" fill={D3} />
      <g fill={D3}>
        <path d="M456,64 l26,-12 l10,10 l-24,10 Z" />
        <path d="M500,70 l20,-4 l6,12 l-22,4 Z" />
        <path d="M530,86 l18,-8 l8,10 l-18,6 Z" />
      </g>
      {/* concrete landing stage at the foot */}
      <path d="M430,452 L716,452 L716,486 L420,486 Z" fill={D3} />
      <path d="M420,486 L716,486 L716,500 L420,500 Z" fill={D1} />
      {/* the stair */}
      <path d={stair} stroke={D4} strokeWidth={22} fill="none" strokeLinejoin="round" />
      <path d={stair} stroke={D1} strokeWidth={22} fill="none" strokeDasharray="2.5 9" opacity={0.7} />
      {/* railings */}
      <g stroke={D0} strokeWidth={4.5} fill="none" strokeLinecap="round">
        <polyline points={railA.map(([x, y]) => `${x},${y + RO}`).join(" ")} />
        {railA.map(([x, y], i) => (
          <line key={`a${i}`} x1={x} y1={y + RO} x2={x} y2={y} />
        ))}
        <polyline points={railB.slice(0, 4).map(([x, y]) => `${x},${y + RO}`).join(" ")} />
        <polyline points={railB.slice(7).map(([x, y]) => `${x},${y + RO}`).join(" ")} />
        {railB.map(([x, y], i) =>
          i > 3 && i < 7 ? null : <line key={`b${i}`} x1={x} y1={y + RO} x2={x} y2={y} />,
        )}
        {/* the bent span: posts knocked flat seaward, rail twisted */}
        <path
          d={`M${bentFrom[0]},${bentFrom[1] + RO} C${bentFrom[0] + 40},${bentFrom[1] + 30} ${bentFrom[0] + 70},${bentFrom[1] - 60} ${bentFrom[0] + 100},${bentFrom[1] + 10} S${bentTo[0] - 10},${bentTo[1] + 40} ${bentTo[0]},${bentTo[1] + RO}`}
          strokeWidth={5.5}
        />
        <path d={`M${railB[4][0]},${railB[4][1]} l26,-10 M${railB[5][0]},${railB[5][1]} l30,4 M${railB[6][0]},${railB[6][1]} l20,-18`} />
      </g>
      {/* the high crevice, emptied, with a ring */}
      <path d={`M${CREVICE.x - 40},${CREVICE.y - 8} L${CREVICE.x + 30},${CREVICE.y - 18} L${CREVICE.x + 42},${CREVICE.y + 4} L${CREVICE.x - 34},${CREVICE.y + 16} Z`} fill={D0} />
      <path d={`M${CREVICE.x - 34},${CREVICE.y + 16} L${CREVICE.x + 42},${CREVICE.y + 4}`} stroke={D3} strokeWidth={2} />
      <circle cx={CREVICE.x} cy={CREVICE.y} r={62} fill="none" stroke={D6} strokeWidth={3} strokeDasharray="10 8" opacity={0.85} />
      {/* surf breaking on the landing */}
      <g filter={`url(#${id("b4")})`} fill={D5}>
        <path d={`M380,520 Q440,${470 - sw} 500,500 Q560,${450 - sw} 640,492 Q700,470 760,500 L800,540 L360,560 Z`} opacity={0.6} />
      </g>
      <path d="M0,560 Q140,530 300,556 Q460,584 620,548 Q720,528 800,546 L800,620 L0,620 Z" fill={D0} />
      <path d="M300,556 Q460,584 620,548" stroke={D5} strokeWidth={3} fill="none" opacity={0.6} />
    </svg>
  );
};

/** Beat 9: no bodies. Looking down past two dark cliff edges onto empty grey sea, surf at the foot. */
export const EmptySeaCliffs: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("flcliffs");
  const r = rng(451);
  const hz = 150;
  const dx = drift * 40;
  const foam = Array.from({ length: 26 }).map(() => ({ x: 250 + r() * 300, y: 420 + r() * 170, w: 20 + r() * 50 }));
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D5} />
        </linearGradient>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D4} />
          <stop offset="0.6" stopColor={D2} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <Blur id={id("b")} sd={12} />
        <Blur id={id("b3")} sd={3} />
      </defs>
      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={hz} bands={4} maxR={2.4} minR={0.5} color={D0} opacity={0.4} />
      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("seaht")} x={0} y={hz} w={800} h={620 - hz} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
      <WaveDashes seed={452} hz={hz} depth={300} n={60} dx={dx} />
      <ellipse cx={400} cy={hz + 6} rx={420} ry={14} fill={D6} opacity={0.5} filter={`url(#${id("b")})`} />
      {/* foam drifting in the gap below */}
      <g fill={D5} opacity={0.4}>
        {foam.map((f, i) => (
          <rect key={i} x={f.x + dx * 0.5} y={f.y} width={f.w} height={3} rx={1.5} />
        ))}
      </g>
      {/* left cliff, near and tall */}
      <path d="M0,620 L0,110 L110,130 L190,200 L230,300 L250,420 L300,540 L330,620 Z" fill={D0} />
      <path d="M0,110 L110,130 L190,200 L196,214 L104,146 L0,128 Z" fill={D2} />
      <path d="M150,260 L200,330 M120,400 L190,470 M220,500 L260,580" stroke={D1} strokeWidth={4} fill="none" />
      {/* right cliff, farther */}
      <path d="M800,620 L800,200 L700,214 L640,270 L604,360 L580,470 L540,560 L520,620 Z" fill={D1} />
      <path d="M800,200 L700,214 L640,270 L634,284 L696,228 L800,214 Z" fill={D3} />
      {/* surf at both feet */}
      <g filter={`url(#${id("b3")})`} fill={D5} opacity={0.7}>
        <path d="M250,560 Q290,530 320,566 Q340,590 350,620 L280,620 Z" />
        <path d="M560,520 Q530,500 520,540 Q510,580 500,620 L560,620 Z" />
      </g>
    </svg>
  );
};
