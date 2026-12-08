import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { MP, Worker, WORKER_GRIP } from "../../../kit/figures/Victorian";
import { Curtain } from "../../../kit/figures/StinkProps";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
import { GothicWindow, Ladder } from "./parts/London";
import { CoughPuffs, StinkTrio } from "./parts/Stink";

const FLOOR = 1330;
const WIN = { cx: 475, top: 430, bottom: 1080, w: 470 } as const;
const ROD_Y = 470;
const CUR_S = 1.6;
const WK_S = 1.05;
const WK_FEET = ROD_Y + 6 - WORKER_GRIP[0][1] * WK_S;
const WK_L = 140;
const WK_R = 810;
/** The hung curtain's footprint (screen): the stink is clipped out of it so it seems to slip out from behind. */
const CUR_BOX = { x0: 475 - 152 * CUR_S, x1: 475 + 152 * CUR_S, y0: ROD_Y - 10, y1: ROD_Y + 395 * CUR_S } as const;

/**
 * Beat 6. "They soaked the curtains in chemicals to block the smell": inside Parliament, two workmen on stepladders,
 * cheeks puffed (holding their breath), hold up a pair of heavy soaked brick curtains across a tall Gothic window;
 * the curtains unroll with a slap (drip sfx) and drip steadily. Stink ribbons are already sneaking round both edges.
 * "It didn't work": the stink surges round the sides and over the rod, a brick "FAILED" stamp thumps on, and a
 * coughing MP staggers up into frame.
 */
export const Beat06Curtains: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const dripAt = sfxLocal(6, "drip", 8);
  const failed = segLocal(6, 1); // "It didn't work."
  const stampAt = sfxLocal(6, "stamp", 114);
  const unroll = smooth(ramp(f, 0, dripAt));
  const sneak = smooth(ramp(f, 24, 80));
  const surge = smooth(ramp(f, failed - 4, failed + 16));
  const shake = jolt(f, stampAt, 14, 12);
  const mpUp = interpolate(enter(f, stampAt + 2, 13, 160), [0, 1], [520, 0]);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 900]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          {/* the Commons' dark oak-panelled wall and floor */}
          <rect x={0} y={0} width={1080} height={FLOOR} fill={ink.navy2} />
          <rect x={0} y={0} width={1080} height={FLOOR} fill="url(#ht-navy)" opacity={0.6} />
          {[40, 300, 650, 1040].map((x) => (
            <path key={x} d={`M${x},150 L${x},${FLOOR}`} stroke={ink.outline} strokeWidth={4} opacity={0.5} />
          ))}
          <rect x={0} y={FLOOR} width={1080} height={620} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} />
          <rect x={0} y={FLOOR} width={1080} height={620} fill="url(#ht-navy)" opacity={0.5} />
          <GothicWindow cx={WIN.cx} top={WIN.top} bottom={WIN.bottom} w={WIN.w} />
          {/* rod extension between the workmen's hands, then the curtain unrolling down from it */}
          <path d={`M${WK_L - 40},${ROD_Y + 6} L${WK_R + 40},${ROD_Y + 6}`} stroke={ink.outline} strokeWidth={16} strokeLinecap="round" />
          <path d={`M${WK_L - 40},${ROD_Y + 6} L${WK_R + 40},${ROD_Y + 6}`} stroke={ink.mustard} strokeWidth={7} strokeLinecap="round" />
          <g transform={`translate(0,${ROD_Y}) scale(1,${0.25 + 0.75 * unroll}) translate(0,${-ROD_Y})`}>
            <Curtain x={WIN.cx} y={ROD_Y} scale={CUR_S} wet phase={f / 30} />
          </g>
          <Ladder x={WK_L} y={FLOOR} h={FLOOR - WK_FEET} />
          <Ladder x={WK_R} y={FLOOR} h={FLOOR - WK_FEET} />
          <Worker x={WK_L} y={WK_FEET} scale={WK_S} facing="right" pose="hang" />
          <Worker x={WK_R} y={WK_FEET} scale={WK_S} facing="left" pose="hang" />
          {/* the stink, slipping out round the curtain's edges (and over the rod, later): clipped out of the curtain's box */}
          <defs>
            <clipPath id="b6-outside">
              <path clipRule="evenodd" d={`M-200,-200 L1300,-200 L1300,2200 L-200,2200 Z M${CUR_BOX.x0},${CUR_BOX.y0} L${CUR_BOX.x1},${CUR_BOX.y0} L${CUR_BOX.x1},${CUR_BOX.y1} L${CUR_BOX.x0},${CUR_BOX.y1} Z`} />
            </clipPath>
          </defs>
          <g clipPath="url(#b6-outside)">
          <StinkTrio x={290} y={1000} f={f} scale={0.85} length={340 + 140 * surge} spread={46} rotate={-50 - 12 * surge} grow={sneak} seed={1} speed={1 + surge} />
          <StinkTrio x={660} y={1000} f={f} scale={0.85} length={340 + 140 * surge} spread={46} rotate={50 + 12 * surge} grow={sneak} seed={2} speed={1 + surge} />
          <StinkTrio x={330} y={700} f={f} scale={0.85} length={300} spread={46} rotate={-62} grow={surge} seed={3} speed={2} />
          <StinkTrio x={620} y={700} f={f} scale={0.85} length={300} spread={46} rotate={62} grow={surge} seed={4} speed={2} />
          <StinkTrio x={475} y={640} f={f} scale={0.9} length={330} spread={56} grow={surge} seed={5} speed={2} />
          </g>
          {f >= stampAt && (
            <g transform={`translate(0,${mpUp})`}>
              <MP x={475} y={FLOOR + 40} scale={1.25} facing="left" pose="cough" variant={0} />
              <CoughPuffs x={385} y={FLOOR - 300} t={f - stampAt - 12} dir={-1} size={1.2} />
            </g>
          )}
        </Layer>
      </PushIn>
      <Layer>
        <InkedStamp f={f} at={stampAt} text="FAILED" x={475} y={760} color={ink.brick} size={120} rotateDeg={-10} plate />
      </Layer>
    </Paper>
  );
};
