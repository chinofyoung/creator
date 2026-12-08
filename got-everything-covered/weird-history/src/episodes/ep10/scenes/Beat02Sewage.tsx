import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Debris, OUTFLOW_DROP, SewerOutflow, Thames } from "../../../kit/figures/StinkProps";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
import { DrainPipe, Embankment, PaperSky, Terrace } from "./parts/London";

const STREET = 700;
const WALL_TOP = 900;
const MOUTH_Y = 1010;
const RIVER = MOUTH_Y + OUTFLOW_DROP; // 1210
const MOUTHS = [250, 700] as const;
const X0 = 40;
const X1 = 900;
const HOUSES = 5;

/**
 * Beat 2: "1858 · LONDON". A cut-away street: a terrace of houses on top, the earth sliced open beneath them, and a
 * brick pipe running down out of every cellar to two outfalls in the Thames embankment. On "the city's sewage had been
 * flowing" the pipes fill and start to trickle; on "straight into the River Thames" (pour sfx) they gush, the river
 * turns from navy to murky khaki, and an old boot and a bottle bob past.
 */
export const Beat02Sewage: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stampAt = sfxLocal(2, "stamp", 12);
  const pourAt = sfxLocal(2, "pour", 87);
  const flowing = segLocal(2, 1); // "the city's sewage had been flowing…"
  const fill = smooth(ramp(f, flowing, pourAt - 4));
  const flow = f < pourAt - 2 ? 0.3 * smooth(ramp(f, flowing + 20, flowing + 34)) : 0.3 + 0.7 * smooth(ramp(f, pourAt - 2, pourAt + 6));
  const murk = 0.3 + 0.7 * smooth(ramp(f, pourAt - 6, pourAt + 30));
  const shake = jolt(f, pourAt, 10, 8);
  const ph = f / 30;
  const wd = (X1 - X0) / HOUSES;
  const pipes = Array.from({ length: HOUSES }, (_, i) => {
    const hx = X0 + wd * (i + 0.5);
    const mx = i < 3 ? MOUTHS[0] + (i - 1) * 26 : MOUTHS[1] + (i - 3.5) * 40;
    const elbow = STREET + 70 + (i % 2) * 40;
    return [
      [hx, STREET - 10],
      [hx, elbow],
      [mx, elbow + 80],
      [mx, MOUTH_Y - 70],
    ] as [number, number][];
  });
  // the junk drifts in from the right on the current once the river turns
  const drift = (start: number, speed: number) => interpolate(f, [start, durationInFrames], [1180, 1180 - speed * (durationInFrames - start)], { extrapolateLeft: "clamp" });
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <PaperSky y1={STREET} />
          {/* the earth, cut open */}
          <rect x={-20} y={STREET} width={1120} height={WALL_TOP - STREET} fill={ink.khaki} />
          <rect x={-20} y={STREET} width={1120} height={WALL_TOP - STREET} fill="url(#ht-navy)" opacity={0.35} />
          <Embankment x0={-20} x1={1100} top={WALL_TOP} bottom={RIVER + 20} />
          {pipes.map((p, i) => (
            <DrainPipe key={i} points={p} fill={fill} phase={ph + i * 0.2} />
          ))}
          {MOUTHS.map((mx, i) => (
            <SewerOutflow key={mx} x={mx} y={MOUTH_Y} scale={1} flow={flow} phase={ph + i * 0.4} />
          ))}
          <Terrace x0={X0} x1={X1} y={STREET} />
          <Thames x={540} y={RIVER} width={1240} height={1920 - RIVER} murk={murk} phase={ph} />
          {f > pourAt - 66 && <Debris x={drift(pourAt - 66, 5.5)} y={RIVER + 6} kind="boot" scale={1.15} bob={(f / 40) % 1} />}
          {f > pourAt - 14 && <Debris x={drift(pourAt - 14, 6.5) + 40} y={RIVER + 6} kind="bottle" scale={1.1} bob={(f / 34 + 0.4) % 1} />}
        </Layer>
      </PushIn>
      <Layer>
        <InkedStamp f={f} at={stampAt} text="1858 · LONDON" x={450} y={290} color={ink.brick} size={56} rotateDeg={-3} plate />
      </Layer>
    </Paper>
  );
};
