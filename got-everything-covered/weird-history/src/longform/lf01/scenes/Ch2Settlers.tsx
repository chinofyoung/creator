import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { Sunburst } from "../../../kit/Sunburst";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Londoner } from "../../../kit/figures/Londoner";
import { Tag } from "../../kit/Tag";
import { Banknote } from "../../figures/Poyais";
import { PrintingPress } from "../../figures/PlacesProps";
import { StJosephFantasy } from "../../figures/Places";
import { Clerk, Settler1820, Shoemaker } from "../../figures/Regency";
import { SailingShip } from "../../figures/Ships";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { CoinStack, Counter, Sack } from "../parts/coldParts";
import { NoteShadow, NoteSheen } from "../parts/noteParts";
import { Wallpaper } from "../parts/ch1Props";
import { CallOut, Glint } from "../parts/ch2Props";
import { EdinburghSkyline } from "../parts/ch2Town";

/** 2.16 the Edinburgh printer's banknotes; 2.17 savings swapped for Poyais dollars, and the shoemaker; 2.18 the poster of a new life. */

const FLOOR = 960;

/** A comic "sticker" starburst with a word, slapped on with p. */
const Sticker: React.FC<{ x: number; y: number; p: number; text: string; rot: number; fill: string }> = ({ x, y, p, text, rot, fill }) => {
  if (p <= 0) return null;
  const pts = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    const r = i % 2 ? 120 : 150;
    return `${Math.cos(a) * r * 1.5},${Math.sin(a) * r}`;
  }).join(" ");
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${p * 0.62})`}>
      <polygon points={pts} fill={fill} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
      <text y={22} textAnchor="middle" fontFamily={titleFont} fontSize={70} letterSpacing={3} fill={ink.paper} stroke={ink.outline} strokeWidth={3} paintOrder="stroke">
        {text}
      </text>
    </g>
  );
};

/** 2.16 "For the settlers, there was money too. A respected Edinburgh printer produced Poyais banknotes that looked as good as any real ones." */
export const B216Printer: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const edin = wordAt("2.16", "Edinburgh");
  const printer = wordAt("2.16", "printer");
  const notesW = wordAt("2.16", "banknotes");
  const real = wordAt("2.16", "real");
  const PX = 1060;
  const PS = 1.45;
  const start = printer - 15;
  const cycles = f < start ? 0 : (f - start) / 30;
  const phase = f < start ? 0 : cycles % 1;
  const rise = lerpF(f, [notesW - 6, notesW + 20], [0, 1], Easing.out(Easing.cubic));
  const NX = 960;
  const NY = 500;
  const tableX = PX + 265 * PS;
  const tableY = FLOOR - 170 * PS;
  const nx = tableX + (NX - tableX) * rise;
  const ny = tableY + (NY - tableY) * rise;
  const ns = 0.19 * PS + (1.7 - 0.19 * PS) * rise;
  const nrot = -3 + rise * -3 + Math.sin(f / 20) * rise;
  const cam = camAt(
    [
      [0, { x: 760, y: 560, scale: 1.25 }],
      [edin, { x: 900, y: 540, scale: 1.0 }],
      [printer + 4, { x: PX, y: 600, scale: 1.15 }],
      [notesW - 8, { x: 1100, y: 580, scale: 1.08 }],
      [notesW + 22, { x: 960, y: 540, scale: 1.0 }],
      [265, { x: 960, y: 520, scale: 1.08 }],
    ],
    f,
  );
  return (
    <Stage cam={cam} overlay={<Tag text="EDINBURGH" x={420} y={150} enterFrame={edin} />}>
      <g transform="translate(-300,-200)">
        <Wallpaper w={2600} h={1400} base={ink.khaki} />
      </g>
      {/* a window onto the castle */}
      <g>
        <rect x={150} y={180} width={420} height={460} fill={ink.paper} stroke={ink.outline} strokeWidth={8} />
        <defs>
          <clipPath id="lf01-printwin">
            <rect x={150} y={180} width={420} height={460} />
          </clipPath>
        </defs>
        <g clipPath="url(#lf01-printwin)">
          <EdinburghSkyline x={360} y={660} s={0.9} />
        </g>
        <path d="M360,180 L360,640 M150,410 L570,410" stroke={ink.outline} strokeWidth={10} />
      </g>
      {/* shop sign */}
      <g transform="translate(1060,150)">
        <Plate d="M-260,-50 L260,-50 L260,50 L-260,50Z" fill={ink.navy} w={7} off={3.5} ht="ht-navy" htOpacity={0.5} />
        <text y={16} textAnchor="middle" fontFamily={titleFont} fontSize={48} letterSpacing={8} fill={ink.mustard}>
          PRINTER · ENGRAVER
        </text>
      </g>
      <rect x={-300} y={FLOOR} width={2600} height={400} fill={ink.navy2} stroke={ink.outline} strokeWidth={7} />
      <rect x={-300} y={FLOOR} width={2600} height={400} fill="url(#ht-navy)" opacity={0.5} />
      {/* paper reams and the printer at his press */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${1700 + (i % 2) * 8},${FLOOR - i * 34})`}>
          <Plate d="M-110,0 L110,0 L110,-34 L-110,-34Z" fill={ink.paper} w={5} off={2} />
          <path d="M-110,-17 L110,-17" stroke={ink.brick} strokeWidth={6} />
        </g>
      ))}
      <Clerk x={PX - 480} y={FLOOR} scale={1.35} facing="right" tint="navy2" />
      <PrintingPress x={PX} y={FLOOR} scale={PS} phase={phase} notes={0} />
      {/* a sensible stack of fresh notes on the delivery table (kit stack is drawn too large at this scale) */}
      {Array.from({ length: Math.min(14, 3 + Math.floor(cycles)) }, (_, i) => (
        <g key={i} transform={`translate(${tableX + ((i * 7) % 5) - 2},${FLOOR - 166 * PS - i * 5}) rotate(${((i * 13) % 7) - 3})`}>
          <Banknote x={0} y={0} scale={0.19 * PS} />
        </g>
      ))}
      {f >= start && phase > 0.4 && phase < 0.65 && (
        <g transform={`translate(${PX},${FLOOR - 205 * PS})`}>
          {[-1, 1].map((d) => (
            <path key={d} d={`M${d * 170},-10 l${d * 50},-24 M${d * 180},10 l${d * 60},4`} stroke={ink.outline} strokeWidth={8} strokeLinecap="round" />
          ))}
        </g>
      )}
      {/* one fresh note lifts off the stack to camera */}
      {rise > 0 && (
        <g transform={`translate(${nx},${ny}) rotate(${nrot})`}>
          <NoteShadow scale={ns} dx={24 * rise} dy={30 * rise} />
          <Banknote x={0} y={0} scale={ns} />
          <NoteSheen scale={ns} at={real - 8} f={f} slow />
        </g>
      )}
      <Glint x={NX + 420} y={NY - 200} f={f} at={real + 6} r={46} />
    </Stage>
  );
};

/** 2.17 "Hundreds of people, farmers, clerks and craftsmen, swapped their savings for Poyais dollars. One shoemaker was even appointed official shoemaker to the Princess of Poyais." */
export const B217Savings: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const people = wordAt("2.17", "people");
  const farmers = wordAt("2.17", "farmers");
  const clerks = wordAt("2.17", "clerks");
  const crafts = wordAt("2.17", "craftsmen");
  const swapped = wordAt("2.17", "swapped");
  const savings = wordAt("2.17", "savings");
  const dollars = wordAt("2.17", "dollars");
  const one = wordAt("2.17", "One");
  const appointed = wordAt("2.17", "appointed");
  const official = wordAt("2.17", "official");
  const princess = wordAt("2.17", "Princess");
  const CT = 760; // counter top
  const SX = 3000; // the shoemaker
  const SS = 1.9;
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.12 }],
      [people + 10, { x: 960, y: 560, scale: 1.0 }],
      [swapped, { x: 960, y: 560, scale: 1.0 }],
      [savings + 10, { x: 1000, y: 600, scale: 1.12 }],
      [one - 4, { x: 1000, y: 590, scale: 1.1 }],
      [one + 8, { x: SX, y: 560, scale: 1.0 }],
      [princess - 6, { x: SX, y: 520, scale: 1.1 }],
      [princess + 10, { x: SX + 84 * SS * 0.6, y: FLOOR - 270 * SS, scale: 1.6 }],
      [350, { x: SX + 40, y: FLOOR - 250 * SS, scale: 1.5 }],
    ],
    f,
    Easing.inOut(Easing.cubic),
  );
  const whip = ramp(f, one - 4, 6) * (1 - ramp(f, one + 4, 6));
  const queue: [number, number, string, React.ReactNode][] = [
    [460, farmers, "FARMER", <Settler1820 x={460} y={FLOOR + 80} scale={1.35} variant="man" facing="right" pose={f > dollars - 6 ? "holdNote" : "stand"} />],
    [760, clerks, "CLERK", <Clerk x={760} y={FLOOR + 80} scale={1.35} tint="khaki" facing="right" />],
    [1060, crafts, "CRAFTSMAN", <Londoner x={1060} y={FLOOR + 80} scale={1.35} variant="worker" facing="right" />],
  ];
  const coinSlide = lerpF(f, [swapped - 4, swapped + 14], [0, 1], Easing.inOut(Easing.cubic));
  const noteSlide = lerpF(f, [savings - 6, savings + 14], [0, 1], Easing.inOut(Easing.cubic));
  return (
    <Stage cam={cam} world={[3840, 1080]}>
      <g transform="translate(-300,-200)">
        <Wallpaper w={4500} h={1500} base={ink.navy2} />
      </g>
      {/* the Poyais office counter */}
      <g transform="translate(1500,170)">
        <Plate d="M-330,-56 L330,-56 L330,56 L-330,56Z" fill={ink.mustard} w={7} off={3.5} ht="ht-khaki" htOpacity={0.4} />
        <text y={20} textAnchor="middle" fontFamily={titleFont} fontSize={58} letterSpacing={6} fill={ink.navy}>
          POYAIS DOLLARS
        </text>
      </g>
      <Clerk x={1560} y={CT + 160} scale={1.35} facing="left" tint="navy2" />
      <Sack x={1820} y={CT + 2} s={1.3} label="SAVINGS" />
      {[0, 1, 2, 3].map((i) => (
        <Settler1820 key={i} x={-120 + i * 140} y={FLOOR + 80} scale={1.1 * pop(f, people - 4 + i * 4, 10) || 0.001} variant={i % 2 ? "woman" : "man"} facing="right" />
      ))}
      {queue.map(([x, at, label, fig]) =>
        f >= at - 6 ? (
          <g key={label} opacity={ramp(f, at - 6, 6)}>
            {fig}
            <CallOut x={x} y={440} text={label} p={pop(f, at, 10)} size={32} to={[x, 560]} />
          </g>
        ) : null,
      )}
      <Counter y={CT} x0={1260} x1={2100} />
      {/* coins go over the counter, notes come back */}
      <g transform={`translate(${1320 + coinSlide * 380},${CT + 40})`}>
        <CoinStack x={0} y={0} n={5} r={44} />
        <CoinStack x={90} y={0} n={3} r={44} />
      </g>
      {noteSlide > 0 &&
        [0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${1700 - noteSlide * 360 + i * 24},${CT + 30 - i * 8}) rotate(${-8 + i * 6})`}>
            <Banknote x={0} y={0} scale={0.42} />
          </g>
        ))}
      {/* the whip-pan streaks */}
      {whip > 0 &&
        Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${1700 + (i % 3) * 120},${140 + i * 100} l700,0`} stroke={ink.paper} strokeWidth={14} opacity={whip * 0.7} strokeLinecap="round" />
        ))}
      {/* the shoemaker, proud in his doorway */}
      <path d="M2300,-300 L2300,1400" stroke={ink.outline} strokeWidth={10} />
      <rect x={2300} y={-300} width={1700} height={1700} fill={ink.paper} />
      <defs>
        <clipPath id="lf01-shoe-panel">
          <rect x={2300} y={-300} width={1700} height={1700} />
        </clipPath>
      </defs>
      <g clipPath="url(#lf01-shoe-panel)">
        <g transform={`rotate(${f * 0.15} ${SX} ${FLOOR - 300})`}>
          <Sunburst cx={SX} cy={FLOOR - 300} rays={24} color={ink.mustard} altColor={ink.paper} radius={1500} />
        </g>
      </g>
      <g transform={`translate(${SX - 560},${FLOOR})`}>
        <Plate d="M-170,0 L170,0 L170,-150 L-170,-150Z" fill={ink.khaki} w={7} off={3.5} ht="ht-khaki" htOpacity={0.5} />
        {[-110, -30, 50, 120].map((x, i) => (
          <path key={x} d={`M${x - 30},-150 L${x - 30},-190 Q${x - 26},-200 ${x - 10},-196 L${x + 34},-176 L${x + 34},-150Z`} fill={[ink.brick, ink.navy, ink.outline, ink.brick][i]} stroke={ink.outline} strokeWidth={5} />
        ))}
      </g>
      <g transform={`translate(${SX + 560},${FLOOR - 560})`}>
        <Plate d="M-170,-50 L170,-50 L170,50 L-170,50Z" fill={ink.brick} w={7} off={3.5} ht="ht-brick" htOpacity={0.4} />
        <text y={16} textAnchor="middle" fontFamily={titleFont} fontSize={44} letterSpacing={4} fill={ink.paper}>
          BOOTS & SHOES
        </text>
      </g>
      <rect x={2300} y={FLOOR} width={1700} height={400} fill={ink.navy} stroke={ink.outline} strokeWidth={7} />
      <Shoemaker x={SX} y={FLOOR} scale={SS} facing="right" pose="proud" expression="relieved" />
      <CallOut x={SX} y={140} text="OFFICIAL SHOEMAKER TO THE PRINCESS" p={pop(f, official, 12) * (1 - ramp(f, princess + 2, 8))} size={34} />
      <Glint x={SX - 50 * SS + 50} y={FLOOR - 312 * SS - 30} f={f} at={appointed} r={46} />
      <Glint x={SX + 84 * SS + 20} y={FLOOR - 270 * SS - 20} f={f} at={princess + 2} r={40} />
    </Stage>
  );
};

/** 2.18 "They were promised land, houses and work. A whole new life, waiting for them across the sea." */
export const B218Poster: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const land = wordAt("2.18", "land");
  const houses = wordAt("2.18", "houses");
  const work = wordAt("2.18", "work");
  const whole = wordAt("2.18", "whole");
  const life = wordAt("2.18", "life");
  const across = wordAt("2.18", "across");
  const sea = wordAt("2.18", "sea");
  const PX = 1200;
  const PY = 450;
  const PW = 1000;
  const PH = 700;
  const glow = ramp(f, whole - 8, 20);
  const ship = lerpF(f, [across - 10, sea + 20], [0, 1], Easing.out(Easing.cubic));
  const cam = camAt(
    [
      [0, { x: 900, y: 560, scale: 1.05 }],
      [work + 10, { x: 960, y: 540, scale: 1.0 }],
      [life, { x: 1080, y: 520, scale: 1.12 }],
      [across, { x: PX, y: PY + 60, scale: 1.3 }],
      [219, { x: PX, y: PY + 100, scale: 1.6 }],
    ],
    f,
  );
  return (
    <Stage cam={cam}>
      {/* a brick wall in a wet street */}
      <rect x={-300} y={-300} width={2600} height={1300} fill={ink.brick} />
      <rect x={-300} y={-300} width={2600} height={1300} fill="url(#ht-brick)" opacity={0.5} />
      {Array.from({ length: 16 }, (_, r) =>
        Array.from({ length: 14 }, (_, c) => (
          <rect key={`${r}-${c}`} x={-300 + c * 200 + (r % 2) * 100} y={-300 + r * 80} width={200} height={80} fill="none" stroke={ink.outline} strokeWidth={3} opacity={0.35} />
        )),
      )}
      {/* the glow behind the poster */}
      {glow > 0 && (
        <g opacity={glow}>
          <g transform={`rotate(${f * 0.2} ${PX} ${PY})`}>
            <Sunburst cx={PX} cy={PY} rays={26} color={ink.mustard} altColor={ink.brick} radius={1300} />
          </g>
        </g>
      )}
      {/* the poster */}
      <g transform={`translate(${PX},${PY}) rotate(-1.5)`}>
        <rect x={-PW / 2 + 24} y={-PH / 2 + 30} width={PW} height={PH} fill={ink.outline} opacity={0.5} />
        <Plate d={`M${-PW / 2},${-PH / 2} L${PW / 2},${-PH / 2} L${PW / 2},${PH / 2} L${-PW / 2},${PH / 2}Z`} fill={ink.paper} w={9} off={0} ht="ht-mustard" htOpacity={0.2} />
        <text y={-PH / 2 + 90} textAnchor="middle" fontFamily={titleFont} fontSize={80} letterSpacing={8} fill={ink.navy}>
          SETTLE IN POYAIS
        </text>
        <defs>
          <clipPath id="lf01-poster">
            <rect x={-PW / 2 + 40} y={-PH / 2 + 120} width={PW - 80} height={430} />
          </clipPath>
        </defs>
        <g clipPath="url(#lf01-poster)">
          <StJosephFantasy x={0} y={-PH / 2 + 120 + 470} scale={0.56} shimmer={(f / 90) % 1} />
          <rect x={-PW / 2} y={PH / 2 - 260} width={PW} height={200} fill={ink.navy} />
          {ship > 0 && <SailingShip x={-PW / 2 - 200 + ship * 520} y={PH / 2 - 180} scale={0.3} facing="right" pitch={(f / 70) % 1} />}
        </g>
        <rect x={-PW / 2 + 40} y={-PH / 2 + 120} width={PW - 80} height={430} fill="none" stroke={ink.outline} strokeWidth={6} />
        <text y={PH / 2 - 60} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={38} letterSpacing={6} fill={ink.brick}>
          A NEW LIFE AWAITS YOU
        </text>
      </g>
      <Sticker x={PX - 520} y={PY - 300} p={pop(f, land, 10)} text="LAND!" rot={-12} fill={ink.navy} />
      <Sticker x={PX + 540} y={PY - 40} p={pop(f, houses, 10)} text="HOUSES!" rot={9} fill={ink.brick} />
      <Sticker x={PX + 470} y={PY + 330} p={pop(f, work, 10)} text="WORK!" rot={-6} fill={ink.navy2} />
      {/* the family, looking up at it */}
      <rect x={-300} y={FLOOR + 20} width={2600} height={400} fill={ink.navy} stroke={ink.outline} strokeWidth={7} />
      <Settler1820 x={180} y={FLOOR + 110} scale={1.5} variant="man" facing="right" pose="look" />
      <Settler1820 x={420} y={FLOOR + 110} scale={1.5} variant="woman" facing="right" />
      <Settler1820 x={590} y={FLOOR + 110} scale={1.5} variant="child" facing="right" pose={f > life ? "wave" : "stand"} />
    </Stage>
  );
};
