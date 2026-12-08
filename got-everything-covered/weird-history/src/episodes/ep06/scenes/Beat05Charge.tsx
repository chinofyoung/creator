import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Napoleon } from "../../../kit/figures/Napoleon";
import { RabbitCrate } from "../../../kit/figures/HuntProps";
import { BeatProps, segLocal } from "../timeline";
import { jolt, Layer, PushIn, SkyDefs, SkyBands } from "../../ep01/scenes/parts/Backdrop";
import { Hills, Plain } from "../../ep05/scenes/parts/Italy";
import { ChargeSpec, chargeRabbits, RabbitList } from "./parts/Charge";
import { Treeline, Tufts } from "./parts/Meadow";

const HORIZON = 560;
const CRATE_Y = 730;
const CRATE_S = 0.5;
const CRATES = [470, 585, 700, 815, 930];
const DOORS: [number, number][] = CRATES.map((x) => [x, CRATE_Y + 6]);
const NAP: [number, number, number] = [240, 1300, 1.5];

const PERSPECTIVE = { yFar: CRATE_Y, yNear: 1380, sFar: 0.26, sNear: 1.05 };

/**
 * Beat 5: the rabbits come out of the crates... and sit there, ears twitching ("didn't run away").
 * Then on "They ran straight at Napoleon." the whole crowd turns and charges at him and at the
 * camera, a growing tide (loiterers plus a fresh stream still pouring from the crates). Napoleon,
 * hand in coat in the foreground, keeps the pose but his face drops to shock. No rabbit is touched.
 */
export const Beat05Charge: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const charge = segLocal(5, 1); // "They ran straight at Napoleon."
  const loiterers: ChargeSpec = {
    doors: DOORS,
    count: 70,
    seed: 51,
    emerge: [0, 44],
    loiter: [400, 1010, CRATE_Y + 20, CRATE_Y + 190],
    charge: [charge - 4, charge + 18],
    target: [-160, 640, 1320, 1900],
    dur: [34, 50],
    ...PERSPECTIVE,
  };
  const stream: ChargeSpec = {
    doors: DOORS,
    count: 110,
    seed: 52,
    emerge: [charge - 2, durationInFrames + 30],
    charge: [charge - 2, durationInFrames],
    target: [-200, 720, 1320, 1950],
    dur: [36, 54],
    ...PERSPECTIVE,
  };
  const rabbits = [...chargeRabbits(loiterers, f), ...chargeRabbits(stream, f)].sort((a, b) => a.y - b.y);
  const behind = rabbits.filter((r) => r.y <= NAP[1]);
  const front = rabbits.filter((r) => r.y > NAP[1]);
  const shocked = f >= charge + 8;
  const shake = jolt(f, charge + 8, 8, 10);
  const tremble = shocked ? Math.sin(f * 2.4) * 2 : 0;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[420, 1250]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
          <SkyBands y0={HORIZON - 420} y1={HORIZON} opacity={0.35} />
          <rect x={0} y={HORIZON - 280} width={1080} height={280} fill="url(#ht-mustard)" opacity={0.3} />
          <Hills y={HORIZON} seed={41} amp={36} />
          <Treeline y={HORIZON + 2} seed={23} size={34} />
          <Plain y={HORIZON} seed={33} />
          <Tufts y0={HORIZON + 30} y1={1700} n={36} seed={17} />
          {CRATES.map((x, i) => (
            <RabbitCrate key={i} x={x} y={CRATE_Y} scale={CRATE_S} open={1} rabbits={false} />
          ))}
          <RabbitList items={behind} />
          <Napoleon
            x={NAP[0] + tremble}
            y={NAP[1]}
            scale={NAP[2]}
            facing="right"
            pose="handInCoat"
            expression={shocked ? "shocked" : "proud"}
          />
          <RabbitList items={front} />
        </Layer>
      </PushIn>
    </Paper>
  );
};
