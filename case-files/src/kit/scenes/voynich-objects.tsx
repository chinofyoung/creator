import React from "react";
import { MANILA, MANILA_SHADE, PHOTO, rng } from "../inks";
import { TITLE, TYPE } from "../fonts";
import { clamp01 } from "../anim";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { GLYPHS } from "./voynich-glyphs";

// Ep03 record scenes: the letter, the codebreaker's desk, the frequency chart, the news slips, the vault.

const svgBox = (w?: number, h?: number) => ({
  viewBox: "0 0 800 620",
  preserveAspectRatio: "xMidYMid slice",
  style: sceneSvg(w, h),
});

const Backdrop: React.FC<{ id: (n: string) => string; cx?: number; cy?: number }> = ({ id, cx = 0.5, cy = 0.5 }) => (
  <>
    <defs>
      <radialGradient id={id("bg")} cx={cx} cy={cy} r="0.7">
        <stop offset="0" stopColor={D3} />
        <stop offset="0.55" stopColor={D2} />
        <stop offset="1" stopColor={D0} />
      </radialGradient>
    </defs>
    <rect width={800} height={620} fill={`url(#${id("bg")})`} />
    <HalftoneBands id={id("bht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.3} />
  </>
);

/** A wavy line of old cursive (scribble, not letters). */
const scribble = (x: number, y: number, len: number, seed: number) => {
  const r = rng(seed);
  let d = `M${x},${y}`;
  for (let s = 0; s < len; s += 14) {
    const a = 4 + r() * 7;
    d += ` q7,${(-a).toFixed(1)} 14,0`;
    if (r() > 0.86) d += ` m10,0`;
  }
  return d;
};

/**
 * Beat 6: an aged letter with faded typed `text` (default "…600 DUCATS…") over lines of old
 * handwriting, and a small wax seal with a crown in the corner.
 */
export const CrownLetter: React.FC<SceneProps & { text?: string }> = ({ w, h, text = "…600 DUCATS…" }) => {
  const id = useIds("letter");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <linearGradient id={id("pap")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={PHOTO} />
          <stop offset="0.6" stopColor={MANILA} />
          <stop offset="1" stopColor={MANILA_SHADE} />
        </linearGradient>
        <Blur id={id("b")} sd={12} />
      </defs>
      <Backdrop id={id} />
      <g transform="rotate(-4 400 310)">
        <rect x={84} y={60} width={640} height={510} fill={D0} opacity={0.6} filter={`url(#${id("b")})`} transform="translate(10,14)" />
        <rect x={84} y={60} width={640} height={510} fill={`url(#${id("pap")})`} />
        <HalftoneBands id={id("pht")} x={84} y={60} w={640} h={510} bands={5} maxR={2} minR={0.4} color={D2} opacity={0.22} dir="up" />
        <path d="M84,300 L724,300" stroke={MANILA_SHADE} strokeWidth={3} />
        <g fill="none" stroke={D3} strokeWidth={2.4} opacity={0.65}>
          {[110, 146, 182, 218, 362, 398, 434, 470].map((y, i) => (
            <path key={y} d={scribble(124, y, i % 4 === 3 ? 300 : 540, 300 + i)} />
          ))}
        </g>
        <text x={404} y={292} textAnchor="middle" fontFamily={TYPE} fontSize={70} fill={D1} opacity={0.82} letterSpacing={2}>
          {text}
        </text>
        {/* wax seal with a crown */}
        <g transform="translate(626,492)">
          <path d="M0,-50 C30,-52 52,-28 50,0 C54,30 28,52 0,50 C-30,54 -52,28 -50,0 C-52,-30 -28,-50 0,-50 Z" fill={D1} />
          <circle r={36} fill={D2} stroke={D0} strokeWidth={3} />
          <path d="M-24,12 L-26,-14 L-12,0 L0,-22 L12,0 L26,-14 L24,12 Z" fill={D5} stroke={D0} strokeWidth={2.5} strokeLinejoin="round" />
          <rect x={-24} y={12} width={48} height={8} fill={D5} stroke={D0} strokeWidth={2.5} />
          <g fill={D0}>
            <circle cx={-26} cy={-16} r={3.5} />
            <circle cx={0} cy={-24} r={3.5} />
            <circle cx={26} cy={-16} r={3.5} />
          </g>
        </g>
      </g>
    </svg>
  );
};

/** Beat 7: a 1940s codebreaker's desk at night. Banker's lamp, stacked papers, an empty chair. No person. */
export const CodebreakerDesk: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("cbdesk");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <radialGradient id={id("pool")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={0.9} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={id("cone")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D6} stopOpacity={0.55} />
          <stop offset="1" stopColor={D6} stopOpacity={0.05} />
        </linearGradient>
        <Blur id={id("b")} sd={10} />
      </defs>
      <rect width={800} height={620} fill={D1} />
      {/* venetian-blind light on the back wall */}
      <g fill={D3} opacity={0.5} transform="skewX(-18)">
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={i} x={520} y={60 + i * 34} width={230} height={16} />
        ))}
      </g>
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={400} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.35} />
      {/* desk top and front */}
      <path d="M0,400 L800,400 L800,450 L0,450 Z" fill={D2} />
      <rect y={450} width={800} height={170} fill={D0} />
      <path d="M0,400 L800,400" stroke={D4} strokeWidth={3} />
      {/* lamp light: cone and pool */}
      <path d="M190,190 L360,190 L470,404 L80,404 Z" fill={`url(#${id("cone")})`} />
      <ellipse cx={276} cy={410} rx={230} ry={30} fill={`url(#${id("pool")})`} />
      {/* stacked papers and folders in the pool */}
      <g stroke={D0} strokeWidth={2.5} strokeLinejoin="round">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${306 + (i % 2) * 6},${396 - i * 12} L${470 + (i % 3) * 4},${396 - i * 12} L${464},${408 - i * 12} L${300},${408 - i * 12} Z`} fill={i % 2 ? D5 : D6} />
        ))}
        <path d="M120,400 L250,394 L258,404 L126,410 Z" fill={D6} />
        <path d="M150,392 L236,388 L240,398 L154,402 Z" fill={D5} transform="rotate(-6 196 395)" />
      </g>
      <g stroke={D3} strokeWidth={1.5}>
        <path d="M140,402 L230,398 M146,406 L240,402" />
      </g>
      {/* banker's lamp: base, stem and a long shade */}
      <g fill={D0}>
        <rect x={232} y={380} width={88} height={18} rx={6} />
        <rect x={270} y={250} width={10} height={134} />
        <path d="M170,198 Q276,138 382,198 L372,210 L180,210 Z" />
        <rect x={196} y={204} width={160} height={6} rx={3} fill={D5} />
      </g>
      {/* coffee cup and a pencil */}
      <g fill={D0}>
        <path d="M540,360 L586,360 L582,402 L544,402 Z" />
        <path d="M586,370 Q604,372 600,388 Q596,396 584,394" fill="none" stroke={D0} strokeWidth={5} />
      </g>
      <path d="M484,408 L560,400" stroke={D0} strokeWidth={5} strokeLinecap="round" />
      {/* the empty chair, pushed back in shadow: slatted back, seat, turned legs */}
      <g fill={D0}>
        <rect x={650} y={210} width={14} height={380} rx={4} />
        <rect x={744} y={210} width={14} height={380} rx={4} />
        <rect x={640} y={204} width={128} height={26} rx={10} />
        <rect x={656} y={290} width={96} height={12} />
        <rect x={696} y={230} width={16} height={130} />
        <path d="M620,420 L790,420 L780,446 L630,446 Z" />
        <rect x={628} y={446} width={12} height={144} />
      </g>
      <path d="M648,210 L762,210" stroke={D3} strokeWidth={3} />
    </svg>
  );
};

const BARS = [0.92, 0.74, 0.58, 0.46, 0.36, 0.27, 0.2, 0.14];
const BAR_GLYPHS = [0, 3, 9, 1, 5, 2, 4, 7];
const BX = 140;
const BW = 64;
const BGAP = 16;
const BASE = 470;
const BMAX = 340;

/** Top centre of the tallest bar in FrequencyChart, as fractions of the 800 x 620 box (red string anchor). */
export const FREQ_CHART_TOP = { x: (BX + BW / 2) / 800, y: (BASE - BARS[0] * BMAX) / 620 };

/**
 * Beat 8: a hand-drawn bar chart of glyph frequencies on graph paper. Bars fall away in a
 * natural-language-like curve, each with its invented glyph beneath. `progress` 0..1 grows the bars.
 */
export const FrequencyChart: React.FC<SceneProps & { progress?: number }> = ({ w, h, progress = 1 }) => {
  const id = useIds("freq");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <pattern id={id("grid")} width={20} height={20} patternUnits="userSpaceOnUse">
          <path d="M20,0 L0,0 L0,20" fill="none" stroke={D4} strokeWidth={1} opacity={0.55} />
        </pattern>
      </defs>
      <rect width={800} height={620} fill={PHOTO} />
      <rect width={800} height={620} fill={`url(#${id("grid")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={5} maxR={2} minR={0.4} color={D2} opacity={0.15} dir="up" />
      {/* axes, drawn by hand */}
      <path d={`M112,96 Q108,300 114,${BASE} Q400,476 760,468`} fill="none" stroke={D0} strokeWidth={5} strokeLinecap="round" />
      {BARS.map((v, i) => {
        const k = clamp01(progress * 1.6 - i * 0.08);
        const bh = v * BMAX * k;
        const x = BX + i * (BW + BGAP);
        return (
          <g key={i}>
            {bh > 0 && (
              <>
                <path
                  d={`M${x},${BASE} L${x + 2},${BASE - bh} L${x + BW - 1},${BASE - bh + 2} L${x + BW},${BASE} Z`}
                  fill={i === 0 ? D2 : D3}
                  stroke={D0}
                  strokeWidth={4}
                  strokeLinejoin="round"
                />
                {/* hatching */}
                <g stroke={D0} strokeWidth={1.6} opacity={0.4}>
                  {Array.from({ length: Math.floor(bh / 18) }).map((_, j) => (
                    <line key={j} x1={x + 6} y1={BASE - 8 - j * 18} x2={x + BW - 6} y2={BASE - 20 - j * 18} />
                  ))}
                </g>
              </>
            )}
            <g transform={`translate(${x + BW / 2 - (GLYPHS[BAR_GLYPHS[i]][0] * 1.5) / 2},${BASE + 74}) scale(1.5)`}>
              <path d={GLYPHS[BAR_GLYPHS[i]][1]} fill="none" stroke={D0} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        );
      })}
      {/* a pencilled trend curve over the bar tops */}
      <path
        d={`M${BX + BW / 2},${BASE - BARS[0] * BMAX - 14} ` + BARS.slice(1).map((v, i) => `L${BX + (i + 1) * (BW + BGAP) + BW / 2},${BASE - v * BMAX - 14}`).join(" ")}
        fill="none"
        stroke={D1}
        strokeWidth={2.5}
        strokeDasharray="8 8"
        opacity={clamp01(progress * 2 - 1)}
      />
    </svg>
  );
};

/** Slip positions in NewsSlips, as fractions of the 800 x 620 box (centre and rotation in degrees). */
export const NEWS_SLIPS = [
  { x: 0.3, y: 0.3, rot: -7 },
  { x: 0.68, y: 0.26, rot: 5 },
  { x: 0.42, y: 0.56, rot: 3 },
  { x: 0.7, y: 0.66, rot: -5 },
  { x: 0.28, y: 0.78, rot: 8 },
];

/**
 * Beat 10: clipped newspaper slips with "SOLVED!" headlines piling up on the desk.
 * `count` (1..5, default 5) shows that many; the episode lands REJECTED stamps on them using NEWS_SLIPS.
 */
export const NewsSlips: React.FC<SceneProps & { count?: number }> = ({ w, h, count = 5 }) => {
  const id = useIds("news");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <Blur id={id("b")} sd={8} />
      </defs>
      <Backdrop id={id} />
      {NEWS_SLIPS.slice(0, Math.max(0, Math.min(5, Math.round(count)))).map((s, i) => {
        const r = rng(500 + i);
        const jag = (y0: number, y1: number, x: number) =>
          Array.from({ length: 6 }).map((_, j) => `L${x + (r() - 0.5) * 8},${y0 + ((y1 - y0) * (j + 1)) / 6}`).join(" ");
        const d = `M-170,-80 L170,-80 ${jag(-80, 80, 170)} L-170,80 ${jag(80, -80, -170)} Z`;
        return (
          <g key={i} transform={`translate(${s.x * 800},${s.y * 620}) rotate(${s.rot})`}>
            <path d={d} fill={D0} opacity={0.6} filter={`url(#${id("b")})`} transform="translate(8,10)" />
            <path d={d} fill={i % 2 ? D5 : D6} stroke={D2} strokeWidth={1.5} />
            <text x={0} y={-12} textAnchor="middle" fontFamily={TITLE} fontWeight={800} fontSize={76} fill={D0}>
              SOLVED!
            </text>
            <g fill={D3}>
              {[0, 1, 2].map((j) => (
                <rect key={j} x={-148} y={14 + j * 18} width={j === 2 ? 180 : 296} height={8} />
              ))}
            </g>
          </g>
        );
      })}
    </svg>
  );
};

/** Beat 11: a library vault. Rows of archive boxes on steel shelves; one lit box labelled "MS 408". */
export const LibraryVault: React.FC<SceneProps & { label?: string }> = ({ w, h, label = "MS 408" }) => {
  const id = useIds("vault");
  const shelves = [96, 250, 404];
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <radialGradient id={id("spot")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={0.55} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={800} height={620} fill={D1} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.35} />
      {shelves.map((sy, si) => (
        <g key={si}>
          {Array.from({ length: 7 }).map((_, bi) => {
            const lit = false;
            const x = 40 + bi * 104;
            return (
              <g key={bi}>
                <rect x={x} y={sy} width={96} height={130} fill={lit ? D5 : bi % 2 ? D2 : D3} stroke={D0} strokeWidth={3} />
                <rect x={x + 26} y={sy + 20} width={44} height={14} fill={lit ? D6 : D4} opacity={lit ? 1 : 0.5} />
                <circle cx={x + 48} cy={sy + 104} r={6} fill={D0} opacity={0.7} />
              </g>
            );
          })}
          <rect x={20} y={sy + 130} width={760} height={14} fill={D4} stroke={D0} strokeWidth={3} />
        </g>
      ))}
      {/* uprights */}
      <g fill={D0}>
        <rect x={14} y={60} width={16} height={560} />
        <rect x={770} y={60} width={16} height={560} />
      </g>
      {/* spotlight on the one box, with its label plate */}
      <ellipse cx={400} cy={316} rx={220} ry={200} fill={`url(#${id("spot")})`} />
      <rect x={300} y={234} width={200} height={180} fill={D6} stroke={D0} strokeWidth={4} />
      <rect x={316} y={262} width={168} height={70} fill={PHOTO} stroke={D0} strokeWidth={3} />
      <text x={400} y={312} textAnchor="middle" fontFamily={TYPE} fontSize={48} fill={D0}>
        {label}
      </text>
      <circle cx={400} cy={380} r={9} fill={D0} />
      <rect x={0} y={560} width={800} height={60} fill={D0} />
    </svg>
  );
};
