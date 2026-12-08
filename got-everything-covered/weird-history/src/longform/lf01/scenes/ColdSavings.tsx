import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { Banknote } from "../../figures/Poyais";
import { Settler1820, Trunk } from "../../figures/Regency";
import { SailingShip } from "../../figures/Ships";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, Stage } from "../parts/stage";
import { BigHand, Clouds, CoinStack, Counter, Dock, Gulls, Gutter, OfficeWall, Sack } from "../parts/coldParts";

/**
 * C.3 "People traded their savings for notes like this. Some sold everything they owned to go and live there."
 * World 3840 wide: left = a counter close-up (coins pushed one way, a fan of Poyais notes the other);
 * a whip-pan on "Some" to the right = a dock, a family with their trunks, a brig waiting.
 */
export const C3Savings: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const savings = wordAt("C.3", "savings");
  const notes = wordAt("C.3", "notes");
  const some = wordAt("C.3", "Some");
  const everything = wordAt("C.3", "everything");
  const live = wordAt("C.3", "live");

  // counter: coins pushed right, fan opens, then the two swap sides
  const push = lerpF(f, [0, savings + 6], [0, 1], Easing.out(Easing.cubic));
  const fan = lerpF(f, [notes - 14, notes + 6], [0, 1], Easing.out(Easing.back(1.4)));
  const swap = lerpF(f, [notes + 14, some], [0, 1], Easing.inOut(Easing.cubic));
  const palmX = 260 + push * 420 - swap * 260;
  const coinX = palmX + 230 + swap * 380;
  const fanX = 1330 - swap * 330;
  const fanY = 520 + swap * 70;

  const cam = camAt(
    [
      [0, { x: 960, y: 540, scale: 1.0 }],
      [some - 12, { x: 1010, y: 560, scale: 1.07 }],
      [some + 12, { x: 2880, y: 560, scale: 1.0 }],
      [200, { x: 2930, y: 590, scale: 1.07 }],
    ],
    f,
  );

  const trunks = [
    { x: 2680, y: 965, at: everything, label: "" },
    { x: 2890, y: 960, at: everything + 7, label: "" },
    { x: 2790, y: 828, at: everything + 14, label: "POYAIS" },
  ];

  return (
    <Stage cam={cam} world={[3840, 1080]}>
      {/* ---- counter (0..1920) ---- */}
      <OfficeWall y={600} />
      <text x={960} y={200} textAnchor="middle" fontFamily={titleFont} fontSize={96} letterSpacing={10} fill={ink.navy}>
        BANK OF POYAIS
      </text>
      <text x={960} y={262} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={40} letterSpacing={12} fill={ink.brick}>
        NOTES EXCHANGED HERE
      </text>
      <Counter y={640} />
      <CoinStack x={coinX} y={790} n={6} />
      <CoinStack x={coinX + 120} y={830} n={4} r={58} />
      <BigHand x={palmX} y={800} from={[-160, 1060]} cuff={ink.navy2} />
      <g transform={`translate(${fanX},${fanY})`}>
        {[-2, -1, 0, 1, 2].map((i) => (
          <g key={i} transform={`rotate(${i * 13 * fan} 0 260)`}>
            <Banknote x={0} y={0} scale={0.82} rot={-4} />
          </g>
        ))}
      </g>
      <BigHand x={fanX + 330} y={fanY + 150} from={[2100, 1000]} cuff={ink.brick} flip grip />

      {/* ---- dock (1920..3840) ---- */}
      <Dock x0={1920} x1={3840} y={800} horizon={470} t={f} />
      <Clouds x0={1960} t={f} />
      <SailingShip x={3300} y={745} scale={1.05} facing="left" pitch={(f / 90) % 1} sea={false} />
      <Gulls x={2400} y={200} t={f} />
      {trunks.map((t, i) => {
        const p = pop(f, t.at, 9);
        return p > 0 ? (
          <g key={i} transform={`translate(${t.x},${t.y}) scale(${p}) translate(${-t.x},${-t.y})`}>
            <Trunk x={t.x} y={t.y} scale={1.1} label={t.label || undefined} />
          </g>
        ) : null;
      })}
      {pop(f, everything + 21, 9) > 0 && (
        <g transform={`translate(3060,960) scale(${pop(f, everything + 21, 9)}) translate(-3060,-960)`}>
          <Sack x={3060} y={960} s={1.1} label="SEED" />
        </g>
      )}
      <Settler1820 x={2200} y={960} scale={1.3} variant="man" pose={f >= live ? "wave" : "look"} facing="right" />
      <Settler1820 x={2380} y={965} scale={1.25} variant="woman" pose="stand" facing="right" />
      <Gutter x={1920} />
      <Settler1820 x={2530} y={975} scale={1.25} variant="child" pose="look" facing="right" />
    </Stage>
  );
};
