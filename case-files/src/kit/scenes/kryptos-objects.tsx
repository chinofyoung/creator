import React from "react";
import { rng } from "../inks";
import { TITLE } from "../fonts";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { DeskLamp, TreeLine } from "./wow-shapes";

const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

/** A cipher wheel at (0,0): outer ring of alphabet ticks, a rotated inner disc, a hub. */
const CipherWheel: React.FC<{ r: number; turn: number }> = ({ r, turn }) => (
  <g>
    <ellipse cx={6} cy={10} rx={r} ry={r} fill={D0} opacity={0.5} />
    <circle r={r} fill={D3} stroke={D0} strokeWidth={4} />
    <circle r={r * 0.66} fill={D4} stroke={D0} strokeWidth={3} transform={`rotate(${turn})`} />
    {ABC.map((c, i) => {
      const a = (i / 26) * 360;
      return (
        <g key={i} transform={`rotate(${a})`}>
          <line x1={0} y1={-r} x2={0} y2={-r + 8} stroke={D0} strokeWidth={2} />
          <text x={0} y={-r + 22} textAnchor="middle" fontFamily={TITLE} fontSize={r * 0.13} fill={D0}>
            {c}
          </text>
          <text x={0} y={-r * 0.66 + 16} textAnchor="middle" fontFamily={TITLE} fontSize={r * 0.11} fill={D1} transform={`rotate(${turn})`}>
            {ABC[(i + 7) % 26]}
          </text>
        </g>
      );
    })}
    <circle r={r * 0.16} fill={D1} />
    <circle r={r * 0.06} fill={D5} />
  </g>
);

/** A pencil lying along +x from (0,0), length len. */
const Pencil: React.FC<{ len: number }> = ({ len }) => (
  <g>
    <rect x={0} y={-8} width={len - 40} height={16} fill={D3} stroke={D0} strokeWidth={2} />
    <line x1={0} y1={0} x2={len - 40} y2={0} stroke={D4} strokeWidth={3} opacity={0.7} />
    <rect x={-22} y={-8} width={22} height={16} fill={D1} />
    <path d={`M${len - 40},-8 L${len},0 L${len - 40},8 Z`} fill={D5} />
    <path d={`M${len - 12},-2.4 L${len},0 L${len - 12},2.4 Z`} fill={D0} />
  </g>
);

/**
 * Beat 4: a work desk under a lamp: a sheet of graph paper with pencilled rows, two cipher wheels
 * and two pencils in the lamp's pool of light. drift 0..1 turns the wheels' inner discs a little.
 */
export const CipherDesk: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("krydesk");
  const r = rng(9031);
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <radialGradient id={id("pool")} cx="0.52" cy="0.6" r="0.55">
          <stop offset="0" stopColor={D5} stopOpacity={0.55} />
          <stop offset="1" stopColor={D5} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={800} height={620} fill={D0} />
      <rect y={170} width={800} height={450} fill={D1} />
      <rect y={170} width={800} height={620} fill={`url(#${id("pool")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.5} color={D0} opacity={0.35} />
      {/* graph paper */}
      <g transform="translate(300,230) rotate(-6)">
        <rect x={6} y={8} width={360} height={270} fill={D0} opacity={0.4} />
        <rect width={360} height={270} fill={D5} />
        <g stroke={D4} strokeWidth={1}>
          {Array.from({ length: 19 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 20} y1={0} x2={i * 20} y2={270} />
          ))}
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={`h${i}`} x1={0} y1={i * 20} x2={360} y2={i * 20} />
          ))}
        </g>
        <g stroke={D2} strokeWidth={3} strokeLinecap="round">
          {Array.from({ length: 6 }).map((_, row) =>
            Array.from({ length: 11 }).map((_, c) =>
              r() > 0.2 ? <line key={`${row}-${c}`} x1={24 + c * 30} y1={36 + row * 40} x2={24 + c * 30 + 8 + r() * 8} y2={36 + row * 40 - 6} /> : null,
            ),
          )}
        </g>
      </g>
      <g transform="translate(250,480)">
        <CipherWheel r={110} turn={18 + drift * 40} />
      </g>
      <g transform="translate(660,480)">
        <CipherWheel r={78} turn={-30 - drift * 30} />
      </g>
      <g transform="translate(470,500) rotate(-14)">
        <Pencil len={230} />
      </g>
      <g transform="translate(620,250) rotate(112)">
        <Pencil len={190} />
      </g>
      <g transform="translate(60,410) scale(0.85)">
        <DeskLamp fill={D0} bulb={D6} />
      </g>
    </svg>
  );
};

/** BuriedSpade's blade, where it enters the lawn (fractions of the 800 x 620 box). */
export const BURIED_SPADE = { x: 430 / 800, y: 470 / 620 };

/**
 * Beat 6: a spade stuck upright in a mown lawn at dusk, a small mound of turned earth at its foot,
 * a tree line on the horizon. drift 0..1 slides the low clouds.
 */
export const BuriedSpade: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("kryspade");
  const hz = 360;
  const bx = BURIED_SPADE.x * 800;
  const by = BURIED_SPADE.y * 620;
  const r = rng(9041);
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="1" stopColor={D5} />
        </linearGradient>
        <linearGradient id={id("lawn")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <Blur id={id("b")} sd={10} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      <g fill={D3} opacity={0.5} filter={`url(#${id("b")})`}>
        <rect x={-60 + drift * 60} y={120} width={380} height={18} rx={9} />
        <rect x={420 + drift * 40} y={190} width={420} height={14} rx={7} />
      </g>
      <TreeLine seed={9042} x0={-20} x1={820} y={hz} hMin={40} hMax={110} fill={D1} />
      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("lawn")})`} />
      {/* mowing stripes */}
      <g fill={D0} opacity={0.18}>
        {[0, 2, 4].map((i) => (
          <path key={i} d={`M${400 + (i - 3) * 60},${hz} L${400 + (i - 2) * 60},${hz} L${400 + (i - 2) * 300},620 L${400 + (i - 3) * 300},620 Z`} />
        ))}
      </g>
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={7} maxR={2.4} minR={0.4} color={D0} opacity={0.35} dir="up" />
      <g stroke={D0} strokeWidth={2} opacity={0.5}>
        {Array.from({ length: 60 }).map((_, i) => {
          const x = r() * 800;
          const y = hz + 30 + r() * 230;
          return <line key={i} x1={x} y1={y} x2={x + (r() - 0.5) * 6} y2={y - 6 - r() * 6} />;
        })}
      </g>
      <ellipse cx={bx + 10} cy={by + 26} rx={170} ry={22} fill={D0} opacity={0.35} filter={`url(#${id("b")})`} />
      {/* turned earth */}
      <path d={`M${bx - 120},${by + 18} Q${bx - 60},${by - 26} ${bx + 10},${by - 4} Q${bx + 80},${by - 20} ${bx + 120},${by + 16} Z`} fill={D0} />
      <g fill={D1}>
        <circle cx={bx - 70} cy={by + 2} r={7} />
        <circle cx={bx + 60} cy={by} r={6} />
      </g>
      {/* the spade, leaning slightly */}
      <g transform={`translate(${bx},${by}) rotate(8)`} fill={D0}>
        <path d="M-30,0 L-30,-58 Q0,-70 30,-58 L30,0 Z" />
        <rect x={-6} y={-300} width={12} height={250} />
        <line x1={-3} y1={-292} x2={-3} y2={-70} stroke={D4} strokeWidth={2.5} opacity={0.6} />
        <path d="M-30,-300 L30,-300 L30,-350 L-30,-350 Z M-19,-310 L19,-310 L19,-340 L-19,-340 Z" fillRule="evenodd" />
      </g>
    </svg>
  );
};

/** TombDoorway's candle flame (fractions of the 800 x 620 box). */
export const TOMB_CANDLE = { x: 190 / 800, y: 446 / 620 };

/**
 * Beat 6: a sealed doorway in a stone wall, the opening plastered over and pressed with rows of oval
 * seal marks, a single candle on the floor throwing a warm-pale glow up the stones. drift 0..1
 * flickers the flame.
 */
export const TombDoorway: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("krytomb");
  const floor = 540;
  const cx = TOMB_CANDLE.x * 800;
  const cy = TOMB_CANDLE.y * 620;
  const fl = 1 + 0.08 * Math.sin(drift * 40);
  const r = rng(9051);
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <radialGradient id={id("glow")} cx={cx / 800} cy={cy / 620} r="0.75" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor={D6} stopOpacity={0.55} />
          <stop offset="0.5" stopColor={D4} stopOpacity={0.15} />
          <stop offset="1" stopColor={D0} stopOpacity={0} />
        </radialGradient>
        <radialGradient id={id("halo")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={0.8} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={800} height={620} fill={D1} />
      {/* stone courses */}
      <g fill={D2} stroke={D0} strokeWidth={3}>
        {Array.from({ length: 9 }).map((_, row) =>
          Array.from({ length: 7 }).map((_, c) => {
            const bw = 130;
            const x = c * bw - (row % 2 ? 65 : 0) - 20 + (r() - 0.5) * 6;
            return <rect key={`${row}-${c}`} x={x} y={row * 62} width={bw - 4} height={58} opacity={0.6 + r() * 0.4} />;
          }),
        )}
      </g>
      {/* doorway: jambs, lintel, plastered seal */}
      <rect x={270} y={110} width={260} height={floor - 110} fill={D0} />
      <rect x={290} y={150} width={220} height={floor - 150} fill={D3} />
      <rect x={240} y={96} width={320} height={58} fill={D2} stroke={D0} strokeWidth={4} />
      <g fill="none" stroke={D2} strokeWidth={3}>
        {Array.from({ length: 5 }).map((_, row) =>
          Array.from({ length: 3 }).map((_, c) => <ellipse key={`${row}-${c}`} cx={340 + c * 60} cy={200 + row * 66} rx={20} ry={28} />),
        )}
      </g>
      <g stroke={D2} strokeWidth={2} opacity={0.6}>
        <path d="M300,420 L350,446 L338,500" fill="none" />
      </g>
      <rect width={800} height={620} fill={`url(#${id("glow")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.5} color={D0} opacity={0.4} />
      <rect y={floor} width={800} height={620 - floor} fill={D0} />
      <rect y={floor} width={800} height={6} fill={D2} />
      {/* the candle */}
      <ellipse cx={cx} cy={floor + 4} rx={40} ry={7} fill={D1} />
      <rect x={cx - 13} y={cy + 24} width={26} height={floor - cy - 20} fill={D5} />
      <rect x={cx + 4} y={cy + 24} width={9} height={floor - cy - 20} fill={D4} />
      <line x1={cx} y1={cy + 24} x2={cx} y2={cy + 12} stroke={D0} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={70 * fl} fill={`url(#${id("halo")})`} />
      <g transform={`translate(${cx},${cy + 14}) scale(1,${fl})`}>
        <path d="M0,-38 Q12,-14 9,-4 Q6,6 0,6 Q-6,6 -9,-4 Q-12,-14 0,-38 Z" fill={D6} />
        <path d="M0,-18 Q5,-8 4,-2 Q2,3 0,3 Q-2,3 -4,-2 Q-5,-8 0,-18 Z" fill={D4} />
      </g>
    </svg>
  );
};
