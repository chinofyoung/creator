import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Vat, VAT_HEIGHT } from "../../../kit/figures/Brewery";
import { Londoner, LondonerPose } from "../../../kit/figures/Londoner";
import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { ImpactTicks } from "../../ep03/scenes/parts/Props";
import { StrainTicks, VatHouse } from "./parts/London";

const FLOOR = 1300;
const VAT_X = 400;
const VAT_S = 1.9;
const WORKER_X = 830;
const WORKER_S = 1.05;
/** The top hoop, screen y at rest and after it has slid (Vat: hoop at 0.92 of the staves, slides ~75 units). */
const HOOP_Y0 = FLOOR - (0.92 * 440 + 18) * VAT_S;
const HOOP_Y1 = HOOP_Y0 + 75 * VAT_S;

/**
 * Beat 3: close on one vat. It creaks under the load (strain ticks, a faint tremble), then on
 * "an iron hoop slipped" the top hoop slides down the staves with a clank. The worker beside it
 * glances up, shrugs, and makes a note in his pocket book.
 */
export const Beat03Hoop: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const creak = sfxLocal(3, "creak", 9);
  const hoopAt = sfxLocal(3, "hoop", 60);
  const slip = smooth(ramp(f, hoopAt - 2, hoopAt + 12));
  const clank = hoopAt + 12;
  const creaking = f >= creak && f < creak + 60;
  const tremble = creaking ? Math.sin(f * 2.1) * 1.6 : 0;
  const shake = jolt(f, clank, 8, 10);
  const pose: LondonerPose = f < clank + 6 ? "stand" : f < clank + 30 ? "shrug" : "note";
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[VAT_X, HOOP_Y0]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <VatHouse floor={FLOOR} />
          {/* neighbouring vats, cropped at the frame edges */}
          <Vat x={-230} y={FLOOR} scale={VAT_S} />
          <Vat x={1230} y={FLOOR} scale={VAT_S} />
          <g transform={`translate(${tremble},0)`}>
            <Vat x={VAT_X} y={FLOOR} scale={VAT_S} hoopSlip={slip} />
          </g>
          {creaking && <StrainTicks x={VAT_X} y={FLOOR - VAT_HEIGHT * VAT_S * 0.55} f={f} r={300} opacity={1 - ramp(f, creak + 44, creak + 60)} />}
          <ImpactTicks x={VAT_X + 250} y={HOOP_Y1 + 10} f={f - clank} r={90} />
          <Londoner x={WORKER_X} y={FLOOR + 30} scale={WORKER_S} variant="worker" pose={pose} facing="left" />
        </Layer>
      </PushIn>
    </Paper>
  );
};
