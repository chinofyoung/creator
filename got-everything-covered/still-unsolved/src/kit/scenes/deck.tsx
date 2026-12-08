import React from "react";
import { rng } from "../inks";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

/**
 * Where the rail gap sits in EmptyDeck, as fractions of the scene box (exact when the
 * image area is ~800:620; close otherwise). Use it to place a MarkerCircle.
 */
export const EMPTY_DECK_GAP = { x: 410 / 800, y: 392 / 620, rx: 150 / 800, ry: 70 / 620 };

/** A davit arm rising at x0 from the rail and curling over (dir -1 = left, 1 = right), an empty fall hanging. */
const Davit: React.FC<{ x0: number; base: number; drift: number; dir: 1 | -1 }> = ({ x0, base, drift, dir }) => {
  const X = (dx: number) => x0 + dir * dx;
  return (
    <g>
      <path d={`M${x0},${base + 20} L${x0},150 Q${x0},74 ${X(56)},76 Q${X(96)},80 ${X(100)},128`} stroke={D0} strokeWidth={18} fill="none" strokeLinecap="round" />
      <rect x={X(100) - 12} y={128} width={24} height={36} rx={8} fill={D0} />
      <path d={`M${X(96)},164 Q${X(88) + drift * 8},230 ${X(102)},290 Q${X(108) - drift * 6},318 ${X(98)},340`} stroke={D0} strokeWidth={5} fill="none" />
      <path d={`M${X(106)},164 Q${X(114) + drift * 6},214 ${X(108)},258`} stroke={D0} strokeWidth={5} fill="none" />
      <path d={`M${X(94)},336 l-6,14 M${X(98)},340 l1,15 M${X(102)},337 l8,12`} stroke={D0} strokeWidth={2.5} />
    </g>
  );
};

/** The lifeboat's place: two empty davits, slack falls, a gap in the rail, open sea beyond. */
export const EmptyDeck: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("deck");
  const r = rng(9);
  const waves = Array.from({ length: 50 }).map(() => ({ x: r() * 820 - 20, y: 306 + r() * 70, w: 14 + r() * 46 }));
  const railY = 372;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D4} />
          <stop offset="1" stopColor={D2} />
        </linearGradient>
        <linearGradient id={id("deck")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <Blur id={id("b")} sd={12} />
      </defs>
      <rect width={800} height={306} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={240} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.45} />
      <rect y={300} width={800} height={120} fill={`url(#${id("sea")})`} />
      {waves.map((v, i) => (
        <rect key={i} x={v.x} y={v.y} width={v.w} height={2} fill={D5} opacity={0.35} />
      ))}
      <ellipse cx={400 + drift * 50} cy={302} rx={420} ry={26} fill={D6} filter={`url(#${id("b")})`} />

      {/* deck, planks converging */}
      <path d={`M0,${railY + 52} L800,${railY + 52} L800,620 L0,620 Z`} fill={`url(#${id("deck")})`} />
      {Array.from({ length: 13 }).map((_, i) => (
        <path key={i} d={`M${i * 66 - 20},${railY + 52} L${(i * 66 - 400) * 2.2 + 400},620`} stroke={D0} strokeWidth={2} opacity={0.6} />
      ))}
      {/* bulwark + rail with the gap */}
      <g fill={D0}>
        <rect x={0} y={railY} width={300} height={16} />
        <rect x={520} y={railY} width={280} height={16} />
        <rect x={0} y={railY + 34} width={300} height={20} />
        <rect x={520} y={railY + 34} width={280} height={20} />
        {[16, 96, 176, 256].map((x) => (
          <rect key={x} x={x} y={railY} width={18} height={54} />
        ))}
        {[540, 620, 700, 780].map((x) => (
          <rect key={x} x={x} y={railY} width={18} height={54} />
        ))}
        {/* broken stubs at the gap */}
        <path d={`M300,${railY} L318,${railY + 3} L308,${railY + 8} L320,${railY + 13} L300,${railY + 16} Z`} />
        <path d={`M520,${railY} L502,${railY + 4} L512,${railY + 8} L500,${railY + 12} L520,${railY + 16} Z`} />
      </g>
      <Davit x0={262} base={railY} drift={drift} dir={1} />
      <Davit x0={558} base={railY} drift={-drift} dir={-1} />
      {/* a coil of cut rope on deck */}
      <ellipse cx={420} cy={560} rx={70} ry={18} fill="none" stroke={D2} strokeWidth={6} opacity={0.8} />
      <ellipse cx={420} cy={560} rx={44} ry={11} fill="none" stroke={D2} strokeWidth={5} opacity={0.7} />
    </svg>
  );
};

/** Theory 2: the bilge pump, its brake handle up, and its parts laid out on the deck. */
export const PumpParts: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("pump");
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("wall")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
        <linearGradient id={id("deck")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D5} />
          <stop offset="1" stopColor={D3} />
        </linearGradient>
      </defs>
      <rect width={800} height={400} fill={`url(#${id("wall")})`} />
      <HalftoneBands id={id("wht")} x={0} y={0} w={800} h={400} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.45} />
      <rect y={400} width={800} height={220} fill={`url(#${id("deck")})`} />
      {[430, 470, 520, 580].map((y) => (
        <rect key={y} x={0} y={y} width={800} height={2} fill={D2} opacity={0.6} />
      ))}
      <rect y={392} width={800} height={10} fill={D1} />

      {/* the pump: barrel, cap, spout, pivot post and raised brake handle */}
      <ellipse cx={200} cy={540} rx={70} ry={14} fill={D1} opacity={0.6} />
      <rect x={160} y={210} width={80} height={330} fill={D0} />
      <rect x={150} y={200} width={100} height={26} rx={4} fill={D0} />
      <rect x={154} y={300} width={92} height={10} fill={D2} />
      <rect x={154} y={450} width={92} height={10} fill={D2} />
      <path d="M240,280 L300,280 L300,300 L262,300 L262,318 L240,318 Z" fill={D0} />
      <rect x={192} y={120} width={16} height={90} fill={D0} />
      <path d="M200,128 L470,48" stroke={D0} strokeWidth={14} strokeLinecap="round" />
      <path d="M200,128 L60,170" stroke={D0} strokeWidth={14} strokeLinecap="round" />
      <circle cx={200} cy={128} r={14} fill={D0} />
      <circle cx={200} cy={128} r={5} fill={D3} />

      {/* parts laid out on the deck */}
      <g transform="translate(0,-40)">
      <g fill={D0}>
        {/* piston rod */}
        <rect x={330} y={548} width={380} height={12} rx={6} />
        <path d="M700,540 L740,540 L740,568 L700,568 Z" />
        {/* plunger bucket */}
        <ellipse cx={380} cy={480} rx={44} ry={16} />
        <rect x={336} y={452} width={88} height={28} />
        <ellipse cx={380} cy={452} rx={44} ry={16} fill={D1} />
        {/* valve disc + leather washer */}
        <ellipse cx={510} cy={478} rx={42} ry={15} />
        <ellipse cx={510} cy={474} rx={18} ry={6} fill={D3} />
        {/* nuts and bolts */}
        {[600, 640, 680].map((x, i) => (
          <g key={x}>
            <rect x={x} y={470 + (i % 2) * 6} width={26} height={10} rx={2} />
            <rect x={x + 8} y={478 + (i % 2) * 6} width={8} height={22} />
          </g>
        ))}
        {/* spanner */}
        <path d="M560,604 L700,592 L702,600 L562,612 Z" />
        <circle cx={712} cy={594} r={14} />
      </g>
      <circle cx={712} cy={594} r={6} fill={D4} />
      </g>
    </svg>
  );
};
