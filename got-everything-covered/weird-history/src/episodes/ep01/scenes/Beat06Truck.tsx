import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Emu } from "../../../kit/figures/Emu";
import { Soldier } from "../../../kit/figures/Soldier";
import { Truck } from "../../../kit/figures/Truck";
import { BeatProps, segLocal, sfxLocal } from "../timeline";
import { Dust, enter, Field, Layer, PushIn, raysDeg, rng, Ridge, SkyBands, SkyDefs, SpeedLines, Sun } from "./parts/Backdrop";
import { GunnerRig } from "./parts/GunnerRig";

const HORIZON = 860;
const SUN = { x: 800, y: 830, r: 220 };
const TRUCK_Y = 1190;
const TRUCK_S = 1;

type Runner = { spawn: number; lane: number; phase: number; dx: number };

/** The overtaking flock: each emu enters from the right edge and races down-left past the truck. */
const RUNNERS: Runner[] = (() => {
  const r = rng(606);
  const out: Runner[] = [];
  const n = 30;
  for (let i = 0; i < n; i++) {
    out.push({ spawn: Math.floor((i / n) * 118 + r() * 8), lane: r(), phase: r(), dx: r() * 160 });
  }
  return out;
})();

const runnerState = (m: Runner, t: number) => {
  // 60% of the flock passes behind the truck, the rest in front, all on a slight diagonal
  const y0 = m.lane < 0.6 ? 900 + (m.lane / 0.6) * 250 : 1222 + ((m.lane - 0.6) / 0.4) * 90;
  const k = (y0 - 900) / 412; // 0 far .. 1 near
  const scale = 0.2 + k * 0.42;
  const speed = 15 + k * 15;
  const travel = t * speed;
  const x = 1150 + m.dx - travel;
  const y = y0 + travel * 0.07;
  return { x, y, scale, speed };
};

/** Small rocks scrolling past under the wheels: the "bumpy fields". */
const ROCKS = (() => {
  const r = rng(61);
  return Array.from({ length: 9 }, (_, i) => ({ x0: i * 150 + r() * 80, y: TRUCK_Y + 20 + r() * 110, s: 0.7 + r() * 0.6 }));
})();

/**
 * Beat 6, the approved test-frame composition animated: the gun truck bounces across the
 * field, the gunner flails, and the emus stream past it on a diagonal and leave it in dust.
 * "The truck… could not." The truck hops, coughs and stalls.
 */
export const Beat06Truck: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const emusAt = segLocal(6, 1) - 8; // "The emus could run fifty kilometres an hour"
  const bumpyAt = segLocal(6, 2); // "over bumpy fields."
  const truckAt = segLocal(6, 3); // "The truck…"
  const couldNot = segLocal(6, 4); // "could not."
  const rattle = sfxLocal(6, "rattle", 154);

  const pIn = enter(f, 0, 14, 90);
  const pPlate = enter(f, segLocal(6, 1) + 22, 12, 140);
  const stalled = f >= couldNot + 6;
  // the truck creeps left; it stops dead once it stalls
  const creep = Math.min(f, couldNot + 6) * 0.7;
  const truckX = interpolate(pIn, [0, 1], [1350, 600]) - creep;
  // bounce amplitude: idle judder, harder once the emus arrive, wild on the bumpy fields
  const amp = f < emusAt ? 0.28 : f < bumpyAt ? 0.5 : f < truckAt ? 0.95 : 0.6;
  let bounce = stalled ? 0 : Math.abs(Math.sin(f / 3.1)) * amp + (Math.sin(f / 1.7) > 0.8 ? 0.15 : 0);
  // "The truck…": one big hopeless hop
  const hop = interpolate(f, [truckAt, truckAt + 7, truckAt + 15], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  bounce = Math.max(bounce, hop);
  // "could not.": a final clunk, then nothing
  const clunk = interpolate(f, [couldNot, couldNot + 3, couldNot + 8], [0, 0.5, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (f >= couldNot) bounce = clunk;
  const wheelPhase = (Math.min(f, couldNot + 6) / 9) % 1;

  // the gunner: aims while it's calm, flails when the emus pour past, slumps at the end
  const panic = f >= emusAt + 10 && f < couldNot;
  const gunnerPose = f >= couldNot ? "slump" : panic ? "panic" : "gunner";
  const gunnerFace = f >= couldNot ? "glum" : panic ? "shocked" : "gritted";
  const gunnerFlip = panic && Math.floor(f / 5) % 2 === 1;
  // the jolts knock the gun up at the sky: the rattle goes harmlessly upward
  const kick = interpolate(f, [rattle - 8, rattle, rattle + 40, rattle + 52], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const gunAngle = (f >= couldNot ? 186 : 166) - kick * 52 + Math.sin(f / 2.3) * 6 * bounce;
  const puffs = [0, 5, 9, 16, 21, 33].map((d) => rattle + d).filter((t) => f >= t && f < t + 14);

  const cycle = (f / 8) % 1;
  const visible = RUNNERS.filter((m) => f >= emusAt + m.spawn)
    .map((m) => ({ m, s: runnerState(m, f - emusAt - m.spawn) }))
    .filter(({ s }) => s.x > -260);
  const behind = visible.filter(({ s }) => s.y < TRUCK_Y).sort((a, b) => a.s.y - b.s.y);
  const front = visible.filter(({ s }) => s.y >= TRUCK_Y).sort((a, b) => a.s.y - b.s.y);
  const drawRunner = ({ m, s }: { m: Runner; s: ReturnType<typeof runnerState> }, i: number) => (
    <g key={i}>
      <Dust x={s.x + 95 * s.scale} y={s.y - 4} r={34 * s.scale} opacity={0.9} />
      {s.scale > 0.45 && <SpeedLines x={s.x + 150 * s.scale} y={s.y - 190 * s.scale} dx={-1} dy={0.28} len={130 * s.scale} spread={60 * s.scale} n={3} w={5} />}
      <Emu x={s.x} y={s.y} scale={s.scale} facing="left" pose="run" expression="smug" cycle={(cycle + m.phase) % 1} />
    </g>
  );

  // the dust the flock leaves behind hangs over the truck at the end
  const dustHang = interpolate(f, [truckAt - 30, truckAt], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cough = f >= couldNot + 2 ? interpolate(f - couldNot - 2, [0, 22], [0, 1], { extrapolateRight: "clamp" }) : 0;
  const tailX = truckX + 340 * TRUCK_S; // tailgate end (truck faces left)

  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={475} cy={HORIZON} rays={26} color={ink.navy2} altColor={ink.navy} rotateDeg={raysDeg(f)} />
          <SkyBands y0={560} y1={HORIZON} opacity={0.9} />
          <Sun cx={SUN.x} cy={SUN.y} r={SUN.r} />
          <Ridge y={HORIZON} seed={14} amp={44} />
          <Field horizon={HORIZON + 10} stalks={300} />
          {/* rocks scrolling right under the wheels */}
          {ROCKS.map((k, i) => {
            const x = ((k.x0 + (stalled ? couldNot + 6 : f) * 6) % 1350) - 130;
            return (
              <g key={i} transform={`translate(${x},${k.y}) scale(${k.s})`}>
                <path d="M-26,0 Q-24,-22 -4,-24 Q22,-24 28,0Z" fill={ink.khaki} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
                <path d="M-12,-14 q8,-5 16,0" stroke={ink.outline} strokeWidth={3} fill="none" strokeLinecap="round" />
              </g>
            );
          })}
          {behind.map(drawRunner)}
          {/* kicked-up dust behind the wheels while it still moves */}
          {!stalled &&
            [0, 1, 2].map((i) => {
              const age = ((f + i * 6) % 18) / 18;
              return <Dust key={i} x={tailX + 20 + age * 120} y={TRUCK_Y - 10 - age * 30} r={22 + age * 26} opacity={1 - age} />;
            })}
          <Truck
            x={truckX}
            y={TRUCK_Y}
            scale={TRUCK_S}
            facing="left"
            bounce={bounce}
            wheelPhase={wheelPhase}
            withGun={false}
            crew={
              <GunnerRig
                f={f}
                pose={gunnerPose}
                expression={gunnerFace}
                flip={gunnerFlip}
                gunAngle={gunAngle}
                puffs={puffs}
                popAt={segLocal(6, 0) + 30}
              />
            }
          />
          {/* the engine gives up: a sad puff of steam rising off the bonnet */}
          {cough > 0 && cough < 1 && (
            <Dust x={truckX - 230 * TRUCK_S - cough * 30} y={TRUCK_Y - 300 * TRUCK_S - cough * 150} r={26 + cough * 46} opacity={1 - cough * 0.7} />
          )}
          {front.map(drawRunner)}
          {/* the flock's dust cloud rolling off down-left, and the haze it leaves */}
          {dustHang > 0 &&
            [0, 1, 2, 3, 4].map((i) => (
              <Dust key={`h${i}`} x={40 + i * 110 - (f - truckAt) * 0.6} y={1250 + (i % 2) * 50} r={(60 + (i % 3) * 18) * dustHang} opacity={0.85 * dustHang} />
            ))}
        </Layer>
      </PushIn>
      {/* poster stat plate, in on "fifty kilometres an hour" */}
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 210,
          transform: `translateX(${interpolate(pPlate, [0, 1], [-800, 0])}px) rotate(-2deg)`,
          background: ink.navy,
          border: `6px solid ${ink.outline}`,
          boxShadow: `9px 10px 0 ${ink.outline}`,
          padding: "12px 28px 14px",
          color: ink.paper,
          fontFamily: titleFont,
          lineHeight: 1,
        }}
      >
        <div style={{ fontSize: 46, letterSpacing: 3 }}>EMU TOP SPEED</div>
        <div style={{ fontSize: 118, letterSpacing: 2, color: ink.mustard, marginTop: 6 }}>50 KM/H</div>
      </div>
    </Paper>
  );
};

