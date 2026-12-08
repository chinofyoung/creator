import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { MacGregor } from "../../figures/MacGregor";
import { Banknote } from "../../figures/Poyais";
import { rnd } from "../../figures/lfShared";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, Stage } from "../parts/stage";
import { MAP_PH, MAP_PW, PoyaisMap } from "../parts/PoyaisMap";

/**
 * C.6 "This is the story of the man who invented a country, sold it to thousands of people, and then did it
 * all over again." MacGregor in his regalia, a black silhouette, over a turning brick sunburst. The map of
 * Poyais unrolls on "invented"; notes stream off it on "sold"; on "again" it rolls up and unrolls once more.
 */
export const C6Story: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const man = wordAt("C.6", "man");
  const invented = wordAt("C.6", "invented");
  const sold = wordAt("C.6", "sold");
  const again = wordAt("C.6", "all");

  const rise = lerpF(f, [0, man + 4], [0, 1], Easing.out(Easing.cubic));
  const unroll1 = lerpF(f, [invented - 4, invented + 26], [0, 1], Easing.out(Easing.cubic));
  const rollUp = lerpF(f, [again - 6, again + 6], [0, 1], Easing.in(Easing.quad));
  const unroll2 = lerpF(f, [again + 8, again + 30], [0, 1], Easing.out(Easing.cubic));
  const unroll = f < again - 6 ? unroll1 : f < again + 8 ? 1 - rollUp * 0.97 : 0.03 + unroll2 * 0.97;

  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.0 }],
      [again, { x: 990, y: 540, scale: 1.08 }],
      [254, { x: 1010, y: 530, scale: 1.13 }],
    ],
    f,
  );
  const mapX = 200;
  const mapY = 250;

  // notes flying off the map toward the crowd (frame-right), two waves
  const flyers = Array.from({ length: 22 }, (_, i) => {
    const wave = i < 14 ? sold + i * 3 : again + 12 + (i - 14) * 3;
    const t = (f - wave) / 46;
    if (t < 0 || t > 1) return null;
    const sx = mapX + MAP_PW * 0.55 + rnd(i) * 160;
    const sy = mapY + MAP_PH * 0.4 + rnd(i, 2) * 160;
    const ex = 1300 + rnd(i, 3) * 800;
    const ey = -60 + rnd(i, 4) * 360;
    const x = sx + (ex - sx) * t;
    const y = sy + (ey - sy) * t - Math.sin(t * Math.PI) * 180;
    return (
      <g key={i} opacity={Math.min(1, t * 6)}>
        <Banknote x={x} y={y} scale={0.34} rot={(rnd(i, 5) - 0.5) * 80 + t * 220 * (rnd(i, 6) > 0.5 ? 1 : -1)} />
      </g>
    );
  });

  return (
    <Stage cam={cam}>
      <g transform={`rotate(${f * 0.12} 1380 640)`}>
        <Sunburst cx={1380} cy={640} rays={26} color={ink.brick} altColor={ink.mustard} radius={1700} />
      </g>
      <circle cx={1380} cy={640} r={760} fill="url(#ht-brick)" opacity={0.35} />
      {/* ground glow */}
      <rect x={-40} y={960} width={2000} height={160} fill={ink.outline} opacity={0.9} />
      {/* silhouette: the cazique, back to us */}
      <defs>
        <filter id="c6-silhouette">
          <feFlood floodColor={ink.outline} result="ink" />
          <feComposite in="ink" in2="SourceAlpha" operator="in" />
        </filter>
      </defs>
      <g filter="url(#c6-silhouette)" transform={`translate(0,${(1 - rise) * 220})`}>
        <MacGregor x={1400} y={1000} scale={2.05} outfit="cazique" pose="stand" facing="left" />
      </g>
      {unroll > 0 && <PoyaisMap x={mapX} y={mapY} unroll={unroll} rot={-3} />}
      {flyers}
    </Stage>
  );
};
