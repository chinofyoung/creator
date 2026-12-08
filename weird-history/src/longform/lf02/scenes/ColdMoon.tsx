import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { ParentScale } from "../../../kit/figures/shared";
import { ManBat, MoonBison, MoonUnicorn } from "../../figures/MoonCreatures";
import { Moon, MoonLandscape } from "../../figures/MoonPlaces";
import { Reader1835 } from "../../figures/MoonHoaxPeople";
import { NYStreet1835, OilLamp } from "../../figures/NYC1835";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, Stage } from "../parts/stage";
import { NightSky, Vignette } from "../parts/nightParts";

/** Cold open, the Moon and the crowd: C.3 four poster cuts, C.4 the man-bat silhouette, C.5 readers under lamplight. */

/** One poster cut: a short punch-in (1.12 -> 1.0 in 8 frames) then a slow drift. */
const cutCam = (f: number, at: number, cx: number, cy: number, s: number, dx: number) =>
  camAt(
    [
      [at, { x: cx, y: cy, scale: s * 1.12 }],
      [at + 8, { x: cx, y: cy, scale: s }],
      [at + 60, { x: cx + dx, y: cy, scale: s * 1.05 }],
    ],
    f,
    Easing.out(Easing.cubic),
  );

/** C.3 "Forests. Seas. Herds of animals. Unicorns." One poster per word. */
export const C3Cuts: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const seas = wordAt("C.3", "Seas");
  const herds = wordAt("C.3", "Herds");
  const uni = wordAt("C.3", "Unicorns");
  const wave = (f / 60) % 1;
  if (f < seas) {
    return (
      <Stage cam={cutCam(f, 0, 520, 500, 1.75, 40)}>
        <MoonLandscape width={1920} height={1080} layers={["cliffs", "forest"]} pan={f * 0.6} waveT={wave} />
      </Stage>
    );
  }
  if (f < herds) {
    return (
      <Stage cam={cutCam(f, seas, 1380, 690, 1.6, 60)}>
        <MoonLandscape width={1920} height={1080} layers={["cliffs", "lake"]} pan={(f - seas) * 1.2} waveT={wave} earth={false} />
      </Stage>
    );
  }
  if (f < uni) {
    const t = f - herds;
    return (
      <Stage cam={cutCam(f, herds, 960, 600, 1.0, 50)}>
        <MoonLandscape width={1920} height={1080} layers={["cliffs", "flowers"]} pan={t * 0.8} waveT={wave} />
        <ParentScale.Provider value={1}>
          {[
            [420, 700, 0.75, 0.1],
            [880, 730, 0.95, 0.5],
            [1380, 690, 0.7, 0.8],
            [1700, 760, 0.9, 0.3],
          ].map(([x, y, s, ph], i) => (
            <MoonBison key={i} x={x + t * 1.2} y={y} scale={s} graze={i % 2 ? 0.8 : 0.2} phase={(ph + t / 40) % 1} facing={i === 2 ? "left" : "right"} />
          ))}
        </ParentScale.Provider>
      </Stage>
    );
  }
  const t = f - uni;
  return (
    <Stage cam={cutCam(f, uni, 960, 560, 1.0, 40)}>
      <MoonLandscape width={1920} height={1080} layers={["cliffs", "flowers"]} pan={200 + t * 0.8} waveT={wave} />
      <MoonUnicorn x={960} y={880} scale={2.2} graze={lerpF(t, [10, 34], [0.7, 0])} phase={(t / 30) % 1} />
    </Stage>
  );
};

/** C.4 "And people. People with wings." The man-bat silhouette against the Moon, wings unfolding on "wings". Hold. */
export const C4Wings: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const people = wordAt("C.4", "People");
  const wings = wordAt("C.4", "wings");
  const wing = lerpF(f, [people + 4, wings + 18], [0, 1], Easing.inOut(Easing.cubic));
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.0 }],
      [113, { x: 960, y: 520, scale: 1.12 }],
    ],
    f,
    Easing.inOut(Easing.sin),
  );
  const rise = lerpF(f, [0, people], [40, 0], Easing.out(Easing.cubic));
  return (
    <Stage cam={cam} bg={ink.navy} overlay={<Vignette strength={0.6} />}>
      <NightSky w={1920} h={1080} f={f} />
      <Moon x={960} y={540} r={430} glow={0.7} />
      <ManBat x={960} y={900 + rise} scale={1.75} pose="wings" wing={wing} phase={(f / 50) % 1} silhouette />
    </Stage>
  );
};

/** C.5 "Thousands of New Yorkers believed it." A night street of readers with their Suns under the lamps. */
export const C5Crowd: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const cam = camAt(
    [
      [0, { x: 900, y: 560, scale: 1.08 }],
      [80, { x: 1180, y: 540, scale: 1.16 }],
    ],
    f,
    Easing.inOut(Easing.sin),
  );
  const crowd: [number, number, number, "man" | "woman" | "gent", "read" | "point" | "gasp", "navy" | "navy2" | "brick" | "khaki" | undefined, "left" | "right"][] = [
    [280, 1010, 1.25, "gent", "read", undefined, "right"],
    [520, 1040, 1.4, "woman", "gasp", "brick", "right"],
    [760, 1000, 1.2, "man", "point", undefined, "right"],
    [1010, 1050, 1.45, "gent", "point", "navy2", "right"],
    [1260, 1000, 1.2, "woman", "read", undefined, "right"],
    [1500, 1040, 1.4, "man", "read", "khaki", "right"],
    [1760, 1010, 1.25, "gent", "gasp", "brick", "right"],
    [2000, 1050, 1.4, "man", "point", "navy", "right"],
  ];
  return (
    <Stage cam={cam} world={[2400, 1080]} bg={ink.navy} overlay={<Vignette strength={0.5} />}>
      <NYStreet1835 width={2400} height={1080} night pan={f * 0.6} t={(f / 40) % 1} cart={false} />
      <OilLamp x={640} y={880} scale={1.3} t={(f / 23) % 1} />
      <OilLamp x={1640} y={880} scale={1.3} t={(f / 19 + 0.4) % 1} />
      {crowd.map(([x, y, s, variant, pose, tint, facing], i) => (
        <Reader1835 key={i} x={x + Math.sin(f / 20 + i) * 4} y={y} scale={s} variant={variant} pose={pose} tint={tint} facing={facing} />
      ))}
    </Stage>
  );
};
