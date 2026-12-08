import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { bodyFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Tag } from "../../kit/Tag";
import { Investor } from "../../figures/Regency";
import { BENDAY_GRIP, BenDay, Reader1835 } from "../../figures/MoonHoaxPeople";
import { handPressBarEnd, HandPress, PriceCard, SunMasthead } from "../../figures/NewsProps";
import { NYStreet1835 } from "../../figures/NYC1835";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, Stage } from "../parts/stage";
import { SixCentPaper } from "../parts/nightParts";
import { PrintShop } from "../parts/shop";

/** 1.1 a New York street of six-cent papers; 1.2 Benjamin Day at his press, 6¢ flips to 1¢, THE SUN. */

/** 1.1 "In the 1830s, most newspapers cost around six cents. That was a lot of money, and the papers were written for merchants and politicians." */
export const B11Street: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const six = wordAt("1.1", "six");
  const money = wordAt("1.1", "money");
  const merch = wordAt("1.1", "merchants");
  const cam = camAt(
    [
      [0, { x: 900, y: 540, scale: 1.0 }],
      [six - 10, { x: 1180, y: 600, scale: 1.22 }],
      [money + 20, { x: 1230, y: 600, scale: 1.3 }],
      [merch - 6, { x: 1640, y: 580, scale: 1.12 }],
      [287, { x: 1700, y: 570, scale: 1.16 }],
    ],
    f,
  );
  const GX = 1080;
  const GY = 1010;
  const GS = 2.0;
  return (
    <Stage cam={cam} world={[2600, 1080]} overlay={<div style={{ opacity: lerpF(f, [six - 24, six - 10], [1, 0]) }}><Tag text="NEW YORK, 1833" x={480} y={130} enterFrame={8} /></div>}>
      <NYStreet1835 width={2600} height={1080} pan={f * 0.5} t={(f / 60) % 1} />
      {/* the merchant with his stiff six-cent paper */}
      <Reader1835 x={GX} y={GY} scale={GS} variant="gent" pose="read" tint="navy" />
      <SixCentPaper x={GX + 26 * GS} y={GY - 184 * GS} scale={0.92} rot={-4} />
      <PriceCard x={GX + 330} y={GY - 520} scale={0.95 * pop(f, six, 12)} />
      {/* the readers it was written for: merchants and politicians outside a counting-house */}
      <Investor x={1880} y={1000} scale={1.75} pose="stand" tint="brick" facing="right" />
      <Investor x={2180} y={1015} scale={1.85} pose={f >= merch + 26 ? "cheer" : "stand"} tint="khaki" spectacles facing="left" />
    </Stage>
  );
};

/** 1.2 "Then, in 1833, a young printer named Benjamin Day started a paper that cost just one cent. He called it The Sun." */
export const B12Press: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const day = wordAt("1.2", "Benjamin");
  const started = wordAt("1.2", "started");
  const one = wordAt("1.2", "one");
  const sun = wordAt("1.2", "The", 1);
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.0 }],
      [day - 6, { x: 820, y: 560, scale: 1.18 }],
      [started + 10, { x: 900, y: 540, scale: 1.12 }],
      [one - 8, { x: 1340, y: 520, scale: 1.22 }],
      [sun - 6, { x: 1100, y: 520, scale: 1.02 }],
      [297, { x: 1060, y: 540, scale: 0.98 }],
    ],
    f,
  );
  // Day leans on the bar at full pull (pullT 0.5); the press is still, the sheets pile up instead.
  const PX = 1020;
  const PY = 960;
  const PS = 1.35;
  const DS = 1.6;
  const bar = handPressBarEnd(0.5);
  const dx = PX + bar[0] * PS - BENDAY_GRIP[0] * DS;
  const dy = PY + bar[1] * PS - BENDAY_GRIP[1] * DS;
  const flip = lerpF(f, [one - 2, one + 14], [0, 1], Easing.inOut(Easing.cubic));
  const mast = pop(f, sun - 4, 14);
  const sheets = Math.min(6, Math.floor(Math.max(0, f - started) / 14));
  return (
    <Stage cam={cam} overlay={<Tag text="BENJAMIN DAY" x={560} y={140} enterFrame={day} fontSize={50} />}>
      <PrintShop f={f} />
      <HandPress x={PX} y={PY} scale={PS} pullT={0.5} />
      <BenDay x={dx} y={dy} scale={DS} pose="press" />
      {/* printed sheets stacking on the side bench */}
      {Array.from({ length: sheets }, (_, i) => (
        <g key={i} transform={`translate(${1500 + (i % 2) * 8},${770 - i * 9}) rotate(${(i % 3) - 1})`}>
          <Plate d="M-110,-12 L110,-12 L110,0 L-110,0Z" fill={ink.paper} w={4} off={2} />
        </g>
      ))}
      <PriceCard x={1360} y={420} scale={1.05 * pop(f, one - 40, 12)} flip={flip} />
      {mast > 0 && (
        <g transform={`translate(960,${300 - (1 - Math.min(1, mast)) * 60}) scale(${mast}) rotate(-2)`}>
          <Plate d="M-470,-150 L470,-150 L470,70 L-470,70Z" fill={ink.paper} w={7} off={5} ht="ht-khaki" htOpacity={0.2} />
          <g transform="translate(0,10)">
            <SunMasthead w={7} size={140} />
          </g>
          <text x={0} y={52} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={26} letterSpacing={3} fill={ink.outline}>
            NEW-YORK, 1833 · PRICE ONE CENT
          </text>
        </g>
      )}
    </Stage>
  );
};
