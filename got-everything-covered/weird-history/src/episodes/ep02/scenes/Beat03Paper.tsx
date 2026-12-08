import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Gentleman } from "../../../kit/figures/Gentleman";
import { EiffelTower } from "../../../kit/figures/EiffelTower";
import { BeatProps, segLocal, sfxLocal } from "../timeline";
import { enter, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { ParisSkyline } from "./parts/ParisSkyline";
import { Pavement } from "./parts/Street";
import { Coin } from "./parts/Props";

const STREET = 1170;
const FOOT_Y = 1340;
const TOWER = { x: 745, y: STREET - 20, scale: 0.66 };

/** Coins that pop out around the tower on "cost a fortune": [x, y, r, delay]. */
const COINS: [number, number, number, number][] = [
  [620, 860, 34, 0],
  [880, 760, 30, 5],
  [660, 640, 28, 10],
  [870, 1010, 32, 14],
];

/**
 * Beat 3: Lustig hides behind an open newspaper whose front page reads "TOWER IN NEED OF
 * REPAIRS"; behind him the tower rusts and drips flakes. On "cost a fortune" his eyes turn
 * to coins and gold francs pop out around the tower.
 */
export const Beat03Paper: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const rustle = sfxLocal(3, "paper", 6);
  const fortune = segLocal(3, 1); // "and cost a fortune to repair."
  const pPaper = enter(f, rustle - 4, 11, 200);
  const paperY = interpolate(pPaper, [0, 1], [380, 0]);
  const flutter = f >= rustle && f < rustle + 10 ? Math.sin((f - rustle) * 2.4) * (10 - (f - rustle)) * 0.5 : 0;
  const rust = interpolate(f, [0, fortune], [0.25, 0.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 900]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={TOWER.x} cy={760} rays={26} color={ink.navy2} altColor={ink.navy} rotateDeg={raysDeg(f, -1)} />
          <ParisSkyline y={STREET} seed={23} near={[90, 170]} domeAt={420} />
          <EiffelTower x={TOWER.x} y={TOWER.y} scale={TOWER.scale} rust={rust} flakePhase={(f / 45) % 1} />
          <Pavement y={STREET} seed={3} />
          {COINS.map(([cx, cy, r, d], i) => {
            const at = fortune + 6 + d;
            if (f < at) return null;
            const p = enter(f, at, 9, 220);
            const bob = Math.sin((f - at) * 0.18 + i) * 6;
            return <Coin key={i} x={cx} y={cy + bob + interpolate(p, [0, 1], [60, 0])} r={r * interpolate(p, [0, 1], [0.2, 1])} rotateDeg={(i % 2 ? 1 : -1) * 12} />;
          })}
          <g transform={`translate(${flutter * 0.6},${paperY + flutter * 0.3})`}>
            <Gentleman
              x={300}
              y={FOOT_Y}
              scale={2.1}
              variant="lustig"
              pose="readPaper"
              expression={f >= fortune ? "greedy" : "neutral"}
              headline="TOWER IN NEED OF REPAIRS"
            />
          </g>
        </Layer>
      </PushIn>
    </Paper>
  );
};
