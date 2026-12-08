import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Stamp } from "../../../kit/Stamp";
import { ink } from "../../../kit/palette";
import { Gentleman } from "../../../kit/figures/Gentleman";
import { BeatProps, segLocal, sfxLocal } from "../timeline";
import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Chandelier, HotelWall, Table } from "./parts/Hotel";
import { Blueprint } from "./parts/Blueprint";
import { GUESTS } from "./parts/Guests";

const DADO = 960;
const FLOOR = 1200;
const TABLE_Y = 1010;
const BP = { cx: 475, cy: 1160, w: 500, h: 250 };

/** Dealers standing round the table, leaning in: [guest index, x, foot y, scale, lean sign]. */
const SIDES: [number, number, number, number, number][] = [
  [1, 250, 1250, 1.1, 1],
  [3, 700, 1250, 1.1, -1],
  [0, 100, 1335, 1.22, 1],
  [4, 850, 1335, 1.22, -1],
];

/**
 * Beat 5: Lustig at the head of the table whispers the pitch, then puts a finger to his lips.
 * A tower blueprint unrolls across the table and "7,000 TONS" stamps onto it; the dealers
 * lean in and their eyes turn to coins.
 */
export const Beat05Pitch: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stampAt = sfxLocal(5, "stamp", 106); // "Seven thousand tons of iron."
  const toldThem = segLocal(5, 1); // "he told them." -> finger to lips
  const unroll = interpolate(f, [8, 34], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shake = jolt(f, stampAt, 12, 10);
  const pLean = enter(f, 14, 16, 60);
  const pGreed = enter(f, stampAt, 10, 160);
  const lean = pLean * 4 + pGreed * 6;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <HotelWall dado={DADO} floor={FLOOR} winTop={500} towerInWindow={false} />
          <Chandelier x={475} len={248} scale={0.85} deg={Math.sin(f / 24) * 1.2} />
          <Gentleman x={475} y={1170} scale={1.4} variant="lustig" pose={f >= toldThem ? "shush" : "whisper"} expression="smug" />
          {SIDES.slice(0, 2).map(([gi, x, y, sc, s]) => {
            const g = GUESTS[gi];
            return (
              <g key={gi} transform={`rotate(${s * lean} ${x} ${y})`}>
                <Gentleman
                  x={x}
                  y={y}
                  scale={sc}
                  variant={g.variant}
                  tint={g.tint}
                  facing={s > 0 ? "right" : "left"}
                  pose="stand"
                  expression={f >= stampAt + 3 ? "greedy" : g.ex}
                />
              </g>
            );
          })}
          <Table y={TABLE_Y} foot={1345} x0={180} x1={770} depth={290} />
          <Blueprint cx={BP.cx} cy={BP.cy} w={BP.w} h={BP.h} unroll={unroll} />
          {SIDES.slice(2).map(([gi, x, y, sc, s]) => {
            const g = GUESTS[gi];
            return (
              <g key={gi} transform={`rotate(${s * lean * 1.3} ${x} ${y})`}>
                <Gentleman x={x} y={y} scale={sc} variant={g.variant} tint={g.tint} facing={s > 0 ? "right" : "left"} pose="stand" expression={f >= stampAt + 3 ? "greedy" : g.ex} />
              </g>
            );
          })}
        </Layer>
      </PushIn>
      {/* right of the drawn tower, so it is not struck through */}
      <Stamp text="7,000 TONS" color={ink.mustard} x={BP.cx + 92} y={BP.cy - 20} rotateDeg={-8} enterFrame={stampAt} fontSize={56} />
    </Paper>
  );
};
