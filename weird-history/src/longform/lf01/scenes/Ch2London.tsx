import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Carriage, CARRIAGE_POLE_TIP, CARRIAGE_STEP, Horse } from "../../../kit/figures/Coach";
import { Londoner } from "../../../kit/figures/Londoner";
import { Tag } from "../../kit/Tag";
import { MacGregor } from "../../figures/MacGregor";
import { Investor } from "../../figures/Regency";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { Clouds } from "../parts/coldParts";
import { CallOut, Chandelier, Glint, Table, ToastHand } from "../parts/ch2Props";
import { Cobbles, HallBanner, HallWall, LondonSkyline, Terrace } from "../parts/ch2Town";

/** 2.5 the Cazique of Poyais steps out of a carriage in London; 2.6 the Lord Mayor's reception. */

const STREET = 820;
const CS = 1.45; // carriage scale

/** 2.5 "In 1821, MacGregor arrived in London with a very different story. He was now Gregor the First, Cazique of Poyais. A prince." */
export const B25Arrival: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const london = wordAt("2.5", "London");
  const he = wordAt("2.5", "He");
  const gregor = wordAt("2.5", "Gregor");
  const first = wordAt("2.5", "First");
  const prince = wordAt("2.5", "prince");
  const roll = lerpF(f, [0, london + 16], [0, 1], Easing.out(Easing.cubic));
  const cx = -420 + roll * 1570; // carriage ground point
  const wheel = roll * 3.2;
  const door = ramp(f, he - 14, 14);
  const out = lerpF(f, [he - 6, gregor + 8], [0, 1], Easing.inOut(Easing.cubic));
  const mgX = cx + CARRIAGE_STEP[0] * CS - out * 470;
  const mgY = STREET + 10;
  const burst = ramp(f, prince - 10, 16);
  const cam = camAt(
    [
      [0, { x: 760, y: 560, scale: 1.04 }],
      [london + 10, { x: 900, y: 560, scale: 1.0 }],
      [gregor + 4, { x: 860, y: 560, scale: 1.12 }],
      [prince, { x: 820, y: 540, scale: 1.2 }],
      [318, { x: 810, y: 530, scale: 1.27 }],
    ],
    f,
  );
  return (
    <Stage cam={cam} overlay={<Tag text="LONDON, 1821" x={430} y={150} enterFrame={london} />}>
      <rect x={-200} y={-200} width={2320} height={1100} fill={ink.paper} />
      <Clouds x0={-200} t={f} />
      <LondonSkyline x0={-200} x1={2200} y={600} domeX={1340} />
      <Terrace x0={-260} x1={2200} y={STREET} s={0.66} seed={1} />
      <Cobbles x0={-260} x1={2200} y={STREET} />
      {burst > 0 && (
        <g opacity={burst} transform={`rotate(${f * 0.15} ${mgX} ${STREET - 330})`}>
          <Sunburst cx={mgX} cy={STREET - 330} rays={24} color={ink.mustard} altColor={ink.paper} radius={2400 * burst} />
        </g>
      )}
      {/* onlookers on the pavement, hats off on "prince" */}
      {f >= he - 6 && <MacGregor x={mgX} y={mgY} scale={1.35} outfit="cazique" facing="right" pose={f > prince ? "tiphat" : f > first ? "gesture" : "stand"} />}
      <Horse x={cx + CARRIAGE_POLE_TIP[0] * CS + 70 * CS} y={STREET} scale={CS} facing="right" phase={roll < 1 ? (f / 16) % 1 : 0.25} />
      <Carriage x={cx} y={STREET} scale={CS} facing="right" door={door} wheelPhase={wheel} />
      {/* onlookers on the pavement, hats off on "prince" */}
      {[90, 250].map((x, i) => (
        <Investor key={x} x={x} y={STREET + 190} scale={1.05} facing="right" tint={(["navy", "khaki"] as const)[i]} pose={f > prince + i * 4 ? "cheer" : "stand"} />
      ))}
      <Londoner x={1860} y={STREET + 200} scale={1.05} variant="woman" facing="left" pose={f > prince ? "point" : "stand"} />
      <CallOut x={1190} y={250} text="GREGOR I, CAZIQUE OF POYAIS" p={pop(f, first, 12)} size={36} to={[mgX + 120, STREET - 470]} />
      <Glint x={mgX + 40} y={STREET - 420} f={f} at={prince + 4} r={50} />
    </Stage>
  );
};

/** Dishes on the banquet table: a roast, fruit, candlesticks. Table top at y. */
const Spread: React.FC<{ y: number; t: number }> = ({ y, t }) => (
  <g>
    {[290, 1310, 1740].map((x, i) => (
      <g key={x}>
        {i % 2 === 0 ? (
          <g transform={`translate(${x},${y})`}>
            <Plate d="M-90,0 Q-90,-24 -70,-24 L70,-24 Q90,-24 90,0Z" fill={ink.paper} w={6} off={3} />
            <Plate d="M-60,-24 Q-60,-80 0,-84 Q60,-80 60,-24Z" fill={ink.brick} w={6} off={3} ht="ht-brick" htOpacity={0.5} />
          </g>
        ) : (
          <g transform={`translate(${x},${y})`}>
            <Plate d="M-70,0 L70,0 L50,-30 L-50,-30Z" fill={ink.mustard} w={6} off={3} />
            {[-34, 0, 34, -16, 18].map((fx, j) => (
              <circle key={j} cx={fx} cy={j > 2 ? -66 : -44} r={22} fill={j % 2 ? ink.brick : ink.khaki} stroke={ink.outline} strokeWidth={5} />
            ))}
          </g>
        )}
      </g>
    ))}
    {[525, 1545].map((x) => (
      <g key={x} transform={`translate(${x},${y})`}>
        <path d="M0,0 L0,-110 M-36,-70 L36,-70 M-36,-70 L-36,-110 M36,-70 L36,-110" stroke={ink.outline} strokeWidth={14} strokeLinecap="round" />
        <path d="M0,0 L0,-110 M-36,-70 L36,-70 M-36,-70 L-36,-110 M36,-70 L36,-110" stroke={ink.mustard} strokeWidth={6} strokeLinecap="round" />
        {[-36, 0, 36].map((cx, j) => (
          <path key={cx} d={`M${cx},-114 q-9,-16 0,${-30 - Math.sin(t / 3 + j) * 5} q9,14 0,${30}`} fill={ink.mustard} stroke={ink.outline} strokeWidth={3} />
        ))}
      </g>
    ))}
  </g>
);

/** 2.6 "London loved him. He was invited to grand dinners, and the Lord Mayor of London held an official reception in his honour." */
export const B26Reception: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const loved = wordAt("2.6", "loved");
  const dinners = wordAt("2.6", "dinners");
  const lord = wordAt("2.6", "Lord");
  const official = wordAt("2.6", "official");
  const honour = wordAt("2.6", "honour");
  const TOP = 790;
  const FEET = 935;
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.22 }],
      [loved + 14, { x: 960, y: 520, scale: 1.03 }],
      [lord + 6, { x: 1100, y: 520, scale: 1.2 }],
      [official + 8, { x: 960, y: 500, scale: 1.04 }],
      [244, { x: 960, y: 510, scale: 1.08 }],
    ],
    f,
  );
  const toast = (at: number) => lerpF(f, [at, at + 12], [0, 1], Easing.out(Easing.back(1.4))) - lerpF(f, [at + 40, at + 56], [0, 1]);
  const raise = Math.max(toast(loved), toast(honour - 6));
  const hands: [number, string][] = [
    [235, ink.navy],
    [560, ink.brick],
    [1385, ink.navy2],
    [1690, ink.khaki],
  ];
  const spread = ramp(f, dinners - 10, 14);
  return (
    <Stage cam={cam}>
      <HallWall w={1920} h={1080} floorY={FEET} t={f} />
      {[480, 960, 1440].map((x, i) => (
        <Chandelier key={x} x={x} y={i === 1 ? 210 : 250} s={i === 1 ? 0.85 : 0.7} t={f + i * 20} />
      ))}
      <HallBanner x={960} y={110} text="IN HONOUR OF H.H. GREGOR I" p={lerpF(f, [official - 6, official + 14], [0, 1], Easing.out(Easing.cubic))} size={44} />
      {/* guests behind the table, cut at the waist */}
      <Londoner x={180} y={FEET} scale={1.05} variant="woman" facing="right" />
      <Investor x={400} y={FEET} scale={1.08} tint="navy" facing="right" pose={raise > 0.5 ? "cheer" : "stand"} />
      <Investor x={650} y={FEET} scale={1.04} tint="khaki" facing="right" pose={raise > 0.5 ? "cheer" : "stand"} />
      <MacGregor x={940} y={FEET} scale={1.2} outfit="cazique" pose={f > honour - 4 ? "tiphat" : "gesture"} facing="right" />
      <g>
        <Investor x={1170} y={FEET} scale={1.1} tint="brick" facing="left" spectacles />
        {/* the Lord Mayor's chain of office */}
        <path d={`M${1170 - 40},${FEET - 232 * 1.1} Q1170,${FEET - 150 * 1.1} ${1170 + 40},${FEET - 232 * 1.1}`} stroke={ink.outline} strokeWidth={14} fill="none" />
        <path d={`M${1170 - 40},${FEET - 232 * 1.1} Q1170,${FEET - 150 * 1.1} ${1170 + 40},${FEET - 232 * 1.1}`} stroke={ink.mustard} strokeWidth={7} fill="none" strokeDasharray="10 5" />
        <circle cx={1170} cy={FEET - 172 * 1.1} r={16} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
      </g>
      <Londoner x={1440} y={FEET} scale={1.1} variant="man" facing="left" />
      <Investor x={1640} y={FEET} scale={1.02} tint="navy" facing="left" />
      <Londoner x={1820} y={FEET} scale={1.05} variant="woman" facing="left" />
      {raise > 0 && hands.map(([x, c], i) => <ToastHand key={x} x={x + 50} y={TOP + 40 - raise * (230 + (i % 2) * 40)} tilt={(i - 1.5) * 8} sleeve={c} />)}
      <Table x0={-80} x1={2000} y={TOP} floor={1100} cloth={ink.paper} />
      {/* brick valance with mustard fringe along the front of the cloth */}
      <path d={`M-100,${TOP + 30} ${Array.from({ length: 14 }, (_, i) => `Q${-100 + i * 153 + 76},${TOP + 130} ${-100 + (i + 1) * 153},${TOP + 30}`).join(" ")} Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={7} />
      <path d={`M-100,${TOP + 30} ${Array.from({ length: 14 }, (_, i) => `Q${-100 + i * 153 + 76},${TOP + 130} ${-100 + (i + 1) * 153},${TOP + 30}`).join(" ")}`} fill="none" stroke={ink.mustard} strokeWidth={8} strokeDasharray="3 9" transform="translate(0,14)" />
      <g opacity={spread} transform={`translate(0,${(1 - spread) * 20})`}>
        <Spread y={TOP + 6} t={f} />
      </g>
      <CallOut x={1290} y={420} text="THE LORD MAYOR" p={pop(f, lord, 12)} size={30} to={[1180, 600]} />
      <Glint x={1170} y={FEET - 172 * 1.1} f={f} at={lord + 8} r={30} />
    </Stage>
  );
};
