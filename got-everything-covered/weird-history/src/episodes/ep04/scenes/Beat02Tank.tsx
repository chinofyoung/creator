import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Stamp } from "../../../kit/Stamp";
import { ink } from "../../../kit/palette";
import { ElevatedRailway, Tenements } from "../../../kit/figures/Boston1919";
import { MolassesTank } from "../../../kit/figures/MolassesTank";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles } from "../../ep03/scenes/parts/Town";
import { FarSkyline, Gauge, Harbor, WinterSky } from "./parts/Boston";

const HORIZON = 1120;
const STREET = 1300;
const TANK_X = 330;
const TANK_S = 1.45;
const EL_X = 760;
const EL_S = 0.72;
/** Feed pipe from the tank's right flank up to the gauge. */
const PIPE = `M${TANK_X + 300},760 L750,760 L750,660`;

/**
 * Beat 2: "JAN 15, 1919 · NORTH END" stamps in. A huge riveted steel tank towers over the
 * harbor-side street, the elevated railway running past its foot with a stopped car on it.
 * On "A giant steel tank…" the gauge pops up beside the tank and rolls up to 2,300,000 GAL.
 */
export const Beat02Tank: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stampAt = sfxLocal(2, "stamp", 12);
  const tankAt = segLocal(2, 2); // "A giant steel tank held over two million gallons of it."
  const gaugeIn = enter(f, tankAt + 6, 11, 150);
  const fill = smooth(ramp(f, tankAt + 14, tankAt + 76)); // rolls up through 'held over two million gallons'
  const gy = interpolate(gaugeIn, [0, 1], [60, 0]);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[TANK_X, 760]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <WinterSky horizon={HORIZON} />
          <FarSkyline y={HORIZON} steepleX={560} />
          <Harbor y0={HORIZON} y1={STREET - 40} />
          <Tenements x={1000} y={STREET - 30} scale={0.5} variant={1} />
          <Cobbles y={STREET - 40} seed={21} />
          <ElevatedRailway x={EL_X} y={STREET - 10} scale={EL_S} span={1100} train trainX={110} />
          <MolassesTank x={TANK_X} y={STREET + 30} scale={TANK_S} />
        </Layer>
      </PushIn>
      <Layer>
        {gaugeIn > 0.01 && (
          <g opacity={Math.min(1, gaugeIn * 1.5)} transform={`translate(0,${gy})`}>
            {/* feed pipe from the tank wall to the gauge */}
            <path d={PIPE} stroke={ink.outline} strokeWidth={26} fill="none" strokeLinejoin="round" />
            <path d={PIPE} stroke={ink.navy} strokeWidth={14} fill="none" strokeLinejoin="round" />
            <Gauge x={600} y={380} fill={fill} total={2300000} scale={1} />
          </g>
        )}
      </Layer>
      <Stamp text="JAN 15, 1919 · NORTH END" color={ink.brick} x={475} y={250} rotateDeg={-3} enterFrame={stampAt} fontSize={50} />
    </Paper>
  );
};
