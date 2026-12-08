import React from "react";
import { useCurrentFrame } from "remotion";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Tag } from "../../kit/Tag";
import { MacGregor } from "../../figures/MacGregor";
import { starD } from "../../figures/lfShared";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, Stage } from "../parts/stage";
import { Cottage, Disc, HillBand, Puff, Water } from "../parts/ch1Land";
import { OvalFrame, TinySoldier, Wallpaper } from "../parts/ch1Props";
import { Gutter } from "../parts/coldParts";

/** 1.1 Scottish glen, young MacGregor in redcoat; 1.2 Portugal ranks, then MacGregor admiring himself in a mirror. */

const Cartouche: React.FC<{ x: number; y: number; p: number; title: string; sub: string }> = ({ x, y, p, title, sub }) =>
  p <= 0 ? null : (
    <g transform={`translate(${x},${y}) scale(${p}) rotate(-2)`}>
      <Plate d="M-300,-70 L300,-70 L300,70 L-300,70Z" fill={ink.paper} w={7} off={3.5} />
      <rect x={-286} y={-56} width={572} height={112} fill="none" stroke={ink.brick} strokeWidth={4} />
      <text x={0} y={14} textAnchor="middle" fontFamily={titleFont} fontSize={62} letterSpacing={3} fill={ink.navy}>
        {title}
      </text>
      <text x={0} y={48} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={22} letterSpacing={6} fill={ink.brick}>
        {sub}
      </text>
    </g>
  );

/** 1.1 "His name was Gregor MacGregor. He was born in Scotland in 1786, and joined the British Army as a teenager." */
export const B11Glen: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const name = wordAt("1.1", "MacGregor");
  const scot = wordAt("1.1", "Scotland");
  const army = wordAt("1.1", "Army");
  const cam = camAt(
    [
      [0, { x: 1300, y: 560, scale: 0.86 }],
      [name + 20, { x: 1500, y: 560, scale: 0.95 }],
      [army, { x: 1750, y: 600, scale: 1.12 }],
      [251, { x: 1800, y: 620, scale: 1.2 }],
    ],
    f,
  );
  const march = lerpF(f, [army - 30, army], [0, 1]);
  return (
    <Stage cam={cam} world={[2600, 1080]} overlay={<Tag text="SCOTLAND, 1786" x={560} y={140} enterFrame={scot} />}>
      <rect x={-200} y={-200} width={3000} height={900} fill={ink.paper} />
      <Disc x={620 + f * 0.3} y={250} r={110} fill={ink.mustard} />
      <HillBand x0={-200} x1={2800} y={520} amp={190} fill={ink.navy2} ht="ht-navy" htOpacity={0.5} seed={3} />
      <Water x0={-200} x1={2800} y0={640} y1={740} t={f} />
      <HillBand x0={-200} x1={2800} y={760} amp={110} fill={ink.khaki} ht="ht-khaki" htOpacity={0.6} seed={7} />
      <Cottage x={760} y={800} s={0.75} />
      <Puff x={830} y={610} p={((f + 0) % 90) / 90} r={40} />
      <Puff x={840} y={600} p={((f + 45) % 90) / 90} r={34} />
      <HillBand x0={-200} x1={2800} y={980} amp={80} fill={ink.khaki} ht="ht-mustard" htOpacity={0.35} seed={11} />
      {/* heather tufts */}
      {Array.from({ length: 14 }, (_, i) => (
        <path key={i} d={`M${120 + i * 180},${1000 + (i % 3) * 20} l-12,-30 m12,30 l0,-38 m0,38 l12,-30`} stroke={ink.brick} strokeWidth={6} strokeLinecap="round" />
      ))}
      <MacGregor x={1960 - (1 - march) * 0} y={1000} scale={1.9} outfit="redcoat" pose={f >= army ? "salute" : "stand"} facing="left" />
      <Cartouche x={1560} y={300} p={pop(f, name, 10)} title="GREGOR MACGREGOR" sub="1786 – 1845" />
    </Stage>
  );
};

/** 1.2 "He served in Portugal during the war against Napoleon, and he loved the uniform, the medals and the titles..." */
export const B12Portugal: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const portugal = wordAt("1.2", "Portugal");
  const loved = wordAt("1.2", "loved");
  const uniform = wordAt("1.2", "uniform");
  const medals = wordAt("1.2", "medals");
  const titles = wordAt("1.2", "titles");
  const fighting = wordAt("1.2", "fighting");
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.0 }],
      [loved - 14, { x: 1040, y: 540, scale: 1.08 }],
      [loved + 8, { x: 2880, y: 560, scale: 1.0 }],
      [titles + 10, { x: 2900, y: 520, scale: 1.12 }],
      [270, { x: 2860, y: 560, scale: 1.02 }],
    ],
    f,
  );
  const MX = 2600;
  const MY = 1010;
  const S = 1.95;
  const chest = (i: number): [number, number] => [MX - 30 + i * 34, MY - 205 * S];
  const plates = ["HONOURABLE", "CAPTAIN", "ESQUIRE"];
  return (
    <Stage cam={cam} world={[3840, 1080]} overlay={<div style={{ position: "absolute", inset: 0, opacity: lerpF(f, [loved - 16, loved - 4], [1, 0]) }}><Tag text="PORTUGAL, 1810" x={480} y={140} enterFrame={portugal} /></div>}>
      {/* ---- battlefield (0..1920) ---- */}
      <rect x={-100} y={-100} width={2040} height={800} fill={ink.paper} />
      <Disc x={1500} y={230} r={130} fill={ink.mustard} />
      <HillBand x0={-100} x1={2000} y={520} amp={120} fill={ink.khaki} ht="ht-khaki" htOpacity={0.5} seed={5} />
      {[0, 1, 2].map((r) =>
        Array.from({ length: 14 }, (_, i) => (
          <TinySoldier key={`${r}-${i}`} x={200 + i * 110 + r * 40 + ((f * (0.6 + r * 0.2)) % 110) - 55} y={640 + r * 70} s={0.42 + r * 0.06} coat={ink.brick} />
        )),
      )}
      {[0, 1, 2, 3, 4].map((i) => (
        <Puff key={i} x={260 + i * 360} y={600 - (i % 2) * 40} p={((f + i * 23) % 70) / 70} r={90} />
      ))}
      <HillBand x0={-100} x1={2000} y={930} amp={60} fill={ink.khaki} ht="ht-mustard" htOpacity={0.3} seed={9} />
      {fighting > 0 && <Puff x={1700} y={300} p={(f - fighting) / 40} r={60} />}

      {/* ---- dressing room (1920..3840) ---- */}
      <g transform="translate(1920,0)">
        <Wallpaper w={1920} h={1080} />
        <rect x={-40} y={880} width={2000} height={240} fill={ink.navy} />
        <path d="M-40,880 L1960,880" stroke={ink.outline} strokeWidth={7} />
      </g>
      {/* mirror on a stand, the reflection facing back at him */}
      <path d="M3240,1010 L3200,860 M3420,1010 L3460,860" stroke={ink.outline} strokeWidth={16} />
      <OvalFrame x={3330} y={520} rx={230} ry={330} id="lf01-mirror" bg={ink.paper}>
        <g transform="translate(-60,420)">
          <MacGregor x={0} y={0} scale={1.55} outfit="redcoat" pose="stand" facing="right" />
        </g>
        <path d="M-180,-200 L-60,-320 M-200,-110 L-20,-290" stroke={ink.paper} strokeWidth={14} opacity={0.6} />
      </OvalFrame>
      <MacGregor x={MX} y={MY} scale={S} outfit="redcoat" pose={f >= uniform && f < medals ? "gesture" : "stand"} facing="right" />
      {/* sparkles on the uniform */}
      {[0, 1, 2].map((i) => {
        const p = pop(f, uniform + i * 4, 8) * (1 - lerpF(f, [uniform + 24, uniform + 34], [0, 1]));
        return p > 0 ? <path key={i} d={starD(26 * p, 0.3, 4)} transform={`translate(${MX - 120 + i * 110},${MY - 470 + (i % 2) * 60})`} fill={ink.mustard} stroke={ink.outline} strokeWidth={3} /> : null;
      })}
      {[0, 1, 2].map((i) => {
        const p = pop(f, medals + i * 5, 9);
        const [cx, cy] = chest(i);
        return p > 0 ? (
          <g key={i} transform={`translate(${cx},${cy}) scale(${p})`}>
            <path d="M-9,-34 L9,-34 L6,-8 L-6,-8Z" fill={i === 1 ? ink.navy : ink.brick} stroke={ink.outline} strokeWidth={3} />
            <path d={starD(16)} fill={ink.mustard} stroke={ink.outline} strokeWidth={3} />
          </g>
        ) : null;
      })}
      {plates.map((t, i) => {
        const p = pop(f, titles + i * 6, 10);
        return p > 0 ? (
          <g key={t} transform={`translate(${2880 + i * 24},${210 + i * 110}) scale(${p}) rotate(${-4 + i * 3})`}>
            <Plate d="M-170,-40 L170,-40 L170,40 L-170,40Z" fill={ink.mustard} w={6} off={3} ht="ht-khaki" htOpacity={0.4} />
            <text x={0} y={14} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={38} letterSpacing={5} fill={ink.outline}>
              {t}
            </text>
          </g>
        ) : null;
      })}
      <Gutter x={1920} />
    </Stage>
  );
};
