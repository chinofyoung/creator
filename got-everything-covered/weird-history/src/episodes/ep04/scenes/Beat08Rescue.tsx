import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Tenements } from "../../../kit/figures/Boston1919";
import { MolassesPool } from "../../../kit/figures/MolassesWave";
import { MolassesDefs, MolassesPlate } from "../../../kit/figures/molasses";
import { Rescuer, RESCUER_KNEE_Y, RescuerProps } from "../../../kit/figures/Rescuer";
import { BeatProps, ramp, segLocal, smooth } from "../timeline";
import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { FarSkyline } from "./parts/Boston";
import { DayCounter, DuskSky, FrostEdges, Thermometer } from "./parts/Winter";

const HORIZON = 1150;
const STREET = 1240;
/** Depth of the pool band drawn in front of each wader, from his knees down past his boots. */
const BAND = 260;

type Wader = Pick<RescuerProps, "variant" | "pose" | "facing"> & { x: number; y: number; s: number; drift: number; ph: number; deep?: number };

/**
 * Back to front. Each wades knee-deep: the pool in front of them reaches their knees. `deep`
 * raises the surface a little more (local units) for the rope-hauler, whose braced front boot
 * sits higher than a wading step.
 */
const WADERS: Wader[] = [
  { x: 810, y: 1300, s: 0.92, variant: "sailor", pose: "wade", facing: "left", drift: -0.35, ph: 0.3 },
  { x: 240, y: 1372, s: 1.2, variant: "firefighter", pose: "wade", facing: "right", drift: 0.45, ph: 0 },
  { x: 600, y: 1475, s: 1.5, variant: "sailor", pose: "pullRope", facing: "right", drift: 0, ph: 0.55, deep: 24 },
];
/** Lantern position relative to a wading firefighter's feet, local units (from the cast sheet). */
const LANTERN: [number, number] = [104, -96];

/**
 * Beat 8: "In the winter cold, the molasses turned thick as glue. Rescue took days."
 * Dusk on the flooded street. Frost creeps in from the frame edges and a thermometer's column
 * sinks to just above freezing. Firefighters and sailors in boots wade knee-deep through the
 * molasses with a lantern and a rope, slowly (it is thick as glue). On "Rescue took days." a day
 * counter ticks 1 → 4. Respectful and plain: no gags.
 */
export const Beat08Rescue: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const cold = smooth(ramp(f, 0, segLocal(8, 1) + 10));
  const temp = interpolate(cold, [0, 1], [46, 33]);
  const days = segLocal(8, 2); // "Rescue took days."
  const tick = (at: number) => smooth(ramp(f, at, at + 8));
  const day = 1 + tick(days + 2) + tick(days + 16) + tick(days + 30);
  const counterIn = smooth(ramp(f, 14, 30));
  const slow = f / 64; // thick as glue: everything moves slowly
  return (
    <Paper>
      <PushIn frame={f} duration={d} origin={[475, 1200]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <DuskSky horizon={HORIZON} />
          <FarSkyline y={HORIZON - 30} steepleX={420} color={ink.navy} />
          <Tenements x={-120} y={STREET} scale={1.15} variant={0} />
          <Tenements x={560} y={STREET} scale={1.2} variant={1} />
          <Tenements x={1200} y={STREET} scale={1.1} variant={2} />
          {/* dusk over the buildings */}
          <rect x={0} y={0} width={1080} height={STREET} fill={ink.navy} opacity={0.42} />
          {/* the molasses-drowned street, back edge at the kerb */}
          <MolassesDefs id="ep04-b8" screen={1} />
          <MolassesPlate d={`M-60,${STREET + 100} L1140,${STREET + 100} L1140,1940 L-60,1940 Z`} id="ep04-b8" w={0} off={0} stroke={false} />
          <MolassesPool x={540} y={STREET + 120} width={1200} level={136} phase={slow / 8} />
          {WADERS.map((w, i) => {
            const x = w.x + w.drift * f;
            const surface = w.y + (RESCUER_KNEE_Y - (w.deep ?? 0)) * w.s - 4;
            return (
              <g key={i}>
                {w.variant === "firefighter" && (
                  <circle cx={x + LANTERN[0] * w.s} cy={w.y + LANTERN[1] * w.s} r={90 * w.s} fill={ink.mustard} opacity={0.22 + 0.04 * Math.sin(f / 5)} />
                )}
                <Rescuer x={x} y={w.y} scale={w.s} variant={w.variant} pose={w.pose} facing={w.facing} phase={(slow + w.ph) % 1} ropeLength={420} />
                <MolassesPool x={540} y={surface + BAND} width={1200} level={BAND} phase={slow / 6 + i * 0.3} />
              </g>
            );
          })}
        </Layer>
      </PushIn>
      <Layer>
        <FrostEdges grow={cold} />
        <Thermometer x={90} y={230} temp={temp} />
        <DayCounter x={700} y={240} day={day} opacity={counterIn} />
      </Layer>
    </Paper>
  );
};
