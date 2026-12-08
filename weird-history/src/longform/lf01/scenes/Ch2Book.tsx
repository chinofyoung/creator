import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Tag } from "../../kit/Tag";
import { MacGregor, MACGREGOR_GESTURE_HAND } from "../../figures/MacGregor";
import { Guidebook } from "../../figures/PoyaisDocs";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { DeskTexture } from "../parts/noteParts";
import { OvalFrame, Wallpaper } from "../parts/ch1Props";
import { Glint, Table, WorldStamp } from "../parts/ch2Props";
import { Nugget } from "../parts/ch2Land";

/** 2.11 the guidebook and its 300 pages of wonders; 2.12 the author who never existed. */

const BW = 260;
const BH = 360;

/** A page turning over the spine (book-local units): p 0 = lying on the right, 1 = landed on the left. */
const FlipPage: React.FC<{ p: number }> = ({ p }) => {
  if (p <= 0 || p >= 1) return null;
  const sx = Math.cos(p * Math.PI);
  return (
    <g transform={`scale(${sx},1)`}>
      <Plate d={`M2,${-BH / 2 + 6} L${BW - 8},${-BH / 2 + 6 - Math.sin(p * Math.PI) * 14} L${BW - 8},${BH / 2 - 6} L2,${BH / 2 - 6}Z`} fill={ink.paper} w={3} off={0} ht="ht-khaki" htOpacity={0.15} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path key={i} d={`M24,${-BH / 2 + 50 + i * 30} L${BW - 34 - (i % 3) * 20},${-BH / 2 + 50 + i * 30}`} stroke={ink.outline} strokeWidth={3} opacity={0.25} />
      ))}
    </g>
  );
};

/** A little engraved "wonder" that pops out of the book: cathedral, corn, gold, sun. */
const Wonder: React.FC<{ x: number; y: number; p: number; kind: number }> = ({ x, y, p, kind }) => {
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x},${y}) scale(${p})`}>
      <circle r={86} fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
      <circle r={86} fill="url(#ht-mustard)" opacity={0.4} />
      {kind === 0 && (
        <g>
          <Plate d="M-50,40 L-50,-10 Q-50,-40 -26,-42 L-26,-10 L26,-10 L26,-42 Q50,-40 50,-10 L50,40Z" fill={ink.brick} w={5} off={2} />
          <Plate d="M-22,-10 Q-22,-52 0,-58 Q22,-52 22,-10Z" fill={ink.mustard} w={5} off={2} />
        </g>
      )}
      {kind === 1 && (
        <g>
          <Plate d="M-14,50 Q-18,-30 0,-56 Q18,-30 14,50Z" fill={ink.mustard} w={5} off={2} ht="ht-khaki" htOpacity={0.3} />
          <Plate d="M-6,50 Q-60,0 -44,-30 Q-20,10 -6,30Z" fill={ink.khaki} w={5} off={0} />
        </g>
      )}
      {kind === 2 && (
        <g>
          <Nugget x={-22} y={10} r={30} rot={20} />
          <Nugget x={26} y={-14} r={24} rot={-30} />
        </g>
      )}
      {kind === 3 && (
        <g>
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d="M0,-36 L0,-62" transform={`rotate(${i * 36})`} stroke={ink.outline} strokeWidth={7} strokeLinecap="round" />
          ))}
          <circle r={30} fill={ink.mustard} stroke={ink.outline} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};

/** 2.11 "To back it up, a guidebook appeared: more than three hundred pages on the wonders of Poyais, by a Captain Thomas Strangeways." */
export const B211Guidebook: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const guide = wordAt("2.11", "guidebook");
  const three = wordAt("2.11", "three");
  const pages = wordAt("2.11", "pages");
  const wonders = wordAt("2.11", "wonders");
  const poyais = wordAt("2.11", "Poyais");
  const captain = wordAt("2.11", "Captain");
  const strange = wordAt("2.11", "Strangeways");
  const BS = 1.5;
  const bx = 960;
  const by = 560;
  const drop = lerpF(f, [0, 16], [0, 1], Easing.out(Easing.cubic));
  const open = lerpF(f, [guide - 4, guide + 18], [0, 1], Easing.inOut(Easing.cubic));
  const lineX = bx + 130 * BS;
  const lineY = by + 106 * BS;
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.0 }],
      [guide + 20, { x: 960, y: 560, scale: 1.08 }],
      [pages + 20, { x: 960, y: 540, scale: 1.0 }],
      [poyais + 24, { x: 960, y: 540, scale: 0.96 }],
      [captain + 10, { x: lineX, y: lineY - 20, scale: 2.3 }],
      [262, { x: lineX, y: lineY - 10, scale: 2.6 }],
    ],
    f,
  );
  const flips = Array.from({ length: 9 }, (_, i) => lerpF(f, [three - 4 + i * 5, three + 10 + i * 5], [0, 1], Easing.inOut(Easing.quad)));
  const pageNo = Math.round(lerpF(f, [three - 4, pages + 16], [1, 352]));
  const wonder: [number, number, number][] = [
    [420, 300, wonders - 4],
    [1500, 300, wonders + 4],
    [420, 840, poyais - 4],
    [1500, 840, poyais + 4],
  ];
  const underline = lerpF(f, [strange - 2, strange + 14], [0, 1], Easing.out(Easing.cubic));
  return (
    <Stage cam={cam} overlay={
        <div style={{ opacity: 1 - ramp(f, captain - 8, 8) }}>
          <Tag text="300+ PAGES" x={1500} y={150} enterFrame={wordAt("2.11", "hundred")} fontSize={44} />
        </div>
      }>
      <g transform="translate(-400,-300)">
        <DeskTexture w={2720} h={1680} />
      </g>
      {/* desk clutter: inkwell and a candle */}
      <g transform="translate(190,640)">
        <Plate d="M-60,40 L60,40 L48,-30 L-48,-30Z" fill={ink.outline} w={6} off={3} />
        <ellipse cx={0} cy={-30} rx={30} ry={8} fill={ink.navy2} />
        <path d="M10,-30 Q40,-140 90,-200" stroke={ink.paper} strokeWidth={10} fill="none" strokeLinecap="round" />
      </g>
      <g transform="translate(1730,640)">
        <Plate d="M-70,60 L70,60 L60,40 L-60,40Z" fill={ink.mustard} w={6} off={3} />
        <Plate d="M-24,40 L24,40 L24,-140 L-24,-140Z" fill={ink.paper} w={6} off={3} />
        <path d={`M0,-146 q-16,-30 0,${-60 - Math.sin(f / 4) * 6} q16,30 0,60`} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
      </g>
      {wonder.map(([x, y, at], i) => (
        <Wonder key={i} x={x} y={y} p={pop(f, at, 12)} kind={i} />
      ))}
      <g opacity={drop} transform={`translate(0,${(1 - drop) * -500})`}>
        <rect x={bx - (open > 0.5 ? BW : 0) * BS + 26} y={by - (BH / 2) * BS + 30} width={(open > 0.5 ? 2 : 1) * BW * BS} height={BH * BS} fill={ink.outline} opacity={0.5} />
        <Guidebook x={bx} y={by} scale={BS} open={open} />
        <g transform={`translate(${bx},${by}) scale(${BS})`}>
          {flips.map((p, i) => (
            <FlipPage key={i} p={p} />
          ))}
        </g>
      </g>
      {/* page counter riffling on "three hundred pages" */}
      {f >= three - 4 && (
        <g transform={`translate(${bx},${by + (BH / 2) * BS + 70}) scale(${pop(f, three - 4, 10)})`}>
          <Plate d="M-120,-40 L120,-40 L120,40 L-120,40Z" fill={ink.paper} w={6} off={3} />
          <text y={16} textAnchor="middle" fontFamily={titleFont} fontSize={46} letterSpacing={3} fill={ink.brick}>
            {`P. ${pageNo}`}
          </text>
        </g>
      )}
      {/* the author's line, underlined in red */}
      {underline > 0 && <path d={`M${lineX - 122},${lineY + 10} L${lineX - 122 + 250 * underline},${lineY + 10 + Math.sin(underline * 9) * 2}`} stroke={ink.brick} strokeWidth={6} strokeLinecap="round" />}
      <Glint x={lineX + 104} y={lineY - 14} f={f} at={strange + 10} r={22} />
    </Stage>
  );
};

/** The Strangeways portrait: an empty silhouette with a question mark. */
const Nobody: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <path d="M-150,330 Q-150,150 -70,120 Q-110,70 -100,0 Q-90,-110 0,-115 Q90,-110 100,0 Q110,70 70,120 Q150,150 150,330Z" fill={ink.navy2} stroke={ink.paper} strokeWidth={6} strokeDasharray="18 14" />
    <text y={60} textAnchor="middle" fontFamily={titleFont} fontSize={190} fill={ink.paper} opacity={0.85} transform={`rotate(${Math.sin(f / 12) * 4})`}>
      ?
    </text>
  </g>
);

/** 2.12 "Historians think MacGregor wrote much of it himself. It's not even clear that Captain Strangeways existed." */
export const B212Author: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const mac = wordAt("2.12", "MacGregor");
  const wrote = wordAt("2.12", "wrote");
  const himself = wordAt("2.12", "himself");
  const its = wordAt("2.12", "It's");
  const captain = wordAt("2.12", "Captain");
  const existed = wordAt("2.12", "existed");
  const MS = 1.7;
  const mx = 760;
  const FLOOR = 1000;
  const [hx, hy] = MACGREGOR_GESTURE_HAND;
  const qx = mx + hx * MS;
  const qy = FLOOR + hy * MS;
  const DESK = qy + 46;
  const pile = Math.min(9, Math.floor(lerpF(f, [mac - 10, its], [0, 9])));
  const scribble = f < its ? Math.sin(f / 2.2) * 10 : 0;
  const cam = camAt(
    [
      [0, { x: 820, y: 560, scale: 1.0 }],
      [wrote, { x: 860, y: 540, scale: 1.1 }],
      [himself + 10, { x: 900, y: 520, scale: 1.22 }],
      [its + 4, { x: 1500, y: 540, scale: 1.0 }],
      [captain - 4, { x: 2450, y: 540, scale: 1.04 }],
      [211, { x: 2450, y: 540, scale: 1.14 }],
    ],
    f,
    Easing.inOut(Easing.cubic),
  );
  return (
    <Stage cam={cam} world={[3200, 1080]} overlay={
        <div style={{ opacity: 1 - ramp(f, its - 4, 10) }}>
          <Tag text="HISTORIANS SAY" x={420} y={150} enterFrame={2} />
        </div>
      }>
      <g transform="translate(-300,-200)">
        <Wallpaper w={3900} h={1500} base={ink.navy2} />
      </g>
      <rect x={-300} y={FLOOR} width={3900} height={300} fill={ink.navy} stroke={ink.outline} strokeWidth={7} />
      {/* the study: a bookcase of borrowed travel books */}
      <g transform="translate(150,1000)">
        <Plate d="M0,0 L380,0 L380,-720 L0,-720Z" fill={ink.brick} w={7} off={3.5} ht="ht-brick" htOpacity={0.5} />
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <rect x={24} y={-690 + r * 172} width={332} height={150} fill={ink.outline} />
            {Array.from({ length: 9 }, (_, i) => (
              <rect
                key={i}
                x={34 + i * 35}
                y={-690 + r * 172 + 150 - (110 + ((i * 7 + r * 3) % 4) * 10)}
                width={28}
                height={110 + ((i * 7 + r * 3) % 4) * 10}
                fill={[ink.navy, ink.mustard, ink.khaki, ink.paper, ink.navy2][(i + r * 2) % 5]}
                stroke={ink.outline}
                strokeWidth={4}
              />
            ))}
          </g>
        ))}
      </g>
      {/* the study */}
      <MacGregor x={mx} y={FLOOR} scale={MS} outfit="cazique" pose="gesture" facing="right" expression={f > himself ? "smug" : "neutral"} />
      <Table x0={qx - 120} x1={qx + 420} y={DESK} floor={FLOOR + 10} />
      <g transform={`translate(${qx + scribble},${qy}) scale(0.7)`}>
        <Plate d="M-6,46 Q40,-40 110,-120 Q50,-30 4,50Z" fill={ink.paper} w={6} off={2} />
        <path d="M-6,46 L-10,62" stroke={ink.outline} strokeWidth={6} strokeLinecap="round" />
      </g>
      {/* the manuscript and its growing pile */}
      <g transform={`translate(${qx + 10},${DESK - 6}) rotate(-4)`}>
        <Plate d="M-80,0 L120,0 L110,-24 L-70,-24Z" fill={ink.paper} w={5} off={2} />
        <path d="M-50,-12 L60,-12" stroke={ink.outline} strokeWidth={3} opacity={0.4} />
      </g>
      {Array.from({ length: pile }, (_, i) => (
        <g key={i} transform={`translate(${qx + 260 + (i % 2) * 6},${DESK - 4 - i * 14}) rotate(${(i % 3) - 1})`}>
          <Plate d="M-90,0 L90,0 L90,-14 L-90,-14Z" fill={ink.paper} w={4} off={0} />
        </g>
      ))}
      {pile >= 9 && (
        <g transform={`translate(${qx + 260},${DESK - 150})`}>
          <Plate d="M-90,0 L90,0 L90,-120 L-90,-120Z" fill={ink.paper} w={5} off={2} />
          <text y={-80} textAnchor="middle" fontFamily={titleFont} fontSize={26} fill={ink.brick}>
            SKETCH OF THE
          </text>
          <text y={-50} textAnchor="middle" fontFamily={titleFont} fontSize={26} fill={ink.brick}>
            MOSQUITO SHORE
          </text>
          <text y={-18} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={14} letterSpacing={1} fill={ink.outline}>
            BY CAPT. T. STRANGEWAYS
          </text>
        </g>
      )}
      <Glint x={qx + 340} y={DESK - 260} f={f} at={himself} r={34} />
      {/* the wall of the author who wasn't there */}
      <path d="M1800,-200 L1800,1000" stroke={ink.outline} strokeWidth={7} />
      <rect x={1800} y={-200} width={1500} height={1200} fill={ink.brick} opacity={0.35} />
      <OvalFrame x={2450} y={470} rx={230} ry={300} id="lf01-strangeways" bg={ink.navy}>
        <Nobody f={f} />
      </OvalFrame>
      <g transform={`translate(2450,${880}) scale(${pop(f, captain - 6, 12)})`}>
        <Plate d="M-210,-40 L210,-40 L210,40 L-210,40Z" fill={ink.mustard} w={7} off={3.5} ht="ht-khaki" htOpacity={0.4} />
        <text y={14} textAnchor="middle" fontFamily={titleFont} fontSize={40} letterSpacing={3} fill={ink.outline}>
          CAPT. T. STRANGEWAYS
        </text>
      </g>
      <Glint x={2650} y={850} f={f} at={captain + 8} r={30} />
      <WorldStamp x={2450} y={460} text="WHO?" f={f} at={existed} size={120} rot={-12} />
      {/* empty sconces either side */}
      {[2050, 2850].map((x) => (
        <g key={x} transform={`translate(${x},380) scale(2)`}>
          <path d="M0,0 L0,60 M-30,60 L30,60" stroke={ink.outline} strokeWidth={10} strokeLinecap="round" />
          <Plate d="M-12,58 L12,58 L12,-10 L-12,-10Z" fill={ink.paper} w={5} off={2} />
          <path d={`M0,-14 q-9,-16 0,${-28 - Math.sin(f / 3 + x) * 4} q9,14 0,28`} fill={ink.mustard} stroke={ink.outline} strokeWidth={3} />
        </g>
      ))}
    </Stage>
  );
};
