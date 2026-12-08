import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Napoleon } from "../../../kit/figures/Napoleon";
import { Rabbit } from "../../../kit/figures/Rabbit";
import { TreatyScroll } from "../../../kit/figures/HuntProps";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, Layer, PushIn, SkyDefs, SkyBands, Sun } from "../../ep01/scenes/parts/Backdrop";
import { Hills, Plain, Swoosh } from "../../ep05/scenes/parts/Italy";
import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
import { CampTable, Treeline, Tufts } from "./parts/Meadow";

const HORIZON = 800;
const GROUND = 1300;
const NAP_X = 560;
const NAP_S = 1.9;
const TABLE_X = 250;
const TABLE_Y = 1090;
const RABBIT: [number, number] = [880, 930];

/**
 * Beat 2: "1807 · FRANCE". At a campaign table in a summer meadow, Napoleon signs the Treaty of
 * Tilsit with a looping flourish, then on "and wanted to celebrate with a rabbit hunt" turns and
 * points across the meadow, where a rabbit pops up out of the grass.
 */
export const Beat02Treaty: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stampAt = sfxLocal(2, "stamp", 12);
  const celebrate = segLocal(2, 1); // "and wanted to celebrate with a rabbit hunt."
  const inT = enter(f, 0, 14, 120);
  const signed = smooth(ramp(f, 14, 56));
  const pointing = f >= celebrate + 2;
  const popAt = celebrate + 20;
  const pop = enter(f, popAt, 10, 220);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[520, 1100]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
          <SkyBands y0={HORIZON - 420} y1={HORIZON} opacity={0.35} />
          <Sun cx={800} cy={560} r={110} />
          <rect x={0} y={HORIZON - 300} width={1080} height={300} fill="url(#ht-mustard)" opacity={0.3} />
          <Hills y={HORIZON} seed={12} amp={34} fill={ink.khaki} />
          <Treeline y={HORIZON + 4} seed={7} size={44} />
          <Plain y={HORIZON} seed={21} />
          <Tufts y0={HORIZON + 20} y1={1700} n={40} seed={9} />
          {/* the rabbit in the meadow he points at */}
          {f >= popAt && (
            <g transform={`translate(0,${(1 - pop) * 50})`}>
              <Rabbit x={RABBIT[0]} y={RABBIT[1]} scale={0.8} facing="left" pose="sit" phase={(f - popAt) / 26} tint="khaki" />
            </g>
          )}
          {/* the tuft it pops out of */}
          <path d={`M${RABBIT[0] - 70},${RABBIT[1] + 8} Q${RABBIT[0] - 40},${RABBIT[1] - 34} ${RABBIT[0] - 6},${RABBIT[1] + 2} Q${RABBIT[0] + 30},${RABBIT[1] - 40} ${RABBIT[0] + 66},${RABBIT[1] + 8}Z`} fill={ink.khaki} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
          <g transform={`translate(${interpolate(inT, [0, 1], [-560, 0])},0)`}>
            <CampTable x={TABLE_X} y={TABLE_Y} w={320} h={210} />
            <TreatyScroll x={TABLE_X} y={TABLE_Y - 34} scale={1.12} signed={signed} />
            <Napoleon
              x={NAP_X}
              y={GROUND}
              scale={NAP_S}
              facing={pointing ? "right" : "left"}
              pose={pointing ? "point" : "sign"}
              expression={pointing ? "proud" : "smug"}
            />
            {pointing && (
              <Swoosh x={NAP_X + 250} y={GROUND - 470} dir={1} n={3} len={50} opacity={ramp(f, celebrate + 2, celebrate + 8) * (1 - ramp(f, celebrate + 24, celebrate + 34))} />
            )}
          </g>
        </Layer>
      </PushIn>
      <Layer>
        <InkedStamp f={f} at={stampAt} text="1807 · FRANCE" x={475} y={300} color={ink.brick} size={64} rotateDeg={-3} plate />
      </Layer>
    </Paper>
  );
};
