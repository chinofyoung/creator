import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Berthier } from "../../../kit/figures/Berthier";
import { RabbitCrate } from "../../../kit/figures/HuntProps";
import { BeatProps, ramp, segLocal, sfxLocal } from "../timeline";
import { enter, Layer, PushIn, SkyDefs, SkyBands } from "../../ep01/scenes/parts/Backdrop";
import { Hills, Plain } from "../../ep05/scenes/parts/Italy";
import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
import { NameTag, Treeline, Tufts } from "./parts/Meadow";

const HORIZON = 760;
const GROUND = 1300;
const B_X = 230;
const B_S = 2.0;
const CS = 0.72; // front crate scale (~144 x 122 px)
const ROW = 122;

/** The front stack, bottom row first: [x, ground y, drop-in frame offset]. */
const FRONT: [number, number, number][] = [
  [590, GROUND, 0],
  [738, GROUND, 4],
  [886, GROUND, 8],
  [664, GROUND - ROW, 12],
  [812, GROUND - ROW, 16],
  [738, GROUND - 2 * ROW, 20],
];

/** Far stacks receding to the horizon: rows of [y, scale, count, x0, step]. */
const FAR: [number, number, number, number, number][] = [
  [HORIZON + 30, 0.17, 15, 420, 38],
  [HORIZON + 70, 0.22, 12, 400, 50],
  [HORIZON + 125, 0.29, 9, 390, 66],
  [HORIZON + 195, 0.37, 7, 380, 84],
];

/**
 * Beat 3: Berthier, plumed hat and clipboard, ticks down his list beside a pyramid of rabbit
 * crates, ears poking out of every lid. His name tag pops on "Berthier". On "Some say three
 * thousand rabbits..." row after row of far crates drops in to the horizon and "~3,000?" stamps.
 */
export const Beat03Berthier: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stampAt = sfxLocal(3, "stamp", 108);
  const name = segLocal(3, 1); // "Berthier,"
  const some = segLocal(3, 3); // "Some say three thousand rabbits..."
  const inT = enter(f, 0, 14, 120);
  const ticks = Math.min(5, Math.floor(ramp(f, 10, durationInFrames - 20) * 6));
  const frontDrop = (at: number) => {
    const p = enter(f, 4 + at, 11, 200);
    return { y: interpolate(p, [0, 1], [-900, 0]), show: f >= 4 + at };
  };
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[600, 1150]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
          <SkyBands y0={HORIZON - 420} y1={HORIZON} opacity={0.35} />
          <rect x={0} y={HORIZON - 280} width={1080} height={280} fill="url(#ht-mustard)" opacity={0.3} />
          <Hills y={HORIZON} seed={31} amp={30} />
          <Treeline y={HORIZON + 2} seed={15} size={36} x0={-60} x1={380} />
          <Plain y={HORIZON} seed={27} />
          <Tufts y0={HORIZON + 30} y1={1700} n={34} seed={13} />
          {/* far crates: row after row drops in on "Some say three thousand" */}
          {FAR.map(([y, s, n, x0, step], row) =>
            Array.from({ length: n }, (_, i) => {
              const at = some + row * 6 + i * 2;
              if (f < at) return null;
              const p = enter(f, at, 11, 220);
              return <RabbitCrate key={`${row}-${i}`} x={x0 + i * step + (row % 2) * step * 0.5} y={y - (1 - p) * 300} scale={s} />;
            }),
          )}
          {FRONT.map(([x, y, at], i) => {
            const d = frontDrop(at);
            return d.show ? <RabbitCrate key={i} x={x} y={y + d.y} scale={CS} /> : null;
          })}
          <g transform={`translate(${interpolate(inT, [0, 1], [-420, 0])},0)`}>
            <Berthier x={B_X} y={GROUND} scale={B_S} facing="right" pose="tick" phase={(f / 16) % 1} ticks={ticks} />
          </g>
          <NameTag f={f} at={name} x={300} y={560} title="BERTHIER" sub="CHIEF OF STAFF" rotateDeg={-3} />
        </Layer>
      </PushIn>
      <Layer>
        <InkedStamp f={f} at={stampAt} text="~3,000?" x={640} y={330} color={ink.brick} size={110} rotateDeg={6} plate />
      </Layer>
    </Paper>
  );
};
