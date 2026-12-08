import React from "react";
import { useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Tag } from "../../kit/Tag";
import { Locke } from "../../figures/MoonHoaxPeople";
import { SunPage } from "../../figures/NewsProps";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { BookStack, StarChart, Study } from "../parts/ch4Parts";

/** 4.1 Locke writing by lamplight; 4.2 Locke among star charts and books. */

const GY = 900;

/** 4.1 "The man who wrote it was a writer at The Sun named Richard Adams Locke." */
export const B41Locke: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const sun = wordAt("4.1", "Sun");
  const richard = wordAt("4.1", "Richard");
  const cam = camAt(
    [
      [0, { x: 900, y: 540, scale: 1.02 }],
      [sun, { x: 1000, y: 540, scale: 1.08 }],
      [148, { x: 1120, y: 560, scale: 1.2 }],
    ],
    f,
  );
  const pg = pop(f, sun - 6, 12);
  return (
    <Stage cam={cam} bg={ink.navy2} overlay={<Tag text="RICHARD ADAMS LOCKE" x={560} y={104} enterFrame={richard - 6} fontSize={50} />}>
      <Study w={1920} gy={GY} wx={420} f={f} />
      {/* a pinned copy of The Sun on the wall: where he works */}
      {pg > 0 && <SunPage x={1630} y={430} scale={0.32 * pg} rot={3} day={1} />}
      <Locke x={1080} y={GY + 110} scale={2.0} pose="write" flicker={0.5 + 0.5 * Math.sin(f / 3)} facing="right" />
      {/* sheets of copy piling at his feet */}
      {[0, 1, 2].map((i) => {
        const p = pop(f, 30 + i * 30, 10);
        return p > 0 ? <Plate key={i} d={`M${1380 + i * 46},${GY + 70 - i * 4} l120,-6 l6,40 l-120,6Z`} fill={ink.paper} w={4} off={2} /> : null;
      })}
    </Stage>
  );
};

/** 4.2 "Locke was a well-educated Englishman, and he knew enough real astronomy to make it all sound convincing." */
export const B42Astronomy: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const knew = wordAt("4.2", "knew");
  const real = wordAt("4.2", "real");
  const astronomy = wordAt("4.2", "astronomy");
  const cam = camAt(
    [
      [0, { x: 780, y: 540, scale: 1.12 }],
      [knew - 8, { x: 860, y: 540, scale: 1.04 }],
      [astronomy + 6, { x: 1560, y: 520, scale: 1.0 }],
      [199, { x: 1700, y: 520, scale: 1.08 }],
    ],
    f,
  );
  const tagOut = lerpF(f, [knew - 14, knew - 4], [1, 0]);
  const charts: [number, number, number, number][] = [
    [1380, 400, 1.05, -4],
    [1830, 330, 0.9, 3],
    [2250, 420, 1.0, -2],
  ];
  return (
    <Stage
      cam={cam}
      world={[2700, 1080]}
      bg={ink.navy2}
      overlay={
        <div style={{ opacity: tagOut }}>
          <Tag text="WELL-EDUCATED ENGLISHMAN" x={620} y={104} enterFrame={4} fontSize={50} />
        </div>
      }
    >
      <Study w={2700} gy={GY} wx={180} f={f} />
      {charts.map(([x, y, s, r], i) => (
        <StarChart key={i} x={x} y={y} scale={s} rot={r} seed={i * 5 + 2} draw={ramp(f, astronomy - 4 + i * 10, 28)} />
      ))}
      {/* a long table with his books */}
      <Plate d={`M1300,${GY - 120} L2500,${GY - 120} L2500,${GY - 96} L1300,${GY - 96}Z`} fill={ink.khaki} w={6} off={3} ht="ht-brick" htOpacity={0.3} />
      <path d={`M1340,${GY - 96} L1340,${GY + 40} M2460,${GY - 96} L2460,${GY + 40}`} stroke={ink.outline} strokeWidth={16} />
      {[1520, 1900, 2280].map((bx, i) => {
        const p = pop(f, real - 20 + i * 8, 10);
        return p > 0 ? <BookStack key={bx} x={bx} y={GY - 120} scale={p} n={3 + i} seed={i + 1} /> : null;
      })}
      <Locke x={760} y={GY + 110} scale={2.0} pose="gesture" facing="right" />
    </Stage>
  );
};
