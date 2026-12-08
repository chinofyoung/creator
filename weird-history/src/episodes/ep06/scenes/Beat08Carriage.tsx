import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Napoleon } from "../../../kit/figures/Napoleon";
import { Carriage, CARRIAGE_BOX_SEAT, CARRIAGE_POLE_TIP, CARRIAGE_STEP, Coachman, Horse } from "../../../kit/figures/Coach";
import { Rabbit, RabbitPose, RabbitSwarm } from "../../../kit/figures/Rabbit";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { Dust, jolt, Layer, PushIn, rng, SkyDefs, SkyBands, SpeedLines, Sun } from "../../ep01/scenes/parts/Backdrop";
import { Hills, Plain } from "../../ep05/scenes/parts/Italy";
import { Treeline, Tufts } from "./parts/Meadow";

const HORIZON = 700;
const GROUND = 1250;
const X0 = 420;
const CS = 1.6;
const NS = 1.5;
/** Carriage-local door centre (door spans x -112..-20) and the two near wheels (radius 72 and 54). */
const DOOR_X = -66;
const RW: [number, number, number] = [-122, -74, 72];
const FW: [number, number, number] = [112, -56, 54];
const PRESSERS = 64;

type Presser = { x: number; y: number; start: number; dur: number; climb: boolean; tint: "khaki" | "paper"; off: number; s: number; chaseDelay: number };

/** The chasing crowd: each runs in from the left edge to a spot around the carriage's wheels and presses in. */
const PRESS: Presser[] = (() => {
  const r = rng(8081);
  const wheels = [RW, FW].map(([lx, , rr]) => [X0 + lx * CS, rr * CS]);
  return Array.from({ length: PRESSERS }, (): Presser => {
    const near = r() < 0.35;
    const y = near ? GROUND + 18 + r() * 52 : GROUND - 34 + r() * 50;
    let x = 110 + r() * 620;
    // the ones at the back row nearest a wheel stand up against it, paws on the rim
    const w = wheels.find(([wx]) => Math.abs(wx - x) < 70);
    const climb = !near && !!w && r() < 0.8;
    if (climb && w) x = w[0] + (x < w[0] ? -w[1] * 0.75 : w[1] * 0.75);
    const s = (0.72 + ((y - GROUND + 34) / 104) * 0.3) * (0.9 + r() * 0.2);
    return { x, y, start: 4 + r() * 34, dur: 26 + r() * 16, climb, tint: r() < 0.7 ? "khaki" : "paper", off: r(), s, chaseDelay: 4 + r() * 14 };
  }).sort((a, b) => a.y - b.y);
})();

/** Rabbits that hop up and ride along: [carriage-local spot, hop-up frame, tint, facing]. */
const RIDERS: [[number, number], number, "khaki" | "paper", "left" | "right"][] = [
  [[CARRIAGE_STEP[0] - 12, CARRIAGE_STEP[1]], 60, "paper", "right"],
  [[CARRIAGE_STEP[0] + 16, CARRIAGE_STEP[1]], 66, "khaki", "left"],
  [[-150, -276], 72, "khaki", "right"],
];

/**
 * Beat 8: "The Emperor of France retreated..." Napoleon legs it across the meadow to his carriage, the
 * crowd hot on his heels, dives in through the open door in a puff of dust, and the door slams. The
 * rabbits press up against the wheels and a few hop onto the step (one even gets onto the roof). On
 * "...to his carriage." the coachman cracks his whip in the air and the carriage pulls away right,
 * stowaways and all, the crowd hopping after it. Kept facing right (the coachman's seat is only right that way).
 */
export const Beat08Carriage: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const slam = sfxLocal(8, "carriage", 69);
  const toCarriage = segLocal(8, 1); // "to his carriage."
  const depart = Math.max(slam, toCarriage) + 6;
  const inAt = 54; // Napoleon dives in
  const shutAt = slam - 9;
  // carriage motion: still, then accelerating off to the right
  const go = ramp(f, depart, durationInFrames);
  const dx = 1150 * go * go;
  const cx = X0 + dx;
  const wheelPhase = dx / (2 * Math.PI * RW[2] * CS);
  const door = f < shutAt ? 1 : 1 - Math.pow(ramp(f, shutAt, slam), 2);
  const loc = ([lx, ly]: [number, number]): [number, number] => [cx + lx * CS, GROUND + ly * CS];
  // Napoleon's dash: runs in from the left, a leap at the doorway, gone in a puff
  const doorX = X0 + DOOR_X * CS;
  const runT = ramp(f, 0, inAt - 8);
  const nx = -160 + (doorX - 40 + 160) * runT;
  const leapT = ramp(f, inAt - 8, inAt);
  const nY = GROUND - Math.sin(leapT * Math.PI) * 70 - leapT * 60;
  const shake = jolt(f, slam, 12, 10);
  const seat = loc(CARRIAGE_BOX_SEAT);
  const whipping = f >= depart - 6;
  const flowFar = (f / 30) * 0.35;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[420, 1150]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
          <SkyBands y0={HORIZON - 460} y1={HORIZON} opacity={0.35} />
          <rect x={0} y={HORIZON - 300} width={1080} height={300} fill="url(#ht-mustard)" opacity={0.3} />
          <Sun cx={790} cy={430} r={150} />
          <Hills y={HORIZON} seed={81} amp={30} />
          <Treeline y={HORIZON + 2} seed={33} size={34} />
          <Plain y={HORIZON} seed={83} />
          <Tufts y0={HORIZON + 30} y1={1760} n={34} seed={37} />
          {/* the rest of the crowd pouring across the meadow behind, toward the carriage */}
          <RabbitSwarm x={540} y={HORIZON + 200} width={1500} depth={170} count={70} progress={flowFar} seed={81} facing="right" rabbitScale={0.55} />
          {/* the team */}
          <Horse x={loc(CARRIAGE_POLE_TIP)[0] + 70 * CS} y={GROUND} scale={CS} facing="right" phase={f >= depart ? (f / 9) % 1 : 0.08} />
          <Carriage x={cx} y={GROUND} scale={CS} facing="right" door={door} wheelPhase={wheelPhase} passenger={f >= inAt} />
          <Coachman
            x={seat[0]}
            y={seat[1]}
            scale={CS}
            facing="right"
            pose={whipping ? "whip" : "sit"}
            phase={whipping ? ((f - depart + 6) / 22 + 0.3) % 1 : 0.72}
            reinsTo={[180, 30]}
          />
          {/* stowaways: hop up from the ground onto the step (and the roof), then ride along */}
          {RIDERS.map(([spot, at, tint, facing], i) => {
            if (f < at - 8) return null;
            const t = ramp(f, at - 8, at);
            const to = loc(spot);
            const from: [number, number] = [X0 + spot[0] * CS - 40, GROUND + 30];
            const x = t < 1 ? from[0] + (to[0] - from[0]) * t : to[0];
            const y = t < 1 ? from[1] + (to[1] - from[1]) * t - Math.sin(t * Math.PI) * 90 : to[1];
            return (
              <Rabbit key={i} x={x} y={y} scale={0.62} facing={facing} pose={t < 1 ? "hop" : "smug"} phase={t < 1 ? 0.2 + t * 0.6 : (f + i * 11) / 30} tint={tint} />
            );
          })}
          {/* dust kicked up by the wheels as it pulls away */}
          {go > 0.05 &&
            [0, 1, 2].map((k) => {
              const age = (f - depart + k * 5) % 15;
              return <Dust key={k} x={loc([RW[0], 0])[0] - 90 - age * 8} y={GROUND - 30 - age * 2} r={30 + age * 3} opacity={1 - age / 15} />;
            })}
          {/* the pressing crowd: runs in, presses at the wheels; once the carriage goes, hops off after it */}
          {PRESS.map((p, i) => {
            if (f < p.start) return null;
            const arrive = p.start + p.dur;
            const sx = -80 - p.off * 120;
            let x: number;
            let pose: RabbitPose;
            let phase: number;
            if (f < arrive) {
              x = sx + (p.x - sx) * smooth(ramp(f, p.start, arrive));
              pose = p.off < 0.35 ? "run" : "hop";
              phase = ((f - p.start) / (pose === "run" ? 9 : 12) + p.off) % 1;
            } else if (f < depart + p.chaseDelay) {
              x = p.x;
              pose = p.climb && f < depart ? "climb" : "sit";
              phase = ((f + p.off * 30) / (pose === "climb" ? 10 : 28)) % 1;
            } else {
              const t = f - depart - p.chaseDelay;
              x = p.x + t * (7 + p.off * 5);
              pose = "hop";
              phase = (t / 12 + p.off) % 1;
            }
            const lift = pose === "climb" ? p.s * 26 : 0;
            return <Rabbit key={i} x={x} y={p.y - lift} scale={p.s} facing="right" pose={pose} phase={phase} tint={p.tint} lite={p.s < 0.45} />;
          })}
          {/* Napoleon: the dash and the leap (dignified, hat on, hand clamped... mostly) */}
          {f < inAt && (
            <g>
              {runT < 1 && <SpeedLines x={nx - 70} y={nY - 220} dx={1} dy={0} len={80} spread={70} n={3} w={6} />}
              <Napoleon x={nx} y={nY} scale={NS} facing="right" pose="run" expression="shocked" phase={(f / 11) % 1} />
            </g>
          )}
          {f >= inAt - 1 && f < inAt + 6 && (
            <Dust x={doorX} y={GROUND - 160 * CS} r={60 + (f - inAt) * 6} />
          )}
          {/* the slam */}
          {f >= slam && f < slam + 10 && (
            <g opacity={1 - ramp(f, slam, slam + 10)}>
              <SpeedLines x={doorX - 120} y={GROUND - 190 * CS} dx={-1} dy={-0.4} len={60} spread={50} n={3} w={6} />
              <SpeedLines x={doorX + 30} y={GROUND - 250 * CS} dx={0.1} dy={-1} len={50} spread={50} n={3} w={6} />
            </g>
          )}
        </Layer>
      </PushIn>
    </Paper>
  );
};
