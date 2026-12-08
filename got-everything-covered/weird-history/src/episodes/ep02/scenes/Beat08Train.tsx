import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Gentleman } from "../../../kit/figures/Gentleman";
import { EiffelTower } from "../../../kit/figures/EiffelTower";
import { Train, TRAIN_WINDOW } from "../../../kit/figures/Train";
import { BeatProps, segLocal, sfxLocal } from "../timeline";
import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs, SpeedLines } from "../../ep01/scenes/parts/Backdrop";
import { ParisSkyline } from "./parts/ParisSkyline";
import { Briefcase } from "./parts/Briefcase";
import { Twinkle } from "./parts/Bits";

const CASE = { x: 385, y: 1290, scale: 1.04 };
const STREET = 905;
const RAIL = 1268;
const TRAIN_SCALE = 0.98;

/** Twinkles that pop round the case on the cha-ching: [x, y, r, delay]. */
const TWINKLES: [number, number, number, number][] = [
  [120, 800, 46, 0],
  [440, 790, 54, 3],
  [250, 600, 38, 6],
  [540, 560, 42, 9],
];

/** The track: a cream embankment from `top`, then rails on brick sleepers at y, ballast below. */
const Rails: React.FC<{ y: number; top: number }> = ({ y, top }) => (
  <g>
    <rect x={0} y={top} width={1080} height={y - top} fill={ink.paper} />
    <rect x={0} y={top} width={1080} height={y - top} fill="url(#ht-khaki)" opacity={0.6} />
    <rect x={0} y={y + 4} width={1080} height={1920 - y} fill={ink.khaki} />
    <rect x={0} y={y + 4} width={1080} height={1920 - y} fill="url(#ht-navy)" opacity={0.45} />
    {Array.from({ length: 16 }).map((_, i) => {
      const x = i * 72 - 20;
      return <rect key={i} x={x} y={y + 6} width={40} height={20} fill={ink.brick} stroke={ink.outline} strokeWidth={4} />;
    })}
    <path d={`M0,${y + 6} L1080,${y + 6}`} stroke={ink.outline} strokeWidth={8} />
    <path d={`M0,${y + 26} L1080,${y + 26}`} stroke={ink.outline} strokeWidth={6} />
  </g>
);

/**
 * Beat 8: banknote bundles drop into a briefcase, then the bribe envelope, and the case snaps
 * shut on the cha-ching while Lustig tips his hat. On "And Lustig caught the next train" a
 * wipe cuts to a steam train pulling out, Lustig waving from the window, as the tower recedes.
 */
export const Beat08Train: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const shutAt = sfxLocal(8, "chime", 55);
  const trainSfx = sfxLocal(8, "train", 92);
  const caught = segLocal(8, 2); // "And Lustig caught the next train out of town."
  const cut = trainSfx - 4;
  const wipe = interpolate(f, [cut - 2, cut + 7], [1100, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shake = jolt(f, shutAt, 10, 10);
  const h = f - cut;
  // the train starts moving on "caught the next train", accelerating out to the right
  const go = interpolate(f, [caught, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const trainX = 485 + go * go * 860;
  const recede = interpolate(f, [cut, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const towerScale = 0.52 - recede * 0.2;
  const towerX = 250 - recede * 70;
  const pLustig = enter(f, 0, 14, 120);
  return (
    <Paper>
      {wipe > 0 && (
        <PushIn frame={f} duration={cut + 10} origin={[CASE.x, 1100]} shake={shake}>
          <Layer>
            <HalftoneDefs />
            <SkyDefs />
            <Sunburst cx={CASE.x} cy={1000} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
            <rect x={0} y={CASE.y - 20} width={1080} height={700} fill={ink.navy2} />
            <rect x={0} y={CASE.y - 20} width={1080} height={700} fill="url(#ht-navy)" opacity={0.5} />
            <path d={`M0,${CASE.y - 20} L1080,${CASE.y - 20}`} stroke={ink.outline} strokeWidth={7} />
            <Gentleman
              x={interpolate(pLustig, [0, 1], [1250, 810])}
              y={CASE.y + 34}
              scale={1.7}
              facing="left"
              variant="lustig"
              pose={f >= shutAt + 6 ? "tipHat" : "stand"}
              expression={f >= shutAt + 6 ? "wink" : "greedy"}
            />
            <Briefcase f={f} x={CASE.x} y={CASE.y} scale={CASE.scale} dropAt={[4, 9, 14, 19, 24, 30]} envelopeAt={42} shutAt={shutAt} />
            {TWINKLES.map(([x, y, r, d], i) => {
              const at = shutAt + d;
              if (f < at) return null;
              const p = enter(f, at, 9, 220);
              return <Twinkle key={i} x={x} y={y} r={r * interpolate(p, [0, 1], [0.2, 1])} rotateDeg={(f - at) * 3} fill={ink.brick} />;
            })}
          </Layer>
        </PushIn>
      )}
      {f >= cut - 2 && (
        <AbsoluteFill style={{ transform: `translateX(${wipe}px)` }}>
          <PushIn frame={Math.max(0, h)} duration={durationInFrames - cut} origin={[475, 1100]}>
            <Layer>
              <HalftoneDefs />
              <SkyDefs />
              <Sunburst cx={towerX} cy={760} rays={26} color={ink.paper} altColor={ink.mustard} rotateDeg={raysDeg(f, -1)} />
              <ParisSkyline y={STREET} seed={31} near={[110, 190]} domeAt={760} clear={[towerX - 300 * towerScale, towerX + 300 * towerScale]} farRow={false} />
              <EiffelTower x={towerX} y={STREET} scale={towerScale} />
              <Rails y={RAIL} top={STREET} />
              <Train
                x={trainX}
                y={RAIL + 6}
                scale={TRAIN_SCALE}
                progress={(h / 60) * (0.2 + go)}
                passenger={
                  <Gentleman x={TRAIN_WINDOW.cx - 16} y={TRAIN_WINDOW.sill + 84} scale={0.55} variant="lustig" pose="wave" expression="wink" cane={false} />
                }
              />
              {go > 0.05 && <SpeedLines x={trainX - 470 * TRAIN_SCALE} y={RAIL - 150} dx={1} dy={0} len={110} spread={70} n={4} w={6} />}
            </Layer>
          </PushIn>
          {wipe > 1 && <div style={{ position: "absolute", left: -18, top: 0, width: 18, height: 1920, background: ink.outline }} />}
        </AbsoluteFill>
      )}
    </Paper>
  );
};
