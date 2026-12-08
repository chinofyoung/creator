import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { ItalianSoldier } from "../../../kit/figures/ItalianSoldier";
import { TwoTowers } from "../../../kit/figures/ItalianCities";
import { BeatProps, segLocal } from "../timeline";
import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { DaySky } from "../../ep03/scenes/parts/Town";
import { DustHaze, Hills, Plain, SpearForest } from "./parts/Italy";
import { InkedStamp } from "./parts/Rivals";

const HORIZON = 780;
/** Marching rows, far to near: [ground y, scale, spacing factor, phase seed]. */
const ROWS: [number, number, number][] = [
  [840, 0.2, 0.5],
  [905, 0.24, 0],
  [960, 0.29, 0.3],
  [1030, 0.35, 0.6],
  [1115, 0.42, 0.15],
  [1215, 0.5, 0.45],
  [1335, 0.6, 0.8],
];
/** px per frame at scale 1 (rows nearer the camera slide faster: parallax). */
const SPEED = 4.2;

/** Deterministic per-soldier variety. */
const hash = (a: number, b: number) => {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * Beat 5: Bologna's army marches left to right across the plain in row after row, the far rows
 * shrinking into a forest of spears and brick-cross banners that runs to the horizon and past both
 * edges of the frame — no end in sight. The Two Towers stand far off where they came from.
 * "~30,000?" stamps in on "Some say thirty thousand men."
 */
export const Beat05Army: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const tagAt = segLocal(5, 1) + 4; // "Some say thirty thousand men."
  const bob = Math.abs(Math.sin(f / 4)) * 2.5; // the ground thumps under the march
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={[0, bob]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <DaySky horizon={HORIZON + 10} />
          <TwoTowers x={150} y={HORIZON + 4} scale={0.36} />
          <DustHaze y={HORIZON} f={f} />
          <Hills y={HORIZON} seed={21} amp={30} />
          <Plain y={HORIZON} seed={14} />
          {/* the far host, too far to count: three bands of spear forest */}
          <SpearForest y={HORIZON + 8} rows={2} scroll={f * SPEED * 0.1} seed={2} />
          <SpearForest y={HORIZON + 30} rows={2} scroll={f * SPEED * 0.14} seed={5} />
          <SpearForest y={HORIZON + 52} rows={2} scroll={f * SPEED * 0.18} seed={8} />
          {ROWS.map(([gy, s, ph], r) => {
            const gap = 175 * s;
            const off = (f * SPEED * s + ph * gap) % gap;
            const n = Math.ceil((1080 + 2 * gap) / gap) + 1;
            return (
              <g key={r}>
                {Array.from({ length: n }).map((_, i) => {
                  const x = -gap * 1.5 + i * gap + off;
                  const h = hash(r, i);
                  const k = i % 4 === 1;
                  return (
                    <ItalianSoldier
                      key={i}
                      x={x}
                      y={gy + (h - 0.5) * 8 * s}
                      scale={s * (0.96 + h * 0.08)}
                      city="bologna"
                      pose="march"
                      phase={(f / 24 + h) % 1}
                      expression="proud"
                      banner={k}
                      variant={(Math.floor(h * 3) % 3) as 0 | 1 | 2}
                    />
                  );
                })}
              </g>
            );
          })}
        </Layer>
      </PushIn>
      <Layer>
        <InkedStamp f={f} at={tagAt} text="~30,000?" x={475} y={330} color={ink.brick} size={110} rotateDeg={-4} plate />
      </Layer>
    </Paper>
  );
};
