import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { bodyFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Tag } from "../../kit/Tag";
import { MacGregor } from "../../figures/MacGregor";
import { SailingShip } from "../../figures/Ships";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, Stage } from "../parts/stage";
import { Disc, Palm, Water } from "../parts/ch1Land";
import { Calendar, Standard } from "../parts/ch1Props";

/**
 * 1.6 "But his later adventures went badly. In 1817 he seized an island off Florida from Spain, and declared a new
 * republic. It lasted about two months." Amelia Island: he plants a flag, a REPUBLIC banner unfurls on "republic",
 * a calendar tears June -> September and the flag droops.
 */
export const B16Amelia: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const island = wordAt("1.6", "island");
  const seized = wordAt("1.6", "seized");
  const republic = wordAt("1.6", "republic");
  const lasted = wordAt("1.6", "lasted");
  const months = wordAt("1.6", "months");

  const cam = camAt(
    [
      [0, { x: 960, y: 520, scale: 1.0 }],
      [island, { x: 880, y: 560, scale: 1.08 }],
      [republic, { x: 960, y: 500, scale: 1.04 }],
      [lasted + 6, { x: 1140, y: 520, scale: 1.1 }],
      [346, { x: 1180, y: 540, scale: 1.16 }],
    ],
    f,
  );
  const walk = lerpF(f, [seized - 30, seized + 10], [0, 1], Easing.out(Easing.quad));
  const plant = lerpF(f, [seized + 8, seized + 22], [0, 1], Easing.out(Easing.back(1.6)));
  const banner = lerpF(f, [republic - 4, republic + 12], [0, 1], Easing.out(Easing.cubic));
  const droop = lerpF(f, [months - 10, months + 30], [0, 1], Easing.inOut(Easing.quad));
  const pages = ["JUNE", "JULY", "AUG", "SEPT"];
  const flipT = [lasted + 4, lasted + 16, months];
  const idx = flipT.filter((t) => f >= t + 10).length;
  const curFlip = idx < 3 ? lerpF(f, [flipT[idx], flipT[idx] + 10], [0, 1]) : 0;
  const calIn = lerpF(f, [lasted - 12, lasted], [0, 1], Easing.out(Easing.back(1.4)));

  return (
    <Stage cam={cam} overlay={<Tag text="AMELIA ISLAND, 1817" x={1340} y={140} enterFrame={island} />}>
      <rect x={-100} y={-100} width={2120} height={700} fill={ink.paper} />
      <Disc x={1500} y={260} r={110} fill={ink.mustard} />
      <Water x0={-100} x1={2020} y0={560} y1={800} t={f} />
      <SailingShip x={260} y={660} scale={0.36} facing="right" sails="furled" pitch={(f / 80) % 1} />
      {/* the island */}
      <Plate d="M-100,760 Q300,640 700,690 Q1100,620 1500,680 Q1800,700 2020,740 L2020,1180 L-100,1180Z" fill={ink.khaki} w={7} off={3.5} ht="ht-mustard" htOpacity={0.35} />
      <Palm x={560} y={720} h={430} lean={-70} sway={f / 80} s={0.95} />
      <Palm x={1440} y={700} h={470} lean={80} sway={f / 70 + 0.4} />
      {/* REPUBLIC banner strung between the palms */}
      {banner > 0 && (
        <g>
          <path d="M520,300 Q1000,380 1500,250" stroke={ink.outline} strokeWidth={5} fill="none" />
          <g transform={`translate(1010,330) scale(${banner},1) rotate(-2)`}>
            <Plate d="M-420,-50 L420,-50 L390,0 L420,50 L-420,50 L-390,0Z" fill={ink.brick} w={7} off={3.5} />
            <text x={0} y={18} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={50} letterSpacing={6} fill={ink.paper}>
              REPUBLIC OF THE FLORIDAS
            </text>
          </g>
        </g>
      )}
      {/* the flag */}
      {plant > 0 && (
        <g transform={`translate(1060,880) scale(1,${plant}) translate(-1060,-880)`}>
          <Standard x={1060} y={880} s={1.05} t={f} droop={droop} bands={[ink.paper, ink.navy2, ink.paper]} star />
        </g>
      )}
      <MacGregor x={700 + walk * 220} y={930} scale={1.5} outfit="general" pose={f >= republic && f < lasted ? "salute" : "stand"} facing="right" expression={droop > 0.3 ? "neutral" : "smug"} />
      {calIn > 0 && (
        <g transform={`translate(1660,560) scale(${calIn}) translate(-1660,-560)`}>
          <Calendar x={1660} y={560} s={1.0} year="1817" month={pages[idx]} next={pages[Math.min(3, idx + 1)]} flip={curFlip} />
        </g>
      )}
    </Stage>
  );
};
