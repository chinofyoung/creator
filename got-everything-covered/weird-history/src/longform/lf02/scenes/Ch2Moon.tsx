import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { ParentScale } from "../../../kit/figures/shared";
import { MoonBison, MoonUnicorn } from "../../figures/MoonCreatures";
import { MoonLandscape } from "../../figures/MoonPlaces";
import { BeatProps, wordAt } from "../timeline";
import { CamKey, camAt, lerpF, Stage } from "../parts/stage";
import { ArticleOpen } from "../parts/article";

/** Day two: 2.6 the page opens on the Moon; 2.7 flowers, forests, the ocean; 2.8 bison and the unicorn. */

/** 2.7's landscape and opening pose (also what 2.6's iris opens on). */
const FLOWERS_POSE = { x: 520, y: 820, scale: 2.1 };

const Landscape: React.FC<{ f: number; cam: CamKey[]; t: number }> = ({ f, cam, t }) => (
  <Stage cam={camAt(cam, f)} bg={ink.navy}>
    <MoonLandscape width={1920} height={1080} pan={t * 0.4} waveT={(t / 75) % 1} />
  </Stage>
);

/** 2.6 "On the second day, the discoveries began." */
export const B26Day2: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const disc = wordAt("2.6", "discoveries");
  return (
    <ArticleOpen
      f={f}
      day={2}
      rot={2}
      pageCam={[
        [0, { x: 960, y: 520, scale: 1.02 }],
        [disc + 14, { x: 960, y: 360, scale: 1.62 }],
      ]}
      irisAt={disc + 8}
      irisLen={26}
      vision={<Landscape f={0} t={f - disc - 8} cam={[[0, FLOWERS_POSE]]} />}
    />
  );
};

/** 2.7 "First, dark red flowers. Then forests, and an ocean with white waves breaking on a beach." */
export const B27Landscape: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const forests = wordAt("2.7", "forests");
  const ocean = wordAt("2.7", "ocean");
  const beach = wordAt("2.7", "beach");
  // 2.6's iris opened ~10 frames before 2.7 begins: keep the landscape's own clock continuous
  const t = f + 10;
  const cam: CamKey[] = [
    [0, FLOWERS_POSE],
    [forests - 22, { x: 560, y: 760, scale: 1.95 }],
    [forests + 16, { x: 640, y: 560, scale: 1.55 }],
    [ocean - 4, { x: 700, y: 570, scale: 1.5 }],
    [ocean + 34, { x: 1270, y: 640, scale: 1.5 }],
    [beach + 4, { x: 1290, y: 700, scale: 1.62 }],
    [227, { x: 1300, y: 700, scale: 1.66 }],
  ];
  return <Landscape f={f} t={t} cam={cam} />;
};

/** 2.8 "Then animals: brown, bison-like creatures, and a bluish, goat-sized creature with a single horn. A unicorn." */
export const B28Herd: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const animals = wordAt("2.8", "animals");
  const bison = wordAt("2.8", "bison-like");
  const bluish = wordAt("2.8", "bluish");
  const uni = wordAt("2.8", "unicorn");
  const W = 2600;
  const close = f >= uni - 4; // the head-turn happens across a cut to the close-up
  const cam = close
    ? camAt(
        [
          [uni - 4, { x: 1830, y: 640, scale: 2.1 }],
          [281, { x: 1830, y: 650, scale: 2.22 }],
        ],
        f,
        Easing.out(Easing.cubic),
      )
    : camAt(
        [
          [0, { x: 960, y: 600, scale: 1.12 }],
          [bison + 10, { x: 900, y: 640, scale: 1.2 }],
          [bluish - 6, { x: 960, y: 640, scale: 1.2 }],
          [bluish + 34, { x: 1900, y: 640, scale: 1.3 }],
          [uni - 4, { x: 1920, y: 620, scale: 1.42 }],
        ],
        f,
      );
  const herd: [number, number, number, number, "left" | "right"][] = [
    [300, 930, 0.95, 0.1, "right"],
    [720, 965, 1.1, 0.55, "right"],
    [1150, 915, 0.85, 0.8, "left"],
    [1500, 950, 0.95, 0.3, "right"],
  ];
  const enter = lerpF(f, [animals - 10, bison + 20], [-260, 0], Easing.out(Easing.cubic));
  const uniIn = lerpF(f, [bluish - 30, bluish + 10], [260, 0], Easing.out(Easing.cubic));
  return (
    <Stage cam={cam} world={[W, 1080]} bg={ink.navy}>
      <MoonLandscape width={W} height={1080} layers={["cliffs", "forest", "flowers"]} pan={f * 0.5} waveT={(f / 75) % 1} />
      <ParentScale.Provider value={1}>
        {herd.map(([x, y, s, ph, facing], i) => (
          <MoonBison key={i} x={x + enter + f * 0.4} y={y} scale={s} graze={0.4 + 0.4 * Math.sin(f / 30 + i * 1.7)} phase={(ph + f / 40) % 1} facing={facing} />
        ))}
      </ParentScale.Provider>
      <MoonUnicorn
        x={2000 + uniIn}
        y={940}
        scale={1.5}
        facing="left"
        graze={close ? 0 : lerpF(f, [bluish + 10, bluish + 40, uni - 30, uni - 10], [0, 0.75, 0.75, 0])}
        headTurn={close ? 1 : 0}
        phase={(f / 30) % 1}
      />
    </Stage>
  );
};
