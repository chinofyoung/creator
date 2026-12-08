import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { ManBat } from "../../figures/MoonCreatures";
import { MoonLandscape, SapphireTemple } from "../../figures/MoonPlaces";
import { BeatProps, wordAt } from "../timeline";
import { CamKey, camAt, lerpF, ramp, Stage } from "../parts/stage";
import { ArticleOpen, FruitTree } from "../parts/article";

/** Days five and six: 2.15 the sapphire temple; 2.16 the finer man-bats in the orchard. */

/** 2.15 "On the fifth day, a temple. A great temple, apparently of polished sapphire, with a roof of yellow metal." */
export const B215Temple: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const temple = wordAt("2.15", "temple");
  const great = wordAt("2.15", "great");
  const sapphire = wordAt("2.15", "sapphire");
  const roof = wordAt("2.15", "roof");
  const open = temple - 8;
  const t = f - open;
  const glow = lerpF(f, [open, great, sapphire - 10, sapphire + 10], [0.15, 0.45, 0.5, 1]);
  const cam: CamKey[] = [
    [open, { x: 960, y: 600, scale: 1.18 }],
    [great + 16, { x: 960, y: 620, scale: 1.0 }],
    [sapphire - 24, { x: 960, y: 640, scale: 1.05 }],
    [sapphire + 10, { x: 960, y: 700, scale: 1.4 }],
    [roof - 6, { x: 960, y: 690, scale: 1.42 }],
    [roof + 26, { x: 960, y: 440, scale: 1.55 }],
    [245, { x: 960, y: 430, scale: 1.6 }],
  ];
  return (
    <ArticleOpen
      f={f}
      day={5}
      rot={1.5}
      pageCam={[
        [0, { x: 960, y: 520, scale: 1.02 }],
        [temple + 6, { x: 960, y: 370, scale: 1.6 }],
      ]}
      irisAt={open}
      irisLen={24}
      vision={
        <Stage cam={camAt(cam, f)} bg={ink.navy}>
          <MoonLandscape width={1920} height={1080} layers={["cliffs", "flowers"]} pan={t * 0.25} waveT={(t / 75) % 1} />
          <SapphireTemple x={960} y={960} scale={1.2} glow={glow} t={(t / 120) % 1} />
        </Stage>
      }
    />
  );
};

/** 2.16 "On the sixth and final day, the paper described an even finer race of man-bats living near the temple, peacefully eating fruit." */
export const B216Orchard: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const described = wordAt("2.16", "described");
  const manbats = wordAt("2.16", "man-bats");
  const temple = wordAt("2.16", "temple");
  const eating = wordAt("2.16", "peacefully");
  const open = described + 4;
  const t = f - open;
  const glide = ramp(f, open, 200, Easing.linear);
  const cam: CamKey[] = [
    [open, { x: 960, y: 620, scale: 1.2 }],
    [manbats + 14, { x: 900, y: 640, scale: 1.08 }],
    [temple + 10, { x: 1100, y: 600, scale: 1.1 }],
    [eating + 24, { x: 700, y: 720, scale: 1.55 }],
    [257, { x: 690, y: 720, scale: 1.62 }],
  ];
  const eaters: [number, number, number, "left" | "right", number][] = [
    [480, 990, 1.05, "right", 0],
    [900, 1000, 1.1, "left", 0.35],
    [1330, 975, 0.85, "right", 0.6],
  ];
  return (
    <ArticleOpen
      f={f}
      day={6}
      rot={-1}
      pageCam={[
        [0, { x: 960, y: 520, scale: 1.02 }],
        [open + 8, { x: 960, y: 360, scale: 1.65 }],
      ]}
      irisAt={open}
      irisLen={26}
      vision={
        <Stage cam={camAt(cam, f)} bg={ink.navy}>
          <MoonLandscape width={1920} height={1080} layers={["cliffs", "flowers"]} pan={t * 0.25} waveT={(t / 75) % 1} />
          <SapphireTemple x={1560} y={760} scale={0.48} glow={0.7} t={(t / 120) % 1} />
          {/* a man-bat gliding over the orchard */}
          <ManBat x={-100 + glide * 1100} y={420 - Math.sin(glide * Math.PI) * 120} scale={0.55} pose="wings" wing={1} phase={(t / 18) % 1} facing="right" />
          <FruitTree x={260} y={960} scale={1.15} seed={3} sway={Math.sin(t / 30) * 1.5} />
          <FruitTree x={700} y={950} scale={1.25} seed={7} sway={Math.sin(t / 34 + 1) * 1.5} />
          <FruitTree x={1150} y={940} scale={1.05} seed={11} sway={Math.sin(t / 28 + 2) * 1.5} />
          {eaters.map(([x, y, s, facing, ph], i) => (
            <ManBat key={i} x={x} y={y} scale={s} facing={facing} pose="eat" wing={0.25} phase={(t / 36 + ph) % 1} />
          ))}
        </Stage>
      }
    />
  );
};
