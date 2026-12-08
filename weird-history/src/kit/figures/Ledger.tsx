import React from "react";
import { ink } from "../palette";
import { bodyFont, titleFont } from "../fonts";
import { ell, fmt, offFor, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";

/**
 * Ep 7 paperwork: the excise ledger page (duty refunded), the inquest verdict, and a coin pouch.
 * Stamps here are drawn inside the SVG so they sit on the paper; for a slam-in use `stampProgress`.
 */

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** A rubber-stamp impression: double ruled box, one or more lines of text (split on "\n"). */
const InkStamp: React.FC<{ text: string; cx: number; cy: number; maxW: number; progress: number; deg?: number }> = ({ text, cx, cy, maxW, progress, deg = -12 }) => {
  const p = clamp01(progress);
  if (p <= 0) return null;
  const lines = text.split("\n");
  const longest = Math.max(...lines.map((l) => l.length));
  const fs = Math.min(52, (maxW - 40) / (longest * 0.58 + 0.2));
  const bw = longest * fs * 0.58 + 40;
  const bh = lines.length * fs * 1.05 + 26;
  const s = 1.5 - 0.5 * p;
  return (
    <g transform={`translate(${fmt(cx)},${fmt(cy)}) rotate(${deg}) scale(${fmt(s)})`} opacity={Math.min(0.92, p * 2)}>
      <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} fill="none" stroke={ink.brick} strokeWidth={7} />
      <rect x={-bw / 2 + 8} y={-bh / 2 + 8} width={bw - 16} height={bh - 16} fill="none" stroke={ink.brick} strokeWidth={2.5} />
      {lines.map((l, i) => (
        <text key={i} x={0} y={fmt(-bh / 2 + 13 + fs * 0.9 + i * fs * 1.05)} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={fmt(fs)} letterSpacing={2} fill={ink.brick}>
          {l}
        </text>
      ))}
    </g>
  );
};

// ---- Ledger page --------------------------------------------------------------------------------

export type LedgerPageProps = {
  /** Bottom centre of the page. */
  x: number;
  y: number;
  /** 1 = about 260 × 340 px. */
  scale?: number;
  /** Stamp across the entries: true = "DUTY\nREFUNDED", or your own text ("\n" for a line break). */
  stamp?: string | boolean;
  /** 0..1 stamp slam (1.5× → 1×, fading in). Default 1. */
  stampProgress?: number;
};

/** An excise ledger page: ruled money columns, a header, hand-written entries in pounds. */
export const LedgerPage: React.FC<LedgerPageProps> = ({ x, y, scale = 1, stamp, stampProgress = 1 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.35;
  const lw = Math.max(1.2, 1.8 * Math.sqrt(screen)) / Math.abs(scale);
  const W = 130;
  const H = 340;
  const sheet = `M${-W},0 L${-W},${-H} L${W},${-H} L${W},0 Z`;
  const text = stamp === true ? "DUTY\nREFUNDED" : typeof stamp === "string" ? stamp : "";
  const rows = Array.from({ length: 11 }, (_, i) => -H + 104 + i * 20);
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <Plate d={sheet} fill={ink.paper} w={w} off={off} />
      <path d={sheet} fill="url(#ht-khaki)" opacity={0.18} />
      <text x={0} y={-H + 40} textAnchor="middle" fontFamily={titleFont} fontSize={30} letterSpacing={2} fill={ink.navy}>
        EXCISE
      </text>
      <text x={0} y={-H + 64} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={15} letterSpacing={3} fill={ink.navy}>
        DUTY ON PORTER · 1814
      </text>
      <path d={`M${-W + 14},${-H + 76} L${W - 14},${-H + 76}`} stroke={ink.brick} strokeWidth={lw * 1.6} />
      {/* ruled lines and the money columns (£ s d) */}
      <g stroke={ink.navy} strokeWidth={lw * 0.6} opacity={0.45}>
        {rows.map((ry) => (
          <path key={ry} d={`M${-W + 10},${ry} L${W - 10},${ry}`} />
        ))}
      </g>
      <g stroke={ink.brick} strokeWidth={lw} opacity={0.7}>
        {[-W + 34, W - 92, W - 56, W - 30].map((cx) => (
          <path key={cx} d={`M${cx},${-H + 84} L${cx},${-30}`} />
        ))}
      </g>
      {!lod && (
        <g fontFamily={bodyFont} fontWeight={500} fontSize={11} fill={ink.navy}>
          <text x={W - 74} y={-H + 98} textAnchor="middle">£</text>
          <text x={W - 43} y={-H + 98} textAnchor="middle">s</text>
          <text x={W - 19} y={-H + 98} textAnchor="middle">d</text>
        </g>
      )}
      {/* hand-written entries: scribbles and figures */}
      {!lod &&
        rows.slice(0, 9).map((ry, i) => (
          <g key={ry}>
            <path
              d={`M${-W + 40},${ry - 6} q6,-6 12,0 t12,0 t12,0 t12,0 ${i % 2 ? "t12,0 t12,0" : "t12,0 t12,0 t12,0 t12,0"}`}
              stroke={ink.navy}
              strokeWidth={lw * 0.9}
              fill="none"
              opacity={0.75}
            />
            <path d={`M${W - 86},${ry - 6} l6,-4 l4,6 l6,-6 M${W - 50},${ry - 6} l5,-5 l4,6 M${W - 25},${ry - 6} l4,-5`} stroke={ink.navy} strokeWidth={lw * 0.9} fill="none" opacity={0.8} />
          </g>
        ))}
      {/* total line */}
      <path d={`M${W - 94},-40 L${W - 12},-40 M${W - 94},-36 L${W - 12},-36`} stroke={ink.navy} strokeWidth={lw} />
      <path d={`M${W - 84},-14 l8,-10 l6,8 l8,-10 l6,8`} stroke={ink.navy} strokeWidth={lw * 1.3} fill="none" />
      {/* dog-ear */}
      <path d={`M${W - 30},${-H} L${W},${-H + 30} L${W - 30},${-H + 30} Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
      {text && <InkStamp text={text} cx={0} cy={-H * 0.42} maxW={W * 2 - 10} progress={stampProgress} />}
    </g>
  );
};

// ---- Inquest document ---------------------------------------------------------------------------

export type InquestDocProps = {
  /** Bottom centre of the sheet. */
  x: number;
  y: number;
  /** 1 = about 260 × 340 px. */
  scale?: number;
  /** Stamp across the verdict: true = "ACT OF GOD", or your own text ("\n" for a line break). */
  stamp?: string | boolean;
  /** 0..1 stamp slam (1.5× → 1×, fading in). Default 1. */
  stampProgress?: number;
};

/** The coroner's inquest verdict: heading, ruled text, signatures and a wax seal. */
export const InquestDoc: React.FC<InquestDocProps> = ({ x, y, scale = 1, stamp, stampProgress = 1 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.35;
  const id = useFigureId("inq");
  const lw = Math.max(1.2, 1.8 * Math.sqrt(screen)) / Math.abs(scale);
  const W = 130;
  const H = 340;
  const sheet = `M${-W},0 L${-W},${-H} L${W},${-H} L${W},0 Z`;
  const text = stamp === true ? "ACT OF GOD" : typeof stamp === "string" ? stamp : "";
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <defs>
        <clipPath id={`${id}-sheet`}>
          <path d={sheet} />
        </clipPath>
      </defs>
      <Plate d={sheet} fill={ink.paper} w={w} off={off} />
      <path d={sheet} fill="url(#ht-khaki)" opacity={0.22} />
      <path d={`M${-W + 10},${-H + 10} L${W - 10},${-H + 10} L${W - 10},-10 L${-W + 10},-10 Z`} fill="none" stroke={ink.navy} strokeWidth={lw} opacity={0.6} />
      <text x={0} y={-H + 52} textAnchor="middle" fontFamily={titleFont} fontSize={36} letterSpacing={3} fill={ink.navy}>
        INQUEST
      </text>
      <text x={0} y={-H + 76} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={14} letterSpacing={3} fill={ink.navy}>
        ST GILES · OCTOBER 1814
      </text>
      <path d={`M-70,${-H + 88} L70,${-H + 88}`} stroke={ink.brick} strokeWidth={lw * 1.6} />
      {!lod &&
        Array.from({ length: 8 }).map((_, i) => (
          <path key={i} d={`M${-W + 28},${-H + 112 + i * 18} L${i === 7 ? 10 : W - 28},${-H + 112 + i * 18}`} stroke={ink.outline} strokeWidth={lw * 0.7} opacity={0.5} />
        ))}
      <text x={0} y={-H + 278} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={16} letterSpacing={4} fill={ink.navy}>
        VERDICT
      </text>
      {/* signatures */}
      {!lod && <path d={`M${-W + 28},-34 q8,-14 14,0 t14,-4 t16,2 M30,-36 q6,-12 12,0 t12,-2 t14,0`} stroke={ink.navy} strokeWidth={lw * 1.1} fill="none" />}
      {/* wax seal with ribbon */}
      <path d={`M${W - 46},-46 L${W - 56},-6 L${W - 42},-14 L${W - 34},-2 L${W - 30},-44 Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
      <Plate d={ell(W - 40, -54, 18, 18)} fill={ink.brick} w={w * 0.8} off={off * 0.4} ht="ht-brick" htOpacity={0.4} />
      {text && (
        <g clipPath={`url(#${id}-sheet)`}>
          <InkStamp text={text} cx={0} cy={-H * 0.5 + 10} maxW={W * 2 - 20} progress={stampProgress} />
        </g>
      )}
    </g>
  );
};

// ---- Coin pouch ---------------------------------------------------------------------------------

export type CoinPouchProps = {
  /** Ground point under the pouch. */
  x: number;
  y: number;
  /** 1 = about 130 px wide, 150 px tall. */
  scale?: number;
};

/** A small drawstring purse of coin, a couple of sovereigns spilled at its foot. */
export const CoinPouch: React.FC<CoinPouchProps> = ({ x, y, scale = 1 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lw = Math.max(1.2, 1.8 * Math.sqrt(screen)) / Math.abs(scale);
  const coin = (cx: number, cy: number, r: number, k: string) => (
    <g key={k}>
      <Plate d={ell(cx, cy, r, r * 0.42)} fill={ink.mustard} w={w * 0.6} off={off * 0.3} />
      <path d={ell(cx, cy, r * 0.62, r * 0.25)} fill="none" stroke={ink.outline} strokeWidth={lw * 0.8} opacity={0.5} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <path d={ell(0, -4, 64, 10)} fill={ink.outline} opacity={0.16} />
      {/* pouch body */}
      <Plate d="M-22,-104 Q-62,-90 -60,-46 Q-58,-4 0,-4 Q58,-4 60,-46 Q62,-90 22,-104 Z" fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
      <path d="M-40,-60 Q-30,-20 0,-14" stroke={ink.outline} strokeWidth={w * 0.4} fill="none" opacity={0.4} />
      <path d="M30,-80 Q44,-50 36,-24" stroke={ink.paper} strokeWidth={lw * 2.4} fill="none" opacity={0.45} strokeLinecap="round" />
      {/* gathered neck and ruffle */}
      <Plate d="M-20,-104 L20,-104 L16,-116 L-16,-116 Z" fill={ink.khaki} w={w * 0.8} off={off * 0.4} />
      <Plate d="M-24,-116 Q-30,-136 -12,-130 Q-6,-144 4,-132 Q16,-142 20,-128 Q34,-134 26,-116 Z" fill={ink.khaki} w={w * 0.8} off={off * 0.4} ht="ht-navy" htOpacity={0.3} />
      {/* drawstring with a knot and tails */}
      <path d="M-22,-108 Q0,-100 22,-108" stroke={ink.brick} strokeWidth={6} fill="none" />
      <circle cx={4} cy={-104} r={5} fill={ink.brick} stroke={ink.outline} strokeWidth={lw} />
      <path d="M4,-100 Q0,-80 -10,-70 M6,-100 Q16,-82 14,-66" stroke={ink.brick} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* £ mark */}
      <text x={0} y={-30} textAnchor="middle" fontFamily={titleFont} fontSize={40} fill={ink.navy} opacity={0.85}>
        £
      </text>
      {coin(58, -8, 18, "a")}
      {coin(80, -4, 15, "b")}
      {coin(-62, -6, 16, "c")}
    </g>
  );
};
