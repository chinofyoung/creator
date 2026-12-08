import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { VatRow } from "../../../kit/figures/Brewery";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { jolt, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { ClockFace, Flash } from "../../ep04/scenes/parts/Boston";
import { VatHouse } from "./parts/London";

const FLOOR = 1330;
const ROW_X = 540;
const ROW_S = 0.82;
const GAP = 330 * ROW_S;
/** Vat 0 (the one that lost its hoop), as the camera's opening focus. */
const FOCUS: [number, number] = [ROW_X - GAP, FLOOR - 230 * ROW_S];
const HOME: [number, number] = [475, 1110];

/** Burst curve for one vat: staves bow over [bowAt, popAt] (0 → 0.42), then it explodes (→ 1) over `fly` frames. */
const burstAt = (f: number, bowAt: number, popAt: number, fly: number) =>
  0.42 * smooth(ramp(f, bowAt, popAt)) + 0.58 * ramp(f, popAt, popAt + fly);

/**
 * Beat 4: "About an hour later," a clock's minute hand sweeps round once. The camera is close on the
 * hoopless vat; its staves bow and spurt, and on "it burst" it explodes with a white flash. The
 * camera pulls back and, on "And it smashed open the vats beside it", the neighbours go one after
 * the other in a chain. Dramatic, never comic; no people in frame.
 */
export const Beat04Burst: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const pop0 = sfxLocal(4, "burst", 56);
  const chain = segLocal(4, 2); // "And it smashed open the vats beside it."
  const pop1 = chain + 5;
  const pop2 = chain + 19;
  const bursts = [burstAt(f, 16, pop0, 70), burstAt(f, chain - 3, pop1, 60), burstAt(f, pop1 + 4, pop2, 60)];
  const hoops = [1, 0, 0];
  // camera: close on vat 0, then pulls back to the whole row before the chain starts
  const pull = smooth(ramp(f, pop0 + 6, chain - 2));
  const z = interpolate(pull, [0, 1], [1.5, 1.08]) + 0.06 * ramp(f, chain, durationInFrames);
  const cx = interpolate(pull, [0, 1], [FOCUS[0], HOME[0]]);
  const cy = interpolate(pull, [0, 1], [FOCUS[1], HOME[1]]);
  const tremble = f > 16 && f < pop0 ? [Math.sin(f * 2.3) * 2.5 * ramp(f, 16, pop0), Math.cos(f * 3.1) * 2 * ramp(f, 16, pop0)] : [0, 0];
  const shake = [jolt(f, pop0, 22, 16), jolt(f, pop1, 14, 12), jolt(f, pop2, 14, 12)].reduce((a, b) => [a[0] + b[0], a[1] + b[1]]);
  const flashAt = (at: number, peak: number) =>
    interpolate(f, [at - 1, at + 1, at + 12], [0, peak, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flash = Math.max(flashAt(pop0, 0.95), flashAt(pop1, 0.45), flashAt(pop2, 0.45));
  // the clock: an hour passes (2 → 3 o'clock), then it is gone under the flash
  const hour = smooth(ramp(f, 2, 36));
  const clockOp = 1 - ramp(f, pop0 - 4, pop0);
  return (
    <Paper>
      <AbsoluteFill
        style={{
          transform: `translate(${shake[0] + tremble[0]}px, ${shake[1] + tremble[1]}px) translate(${HOME[0]}px, ${HOME[1]}px) scale(${z}) translate(${-cx}px, ${-cy}px)`,
          transformOrigin: "0 0",
        }}
      >
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <VatHouse floor={FLOOR} />
          <VatRow x={ROW_X} y={FLOOR} scale={ROW_S} count={3} bursts={bursts} hoopSlips={hoops} />
        </Layer>
      </AbsoluteFill>
      {clockOp > 0 && (
        <Layer>
          <g opacity={clockOp}>
            <ClockFace x={800} y={330} r={90} h={2} m={hour * 60} />
          </g>
        </Layer>
      )}
      <Flash opacity={flash} />
    </Paper>
  );
};
