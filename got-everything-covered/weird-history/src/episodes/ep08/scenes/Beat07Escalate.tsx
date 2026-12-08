import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Cannon, Tent } from "../../../kit/figures/PigWarProps";
import { Soldier1859 } from "../../../kit/figures/Soldier1859";
import { Warship } from "../../../kit/figures/Warship";
import { BeatProps, segLocal } from "../timeline";
import { enter, Layer, PushIn, SkyBands, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { ImpactTicks } from "../../ep03/scenes/parts/Props";
import { Treeline } from "../../ep06/scenes/parts/Meadow";
import { Ground, Sea, SeaDefs } from "./parts/Island";
import { TallyTag } from "./parts/Escalate";

const HORIZON = 560;
const LAND = 900;

/**
 * The fleet, far to near. The first three are already anchored (carried over from beat 6); ships 4 and 5
 * pop in on "five warships". `d` = frames after the "five warships" cue (null = there from the start).
 */
const SHIPS = [
  { x: 820, y: 640, s: 0.3, d: null },
  { x: 260, y: 660, s: 0.32, d: 6 },
  { x: 560, y: 720, s: 0.4, d: null },
  { x: 180, y: 800, s: 0.44, d: null },
  { x: 760, y: 840, s: 0.5, d: 0 },
] as const;

/** The US camp on the near shore: tents and guns pop up one by one, back row first. `d` = frames after "troops". */
const CAMP = [
  { kind: "tent", x: 120, y: 1045, s: 0.48, d: -14 },
  { kind: "tent", x: 360, y: 1040, s: 0.48, d: 0 },
  { kind: "tent", x: 610, y: 1045, s: 0.48, d: 6 },
  { kind: "tent", x: 850, y: 1040, s: 0.48, d: 12 },
  { kind: "tent", x: 220, y: 1170, s: 0.6, d: 18 },
  { kind: "cannon", x: 500, y: 1165, s: 0.6, d: 24 },
  { kind: "tent", x: 780, y: 1175, s: 0.6, d: 30 },
] as const;

/** Rank of US infantry in the foreground, popping in after the tents. */
const RANK = [110, 290, 470, 650, 830];

/**
 * Beat 7, the escalation montage. Far: the Royal Navy squadron on the sound grows from three to five ships.
 * Near: the US camp sprouts tents, a gun and a rank of infantry. Two tally tags tick up, hedged with a "?":
 * "461 TROOPS?" over the camp on "hundreds of troops", "~2,000 MEN?" over the fleet on "two thousand men".
 */
export const Beat07Escalate: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const troops = segLocal(7, 1) + 2; // "hundreds of troops ..."
  const fiveShips = segLocal(7, 1) + 38; // "... faced five warships ..."
  const men = segLocal(7, 1) + 80; // "... and some two thousand men."
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 900]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <SeaDefs />
          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
          <SkyBands y0={150} y1={HORIZON} opacity={0.5} />
          <Treeline y={HORIZON + 4} seed={21} size={30} x0={-200} x1={1300} />
          <Sea y0={HORIZON} y1={LAND + 40} t={f} seed={5} />
          {SHIPS.map((s, i) => {
            const at = s.d === null ? -100 : fiveShips + s.d;
            const p = s.d === null ? 1 : enter(f, at, 10, 200);
            if (p <= 0.01) return null;
            return (
              <g key={i}>
                <Warship x={s.x} y={s.y} scale={s.s * p} facing="left" bob={((f + i * 17) / 60) % 1} />
                <ImpactTicks x={s.x} y={s.y - 200 * s.s} f={f - at} r={70} />
              </g>
            );
          })}
          <Ground y={LAND} />
          {CAMP.map((c, i) => {
            const at = troops + c.d;
            const p = c.d < 0 ? 1 : enter(f, at, 10, 220);
            if (p <= 0.01) return null;
            return c.kind === "tent" ? (
              <Tent key={i} x={c.x} y={c.y} scale={c.s * p} side="us" facing={i % 2 ? "left" : "right"} />
            ) : (
              <Cannon key={i} x={c.x} y={c.y} scale={c.s * p} facing="left" />
            );
          })}
          {RANK.map((x, i) => {
            const p = enter(f, troops + 34 + i * 4, 10, 220);
            if (p <= 0.01) return null;
            return <Soldier1859 key={x} x={x} y={1335} scale={0.62 * p} side="us" facing="right" pose="stand" />;
          })}
        </Layer>
      </PushIn>
      <Layer>
        <TallyTag f={f} at={men} len={34} to={2000} prefix="~" suffix=" MEN?" x={600} y={330} color={ink.brick} rotateDeg={3} />
        <TallyTag f={f} at={troops} len={34} to={461} suffix=" TROOPS?" x={320} y={880} color={ink.navy} />
      </Layer>
    </Paper>
  );
};
