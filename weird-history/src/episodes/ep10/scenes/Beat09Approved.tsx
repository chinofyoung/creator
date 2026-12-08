import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { MP, MPPose } from "../../../kit/figures/Victorian";
import { Chamber } from "../../../kit/figures/Westminster";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
import { Gavel, RolledPlan } from "./parts/Props";

const BENCH = 1060;
const TABLE = 1130;
const PLAN = { x: 430, y: 1210, w: 560 } as const;
/** Back-row MPs on the benches: [x, variant, facing, frames after "Parliament approved" that the hand shoots up]. */
const VOTERS: [number, 0 | 1 | 2, "left" | "right", number][] = [
  [120, 1, "right", 0],
  [330, 0, "right", 5],
  [640, 2, "left", 2],
  [880, 0, "left", 7],
];

/**
 * Beat 9. "So, in just weeks, Parliament approved a massive new sewer system." In the Commons, four MPs on the benches
 * still flap and cough; on "Parliament approved" their hands shoot up one after another with a hop ("Aye!"). In front,
 * on the Table of the House, a rolled sewer plan unrolls; the Speaker's gavel swings up and bangs down (gavel sfx), and
 * a brick "APPROVED" stamp thumps onto the plan (stamp sfx) with a camera jolt.
 */
export const Beat09Approved: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const approved = segLocal(9, 2); // "Parliament approved a massive new sewer system."
  const gavelAt = sfxLocal(9, "gavel", 75);
  const stampAt = sfxLocal(9, "stamp", 84);
  const open = smooth(ramp(f, 6, 40));
  const swing = f < gavelAt ? smooth(ramp(f, gavelAt - 22, gavelAt - 6)) * (1 - smooth(ramp(f, gavelAt - 3, gavelAt))) : 0;
  const shake = jolt(f, stampAt, 14, 12);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <rect x={0} y={0} width={1080} height={1920} fill={ink.navy} />
          <Chamber x={540} y={BENCH + 40} width={1080} />
          {VOTERS.map(([x, variant, facing, lag], i) => {
            const up = f >= approved + lag;
            const t = f - approved - lag;
            const hop = t >= 0 && t < 10 ? Math.sin((t / 10) * Math.PI) * 26 : 0;
            const pose: MPPose = up ? "vote" : i % 2 ? "fan" : "cough";
            return (
              <g key={x} transform={`translate(0,${-hop})`}>
                <MP x={x} y={BENCH} scale={1.15} facing={facing} pose={pose} variant={variant} phase={((f + i * 3) / 8) % 1} />
              </g>
            );
          })}
          {/* the Table of the House, in the foreground */}
          <path d={`M-20,${TABLE} L1100,${TABLE} L1100,1920 L-20,1920 Z`} fill={ink.khaki} stroke={ink.outline} strokeWidth={9} />
          <rect x={-20} y={TABLE} width={1120} height={800} fill="url(#ht-khaki)" opacity={0.6} />
          <path d={`M-20,${TABLE + 26} L1100,${TABLE + 26}`} stroke={ink.outline} strokeWidth={5} opacity={0.6} />
          <g transform={`translate(0,${(1 - enter(f, 0, 14, 150)) * 300})`}>
            <RolledPlan x={PLAN.x} y={PLAN.y} w={PLAN.w} open={open} />
          </g>
          <Gavel x={830} y={TABLE + 60} swing={swing} hit={f - gavelAt} scale={1.2} />
        </Layer>
      </PushIn>
      <Layer>
        <InkedStamp f={f} at={stampAt} text="APPROVED" x={PLAN.x} y={PLAN.y - 10} color={ink.brick} size={96} rotateDeg={-8} />
      </Layer>
    </Paper>
  );
};
