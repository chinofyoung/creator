import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Gentleman1858 } from "../../../kit/figures/Victorian";
import { SEWER_MAIN_DEPTH, SewerCrossSection, StinkRibbon, VictorianSkyline } from "../../../kit/figures/StinkProps";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { PaperSky } from "./parts/London";
import { PopBurst } from "./parts/Props";

const STREET = 620;
const SEC = { x: 540, w: 920 } as const;
const S = SEC.w / 1000;
/** Channel of the great main, on screen (SewerCrossSection: main centre at depth 0.56 w, channel ~+140 local below). */
const CHANNEL_Y = STREET + (SEWER_MAIN_DEPTH * 1000 + 140) * S;
/** The street drain grate the last little whiff comes up out of (SewerCrossSection grate at local x -76). */
const GRATE_X = SEC.x - 76 * S;
const GENT = { x: 250, s: 1.25 } as const;
const RIB_S = 1;
const RIB_LEN = 250;

/**
 * Beat 11, the button. "And they still work today": modern London (the Shard, the Gherkin, the Eye among the old
 * landmarks) stands on the street, and under it the same old brick tunnels still carry water along (moving paper
 * chevrons in the great main). The gentleman from beat 1 is still on the street, pinching his nose out of habit.
 * "All thanks to a really bad smell": one tiny stink ribbon puffs up out of a drain grate beside him, wobbles, and
 * POPS (pop sfx). He lets go of his nose and smiles, with a little hop and a few sparkle ticks.
 */
export const Beat11StillWork: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const thanks = segLocal(11, 1); // "All thanks to a really bad smell."
  const popAt = sfxLocal(11, "pop", 123);
  const rise = smooth(ramp(f, thanks, popAt - 14));
  const squash = f < popAt ? 1 - 0.35 * smooth(ramp(f, popAt - 6, popAt)) : 0;
  const len = RIB_LEN * rise;
  const relieved = f >= popAt + 4;
  const tr = f - popAt - 4;
  const hop = tr >= 0 && tr < 12 ? Math.sin((tr / 12) * Math.PI) * 22 : 0;
  const shake = jolt(f, popAt, 12, 10);
  // a closer push onto the gentleman for the button
  const push = 1 + 0.2 * smooth(ramp(f, thanks - 10, popAt));
  const skyIn = interpolate(enter(f, 0, 14, 120), [0, 1], [120, 0]);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[GENT.x + 60, STREET - 120]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <defs>
            {/* a paper cut-out edge round the gentleman, so his navy coat reads against the navy skyline */}
            <filter id="b11-halo" x="-30%" y="-30%" width="160%" height="160%">
              <feMorphology in="SourceAlpha" operator="dilate" radius={9} result="fat" />
              <feFlood floodColor={ink.paper} />
              <feComposite in2="fat" operator="in" result="edge" />
              <feMerge>
                <feMergeNode in="edge" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <g transform={`translate(${GENT.x + 90},${STREET - 200}) scale(${push}) translate(${-(GENT.x + 90)},${-(STREET - 200)})`}>
          <PaperSky y1={STREET} opacity={0.45} />
          <g transform={`translate(0,${skyIn})`}>
            <VictorianSkyline x={540} y={STREET} width={1100} modern />
          </g>
          {/* the ground and street, full-bleed behind the section */}
          <rect x={-20} y={STREET} width={1120} height={1300} fill={ink.khaki} stroke={ink.outline} strokeWidth={8} />
          <rect x={-20} y={STREET} width={1120} height={1300} fill="url(#ht-khaki)" opacity={0.7} />
          <defs>
            <clipPath id="b11-under">
              <rect x={-20} y={STREET} width={1120} height={1300} />
            </clipPath>
          </defs>
          <g clipPath="url(#b11-under)">
            <SewerCrossSection x={SEC.x} y={STREET} width={SEC.w} reveal={1} />
          </g>
          <rect x={-20} y={STREET} width={1120} height={40 * S} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
          <rect x={-20} y={STREET} width={1120} height={40 * S} fill="url(#ht-navy)" opacity={0.5} />
          <rect x={GRATE_X - 16 * S} y={STREET + 30 * S} width={32 * S} height={10 * S} fill={ink.outline} />
          {/* water still running through the main */}
          {[0, 1, 2].map((i) => {
            const t = (f / 45 + i / 3) % 1;
            const cx = SEC.x - 80 * S + t * 160 * S;
            return (
              <path key={i} d={`M${cx - 8},${CHANNEL_Y - 9} l12,9 l-12,9`} stroke={ink.paper} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(t * Math.PI)} />
            );
          })}
          {/* the last little whiff, up out of the grate */}
          {f < popAt && len > 4 && (
            <g transform={`translate(${GRATE_X},${STREET}) scale(${1 + (1 - squash) * 0.4},${squash}) translate(${-GRATE_X},${-STREET})`}>
              <StinkRibbon x={GRATE_X + Math.sin(f / 5) * 4} y={STREET - 8} scale={RIB_S} phase={(f / 30) % 1} length={len} />
            </g>
          )}
          {/* a little puff of khaki at the grate, so the whiff comes off it rather than rooting in it */}
          {f < popAt && len > 4 &&
            [-22, 0, 22].map((dx, i) => {
              const r = (11 + (i === 1 ? 6 : 0)) * Math.min(1, rise * 3) * (1 + 0.12 * Math.sin(f / 4 + i));
              return <circle key={dx} cx={GRATE_X + dx} cy={STREET - 10 - (i === 1 ? 8 : 0)} r={r} fill={i === 1 ? ink.mustard : ink.khaki} stroke={ink.outline} strokeWidth={4} />;
            })}
          <PopBurst x={GRATE_X} y={STREET - 8 - RIB_LEN * RIB_S * 0.6} t={f - popAt} size={2.6} />
          <g transform={`translate(0,${-hop})`}>
            <g filter="url(#b11-halo)">
              <Gentleman1858 x={GENT.x} y={STREET + 18} scale={GENT.s} facing="right" pose={relieved ? "relief" : "pinch"} />
            </g>
          </g>
          {relieved && tr < 40 && (
            <g opacity={1 - Math.max(0, (tr - 24) / 16)} stroke={ink.outline} strokeWidth={5} strokeLinecap="round">
              {[
                [GENT.x - 90, STREET - 360, -30],
                [GENT.x + 95, STREET - 400, 20],
                [GENT.x + 120, STREET - 320, 60],
              ].map(([sx, sy, deg], i) => (
                <g key={i} transform={`translate(${sx},${sy - Math.min(tr, 20) * 0.6}) rotate(${deg})`}>
                  <path d="M0,-16 L0,16 M-16,0 L16,0" stroke={ink.outline} strokeWidth={11} />
                  <path d="M0,-14 L0,14 M-14,0 L14,0" stroke={ink.mustard} strokeWidth={5} />
                </g>
              ))}
            </g>
          )}
          </g>
        </Layer>
      </PushIn>
    </Paper>
  );
};
