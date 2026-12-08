import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Londoner } from "../../../kit/figures/Londoner";
import { Tag } from "../../kit/Tag";
import { Investor, Settler1820, Trunk } from "../../figures/Regency";
import { SailingShip } from "../../figures/Ships";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { Clouds, Gulls, Sack } from "../parts/coldParts";
import { Calendar } from "../parts/ch1Props";
import { Water } from "../parts/ch1Land";
import { CallOut } from "../parts/ch2Props";
import { EdinburghSkyline, LondonSkyline } from "../parts/ch2Town";

/** 3.1 the Honduras Packet leaves London; 3.2 the Kennersley Castle at Leith; 3.2a loading everything they owned. */

/** A stone quay (top edge y) from x0 to x1, with bollards. */
const Quay: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <g>
    <Plate d={`M${x0},${y} L${x1},${y} L${x1 + 30},1200 L${x0},1200Z`} fill={ink.khaki} w={7} off={0} ht="ht-khaki" htOpacity={0.6} />
    {Array.from({ length: Math.floor((x1 - x0 - 60) / 120) }, (_, i) =>
      [0, 1, 2].map((r) => <rect key={`${i}-${r}`} x={x0 + i * 120 + (r % 2) * 60} y={y + 40 + r * 70} width={120} height={70} fill="none" stroke={ink.outline} strokeWidth={3} opacity={0.35} />),
    )}
    <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={10} />
    {[x0 + 120, x1 - 90].map((bx) => (
      <Plate key={bx} d={`M${bx - 22},${y + 6} L${bx - 22},${y - 46} Q${bx},${y - 64} ${bx + 22},${y - 46} L${bx + 22},${y + 6}Z`} fill={ink.outline} w={7} off={3.5} />
    ))}
  </g>
);

/** 3.1 "In September 1822, the first ship, the Honduras Packet, left London with about seventy settlers." */
export const B31Packet: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const sept = wordAt("3.1", "September");
  const first = wordAt("3.1", "first");
  const hond = wordAt("3.1", "Honduras");
  const left = wordAt("3.1", "left");
  const seventy = wordAt("3.1", "seventy");
  const go = lerpF(f, [left - 4, 229], [0, 1], Easing.in(Easing.quad));
  const sx = 1180 + go * 700;
  const cam = camAt(
    [
      [0, { x: 860, y: 560, scale: 1.0 }],
      [first, { x: 1000, y: 600, scale: 1.08 }],
      [hond + 6, { x: 1180, y: 700, scale: 1.32 }],
      [left + 6, { x: 1120, y: 600, scale: 1.06 }],
      [229, { x: 1420, y: 560, scale: 1.0 }],
    ],
    f,
  );
  return (
    <Stage cam={cam} world={[2600, 1080]} overlay={<Tag text="LONDON, SEPT 1822" x={470} y={140} enterFrame={sept} />}>
      <rect x={-300} y={-300} width={3200} height={1000} fill={ink.paper} />
      <rect x={-300} y={-300} width={3200} height={1000} fill="url(#ht-khaki)" opacity={0.25} />
      <Clouds x0={-200} t={f} />
      <Clouds x0={1300} t={f * 0.7} />
      <LondonSkyline x0={-300} x1={2900} y={600} domeX={1560} />
      <Water x0={-300} x1={2900} y0={600} y1={1300} t={f} />
      <Gulls x={1500} y={200} t={f} />
      <SailingShip x={sx} y={860} scale={1.0} name="HONDURAS PACKET" pitch={(f / 70) % 1} crowd={8} sea={false} />
      <Water x0={-300} x1={2900} y0={860} y1={1300} t={f + 40} />
      <Quay x0={-300} x1={820} y={960} />
      <Trunk x={700} y={975} scale={0.55} label="POYAIS" />
      {/* well-wishers on the quay */}
      <Londoner x={80} y={1070} scale={1.0} variant="woman" facing="right" />
      <Investor x={240} y={1070} scale={1.0} facing="right" tint="khaki" pose={f > left ? "cheer" : "stand"} />
      <Settler1820 x={400} y={1070} scale={1.0} variant="woman" facing="right" pose={f > left + 6 ? "wave" : "stand"} />
      <Settler1820 x={520} y={1070} scale={1.0} variant="child" facing="right" pose={f > left + 12 ? "wave" : "stand"} />
      <CallOut x={1500} y={280} text="ABOUT 70 SETTLERS" p={pop(f, seventy - 4, 12)} size={40} to={[sx - 10, 740]} />
    </Stage>
  );
};

/** 3.2 "A few months later, a second ship, the Kennersley Castle, sailed from Leith in Scotland with around two hundred more." */
export const B32Leith: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const months = wordAt("3.2", "months");
  const second = wordAt("3.2", "second");
  const kenn = wordAt("3.2", "Kennersley");
  const sailed = wordAt("3.2", "sailed");
  const leith = wordAt("3.2", "Leith");
  const two = wordAt("3.2", "two");
  // the harbour-master's calendar flips Sept -> Jan
  const pages = ["SEPT", "OCT", "NOV", "DEC", "JAN"];
  const phase = lerpF(f, [months - 8, months + 28], [0, 4]);
  const idx = Math.min(3, Math.floor(phase));
  const flip = phase - idx;
  const year = phase >= 3.5 ? "1823" : "1822";
  const go = lerpF(f, [sailed, 240], [0, 1], Easing.in(Easing.quad));
  const sx = 1350 + go * 260;
  const cam = camAt(
    [
      [0, { x: 330, y: 420, scale: 2.2 }],
      [months + 30, { x: 350, y: 430, scale: 2.0 }],
      [second + 4, { x: 1000, y: 540, scale: 0.94 }],
      [kenn + 8, { x: 1340, y: 740, scale: 1.3 }],
      [leith, { x: 1060, y: 540, scale: 0.94 }],
      [240, { x: 1100, y: 540, scale: 0.98 }],
    ],
    f,
  );
  return (
    <Stage cam={cam} overlay={<Tag text="LEITH, JAN 1823" x={480} y={140} enterFrame={leith} />}>
      <rect x={-300} y={-300} width={2600} height={1000} fill={ink.paper} />
      <rect x={-300} y={-300} width={2600} height={1000} fill="url(#ht-navy)" opacity={0.18} />
      <Clouds x0={-100} t={f} />
      <EdinburghSkyline x={1500} y={600} s={0.95} />
      <Water x0={-300} x1={2400} y0={600} y1={1300} t={f} />
      <SailingShip x={sx} y={860} scale={1.0} name="KENNERSLEY CASTLE" pitch={(f / 70) % 1} crowd={8} sea={false} />
      <Water x0={-300} x1={2400} y0={860} y1={1300} t={f + 40} />
      {/* harbour-master's hut on the pier with the calendar */}
      <Plate d="M120,820 L120,330 L560,330 L560,820Z" fill={ink.paper} w={7} off={3.5} ht="ht-khaki" htOpacity={0.5} />
      <Plate d="M90,340 L340,220 L590,340Z" fill={ink.brick} w={7} off={3.5} ht="ht-brick" htOpacity={0.5} />
      <Calendar x={340} y={490} s={0.95} year={year} month={pages[idx]} next={pages[idx + 1]} flip={flip} />
      <Quay x0={-300} x1={820} y={820} />
      <Sack x={640} y={830} s={0.7} label="SEED" />
      {/* families waving from the pier */}
      <Settler1820 x={160} y={950} scale={1.0} variant="man" facing="right" pose={f > sailed ? "wave" : "stand"} />
      <Settler1820 x={300} y={950} scale={1.0} variant="woman" facing="right" pose={f > sailed + 5 ? "wave" : "stand"} />
      <Settler1820 x={420} y={950} scale={1.0} variant="child" facing="right" pose={f > sailed + 10 ? "wave" : "stand"} />
      <Londoner x={560} y={950} scale={1.0} variant="woman" facing="right" />
      <CallOut x={1420} y={260} text="AROUND 200 MORE" p={pop(f, two - 4, 12)} size={40} to={[sx, 740]} />
    </Stage>
  );
};

/** A bundle of tools: spade, axe and saw, leaning. Base centre. */
const Tools: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-40,0 L10,-300" stroke={ink.outline} strokeWidth={18} strokeLinecap="round" />
    <path d="M-40,0 L10,-300" stroke={ink.khaki} strokeWidth={8} strokeLinecap="round" />
    <Plate d="M-62,-10 L-30,-6 L-34,60 Q-50,74 -66,58Z" fill={ink.navy2} w={6} off={3} />
    <path d="M40,0 L-10,-280" stroke={ink.outline} strokeWidth={18} strokeLinecap="round" />
    <path d="M40,0 L-10,-280" stroke={ink.mustard} strokeWidth={8} strokeLinecap="round" />
    <Plate d="M-20,-280 L-60,-300 L-64,-246 L-20,-256Z" fill={ink.navy2} w={6} off={3} />
    <Plate d="M60,-10 L100,-240 L150,-232 L110,-4Z" fill={ink.paper} w={6} off={3} ht="ht-navy" htOpacity={0.4} />
    <path d="M110,-4 L104,30" stroke={ink.outline} strokeWidth={16} strokeLinecap="round" />
  </g>
);

/** 3.2a "They packed tools, seeds and everything they owned." */
export const B32aPacked: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const packed = wordAt("3.2a", "packed");
  const tools = wordAt("3.2a", "tools");
  const seeds = wordAt("3.2a", "seeds");
  const every = wordAt("3.2a", "everything");
  const owned = wordAt("3.2a", "owned");
  const hoist = lerpF(f, [every - 4, 120], [0, 1], Easing.inOut(Easing.cubic));
  const G = 920;
  const cam = camAt(
    [
      [0, { x: 700, y: 660, scale: 1.25 }],
      [seeds, { x: 860, y: 650, scale: 1.2 }],
      [owned, { x: 1000, y: 560, scale: 1.04 }],
      [120, { x: 1020, y: 545, scale: 1.0 }],
    ],
    f,
  );
  const drop = (at: number) => {
    const p = pop(f, at, 10);
    return { p, dy: (1 - Math.min(1, p)) * -60 };
  };
  const t1 = drop(tools - 2);
  const s1 = drop(seeds - 2);
  const s2 = drop(seeds + 4);
  const e = [0, 5, 10, 15].map((d) => drop(every + d));
  return (
    <Stage cam={cam}>
      <rect x={-300} y={-300} width={2600} height={1000} fill={ink.paper} />
      <rect x={-300} y={-300} width={2600} height={1000} fill="url(#ht-navy)" opacity={0.18} />
      <Clouds x0={0} t={f} />
      <EdinburghSkyline x={520} y={566} s={0.55} />
      <Water x0={-300} x1={2400} y0={560} y1={1300} t={f} />
      <Gulls x={300} y={180} t={f} />
      {/* the ship's side at the right: rail, gun-port band, masts and shrouds filling the sky */}
      {[1560, 2000].map((mx) => (
        <g key={mx}>
          <path d={`M${mx},-300 L${mx},400`} stroke={ink.outline} strokeWidth={34} />
          <path d={`M${mx},-300 L${mx},400`} stroke={ink.khaki} strokeWidth={20} />
          {[-260, -120].map((yy) => (
            <path key={yy} d={`M${mx - 230},${yy} L${mx + 230},${yy}`} stroke={ink.outline} strokeWidth={18} strokeLinecap="round" />
          ))}
          {[-1, -0.5, 0.5, 1].map((u) => (
            <path key={u} d={`M${mx},-200 L${mx + u * 260},360`} stroke={ink.outline} strokeWidth={5} />
          ))}
        </g>
      ))}
      <Plate d="M1300,960 L1360,360 L2500,360 L2500,960Z" fill={ink.outline} w={7} off={0} />
      <Plate d="M1350,350 L2500,350 L2500,390 L1346,390Z" fill={ink.khaki} w={7} off={0} ht="ht-khaki" htOpacity={0.5} />
      <path d="M1330,600 L2500,600" stroke={ink.mustard} strokeWidth={18} />
      {[1500, 1720, 1940, 2160].map((px) => (
        <rect key={px} x={px - 40} y={450} width={80} height={80} fill={ink.navy2} stroke={ink.paper} strokeWidth={5} opacity={0.7} />
      ))}
      {/* yard-arm whip hoisting a cargo net over the rail */}
      <path d={`M1780,-260 L1780,${-40 + (1 - hoist) * 520}`} stroke={ink.outline} strokeWidth={6} />
      <g transform={`translate(${1780 - (1 - hoist) * 560},${20 + (1 - hoist) * 520}) rotate(${Math.sin(f / 9) * 4})`} opacity={f > every - 4 ? 1 : 0}>
        <Trunk x={0} y={170} scale={0.7} label="POYAIS" />
        <path d="M-90,40 L0,-60 L90,40 M-100,170 L-90,40 M100,170 L90,40 M-96,100 L96,100" stroke={ink.outline} strokeWidth={5} fill="none" />
      </g>
      <Plate d={`M1250,${G - 20} L1356,390 L1396,400 L1300,${G - 6}Z`} fill={ink.khaki} w={7} off={3.5} ht="ht-khaki" htOpacity={0.5} />
      <Quay x0={-300} x1={1280} y={G} />
      {/* the pile on the pier */}
      <g transform={`translate(0,${t1.dy})`} opacity={Math.min(1, t1.p)}>
        <Tools x={330} y={G + 10} s={0.9} />
      </g>
      <g transform={`translate(0,${s1.dy})`} opacity={Math.min(1, s1.p)}>
        <Sack x={480} y={G + 20} s={1.0} label="SEED" />
      </g>
      <g transform={`translate(0,${s2.dy})`} opacity={Math.min(1, s2.p)}>
        <Sack x={600} y={G + 30} s={0.85} label="CORN" />
      </g>
      {[
        <Trunk key="a" x={780} y={G + 30} scale={0.8} label="POYAIS" />,
        <Trunk key="b" x={790} y={G - 70} scale={0.62} />,
        <g key="c" transform={`translate(980,${G + 20})`}>
          <Plate d="M-50,0 L-50,-130 L50,-130 L50,0 M-50,-130 L-40,-230 L40,-230 L50,-130" fill={ink.brick} w={6} off={3} ht="ht-brick" htOpacity={0.5} />
          <circle cx={0} cy={-180} r={28} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
          <path d="M0,-180 l0,-18 M0,-180 l12,6" stroke={ink.outline} strokeWidth={4} />
        </g>,
        <g key="d" transform={`translate(1110,${G + 30})`}>
          <Plate d="M-60,0 L-50,-100 L50,-100 L60,0Z M-50,-100 L-44,-210 L44,-210 L50,-100" fill={ink.navy2} w={6} off={3} ht="ht-navy" htOpacity={0.5} />
        </g>,
      ].map((el, i) => (
        <g key={i} transform={`translate(0,${e[i].dy})`} opacity={Math.min(1, e[i].p)}>
          {el}
        </g>
      ))}
      {/* the family, carrying their things aboard */}
      <Settler1820 x={70} y={G + 130} scale={1.15} variant="woman" facing="right" />
      <Settler1820 x={1190} y={G + 140} scale={1.15} variant="man" facing="left" pose={f > every + 10 ? "look" : "stand"} />
      <Settler1820 x={190} y={G + 140} scale={1.15} variant="child" facing="right" pose={f > packed + 10 ? "wave" : "stand"} />
    </Stage>
  );
};
