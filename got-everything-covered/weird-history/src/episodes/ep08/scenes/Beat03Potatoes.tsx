import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Pig } from "../../../kit/figures/Pig";
import { Farmer } from "../../../kit/figures/Settler";
import { Fence, PotatoPatch } from "../../../kit/figures/PigWarProps";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { Layer, PushIn, Ridge, SkyBands, SkyDefs, Sun } from "../../ep01/scenes/parts/Backdrop";
import { Treeline } from "../../ep06/scenes/parts/Meadow";
import { FlyingPotatoes, Ground } from "./parts/Island";

const HORIZON = 700;
const GROUND = 800;
const FRONT = 1300;
const PIG = { x: 690, y: 1225, s: 2.0 } as const;
/** Chew rhythm: each CHEW-frame cycle the pig dips for a BITE-frame munch, then stays head-up, eyes open, smiling. */
const CHEW = 22;
const BITE = 8;

/** Little brick anger ticks over a head at (x, y), pulsing from `at`. */
const AngerTicks: React.FC<{ x: number; y: number; f: number; at: number }> = ({ x, y, f, at }) => {
  const t = f - at;
  if (t < 0) return null;
  const pulse = 1 + 0.15 * Math.sin(t * 0.6);
  return (
    <g transform={`translate(${x},${y}) scale(${Math.min(1, t / 5) * pulse})`}>
      {[-30, 0, 30].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0,-34 L0,-74" stroke={ink.outline} strokeWidth={16} strokeLinecap="round" />
          <path d="M0,-34 L0,-74" stroke={ink.brick} strokeWidth={8} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};

/**
 * Beat 3: farmer Lyman Cutlar (straw hat, suspenders) stands at his split-rail fence glaring. In his potato
 * patch a black Berkshire happily munches, eyes shut in bliss, potatoes flying. On the oink the pig bounces
 * and the farmer's anger ticks pop.
 */
export const Beat03Potatoes: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const farmerLine = segLocal(3, 1); // "an American farmer found a British pig…"
  const oink = sfxLocal(3, "oink", 96);
  const pan = smooth(ramp(f, farmerLine + 20, farmerLine + 56)); // camera drifts from farmer to pig
  const camX = interpolate(pan, [0, 1], [70, -20]);
  const hop = f >= oink && f < oink + 14 ? Math.sin(((f - oink) / 14) * Math.PI) * 26 : 0;
  const pigX = PIG.x;
  const pigY = PIG.y;
  const biting = f % CHEW < BITE;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[540, 1150]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
          <SkyBands y0={160} y1={HORIZON} opacity={0.5} />
          <g transform={`translate(${camX},0)`}>
            <Sun cx={800} cy={470} r={110} />
            <Ridge y={HORIZON} seed={8} amp={70} />
            <Treeline y={GROUND} seed={5} size={58} x0={-180} x1={1260} />
            <Ground y={GROUND} x0={-300} x1={1400} />
            <Fence x={420} y={GROUND + 60} scale={1.25} width={1000} />
            <PotatoPatch x={560} y={1120} scale={1.5} rustle={0.15} phase={(f / 50) % 1} />
            <PotatoPatch x={1000} y={1110} scale={1.4} rustle={0.15} phase={(f / 50 + 0.4) % 1} />
            <Farmer x={200} y={FRONT} scale={1.95} facing="right" pose="glare" />
            <AngerTicks x={235} y={FRONT - 610} f={f} at={oink + 4} />
            <g transform={`translate(0,${-hop})`}>
              {/* munch tilts the body ~5° nose-down: counter-rotate about the hips so it stays level */}
              <g transform={biting ? `rotate(5,${pigX},${pigY})` : undefined}>
                <Pig x={pigX} y={pigY} scale={PIG.s} facing="left" pose={biting ? "munch" : "stand"} phase={(f / 18) % 1} />
              </g>
              <FlyingPotatoes x={pigX - 210} y={pigY - 60} f={f} dir={-1} n={4} scale={1.3} />
            </g>
            {/* a low front row off to the right, clear of the pig, so its whole body reads */}
            <PotatoPatch x={1150} y={FRONT + 30} scale={1.5} rustle={0.35 + (hop ? 0.5 : 0)} phase={(f / 40) % 1} />
          </g>
        </Layer>
      </PushIn>
    </Paper>
  );
};
