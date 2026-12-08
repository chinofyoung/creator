import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Tag } from "../../kit/Tag";
import { MacGregor } from "../../figures/MacGregor";
import { MosquitoKing, MK_QUILL_AT } from "../../figures/MosquitoKing";
import { GrantScroll } from "../../figures/Poyais";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, Stage } from "../parts/stage";
import { Disc, Palm, Water } from "../parts/ch1Land";
import { Glint, JewelBox, RumCrate, Table } from "../parts/ch2Props";

/**
 * 2.2 the land grant is signed at a table on the Mosquito Shore; 2.3 the price (rum and jewellery) slides across.
 * One room for both beats so the cut between them is a simple push-in.
 */

const FLOOR = 940;
const MK = { x: 640, s: 1.7 };
const MG = { x: 1330, s: 1.7 };
const QX = MK.x + MK_QUILL_AT[0] * MK.s;
const QY = FLOOR + MK_QUILL_AT[1] * MK.s;
const TOP = QY + 26; // table top just under the quill nib
const SCROLL = { x: QX + 105, y: TOP - 92, s: 0.75 };

/** A palm-thatched room open to the sea: bamboo wall, two window openings, thatch fringe, a lantern. */
const Room: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-80} y={-80} width={2080} height={1240} fill={ink.khaki} />
    <rect x={-80} y={-80} width={2080} height={1240} fill="url(#ht-mustard)" opacity={0.3} />
    {Array.from({ length: 30 }, (_, i) => (
      <path key={i} d={`M${-60 + i * 70},40 L${-60 + i * 70},${FLOOR}`} stroke={ink.outline} strokeWidth={4} opacity={0.35} />
    ))}
    {[
      [140, 560],
      [1440, 1860],
    ].map(([x0, x1], i) => (
      <g key={i}>
        <defs>
          <clipPath id={`lf01-win${i}`}>
            <rect x={x0} y={240} width={x1 - x0} height={360} />
          </clipPath>
        </defs>
        <g clipPath={`url(#lf01-win${i})`}>
          <rect x={x0} y={240} width={x1 - x0} height={360} fill={ink.paper} />
          <Disc x={x0 + 300} y={330} r={60} fill={ink.mustard} />
          <Water x0={x0} x1={x1} y0={470} y1={600} t={f} />
          <Palm x={x0 + 90} y={640} h={360} lean={60} sway={f / 80 + i} s={0.8} />
        </g>
        <rect x={x0} y={240} width={x1 - x0} height={360} fill="none" stroke={ink.outline} strokeWidth={10} />
        <path d={`M${(x0 + x1) / 2},240 L${(x0 + x1) / 2},600`} stroke={ink.outline} strokeWidth={8} />
      </g>
    ))}
    <rect x={-80} y={FLOOR} width={2080} height={300} fill={ink.navy} stroke={ink.outline} strokeWidth={7} />
    <rect x={-80} y={FLOOR} width={2080} height={300} fill="url(#ht-navy)" opacity={0.5} />
    {/* thatch fringe */}
    <Plate d={`M-80,-80 L2000,-80 L2000,90 ${Array.from({ length: 26 }, (_, i) => `L${2000 - i * 80 - 40},${130 + (i % 2) * 20} L${2000 - (i + 1) * 80},90`).join(" ")} L-80,90Z`} fill={ink.mustard} w={7} off={3.5} ht="ht-khaki" htOpacity={0.6} />
    <g transform={`translate(960,90) rotate(${Math.sin(f / 30) * 3})`}>
      <path d="M0,0 L0,90" stroke={ink.outline} strokeWidth={5} />
      <Plate d="M-30,90 L30,90 L24,150 L-24,150Z" fill={ink.mustard} w={6} off={3} />
      <circle cx={0} cy={120} r={60} fill={ink.mustard} opacity={0.18} />
    </g>
  </g>
);

/** 2.2 "In 1820, MacGregor met him and came away with a land grant of around eight million acres, near the Black River." */
export const B22Grant: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const met = wordAt("2.2", "met");
  const grant = wordAt("2.2", "grant");
  const eight = wordAt("2.2", "eight");
  const black = wordAt("2.2", "Black");
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.0 }],
      [met + 20, { x: 980, y: 560, scale: 1.04 }],
      [grant + 30, { x: SCROLL.x + 20, y: SCROLL.y - 10, scale: 1.55 }],
      [black + 10, { x: SCROLL.x + 10, y: SCROLL.y - 40, scale: 1.7 }],
      [241, { x: SCROLL.x + 40, y: SCROLL.y - 20, scale: 1.62 }],
    ],
    f,
  );
  const walk = lerpF(f, [met - 30, met + 18], [0, 1], Easing.out(Easing.quad));
  const signed = lerpF(f, [grant - 8, grant + 46], [0, 1]);
  return (
    <Stage
      cam={cam}
      overlay={
        <>
          <Tag text="MOSQUITO SHORE, 1820" x={560} y={140} enterFrame={8} />
          <Tag text="8,000,000 ACRES" x={1320} y={930} enterFrame={eight} fontSize={72} />
        </>
      }
    >
      <Room f={f} />
      <MacGregor x={MG.x + (1 - walk) * 520} y={FLOOR} scale={MG.s} outfit="general" facing="left" pose={f > eight ? "gesture" : "stand"} />
      <GrantScroll x={SCROLL.x} y={SCROLL.y} scale={SCROLL.s} signed={signed} />
      <MosquitoKing x={MK.x} y={FLOOR} scale={MK.s} pose="sign" />
      <Table x0={380} x1={1560} y={TOP} floor={FLOOR + 40} cloth={ink.brick} />
      <Glint x={SCROLL.x - 40} y={SCROLL.y - 44} f={f} at={black} r={36} />
    </Stage>
  );
};

/** 2.3 "The price, it's said, was mostly rum and jewellery." The goods slide across; the grant slides the other way. */
export const B23Price: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const its = wordAt("2.3", "it's");
  const rum = wordAt("2.3", "rum");
  const jew = wordAt("2.3", "jewellery");
  const cam = camAt(
    [
      [0, { x: 980, y: 620, scale: 1.3 }],
      [120, { x: 940, y: 640, scale: 1.42 }],
    ],
    f,
  );
  const crate = lerpF(f, [rum - 14, rum + 4], [0, 1], Easing.out(Easing.back(1.2)));
  const box = lerpF(f, [jew - 10, jew + 6], [0, 1], Easing.out(Easing.back(1.2)));
  const away = lerpF(f, [rum - 20, jew + 10], [0, 1], Easing.inOut(Easing.cubic));
  return (
    <Stage cam={cam} overlay={<Tag text="IT'S SAID" x={1500} y={150} enterFrame={its} />}>
      <Room f={f + 241} />
      <MosquitoKing x={MK.x} y={FLOOR} scale={MK.s} pose="stand" />
      <MacGregor x={MG.x} y={FLOOR} scale={MG.s} outfit="general" facing="left" pose={f > rum - 10 ? "gesture" : "stand"} />
      <Table x0={380} x1={1560} y={TOP} floor={FLOOR + 40} cloth={ink.brick} />
      <GrantScroll x={SCROLL.x + away * 400} y={SCROLL.y + away * 10} scale={SCROLL.s} rot={away * 6} signed={1} />
      <RumCrate x={1900 - crate * 1100} y={TOP + 14} s={0.9} />
      <JewelBox x={2000 - box * 900} y={TOP + 10} s={0.85} glint={f} />
    </Stage>
  );
};
