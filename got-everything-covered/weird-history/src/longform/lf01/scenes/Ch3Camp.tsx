import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { Sunburst } from "../../../kit/Sunburst";
import { JungleLayer } from "../../../kit/figures/JungleProps";
import { MacGregor } from "../../figures/MacGregor";
import { StJosephFantasy } from "../../figures/Places";
import { Guidebook } from "../../figures/PoyaisDocs";
import { Settler1820, Trunk } from "../../figures/Regency";
import { SailingShip } from "../../figures/Ships";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { Palm, Puff } from "../parts/ch1Land";
import { Sack } from "../parts/coldParts";
import { Glint, ThoughtCloud } from "../parts/ch2Props";
import { Beach, Shelter, Tent } from "../parts/ch3Parts";

/** 3.6 the camp on the beach, still believing; 3.6a rough shelters, waiting; 3.6b the second ship finds them. */

/** A small driftwood fire with a curl of smoke. Base centre. */
const Fire: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const p = ((f / 70 + i / 3) % 1);
      return <Puff key={i} x={x + Math.sin(p * 5 + i) * 20 + p * 40} y={y - 50 - p * 160} p={Math.min(0.99, p)} r={26 + p * 22} />;
    })}
    <path d={`M${x - 50},${y} L${x + 50},${y - 16} M${x - 46},${y - 18} L${x + 48},${y}`} stroke={ink.outline} strokeWidth={14} strokeLinecap="round" />
    <path d={`M${x - 26},${y - 10} Q${x - 30},${y - 50 - Math.sin(f / 4) * 8} ${x},${y - 70} Q${x + 30},${y - 50 + Math.sin(f / 5) * 8} ${x + 24},${y - 10}Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
    <path d={`M${x - 10},${y - 12} Q${x - 6},${y - 36} ${x + 4},${y - 44} Q${x + 14},${y - 30} ${x + 10},${y - 12}Z`} fill={ink.brick} />
  </g>
);

/** 3.6 "At first, many refused to believe they'd been tricked. Surely there had been a mistake. Surely the Cacique would put it right." */
export const B36Camp: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const refused = wordAt("3.6", "refused");
  const surely = wordAt("3.6", "Surely");
  const mistake = wordAt("3.6", "mistake");
  const cacique = wordAt("3.6", "Cacique");
  const right = wordAt("3.6", "right");
  const cloud = lerpF(f, [cacique - 8, cacique + 8], [0, 1], Easing.out(Easing.back(1.4)));
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.0 }],
      [refused + 10, { x: 1000, y: 600, scale: 1.08 }],
      [surely + 6, { x: 1120, y: 660, scale: 1.3 }],
      [mistake + 14, { x: 1100, y: 640, scale: 1.36 }],
      [cacique + 4, { x: 1060, y: 560, scale: 1.12 }],
      [248, { x: 1040, y: 550, scale: 1.16 }],
    ],
    f,
  );
  const READ = { x: 1200, y: 980, s: 1.35 };
  return (
    <Stage cam={cam}>
      <Beach x0={-400} x1={2400} horizon={420} shore={640} t={f} jungleTo={760} />
      <SailingShip x={1560} y={560} scale={0.32} name="" sails="furled" pitch={(f / 80) % 1} sea={false} />
      <Tent x={240} y={790} s={0.95} />
      <Tent x={600} y={740} s={0.75} flap={0.5} />
      <Trunk x={830} y={830} scale={0.55} label="POYAIS" />
      <Sack x={720} y={850} s={0.6} label="SEED" />
      <Fire x={960} y={880} f={f} />
      <Settler1820 x={420} y={930} scale={1.05} variant="man" facing="right" />
      <Settler1820 x={1500} y={960} scale={1.25} variant="man" facing="right" pose="look" />
      <Settler1820 x={1380} y={980} scale={1.25} variant="child" facing="right" />
      <Settler1820 x={READ.x} y={READ.y} scale={READ.s} variant="woman" facing="left" pose="read" />
      {/* the guidebook's promise, held up close on "mistake" */}
      {f > mistake - 10 && f < cacique + 2 && (
        <g opacity={ramp(f, mistake - 10, 8) * (1 - ramp(f, cacique - 6, 8))} transform={`translate(760,${470 - ramp(f, mistake - 10, 12) * 20})`}>
          <path d="M150,60 L380,190" stroke={ink.outline} strokeWidth={6} strokeDasharray="2 12" strokeLinecap="round" />
          <Guidebook x={0} y={0} scale={0.62} open={1} rot={-4} />
        </g>
      )}
      <Glint x={640} y={440} f={f} at={mistake + 2} r={34} />
      <ThoughtCloud x={760} y={300} w={640} h={400} open={cloud} id="lf01-cazique-cloud" tail={[1150, 600]}>
        <g transform="translate(0,40)">
          <g transform={`rotate(${f * 0.2})`}>
            <Sunburst cx={0} cy={0} rays={20} color={ink.mustard} altColor={ink.paper} radius={420} />
          </g>
          <MacGregor x={0} y={210} scale={0.78} outfit="cazique" pose={f > right - 4 ? "tiphat" : "gesture"} facing="right" />
        </g>
      </ThoughtCloud>
      <Glint x={820} y={170} f={f} at={right} r={34} />
    </Stage>
  );
};

/** 3.6a "They built rough shelters from leaves and branches, and waited for help." */
export const B36aShelters: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const built = wordAt("3.6a", "built");
  const leaves = wordAt("3.6a", "leaves");
  const branches = wordAt("3.6a", "branches");
  const waited = wordAt("3.6a", "waited");
  const help = wordAt("3.6a", "help");
  const xs = [300, 720, 1140];
  const cam = camAt(
    [
      [0, { x: 760, y: 640, scale: 1.18 }],
      [branches + 12, { x: 820, y: 600, scale: 1.06 }],
      [waited + 4, { x: 1300, y: 560, scale: 1.1 }],
      [143, { x: 1420, y: 520, scale: 1.16 }],
    ],
    f,
  );
  return (
    <Stage cam={cam}>
      <Beach x0={-400} x1={2600} horizon={420} shore={640} t={f} jungleTo={900} />
      {xs.map((x, i) => (
        <Shelter
          key={x}
          x={x}
          y={860 - (i % 2) * 40}
          s={1.05 - (i % 2) * 0.12}
          flip={i === 1}
          poles={pop(f, built + i * 6, 12)}
          leaves={lerpF(f, [leaves - 6 + i * 5, branches + 18 + i * 5], [0, 1])}
          t={f}
        />
      ))}
      <Trunk x={540} y={900} scale={0.5} />
      <Settler1820 x={930} y={980} scale={1.15} variant="woman" facing="left" />
      <Settler1820 x={160} y={990} scale={1.15} variant="man" facing="right" />
      {/* at the waterline, looking out to an empty horizon */}
      <Settler1820 x={1640} y={900} scale={1.15} variant="man" facing="right" pose={f > waited - 6 ? "look" : "stand"} />
      <Glint x={2000} y={420} f={f} at={help} r={22} />
    </Stage>
  );
};

/** 3.6b "When the second ship arrived, its passengers expected a thriving colony. Instead, they found the first settlers in rough shelters on the beach." */
export const B36bSecond: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const arrived = wordAt("3.6b", "arrived");
  const expected = wordAt("3.6b", "expected");
  const thriving = wordAt("3.6b", "thriving");
  const instead = wordAt("3.6b", "Instead");
  const found = wordAt("3.6b", "found");
  const shelters = wordAt("3.6b", "shelters");
  const sail = lerpF(f, [0, arrived + 20], [0, 1], Easing.out(Easing.cubic));
  const sx = -500 + sail * 1400;
  const cloud = lerpF(f, [expected - 6, expected + 10], [0, 1], Easing.out(Easing.back(1.4))) * (1 - lerpF(f, [instead - 2, instead + 10], [0, 1], Easing.in(Easing.cubic)));
  const cam = camAt(
    [
      [0, { x: 700, y: 520, scale: 1.0 }],
      [arrived + 14, { x: 900, y: 520, scale: 1.05 }],
      [thriving, { x: 940, y: 420, scale: 1.1 }],
      [instead + 4, { x: 1100, y: 520, scale: 1.0 }],
      [found + 14, { x: 2150, y: 640, scale: 1.05 }],
      [shelters + 4, { x: 2200, y: 680, scale: 1.18 }],
      [280, { x: 2210, y: 690, scale: 1.22 }],
    ],
    f,
  );
  return (
    <Stage cam={cam} world={[3000, 1080]}>
      <Beach x0={-600} x1={3400} horizon={400} shore={820} t={f} jungleFrom={1700} jungleTo={3400} />
      <JungleLayer x={2560} y={836} width={1000} depth={0.85} sway={f / 90} scale={1.7} seed={21} />
      <JungleLayer x={2560} y={846} width={1800} depth={0.5} sway={f / 90} scale={0.95} seed={23} />
      <Palm x={1720} y={850} h={460} lean={-60} sway={f / 70} s={1.1} />
      <SailingShip x={sx} y={760} scale={0.85} name="KENNERSLEY CASTLE" sails={f > arrived + 24 ? "furled" : "set"} pitch={(f / 75) % 1} crowd={8} sea={false} />
      <rect x={sx - 300} y={768} width={600} height={52} fill={ink.navy} />
      <rect x={sx - 300} y={768} width={600} height={52} fill="url(#ht-navy)" opacity={0.6} />
      <ThoughtCloud x={980} y={150} w={700} h={330} open={cloud} id="lf01-colony-cloud" tail={[sx + 40, 560]}>
        <rect x={-400} y={-200} width={800} height={400} fill={ink.mustard} />
        <StJosephFantasy x={0} y={190} scale={0.42} shimmer={(f / 90) % 1} />
      </ThoughtCloud>
      {/* the first settlers' camp: a row of rough shelters */}
      {[1880, 2160, 2440, 2700].map((x, i) => (
        <Shelter key={x} x={x} y={930 - (i % 2) * 30} s={0.85 - (i % 2) * 0.08} flip={i % 2 === 1} t={f} />
      ))}
      <Settler1820 x={2020} y={1020} scale={1.0} variant="woman" facing="left" pose={f > found ? "look" : "stand"} />
      <Settler1820 x={2300} y={1010} scale={1.0} variant="man" facing="left" />
      <Settler1820 x={2580} y={1020} scale={1.0} variant="child" facing="left" pose={f > shelters ? "wave" : "stand"} />
      <Settler1820 x={2840} y={1000} scale={1.0} variant="man" facing="left" pose="look" />
    </Stage>
  );
};
