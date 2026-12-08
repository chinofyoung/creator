import React from "react";
import { ink } from "../../kit/palette";
import { bodyFont, titleFont } from "../../kit/fonts";
import { fmt, Limb, Plate } from "../../kit/figures/shared";
import { clamp01, PoyaisCrest, Txt, useInk } from "./lfShared";

/** LF01 paper props: the Strangeways guidebook, the 1820 land grant and the passport application. */

// ===================================================================================== Guidebook

export type GuidebookProps = {
  /** Centre of the book (closed: the cover; open: the spine). Scale 1: cover 260 × 360, open spread 520 × 360. */
  x: number;
  y: number;
  scale?: number;
  /** 0 = closed, cover to camera; 1 = open on the title page. In between, the cover swings over the spine. */
  open?: number;
  /** "en" (Edinburgh, 1822) or "fr" (the Paris edition, 1824). */
  lang?: "en" | "fr";
  rot?: number;
};

const BW = 260;
const BH = 360;

const TITLE: Record<"en" | "fr", { lines: string[]; by: string; imprint: string; cover: string[] }> = {
  en: {
    cover: ["SKETCH", "OF THE", "MOSQUITO", "SHORE"],
    lines: ["SKETCH", "OF THE", "MOSQUITO SHORE,", "INCLUDING THE", "TERRITORY OF", "POYAIS"],
    by: "BY CAPT. THOMAS STRANGEWAYS",
    imprint: "EDINBURGH · 1822",
  },
  fr: {
    cover: ["LE", "TERRITOIRE", "DE", "POYAIS"],
    lines: ["ESQUISSE", "DE LA", "CÔTE DES MOSQUITOS,", "Y COMPRIS LE", "TERRITOIRE DE", "POYAIS"],
    by: "PAR LE CAPT. T. STRANGEWAYS",
    imprint: "PARIS · 1824",
  },
};

/** The ~350-page "Sketch of the Mosquito Shore, including the Territory of Poyais" (1822). Recurs through the film. */
export const Guidebook: React.FC<GuidebookProps> = ({ x, y, scale = 1, open = 0, lang = "en", rot = 0 }) => {
  const { w, off, lod } = useInk(scale, 0.3);
  const k = ink.outline;
  const t = TITLE[lang];
  const o = clamp01(open);
  const sx = Math.cos(o * Math.PI); // cover's horizontal scale about the spine: 1 → -1
  const shift = -(BW / 2) * (1 - o);
  const page = (x0: number) => `M${x0},${-BH / 2 + 6} L${x0 + BW - 8},${-BH / 2 + 6} L${x0 + BW - 8},${BH / 2 - 6} L${x0},${BH / 2 - 6}Z`;
  const coverD = `M0,${-BH / 2} L${BW},${-BH / 2} L${BW},${BH / 2} L0,${BH / 2}Z`;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale}) translate(${fmt(shift)},0)`}>
      {/* back board, page block and the title page (right) */}
      <Plate d={`M-4,${-BH / 2 - 4} L${BW + 4},${-BH / 2 - 4} L${BW + 4},${BH / 2 + 4} L-4,${BH / 2 + 4}Z`} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.4} />
      <Plate d={page(4)} fill={ink.paper} w={w * 0.6} off={0} />
      {o > 0.02 && (
        <g>
          <rect x={20} y={-BH / 2 + 24} width={BW - 40} height={BH - 48} fill="none" stroke={k} strokeWidth={w * 0.3} />
          {t.lines.map((ln, i) => {
            const big = i === 5;
            const mid = i === 2;
            const size = big ? 40 : mid ? Math.min(25, 400 / ln.length) : 16;
            return (
              <text key={i} x={BW / 2} y={-BH / 2 + 66 + i * 30 + (big ? 16 : 0)} textAnchor="middle" fontFamily={big || mid ? titleFont : bodyFont} fontWeight={500} fontSize={size} letterSpacing={1.5} fill={big ? ink.brick : k}>
                {ln}
              </text>
            );
          })}
          <path d={`M${BW / 2 - 40},${BH / 2 - 98} L${BW / 2 + 40},${BH / 2 - 98}`} stroke={k} strokeWidth={2} />
          <Txt x={BW / 2} y={BH / 2 - 74} size={13} weight={500} spacing={0.5}>
            {t.by}
          </Txt>
          <Txt x={BW / 2} y={BH / 2 - 44} size={15} spacing={2}>
            {t.imprint}
          </Txt>
        </g>
      )}
      {/* left page (back of the cover's flyleaf) once it has swung past the spine */}
      {sx < 0 && (
        <g>
          <Plate d={`M0,${-BH / 2 - 4} L${-BW - 4},${-BH / 2 - 4} L${-BW - 4},${BH / 2 + 4} L0,${BH / 2 + 4}Z`} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.4} />
          <g transform={`scale(${fmt(-sx)},1)`}>
            <Plate d={page(-BW + 4)} fill={ink.paper} w={w * 0.6} off={0} />
            {/* frontispiece: an engraved view of the promised capital */}
            <rect x={-BW + 34} y={-BH / 2 + 50} width={BW - 64} height={170} fill={ink.paper} stroke={k} strokeWidth={w * 0.5} />
            <rect x={-BW + 34} y={-BH / 2 + 50} width={BW - 64} height={110} fill="url(#ht-mustard)" opacity={0.5} />
            <g transform={`translate(${-BW / 2 + 2},${-BH / 2 + 206})`} fill={ink.navy2} stroke={k} strokeWidth={w * 0.35} strokeLinejoin="round">
              <path d="M-90,0 L-90,-30 L-60,-30 L-60,0Z M60,0 L60,-26 L90,-26 L90,0Z" />
              <path d="M-50,0 L-50,-50 Q-50,-84 -20,-86 L-20,-50 L20,-50 L20,-86 Q50,-84 50,-50 L50,0Z" />
              <path d="M-26,-50 Q-26,-92 0,-96 Q26,-92 26,-50Z" fill={ink.mustard} />
              <path d="M-100,0 L100,0" />
            </g>
            <circle cx={-BW / 2 + 60} cy={-BH / 2 + 86} r={14} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />
            <Txt x={-BW / 2 + 2} y={-BH / 2 + 246} size={14} weight={500}>
              {lang === "en" ? "ST JOSEPH, CAPITAL OF POYAIS" : "SAINT-JOSEPH, CAPITALE"}
            </Txt>
            {!lod && [270, 290, 310].map((ly) => <path key={ly} d={`M${-BW + 40},${-BH / 2 + ly} L-36,${-BH / 2 + ly}`} stroke={k} strokeWidth={1.6} opacity={0.3} />)}
          </g>
        </g>
      )}
      {/* the cover, swinging about the spine at x = 0 */}
      {sx > 0 && (
        <g transform={`scale(${fmt(sx)},1)`}>
          <Plate d={coverD} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.4} />
          <rect x={16} y={-BH / 2 + 16} width={BW - 32} height={BH - 32} fill="none" stroke={ink.mustard} strokeWidth={5} />
          <Limb d={`M10,${-BH / 2} L10,${BH / 2}`} width={8} color={ink.brick} w={w * 0.4} off={0} />
          {t.cover.map((ln, i) => (
            <text key={i} x={BW / 2 + 4} y={-BH / 2 + 66 + i * 40} textAnchor="middle" fontFamily={titleFont} fontSize={i % 2 === 1 && lang === "en" ? 24 : 38} letterSpacing={2} fill={ink.mustard}>
              {ln}
            </text>
          ))}
          <g transform={`translate(${BW / 2 + 4},${BH / 2 - 86})`}>
            <PoyaisCrest r={44} w={w} off={off} lod={lod} />
          </g>
        </g>
      )}
    </g>
  );
};

// ===================================================================================== GrantScroll

export type GrantScrollProps = {
  /** Centre of the unrolled sheet. Scale 1 ≈ 420 × 300 px (rolls included). */
  x: number;
  y: number;
  scale?: number;
  rot?: number;
  /** 0..1: the two signatures drawing on. Default 1. */
  signed?: number;
  /** Wax seal. Default true. */
  seal?: boolean;
};

/** The 1820 Black River land grant: an unrolled deed with two signatures and a brick wax seal. */
export const GrantScroll: React.FC<GrantScrollProps> = ({ x, y, scale = 1, rot = 0, signed = 1, seal = true }) => {
  const { w, off, lod } = useInk(scale, 0.3);
  const k = ink.outline;
  const s = clamp01(signed);
  const roll = (yy: number) => (
    <g>
      <Plate d={`M-206,${yy - 14} L206,${yy - 14} L206,${yy + 14} L-206,${yy + 14}Z`} fill={ink.paper} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.5} />
      <Plate d={`M-214,${yy - 10} L-206,${yy - 10} L-206,${yy + 10} L-214,${yy + 10}Z M206,${yy - 10} L214,${yy - 10} L214,${yy + 10} L206,${yy + 10}Z`} fill={ink.khaki} w={w * 0.5} off={0} />
    </g>
  );
  const sig = (x0: number, len: number) => `M${x0},106 q10,-18 20,-4 t20,-6 t16,4 q8,-14 ${len},-2`;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      <Plate d="M-196,-136 L196,-136 L196,136 L-196,136Z" fill={ink.paper} w={w} off={off} ht="ht-mustard" htOpacity={0.18} />
      <text x={0} y={-82} textAnchor="middle" fontFamily={titleFont} fontSize={44} letterSpacing={4} fill={ink.navy}>
        GRANT OF LAND
      </text>
      <Txt x={0} y={-50} size={17} spacing={2}>
        BLACK RIVER · MOSQUITO SHORE · 1820
      </Txt>
      {!lod && [-20, 0, 20, 40, 60].map((ly, i) => <path key={ly} d={`M-160,${ly} L${i === 4 ? 40 : 160},${ly}`} stroke={k} strokeWidth={2} opacity={0.35} strokeDasharray={i % 2 ? "70 8 40 8" : "50 8 90 8"} />)}
      {s > 0 && (
        <g>
          <path d={sig(-160, 30)} stroke={k} strokeWidth={w * 0.4} fill="none" strokeDasharray={200} strokeDashoffset={fmt(200 * (1 - Math.min(1, s * 2)))} />
          <path d={sig(30, 34)} stroke={k} strokeWidth={w * 0.4} fill="none" strokeDasharray={200} strokeDashoffset={fmt(200 * (1 - clamp01(s * 2 - 1)))} />
        </g>
      )}
      <path d="M-164,114 L-60,114 M26,114 L130,114" stroke={k} strokeWidth={1.4} opacity={0.6} />
      {seal && (
        <g transform="translate(160,96)">
          <Limb d="M-6,12 L-16,50" width={11} color={ink.navy2} w={w * 0.5} off={0} />
          <Limb d="M6,12 L16,52" width={11} color={ink.navy2} w={w * 0.5} off={0} />
          <Plate d="M-26,0 Q-28,-24 -4,-26 Q20,-30 26,-6 Q30,16 6,24 Q-22,28 -26,0Z" fill={ink.brick} w={w * 0.7} off={off * 0.4} ht="ht-brick" htOpacity={0.5} />
        </g>
      )}
      {roll(-136)}
      {roll(136)}
    </g>
  );
};

// ===================================================================================== Passport

export type PassportProps = {
  /** Centre of the (top) sheet. Scale 1 = 300 × 400 px. */
  x: number;
  y: number;
  scale?: number;
  rot?: number;
  /** Destination line. Default "POYAIS". */
  destination?: string;
  /** Optional query mark stamped beside the destination, e.g. "?" or "POYAIS?". */
  query?: string;
  /** Number of sheets in the pile under the top one (an application stack). Default 0. */
  stack?: number;
};

/** A French passport application of 1825 ("PASSE-PORT"), destination POYAIS. */
export const Passport: React.FC<PassportProps> = ({ x, y, scale = 1, rot = 0, destination = "POYAIS", query, stack = 0 }) => {
  const { w, off, lod } = useInk(scale, 0.3);
  const k = ink.outline;
  const sheet = `M-150,-200 L150,-200 L150,200 L-150,200Z`;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      {Array.from({ length: stack }, (_, i) => (
        <g key={i} transform={`translate(${fmt(((i * 37) % 13) - 6)},${fmt(-(stack - i) * 9)}) rotate(${fmt(((i * 53) % 9) - 4)})`}>
          <Plate d={sheet} fill={ink.paper} w={w * 0.7} off={off * 0.4} ht="ht-khaki" htOpacity={0.15} />
        </g>
      ))}
      <Plate d={sheet} fill={ink.paper} w={w} off={off} ht="ht-mustard" htOpacity={0.12} />
      <rect x={-136} y={-186} width={272} height={372} fill="none" stroke={ink.navy2} strokeWidth={4} />
      <Txt x={0} y={-150} size={16} spacing={3}>
        ROYAUME DE FRANCE
      </Txt>
      <text x={0} y={-100} textAnchor="middle" fontFamily={titleFont} fontSize={50} letterSpacing={3} fill={ink.navy}>
        PASSE-PORT
      </text>
      {!lod && [-60, -36, -12].map((ly) => <path key={ly} d={`M-110,${ly} L110,${ly}`} stroke={k} strokeWidth={1.6} opacity={0.35} strokeDasharray="60 8 40 8" />)}
      <Txt x={-110} y={36} size={18} anchor="start" spacing={1.5}>
        DESTINATION :
      </Txt>
      <text x={0} y={86} textAnchor="middle" fontFamily={titleFont} fontSize={46} letterSpacing={3} fill={ink.brick}>
        {destination}
      </text>
      {!lod && [120, 144].map((ly) => <path key={ly} d={`M-110,${ly} L110,${ly}`} stroke={k} strokeWidth={1.6} opacity={0.35} strokeDasharray="40 8 70 8" />)}
      <circle cx={84} cy={160} r={22} fill="none" stroke={ink.navy2} strokeWidth={3} opacity={0.7} />
      {query && (
        <g transform="translate(96,40) rotate(12)">
          <text x={0} y={0} textAnchor="middle" fontFamily={titleFont} fontSize={query.length > 2 ? 34 : 80} fill={ink.brick} opacity={0.9}>
            {query}
          </text>
        </g>
      )}
    </g>
  );
};
