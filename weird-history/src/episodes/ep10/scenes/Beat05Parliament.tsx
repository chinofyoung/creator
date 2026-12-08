import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Gentleman1858, MP } from "../../../kit/figures/Victorian";
import { Chamber, Westminster } from "../../../kit/figures/Westminster";
import { Thames } from "../../../kit/figures/StinkProps";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { jolt, Layer, PushIn, SkyDefs, Sun } from "../../ep01/scenes/parts/Backdrop";
import { Embankment, PaperSky } from "./parts/London";
import { CoughPuffs, StinkTrio } from "./parts/Stink";

const BASE = 1110; // Westminster's riverside terrace
const WM = { x: 500, s: 1.0 } as const;
/** Foreground embankment where a gentleman pinches his nose, so the river stink is paired in the shot. */
const NEAR_BANK = 1290;
const FLOOR = 1330;
const CH_W = 1080;
/** Chamber window sills (screen): the stink pours in here. [x, y, rotate] */
const SILLS: [number, number, number][] = [
  [175, 600, 100],
  [905, 600, -100],
];
/** Trios seeping up off the floor between the MPs. */
const FLOOR_TRIOS = [365, 715];

/**
 * Beat 5. "Right beside the river sat the Houses of Parliament": the Palace of Westminster as a navy poster silhouette
 * (Victoria Tower, the long Gothic river front, the clock tower) right on the murky, bubbling Thames, with stink trios
 * rising off the water up its facade. The camera pushes in on the lit windows and, on "Lawmakers could barely breathe",
 * cuts inside the Commons: the stink curls in through all four windows while three top-hatted MPs cough and fan
 * themselves; on the cough sfx they splutter hard and the camera jolts.
 */
export const Beat05Parliament: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const lawmakers = segLocal(5, 1); // "Lawmakers could barely breathe."
  const coughAt = sfxLocal(5, "cough", 133);
  const cut = lawmakers - 4;
  const inside = f >= cut;
  const push = smooth(ramp(f, cut - 40, cut));
  const zoom = 1 + 0.35 * push;
  const shake = jolt(f, coughAt, 12, 12);
  const ti = f - cut;
  const hop = (t: number) => (t >= 0 && t < 10 ? Math.sin((t / 10) * Math.PI) * 16 : 0);
  return (
    <Paper>
      {!inside ? (
        <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
          <Layer>
            <HalftoneDefs />
            <SkyDefs />
            <g transform={`translate(520,1010) scale(${zoom}) translate(-520,-1010)`}>
              <PaperSky y1={BASE} opacity={0.55} />
              <Sun cx={250} cy={430} r={120} />
              <Westminster x={WM.x} y={BASE} scale={WM.s} />
              <Thames x={540} y={BASE} width={1500} height={900} murk={1} bubble={0.45} phase={f / 30} />
              <StinkTrio x={330} y={BASE + 22} f={f} scale={0.85} length={340} grow={smooth(ramp(f, 4, 34))} seed={1} fade={90} puffs />
              <StinkTrio x={660} y={BASE + 26} f={f} scale={0.88} length={380} grow={smooth(ramp(f, 16, 46))} seed={3} fade={90} puffs />
              <Embankment x0={-40} x1={320} top={NEAR_BANK} bottom={2000} />
              <Gentleman1858 x={165} y={NEAR_BANK - 24} scale={1.15} facing="right" pose="pinch" />
            </g>
          </Layer>
        </PushIn>
      ) : (
        <PushIn frame={ti} duration={durationInFrames - cut} origin={[540, 1000]} shake={shake}>
          <Layer>
            <HalftoneDefs />
            <SkyDefs />
            <rect x={0} y={0} width={1080} height={1920} fill={ink.navy} />
            <Chamber x={540} y={FLOOR} width={CH_W} />
            <rect x={0} y={FLOOR} width={1080} height={620} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} />
            <rect x={0} y={FLOOR} width={1080} height={620} fill="url(#ht-navy)" opacity={0.5} />
            {SILLS.map(([x, y, r], i) => (
              <StinkTrio key={i} x={x} y={y} f={f} scale={0.8} length={250} spread={46} rotate={r} grow={smooth(ramp(ti, i * 3, 18 + i * 3))} seed={i} />
            ))}
            {FLOOR_TRIOS.map((x, i) => (
              <StinkTrio key={`fl${i}`} x={x} y={FLOOR + 30} f={f} scale={0.85} length={420} spread={46} grow={smooth(ramp(ti, 4 + i * 4, 26 + i * 4))} seed={i + 4} />
            ))}
            <g transform={`translate(0,${-hop(f - coughAt)})`}>
              <MP x={190} y={FLOOR} scale={1.3} facing="right" pose="cough" variant={0} />
            </g>
            <MP x={540} y={FLOOR} scale={1.3} facing="right" pose="fan" variant={1} phase={(f / 7) % 1} />
            <g transform={`translate(0,${-hop(f - coughAt - 4)})`}>
              <MP x={880} y={FLOOR} scale={1.3} facing="left" pose="cough" variant={2} />
            </g>
            <CoughPuffs x={320} y={FLOOR - 375} t={f - coughAt} dir={1} size={1.4} />
            <CoughPuffs x={750} y={FLOOR - 375} t={f - coughAt - 4} dir={-1} size={1.4} />
          </Layer>
        </PushIn>
      )}
      {inside && ti < 4 && (
        <Layer>
          <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} opacity={interpolate(ti, [0, 4], [0.6, 0])} />
        </Layer>
      )}
    </Paper>
  );
};
