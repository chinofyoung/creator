import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Stamp } from "../../../kit/Stamp";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Soldier } from "../../../kit/figures/Soldier";
import { BeatProps, sfxLocal } from "../timeline";
import { enter, Field, Layer, PushIn, raysDeg, rng, Ridge, SkyDefs, Sun, WheatStalk } from "./parts/Backdrop";

const HORIZON = 900;
const SUN = { x: 700, y: 600, r: 190 };

type Stalk = { x: number; y: number; h: number; phase: number };

/** Rows of wheat in perspective: [y, stalk height, gap]. Rows 0-5 sit behind the farmer. */
const ROW_SPECS: [number, number, number][] = [
  [935, 34, 20],
  [975, 46, 26],
  [1025, 62, 32],
  [1085, 82, 40],
  [1155, 104, 50],
  [1235, 130, 60],
  [1345, 200, 82],
  [1500, 250, 100],
  [1700, 300, 120],
  [1920, 340, 140],
];
const BEHIND = 6;

const ROWS: Stalk[][] = (() => {
  const r = rng(21);
  return ROW_SPECS.map(([y, h, gap]) => {
    const row: Stalk[] = [];
    for (let x = -20 + r() * gap; x < 1100; x += gap * (0.8 + r() * 0.4)) {
      row.push({ x, y: y + (r() - 0.5) * 8, h: h * (0.85 + r() * 0.3), phase: r() * Math.PI * 2 });
    }
    return row;
  });
})();

const WheatRow: React.FC<{ row: Stalk[]; f: number; skipX?: [number, number] }> = ({ row, f, skipX }) => (
  <g>
    {row.map((s, i) =>
      skipX && s.x > skipX[0] && s.x < skipX[1] ? null : (
        <WheatStalk
          key={i}
          x={s.x}
          y={s.y}
          h={s.h}
          sway={Math.sin(f / 14 + s.phase) * s.h * 0.08 + s.h * 0.05}
          w={Math.max(2.5, s.h * 0.025)}
        />
      ),
    )}
  </g>
);

/**
 * Beat 2: the "1932 · WESTERN AUSTRALIA" tag stamps in; a proud veteran farmer in a
 * slouch hat stands by golden wheat rows under a big sun.
 */
export const Beat02Farmland: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stampAt = sfxLocal(2, "stamp", 12);
  const pSun = enter(f, 0, 14, 80);
  const pFarmer = enter(f, 6, 12, 120);
  const farmerX = interpolate(pFarmer, [0, 1], [-300, 290]);
  // The farmer stands between the last row behind him and the first row in front.
  const FOOT_Y = 1295;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
          <g opacity={0.55}>
            <Sunburst cx={SUN.x} cy={SUN.y} rays={30} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
          </g>
          <rect x={0} y={0} width={1080} height={HORIZON} fill="url(#ht-mustard)" opacity={0.35} />
          <Sun cx={SUN.x} cy={interpolate(pSun, [0, 1], [SUN.y + 120, SUN.y])} r={SUN.r} />
          <Ridge y={HORIZON} seed={11} amp={36} />
          <Field horizon={HORIZON + 14} stalks={60} />
          {ROWS.slice(0, BEHIND).map((row, i) => (
            <WheatRow key={i} row={row} f={f} />
          ))}
          <Soldier x={farmerX} y={FOOT_Y} scale={1.85} facing="right" pose="stand" expression="proud" hat="slouch" />
          {ROWS.slice(BEHIND).map((row, i) => (
            <WheatRow key={i} row={row} f={f} />
          ))}
        </Layer>
      </PushIn>
      <Stamp text="1932 · WESTERN AUSTRALIA" color={ink.brick} x={475} y={250} rotateDeg={-4} enterFrame={stampAt} fontSize={46} />
    </Paper>
  );
};
