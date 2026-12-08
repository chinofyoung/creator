import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { BenDay, Newsboy, Reader1835 } from "../../figures/MoonHoaxPeople";
import { CirculationChart, HeadlineStrip, HeraldMasthead, SunMasthead } from "../../figures/NewsProps";
import { NYStreet1835, SunOffice } from "../../figures/NYC1835";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { FlyingSheet } from "../parts/nightParts";

/** 1.3 headline collage; 1.4 newsboys; 1.4a "It Shines for All"; 1.5 circulation climbs, rivals crowd in. */

/** Navy pin-board with a faint ruled texture, for collages (world w × h). */
const Board: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <g>
    <rect x={-300} y={-300} width={w + 600} height={h + 600} fill={ink.navy} />
    <rect x={-300} y={-300} width={w + 600} height={h + 600} fill="url(#ht-navy)" opacity={0.5} />
    {Array.from({ length: 14 }, (_, i) => (
      <path key={i} d={`M-300,${i * 100} L${w + 300},${i * 100 + 30}`} stroke={ink.navy2} strokeWidth={6} opacity={0.5} />
    ))}
  </g>
);

/** 1.3 "The Sun was cheap, it was lively, and it was full of crime, gossip and strange stories." */
export const B13Collage: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const sun = wordAt("1.3", "Sun");
  const strips: [string, number, number, number, number, "paper" | "mustard"][] = [
    ["ONE CENT", 1480, 250, wordAt("1.3", "cheap") - 4, 4, "mustard"],
    ["A RUNAWAY HORSE!", 560, 500, wordAt("1.3", "lively") - 4, -3, "paper"],
    ["A SHOCKING MURDER", 1320, 520, wordAt("1.3", "crime") - 4, 2, "paper"],
    ["SCANDAL AT THE THEATRE", 640, 770, wordAt("1.3", "gossip") - 4, -2, "paper"],
    ["A CALF WITH TWO HEADS", 1420, 840, wordAt("1.3", "strange") - 4, 3, "mustard"],
  ];
  const cam = camAt(
    [
      [0, { x: 900, y: 420, scale: 1.12 }],
      [110, { x: 960, y: 520, scale: 1.04 }],
      [200, { x: 960, y: 540, scale: 0.98 }],
    ],
    f,
  );
  const m = pop(f, sun - 4, 12);
  return (
    <Stage cam={cam} bg={ink.navy}>
      <Board w={1920} h={1080} />
      {m > 0 && (
        <g transform={`translate(880,240) rotate(-3) scale(${m})`}>
          <Plate d="M-360,-120 L360,-120 L360,50 L-360,50Z" fill={ink.paper} w={7} off={5} ht="ht-khaki" htOpacity={0.2} />
          <g transform="translate(0,6)">
            <SunMasthead w={6} size={118} />
          </g>
          <path d="M-330,28 L330,28" stroke={ink.outline} strokeWidth={4} />
        </g>
      )}
      {strips.map(([text, x, y, at, rot, tone]) => {
        const p = pop(f, at, 10);
        return p > 0 ? <HeadlineStrip key={text} x={x} y={y} scale={1.05 * p} rot={rot} text={text} tone={tone} /> : null;
      })}
    </Stage>
  );
};

/** 1.4 "Instead of waiting for subscribers, Day had boys sell it on the street, shouting the headlines." */
export const B14Newsboys: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const day = wordAt("1.4", "Day");
  const boys = wordAt("1.4", "boys");
  const shout = wordAt("1.4", "shouting");
  const cam = camAt(
    [
      [0, { x: 700, y: 560, scale: 1.12 }],
      [day - 4, { x: 1180, y: 560, scale: 1.08 }],
      [boys + 30, { x: 1380, y: 600, scale: 1.0 }],
      [186, { x: 1560, y: 600, scale: 1.06 }],
    ],
    f,
  );
  const run = (i: number) => Math.max(0, f - boys - i * 7);
  return (
    <Stage cam={cam} world={[2600, 1080]}>
      <NYStreet1835 width={2600} height={1080} pan={f * 0.4} t={(f / 50) % 1} cart={false} />
      <SunOffice x={880} y={800} scale={0.82} bills={false} />
      {/* a subscriber still waiting at his door with an empty hand */}
      <Reader1835 x={420} y={1000} scale={1.6} variant="gent" pose="gasp" tint="khaki" facing="right" />
      {f >= day - 4 && <BenDay x={1300} y={985} scale={1.5 * Math.min(1, pop(f, day - 4, 10))} pose="stand" facing="left" />}
      {[0, 1, 2].map((i) => {
        const t = run(i);
        if (t <= 0) return null;
        const x = 1150 + t * (7 + i * 1.5) + i * 120;
        const y = 1000 + i * 26;
        return <Newsboy key={i} x={x} y={y} scale={1.55} pose={f >= shout && i === 1 ? "shout" : "run"} phase={(t / 16 + i * 0.3) % 1} facing="right" />;
      })}
      {Array.from({ length: 6 }, (_, i) => {
        const t = f - boys - 6 - i * 9;
        if (t <= 0 || t > 90) return null;
        return <FlyingSheet key={i} x={1200 + t * 9 + i * 30} y={760 - Math.sin((t / 90) * Math.PI) * 260 - i * 20} rot={t * (6 + i)} s={1.3} />;
      })}
    </Stage>
  );
};

/** 1.4a 'Its slogan was "It Shines for All."' The masthead over the street, the slogan beneath, a ray of light. */
export const B14aSlogan: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const it = wordAt("1.4a", "It");
  const slogan = ramp(f, it - 10, 12, Easing.out(Easing.cubic));
  const ray = lerpF(f, [0, 100], [-0.25, 1.1]);
  const cam = camAt(
    [
      [0, { x: 960, y: 520, scale: 1.0 }],
      [100, { x: 960, y: 500, scale: 1.08 }],
    ],
    f,
    Easing.inOut(Easing.sin),
  );
  return (
    <Stage cam={cam}>
      <NYStreet1835 width={1920} height={1080} pan={f * 0.6} t={(f / 50) % 1} />
      {/* the ray of light sweeping across the street */}
      <path d={`M${-400 + ray * 2600},-100 L${-100 + ray * 2600},-100 L${-700 + ray * 2600},1200 L${-1300 + ray * 2600},1200Z`} fill={ink.mustard} opacity={0.38} />
      <g transform="translate(960,360) rotate(-2)">
        <Plate d="M-520,-170 L520,-170 L520,150 L-520,150Z" fill={ink.paper} w={8} off={6} ht="ht-khaki" htOpacity={0.2} />
        <g transform="translate(0,-10)">
          <SunMasthead w={8} size={170} />
        </g>
        <path d="M-480,22 L480,22 M-480,30 L480,30" stroke={ink.outline} strokeWidth={4} />
        <g opacity={slogan} transform={`translate(0,${(1 - slogan) * 16})`}>
          <text x={0} y={104} textAnchor="middle" fontFamily={titleFont} fontSize={70} letterSpacing={6} fill={ink.brick}>
            “IT SHINES FOR ALL”
          </text>
        </g>
      </g>
    </Stage>
  );
};

/** 1.5 "It worked. Within two years, The Sun was one of the most-read papers in the city. But the competition was fierce, and Day always needed a bigger story." */
export const B15Climb: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const worked = wordAt("1.5", "worked");
  const city = wordAt("1.5", "city");
  const comp = wordAt("1.5", "competition");
  const day = wordAt("1.5", "Day");
  const bigger = wordAt("1.5", "bigger");
  // The line stops at mid-1835 (x 0.66), before the chart's August-1835 jump: this beat is 1833-35 only.
  const value = lerpF(f, [worked, city + 10], [0, 0.66], Easing.inOut(Easing.cubic));
  const r1 = ramp(f, comp - 6, 16, Easing.out(Easing.back(1.4)));
  const r2 = ramp(f, comp + 14, 16, Easing.out(Easing.back(1.4)));
  const cam = camAt(
    [
      [0, { x: 860, y: 560, scale: 1.1 }],
      [city + 10, { x: 900, y: 550, scale: 1.04 }],
      [comp + 30, { x: 960, y: 540, scale: 1.0 }],
      [319, { x: 980, y: 540, scale: 1.04 }],
    ],
    f,
  );
  const q = pop(f, bigger - 6, 12);
  return (
    <Stage cam={cam} bg={ink.navy}>
      <Board w={1920} h={1080} />
      <CirculationChart x={820} y={560} scale={1.35} value={value} title="THE SUN · COPIES SOLD" />
      {/* rivals crowd in from the edges */}
      <HeraldMasthead x={1580 + (1 - r1) * 900} y={200} scale={0.55} rot={4} name="TRANSCRIPT" />
      <HeraldMasthead x={1640 + (1 - r2) * 900} y={430} scale={0.5} rot={-5} />
      {f >= day - 6 && <BenDay x={1560} y={1030} scale={1.4 * Math.min(1, pop(f, day - 6, 10))} pose="stand" facing="left" />}
      {q > 0 && (
        <g transform={`translate(1150,400) scale(${q * 0.9}) rotate(3)`}>
          <Plate d="M-170,-90 L170,-90 L170,80 L-170,80Z" fill={ink.mustard} w={6} off={4} ht="ht-brick" htOpacity={0.25} />
          <text x={0} y={56} textAnchor="middle" fontFamily={titleFont} fontSize={100} fill={ink.outline}>
            ???
          </text>
          <text x={0} y={-56} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={20} letterSpacing={4} fill={ink.outline}>
            BIGGER STORY
          </text>
        </g>
      )}
    </Stage>
  );
};
