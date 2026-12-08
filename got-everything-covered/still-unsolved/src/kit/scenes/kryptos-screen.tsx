import React from "react";
import { INK, PHOTO, rng } from "../inks";
import { TITLE, TYPE } from "../fonts";
import { clamp01 } from "../anim";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { RoundTree } from "./wow-shapes";

/** Seeded random capital letters: abstract texture only, never the real ciphertext. */
export const randomLetters = (seed: number, n: number) => {
  const r = rng(seed);
  return Array.from({ length: n }).map(() => String.fromCharCode(65 + Math.floor(r() * 26)));
};

/** CourtyardScreen anchor: middle of the S-curved screen (fractions of the 800 x 620 box). */
export const COURTYARD_SCREEN = { x: 430 / 800, y: 330 / 620 };

/**
 * Beat 1: a quiet courtyard: a building wall with windows behind, a tall S-curved screen standing on
 * the plaza with an abstract letter texture cut over it, a petrified-wood trunk on its left and a
 * still pool in front. The screen is drawn in the slate inks, lit and shadowed along its curve.
 * drift 0..1 moves the ripples on the pool.
 */
export const CourtyardScreen: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("kryyard");
  const ground = 470;
  const x0 = 200;
  const x1 = 700;
  const steps = 46;
  const col = Array.from({ length: steps + 1 }).map((_, i) => {
    const t = i / steps;
    const d = Math.sin(t * Math.PI * 2);
    const yb = ground + 22 * d;
    const yt = yb - 300 * (1 + 0.2 * d);
    return { x: x0 + (x1 - x0) * t, yt, yb, lit: Math.cos(t * Math.PI * 2) };
  });
  const outline =
    `M${col.map((c) => `${c.x.toFixed(1)},${c.yt.toFixed(1)}`).join(" L")} ` +
    `L${[...col].reverse().map((c) => `${c.x.toFixed(1)},${c.yb.toFixed(1)}`).join(" L")} Z`;
  const tiny = randomLetters(9011, 18);
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="1" stopColor={D4} />
        </linearGradient>
        <pattern id={id("let")} width={90} height={26} patternUnits="userSpaceOnUse">
          {tiny.map((c, i) => (
            <text key={i} x={(i % 9) * 10 + (i > 8 ? 5 : 0)} y={i > 8 ? 24 : 11} fontFamily={TITLE} fontSize={11} fill={D5}>
              {c}
            </text>
          ))}
        </pattern>
        <clipPath id={id("clip")}>
          <path d={outline} />
        </clipPath>
        <Blur id={id("b")} sd={10} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      {/* building behind: a long wall with rows of windows */}
      <rect x={0} y={90} width={800} height={ground - 90} fill={D1} />
      <g fill={D2} opacity={0.8}>
        {[120, 200, 280, 360].map((y) =>
          Array.from({ length: 13 }).map((_, i) => <rect key={`${y}-${i}`} x={14 + i * 62} y={y} width={40} height={52} />),
        )}
      </g>
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={ground} bands={6} maxR={2.5} minR={0.5} color={D0} opacity={0.4} />
      {/* plaza */}
      <rect y={ground - 6} width={800} height={620 - ground + 6} fill={D2} />
      <g stroke={D1} strokeWidth={2} opacity={0.6}>
        {[500, 540, 590].map((y) => (
          <line key={y} x1={0} y1={y} x2={800} y2={y} />
        ))}
      </g>
      <g transform={`translate(46,${ground})`}>
        <RoundTree h={260} fill={D0} seed={4} />
      </g>
      <g transform={`translate(740,${ground})`}>
        <RoundTree h={240} fill={D0} seed={7} />
      </g>
      {/* screen shadow on the plaza */}
      <ellipse cx={460} cy={ground + 22} rx={260} ry={18} fill={D0} opacity={0.5} filter={`url(#${id("b")})`} />
      {/* the S-curved screen: shaded strips, then the letter texture */}
      <g clipPath={`url(#${id("clip")})`}>
        <rect x={x0} y={90} width={x1 - x0} height={430} fill={D2} />
        {col.slice(0, -1).map((c, i) => (
          <rect
            key={i}
            x={c.x}
            y={90}
            width={(x1 - x0) / steps + 0.6}
            height={430}
            fill={c.lit > 0 ? D4 : D0}
            opacity={Math.abs(c.lit) * (c.lit > 0 ? 0.55 : 0.6)}
          />
        ))}
        <rect x={x0} y={90} width={x1 - x0} height={430} fill={`url(#${id("let")})`} opacity={0.75} />
      </g>
      <path d={outline} fill="none" stroke={D0} strokeWidth={4} />
      {/* petrified-wood trunk: a squat log section standing upright */}
      <g transform={`translate(150,${ground + 8})`}>
        <path d="M-44,0 L-40,-150 Q0,-166 40,-150 L46,0 Q0,12 -44,0 Z" fill={D0} />
        <ellipse cx={0} cy={-152} rx={40} ry={11} fill={D3} />
        <ellipse cx={0} cy={-152} rx={24} ry={6} fill="none" stroke={D2} strokeWidth={2} />
        <g stroke={D2} strokeWidth={3} opacity={0.8} fill="none">
          <path d="M-26,-140 Q-30,-70 -22,-6" />
          <path d="M-4,-142 Q2,-80 -6,-4" />
          <path d="M20,-140 Q26,-60 24,-4" />
        </g>
      </g>
      {/* still pool in front */}
      <ellipse cx={560} cy={560} rx={190} ry={34} fill={D1} />
      <ellipse cx={560} cy={556} rx={176} ry={26} fill={D4} opacity={0.55} />
      <g stroke={D5} strokeWidth={2} opacity={0.5} fill="none">
        {[0, 1, 2].map((i) => {
          const k = (drift + i / 3) % 1;
          return <ellipse key={i} cx={600} cy={556} rx={20 + k * 120} ry={3 + k * 16} opacity={1 - k} />;
        })}
      </g>
    </svg>
  );
};

const ROWS = 14;
const COLS = 24;
const ROW0 = 72;
const PITCH = 38.5;
const BAND_ROWS: [number, number][] = [
  [0, 2],
  [3, 6],
  [7, 11],
  [12, 13],
];
const rowTop = (r: number) => ROW0 + r * PITCH - 30;

/** The four bands of LetterTexture as fractions of the 800 x 620 box: y0/y1 edges, cy centre; x0/x1 text span. */
export const KRYPTOS_BANDS = BAND_ROWS.map(([a, b]) => ({
  y0: rowTop(a) / 620,
  y1: (rowTop(b) + PITCH) / 620,
  cy: (rowTop(a) + rowTop(b) + PITCH) / 2 / 620,
  x0: 120 / 800,
  x1: 780 / 800,
}));

/**
 * Beats 3 and 7: a close-up of the cut screen: rows of seeded random stencil letters glowing through
 * a dark plate. bands 0..1 draws pale brackets down the left edge round the four bands in turn;
 * focus 0..1 dims the first three bands and lifts the short fourth (K4) band. labels shows built-in
 * typed tags "K1".."K4" (42 px in the box) beside the brackets; turn off to overlay marker labels.
 */
export const LetterTexture: React.FC<SceneProps & { bands?: number; focus?: number; labels?: boolean }> = ({
  w,
  h,
  drift = 0,
  bands = 0,
  focus = 0,
  labels = true,
}) => {
  const id = useIds("krylet");
  const letters = randomLetters(9021, ROWS * COLS);
  const f = clamp01(focus);
  const bandOf = (r: number) => BAND_ROWS.findIndex(([a, b]) => r >= a && r <= b);
  const ts = 42;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("plate")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="0.5" stopColor={D1} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D5} stopOpacity={0.5} />
          <stop offset="1" stopColor={D5} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={800} height={620} fill={`url(#${id("plate")})`} />
      <ellipse cx={300 + drift * 200} cy={260} rx={420} ry={260} fill={`url(#${id("glow")})`} />
      {/* lift behind the K4 band */}
      <rect x={110} y={rowTop(12) - 2} width={690} height={PITCH * 2 + 4} fill={D3} opacity={0.55 * f} />
      <g fontFamily={TITLE} fontSize={31} fontWeight={800}>
        {Array.from({ length: ROWS }).map((_, r) => {
          const k4 = bandOf(r) === 3;
          return (
            <g key={r} fill={k4 ? D6 : D5} opacity={k4 ? 0.85 + 0.15 * f : 0.85 - 0.55 * f}>
              {Array.from({ length: COLS }).map((_, c) => (
                <text key={c} x={124 + c * 27.5} y={ROW0 + r * PITCH}>
                  {letters[r * COLS + c]}
                </text>
              ))}
            </g>
          );
        })}
      </g>
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.2} minR={0.5} color={D0} opacity={0.35} />
      {/* brackets */}
      <g stroke={D6} strokeWidth={4} fill="none" strokeLinecap="round">
        {BAND_ROWS.map(([a, b], i) => {
          const p = clamp01(bands * 4 - i);
          if (p <= 0) return null;
          const y0 = rowTop(a) + 4;
          const y1 = rowTop(b) + PITCH - 4;
          const ym = y0 + (y1 - y0) * p;
          return <path key={i} d={`M112,${y0} L98,${y0} L98,${ym}${p >= 1 ? ` L112,${y1}` : ""}`} opacity={0.9} />;
        })}
      </g>
      {labels
        ? BAND_ROWS.map(([a, b], i) => {
            if (clamp01(bands * 4 - i) < 1) return null;
            const cy = (rowTop(a) + rowTop(b) + PITCH) / 2;
            return (
              <g key={i}>
                <rect x={10} y={cy - ts * 0.68} width={ts * 1.24 + 16} height={ts * 1.36} fill={PHOTO} />
                <text x={18} y={cy + ts * 0.34} fontFamily={TYPE} fontSize={ts} fill={INK}>
                  {`K${i + 1}`}
                </text>
              </g>
            );
          })
        : null}
    </svg>
  );
};
