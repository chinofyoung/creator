import React from "react";
import { useCurrentFrame } from "remotion";
import { Sunburst } from "../../../kit/Sunburst";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Londoner } from "../../../kit/figures/Londoner";
import { Tag } from "../../kit/Tag";
import { MacGregor } from "../../figures/MacGregor";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, Stage } from "../parts/stage";
import { HillBand, Puff } from "../parts/ch1Land";
import { OvalFrame, Standard, TinySoldier, Wallpaper } from "../parts/ch1Props";

/** 1.4 General MacGregor at the gallop with cheering troops; 1.5 the wedding portrait. */

/** 1.4 "And to be fair to him, he really did fight. He served with Simón Bolívar's forces, and rose to the rank of general." */
export const B14General: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const fight = wordAt("1.4", "fight");
  const forces = wordAt("1.4", "Bolívar's");
  const general = wordAt("1.4", "general");
  const cam = camAt(
    [
      [0, { x: 900, y: 560, scale: 1.12 }],
      [forces, { x: 960, y: 540, scale: 1.0 }],
      [general, { x: 900, y: 500, scale: 1.08 }],
      [241, { x: 880, y: 490, scale: 1.14 }],
    ],
    f,
  );
  const far = -f * 1.2;
  const mid = -((f * 4) % 1920);
  const flagsUp = lerpF(f, [forces - 6, forces + 14], [0, 1]);
  return (
    <Stage cam={cam} overlay={<Tag text="GENERAL MACGREGOR" x={1380} y={150} enterFrame={general} />}>
      <g transform={`rotate(${f * 0.05} 960 700)`}>
        <Sunburst cx={960} cy={700} rays={30} color={ink.mustard} altColor={ink.paper} radius={1600} />
      </g>
      <g transform={`translate(${far},0)`}>
        <HillBand x0={-300} x1={2700} y={600} amp={130} fill={ink.khaki} ht="ht-khaki" htOpacity={0.5} seed={21} />
      </g>
      {[0, 1, 2, 3].map((i) => (
        <Puff key={i} x={300 + i * 420} y={590} p={((f - fight + i * 17) % 60) / 60} r={80} />
      ))}
      <g transform={`translate(${mid},0)`}>
        {[0, 1920].map((o) =>
          Array.from({ length: 10 }, (_, i) => (
            <TinySoldier key={`${o}-${i}`} x={o + 90 + i * 190} y={770} s={0.62} coat={ink.navy} cheer={flagsUp * (0.5 + 0.5 * Math.sin(f / 5 + i))} />
          )),
        )}
      </g>
      <rect x={-100} y={780} width={2120} height={400} fill={ink.khaki} stroke={ink.outline} strokeWidth={7} />
      <rect x={-100} y={780} width={2120} height={400} fill="url(#ht-mustard)" opacity={0.3} />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${((i * 260 - f * 9) % 2400) + 2200 - 2400},${840 + (i % 3) * 70} l40,0`} stroke={ink.outline} strokeWidth={6} strokeLinecap="round" opacity={0.5} />
      ))}
      {[380, 1500].map((x, i) => (
        <g key={x} transform={`translate(0,${(1 - flagsUp) * 500})`}>
          <Standard x={x} y={900} s={1.1} t={f + i * 9} bands={[ink.navy, ink.mustard, ink.navy]} />
        </g>
      ))}
      <MacGregor x={860} y={930} scale={1.45} outfit="general" pose="ride" phase={(f / 16) % 1} />
      {/* cheering front rank, waist-up */}
      {Array.from({ length: 7 }, (_, i) => (
        <TinySoldier key={i} x={80 + i * 300} y={1170} s={1.5} coat={i % 2 ? ink.navy2 : ink.navy} cheer={flagsUp * (0.55 + 0.45 * Math.sin(f / 4 + i * 1.3))} facing={i % 2 ? -1 : 1} />
      ))}
    </Stage>
  );
};

/** 1.5 "He even married a woman said to be a cousin of Bolívar himself." */
export const B15Wedding: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const married = wordAt("1.5", "married");
  const cousin = wordAt("1.5", "cousin");
  const cam = camAt(
    [
      [0, { x: 880, y: 560, scale: 1.12 }],
      [cousin - 6, { x: 900, y: 540, scale: 1.04 }],
      [133, { x: 1020, y: 530, scale: 1.0 }],
    ],
    f,
  );
  const sign = lerpF(f, [married, married + 30], [0, 1]);
  const link = lerpF(f, [cousin, cousin + 18], [0, 1]);
  const medal = pop(f, cousin + 10, 10);
  return (
    <Stage cam={cam}>
      <Wallpaper w={1920} h={1080} />
      <rect x={-40} y={960} width={2000} height={160} fill={ink.navy} stroke={ink.outline} strokeWidth={7} />
      <OvalFrame x={820} y={480} rx={330} ry={380} id="lf01-wedding" bg={ink.navy2}>
        <g transform="translate(0,430)">
          <rect x={-400} y={-120} width={800} height={200} fill={ink.navy} />
          <MacGregor x={-110} y={0} scale={1.45} outfit="general" pose="stand" facing="right" />
          <Londoner x={120} y={0} scale={1.45} variant="woman" pose="stand" facing="left" />
        </g>
      </OvalFrame>
      {/* brass plaque with the two names signing on */}
      <g transform="translate(820,960)">
        <Plate d="M-260,-44 L260,-44 L260,44 L-260,44Z" fill={ink.mustard} w={6} off={3} ht="ht-khaki" htOpacity={0.4} />
        <defs>
          <clipPath id="lf01-sign">
            <rect x={-240} y={-40} width={480 * sign} height={80} />
          </clipPath>
        </defs>
        <text x={0} y={14} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={34} letterSpacing={4} fill={ink.outline} clipPath="url(#lf01-sign)">
          G. MACGREGOR · J. LOVERA
        </text>
      </g>
      {/* the hedged family link */}
      <path d={`M1170,420 L${1170 + 330 * link},${420 - 90 * link}`} stroke={ink.outline} strokeWidth={7} strokeDasharray="4 18" strokeLinecap="round" />
      {link > 0.6 && (
        <text x={1330} y={330} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={36} letterSpacing={5} fill={ink.paper} stroke={ink.outline} strokeWidth={8} paintOrder="stroke" transform="rotate(-14 1330 330)">
          COUSIN?
        </text>
      )}
      {medal > 0 && (
        <g transform={`translate(1600,300) scale(${medal})`}>
          <OvalFrame x={0} y={0} rx={120} ry={150} id="lf01-bolivar" bg={ink.paper}>
            <path d="M-90,160 Q-90,60 0,50 Q90,60 90,160Z" fill={ink.outline} />
            <circle cx={0} cy={-10} r={52} fill={ink.outline} />
            <path d="M-80,-50 Q0,-110 80,-50 Q0,-70 -80,-50Z" fill={ink.outline} />
            <text x={0} y={18} textAnchor="middle" fontFamily={titleFont} fontSize={70} fill={ink.mustard}>
              ?
            </text>
          </OvalFrame>
          <text x={0} y={240} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={34} letterSpacing={6} fill={ink.paper} stroke={ink.outline} strokeWidth={8} paintOrder="stroke">
            BOLÍVAR
          </text>
        </g>
      )}
    </Stage>
  );
};
