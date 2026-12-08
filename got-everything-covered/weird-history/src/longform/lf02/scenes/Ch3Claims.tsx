import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { bodyFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Tag } from "../../kit/Tag";
import { Reader1835 } from "../../figures/MoonHoaxPeople";
import { Pamphlet, SunMasthead, SunPage } from "../../figures/NewsProps";
import { NYStreet1835 } from "../../figures/NYC1835";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, Stage } from "../parts/stage";
import { Desk } from "../parts/article";
import { BoastFlag, ClaimChart, claimAt, NavyBoard, PrintShopWindow } from "../parts/ch3Parts";

/**
 * 3.3 The Sun's boast on a level chart (fact-check: its own figures show no hoax spike; the Tag "THE SUN CLAIMED"
 * stays up for the whole line). 3.4 the pamphlet ("said to have sold": hedge Tag for the whole clause), then the
 * print-seller's window of man-bat lithographs.
 */

/** 3.3 "The Sun boasted that it now sold more copies than any newspaper in the world. It had been making that boast for weeks." */
export const B33Boast: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const world = wordAt("3.3", "world");
  const making = wordAt("3.3", "making");
  const weeks = wordAt("3.3", "weeks");
  const CX = 960;
  const CY = 640;
  const value = lerpF(f, [6, world - 10], [0, 1], Easing.inOut(Easing.cubic));
  const band = lerpF(f, [40, 60], [0, 1]);
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.06 }],
      [world, { x: 980, y: 560, scale: 1.0 }],
      [making + 4, { x: 900, y: 570, scale: 1.0 }],
      [239, { x: 820, y: 560, scale: 1.06 }],
    ],
    f,
  );
  // The boast, at the Moon-series week, then the same boast at earlier weeks (it predates the series).
  const main = claimAt(58);
  const repeats: [number, number, number][] = [
    [38, 0, making - 6],
    [24, 120, making + 8],
    [10, 0, weeks - 14],
  ];
  return (
    <Stage cam={cam} bg={ink.navy} overlay={<Tag text="THE SUN CLAIMED" x={400} y={104} enterFrame={4} fontSize={50} />}>
      <NavyBoard w={1920} h={1080} />
      <ClaimChart x={CX} y={CY} value={value} band={band} />
      {/* the masthead clipping the boast came from */}
      <g transform="translate(1320,190) rotate(2)">
        <Plate d="M-260,-80 L260,-80 L260,40 L-260,40Z" fill={ink.paper} w={6} off={5} ht="ht-khaki" htOpacity={0.2} />
        <g transform="translate(0,14) scale(0.78)">
          <SunMasthead w={7} size={100} />
        </g>
      </g>
      <BoastFlag x={CX + main[0]} y={CY + main[1]} p={pop(f, world - 8, 12)} lift={130} size={30} />
      {repeats.map(([day, lift, at]) => {
        const pt = claimAt(day);
        return <BoastFlag key={day} x={CX + pt[0]} y={CY + pt[1]} p={pop(f, at, 10)} lift={lift} size={20} text="“LARGEST IN THE WORLD!”" rot={(day % 3) - 3} />;
      })}
    </Stage>
  );
};

/** 3.4 "It printed the series as a pamphlet, which was said to have sold tens of thousands. Prints of the man-bats went on sale." */
export const B34Pamphlet: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const pamphlet = wordAt("3.4", "pamphlet");
  const which = wordAt("3.4", "which");
  const tens = wordAt("3.4", "tens");
  const prints = wordAt("3.4", "Prints");
  const cut = prints - 8;
  const fadeB = lerpF(f, [cut, cut + 10], [0, 1]);

  // A: one pamphlet slaps down, then stacks multiply across the counter.
  const camA = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.18 }],
      [pamphlet + 10, { x: 960, y: 560, scale: 1.12 }],
      [cut + 10, { x: 960, y: 560, scale: 0.98 }],
    ],
    f,
  );
  const first = lerpF(f, [pamphlet - 6, pamphlet + 2], [0, 1], Easing.out(Easing.back(1.5)));
  const stacks: [number, number, number, number][] = [
    [520, 620, 10, which + 20],
    [1400, 640, 14, which + 32],
    [330, 860, 8, tens - 6],
    [1600, 880, 12, tens + 4],
    [760, 900, 16, tens + 12],
    [1180, 910, 10, tens + 20],
  ];
  const tagOut = lerpF(f, [cut - 6, cut + 2], [1, 0]);

  // B: the print-seller's window.
  const camB = camAt(
    [
      [cut, { x: 960, y: 520, scale: 1.12 }],
      [234, { x: 960, y: 540, scale: 1.0 }],
    ],
    f,
  );
  const shown = [0, 1, 2].map((i) => pop(f, cut + 8 + i * 8, 10));
  const sale = pop(f, cut + 26, 10);
  return (
    <AbsoluteFill>
      {fadeB < 1 && (
        <Stage
          cam={camA}
          overlay={
            <div style={{ opacity: tagOut }}>
              <Tag text="SAID TO HAVE SOLD…" x={1460} y={110} enterFrame={which - 2} fontSize={50} />
            </div>
          }
        >
          <Desk w={1920} h={1080} />
          {/* the six days of the series, fanned out, before they become one pamphlet */}
          {f < pamphlet + 16 && [1, 2, 3, 4, 5, 6].map((d, i) => (
            <SunPage key={d} x={960 + (i * 160 - 400) * lerpF(f, [pamphlet, pamphlet + 14], [1, 0.3]) + Math.sin(f / 20 + i) * 4} y={540 + (i % 2) * 30 - lerpF(f, [0, pamphlet], [0, 20])} scale={0.5 * lerpF(f, [pamphlet, pamphlet + 14], [1, 0.6])} rot={(i - 2.5) * 4} day={d} />
          ))}
          {stacks.map(([x, y, n, at], i) => {
            const p = pop(f, at, 10);
            return p > 0 ? <Pamphlet key={i} x={x} y={y - n * 7} scale={0.62 * p} rot={(i % 3) * 3 - 3} stack={n} /> : null;
          })}
          {first > 0 && <Pamphlet x={960} y={560 - (1 - first) * 80} scale={1.12 * (1.2 - 0.2 * first)} rot={-2} stack={3} />}
        </Stage>
      )}
      {fadeB > 0 && (
        <AbsoluteFill style={{ opacity: fadeB }}>
          <Stage cam={camB}>
            <NYStreet1835 width={1920} height={1080} pan={f * 0.3} t={(f / 50) % 1} cart={false} />
            <PrintShopWindow x={980} gy={1000} f={f} shown={shown} />
            {sale > 0 && (
              <g transform={`translate(980,880) rotate(-2) scale(${sale})`}>
                <Plate d="M-150,-34 L150,-34 L150,34 L-150,34Z" fill={ink.paper} w={5} off={4} />
                <text x={0} y={13} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={36} letterSpacing={4} fill={ink.brick}>
                  NOW ON SALE
                </text>
              </g>
            )}
            <Reader1835 x={250} y={1060} scale={1.55} variant="man" pose="point" tint="khaki" facing="right" />
          </Stage>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
