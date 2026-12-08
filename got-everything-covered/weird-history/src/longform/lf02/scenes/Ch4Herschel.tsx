import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Tag } from "../../kit/Tag";
import { Herschel } from "../../figures/MoonHoaxPeople";
import { CapeObservatory, Moon } from "../../figures/MoonPlaces";
import { LetterPile, Lithograph } from "../../figures/NewsProps";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { NavyBoard } from "../parts/ch3Parts";
import { LaughPuff, ObitColumn, Study } from "../parts/ch4Parts";

/** 4.9 Herschel at the Cape reads the pamphlet and smiles; 4.10 the letters pile up, he sighs; 4.10a Locke's obituary. */

/** 4.9 "And Herschel himself? When the news reached him in South Africa, he's said to have found it funny, at first." */
export const B49Cape: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const news = wordAt("4.9", "news");
  const south = wordAt("4.9", "South");
  const found = wordAt("4.9", "found");
  const cam = camAt(
    [
      [0, { x: 960, y: 540, scale: 1.0 }],
      [news, { x: 940, y: 560, scale: 1.06 }],
      [211, { x: 820, y: 600, scale: 1.22 }],
    ],
    f,
  );
  const smiling = f >= found - 6;
  return (
    <Stage cam={cam} bg={ink.navy} overlay={<Tag text="CAPE OF GOOD HOPE" x={440} y={104} enterFrame={south - 10} fontSize={50} />}>
      <CapeObservatory width={1920} height={1080} t={(f / 90) % 1} pan={f * 0.6} />
      <Herschel x={760} y={1080} scale={2.0} pose={smiling ? "smile" : "read"} facing="right" />
      <LaughPuff x={600} y={420} p={pop(f, found + 4, 10)} f={f} text="HA!" size={66} />
      <LaughPuff x={960} y={380} p={pop(f, found + 16, 10)} f={f + 9} text="HA!" size={54} />
    </Stage>
  );
};

/** 4.10 "Later, he got rather tired of people asking him about the man-bats." */
export const B410Letters: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const asking = wordAt("4.10", "asking");
  const manbats = wordAt("4.10", "man-bats");
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.0 }],
      [145, { x: 1000, y: 600, scale: 1.16 }],
    ],
    f,
  );
  const count = 4 + Math.floor(lerpF(f, [0, 140], [0, 42], Easing.in(Easing.quad)));
  const litho = pop(f, manbats - 6, 12);
  return (
    <Stage cam={cam} bg={ink.navy2}>
      <Study w={1920} gy={880} wx={1620} f={f} />
      {/* desk */}
      <Plate d="M260,700 L1060,700 L1060,728 L260,728Z" fill={ink.khaki} w={6} off={3} ht="ht-brick" htOpacity={0.3} />
      <path d="M300,728 L300,980 M1020,728 L1020,980" stroke={ink.outline} strokeWidth={18} />
      <LetterPile x={640} y={700} scale={1.25} count={count} />
      {/* new letters flying in */}
      {Array.from({ length: 6 }, (_, i) => {
        const at = 10 + i * 20;
        const p = lerpF(f, [at, at + 18], [0, 1], Easing.out(Easing.quad));
        if (p <= 0 || p >= 1) return null;
        return (
          <g key={i} transform={`translate(${-200 + p * 820},${250 + i * 30 + p * 300}) rotate(${(1 - p) * 120})`}>
            <path d="M-60,-24 L60,-24 L60,24 L-60,24Z" fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
            <circle r={8} fill={ink.brick} />
          </g>
        );
      })}
      {litho > 0 && <Lithograph x={640} y={340} scale={0.5 * litho} rot={-5} />}
      <Herschel x={1240} y={1000} scale={1.9} pose="sigh" facing="left" expression={f > asking ? "weary" : undefined} />
    </Stage>
  );
};

/** 4.10a "When Locke died in eighteen seventy-one, the paper's own obituary called the hoax one of the most successful scientific jokes ever published." */
export const B410aObit: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const eighteen = wordAt("4.10a", "eighteen");
  const obituary = wordAt("4.10a", "obituary");
  const successful = wordAt("4.10a", "successful");
  const cam = camAt(
    [
      [0, { x: 960, y: 520, scale: 1.0 }],
      [obituary, { x: 960, y: 500, scale: 1.04 }],
      [successful - 6, { x: 960, y: 560, scale: 1.15 }],
      [278, { x: 970, y: 560, scale: 1.2 }],
    ],
    f,
  );
  const drop = lerpF(f, [0, 20], [-300, 0], Easing.out(Easing.cubic));
  return (
    <AbsoluteFill>
      <Stage cam={cam} overlay={<Tag text="1871" x={300} y={104} enterFrame={eighteen - 8} fontSize={58} />}>
        <NavyBoard w={1920} h={1080} />
        <Moon x={1620} y={250} r={120} glow={0.6} />
        <ObitColumn x={960} y={560 + drop} scale={1.0} mark={ramp(f, successful - 10, 50)} />
      </Stage>
    </AbsoluteFill>
  );
};
