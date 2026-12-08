import React from "react";
import { interpolate, spring } from "remotion";
import { titleFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";
import { FPS } from "../../../ep01/scenes/parts/Backdrop";

/** Beat 10's set: a scholars' library wall, a desk with open books, and the flip-up question cards. */

const K = ink.outline;
export const SHELF_TOP = 760;
export const FLOOR = 1200;
const SPINES = [ink.brick, ink.navy2, ink.mustard, ink.khaki, ink.navy, ink.brick, ink.mustard, ink.navy2];

/** Plaster wall with two long bookshelves and a plank floor. */
export const LibraryWall: React.FC = () => {
  const shelf = (y: number, seed: number) => {
    const books: React.ReactNode[] = [];
    let x = -10;
    let i = seed;
    while (x < 1090) {
      const w = 26 + ((i * 37) % 22);
      const h = 120 + ((i * 53) % 46);
      const lean = i % 9 === 4 ? 10 : 0;
      books.push(
        <g key={i} transform={`rotate(${lean} ${x + w} ${y})`}>
          <rect x={x} y={y - h} width={w} height={h} fill={SPINES[i % SPINES.length]} stroke={K} strokeWidth={5} />
          <path d={`M${x + 5},${y - h + 22} L${x + w - 5},${y - h + 22} M${x + 5},${y - 26} L${x + w - 5},${y - 26}`} stroke={K} strokeWidth={3} opacity={0.6} />
        </g>,
      );
      x += w + (lean ? 14 : 2);
      i++;
    }
    return (
      <g>
        {books}
        <rect x={-10} y={y} width={1100} height={26} fill={ink.khaki} stroke={K} strokeWidth={6} />
      </g>
    );
  };
  return (
    <g>
      <rect x={0} y={0} width={1080} height={FLOOR} fill={ink.paper} />
      <rect x={0} y={0} width={1080} height={FLOOR} fill="url(#ht-khaki)" opacity={0.3} />
      <rect x={0} y={SHELF_TOP - 20} width={1080} height={FLOOR - SHELF_TOP + 20} fill={ink.navy} />
      <rect x={0} y={SHELF_TOP - 20} width={1080} height={FLOOR - SHELF_TOP + 20} fill="url(#ht-ink)" opacity={0.3} />
      {shelf(SHELF_TOP + 190, 3)}
      {shelf(SHELF_TOP + 400, 11)}
      <path d={`M0,${SHELF_TOP - 20} L1080,${SHELF_TOP - 20}`} stroke={K} strokeWidth={8} />
      <rect x={0} y={FLOOR} width={1080} height={720} fill={ink.khaki} />
      <rect x={0} y={FLOOR} width={1080} height={720} fill="url(#ht-navy)" opacity={0.3} />
      <path d={`M0,${FLOOR} L1080,${FLOOR}`} stroke={K} strokeWidth={8} />
    </g>
  );
};

/** An open book lying flat, centred at (x, y) on the desk top; `flutter` 0..1 lifts a page. */
const OpenBook: React.FC<{ x: number; y: number; w: number; flutter?: number }> = ({ x, y, w, flutter = 0 }) => {
  const h = w * 0.36;
  const lift = flutter * h * 1.4;
  return (
    <g transform={`translate(${x},${y})`}>
      <path d={`M${-w / 2 - 8},${-h + 10} L${w / 2 + 8},${-h + 10} L${w / 2 + 8},8 L${-w / 2 - 8},8Z`} fill={ink.brick} stroke={K} strokeWidth={6} />
      <path d={`M0,0 Q${-w / 4},${-14} ${-w / 2},0 L${-w / 2},${-h} Q${-w / 4},${-h - 14} 0,${-h}Z`} fill={ink.paper} stroke={K} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M0,0 Q${w / 4},${-14} ${w / 2},0 L${w / 2},${-h} Q${w / 4},${-h - 14} 0,${-h}Z`} fill={ink.paper} stroke={K} strokeWidth={6} strokeLinejoin="round" />
      {[0.3, 0.5, 0.7].map((t) => (
        <path key={t} d={`M${-w * 0.42},${-h * t} L${-w * 0.08},${-h * t} M${w * 0.08},${-h * t} L${w * 0.42},${-h * t}`} stroke={K} strokeWidth={3} opacity={0.5} />
      ))}
      {flutter > 0 && (
        <path d={`M0,0 Q${w * 0.2},${-lift * 0.6} ${w * 0.32},${-lift} L${w * 0.24},${-h - lift * 0.8} Q${w * 0.1},${-h - lift * 0.4} 0,${-h}Z`} fill={ink.paper} stroke={K} strokeWidth={5} strokeLinejoin="round" />
      )}
    </g>
  );
};

/** The scholars' desk: top at y, between x0 and x1, legs to the floor, with two open books and a stack. */
export const Desk: React.FC<{ x0: number; x1: number; y: number; floor: number; f: number }> = ({ x0, x1, y, floor, f }) => (
  <g>
    {[x0 + 30, x1 - 54].map((lx) => (
      <rect key={lx} x={lx} y={y} width={24} height={floor - y} fill={ink.khaki} stroke={K} strokeWidth={6} />
    ))}
    <OpenBook x={x0 + (x1 - x0) * 0.3} y={y - 4} w={200} flutter={Math.max(0, Math.sin(f / 9)) * 0.6} />
    <OpenBook x={x0 + (x1 - x0) * 0.72} y={y - 2} w={170} />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={x1 - 90 + i * 4} y={y - 22 - i * 22} width={74 - i * 8} height={22} fill={SPINES[i + 2]} stroke={K} strokeWidth={5} />
    ))}
    <path d={`M${x0 - 6},${y} L${x1 + 6},${y} L${x1 + 6},${y + 34} L${x0 - 6},${y + 34}Z`} fill={ink.brick} stroke={K} strokeWidth={7} />
    <rect x={x0 - 6} y={y} width={x1 - x0 + 12} height={34} fill="url(#ht-ink)" opacity={0.25} />
  </g>
);

/**
 * A question card that flips up off the bottom edge at `at` (beat-local) with a springy overshoot.
 * Positioned by centre (x, y); an HTML layer, so put it outside the svg.
 */
export const QuestionCard: React.FC<{
  text: string;
  x: number;
  y: number;
  w: number;
  f: number;
  at: number;
  rot?: number;
  bg?: string;
  fg?: string;
  fontSize?: number;
}> = ({ text, x, y, w, f, at, rot = 0, bg = ink.paper, fg = ink.brick, fontSize = 110 }) => {
  if (f < at) return null;
  const p = spring({ frame: f - at, fps: FPS, config: { damping: 10, stiffness: 180, mass: 0.7 } });
  const angle = interpolate(p, [0, 1], [-96, 0]);
  const h = fontSize + 60;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, perspective: 900 }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `rotate(${rot}deg) rotateX(${angle}deg)`,
          transformOrigin: "50% 100%",
          background: bg,
          border: `8px solid ${K}`,
          boxShadow: `12px 14px 0 ${K}`,
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: titleFont,
          fontSize,
          color: fg,
          letterSpacing: 3,
          lineHeight: 1,
          outline: `4px solid ${fg}`,
          outlineOffset: -22,
        }}
      >
        {text}
      </div>
    </div>
  );
};
