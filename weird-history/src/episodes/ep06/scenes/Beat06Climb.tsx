import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Napoleon } from "../../../kit/figures/Napoleon";
import { Rabbit, RabbitSwarm } from "../../../kit/figures/Rabbit";
import { BeatProps, ramp, segLocal, smooth } from "../timeline";
import { Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Plain } from "../../ep05/scenes/parts/Italy";
import { Tufts } from "./parts/Meadow";
import { HAT_RABBIT_K, hatSeat, hatTilt } from "./parts/HatSeat";

const HORIZON = 1060;
const GROUND = 1330;
const NX = 470;
const NS = 2.45;
/** The hat rabbit's seat (Napoleon-local, hand-in-coat) and scale: shared with beat 11 (parts/HatSeat). */
const HAT_SEAT = hatSeat("handInCoat");
const HAT_RABBIT_S = HAT_RABBIT_K * NS;
const HAT_TILT = hatTilt("handInCoat");
/** Napoleon-local → screen. */
const at = (lx: number, ly: number): [number, number] => [NX + lx * NS, GROUND + ly * NS];

/** Climbers: [local x, local y start, local y end, start frame offset from "up his legs", facing, tint]. */
const CLIMBERS: [number, number, number, number, "left" | "right", "khaki" | "paper"][] = [
  [-44, -30, -150, -24, "right", "khaki"],
  [50, -16, -118, -10, "left", "paper"],
  [-18, -4, -66, 4, "right", "paper"],
  [30, -2, -44, 14, "left", "khaki"],
];

/** Boot-hoppers: [start frame, arc height px, tint]. They hop right → left over the boots. */
const HOPPERS: [number, number, "khaki" | "paper"][] = [
  [0, 210, "khaki"],
  [13, 250, "paper"],
  [27, 190, "khaki"],
  [41, 240, "khaki"],
  [55, 220, "paper"],
  [69, 200, "khaki"],
  [83, 260, "paper"],
  [97, 230, "khaki"],
];
const HOP_LEN = 26;

/**
 * Beat 6: close on Napoleon, frozen mid-pose (hand in coat) and aghast. Rabbits flood past his
 * boots, hop clean over them, and on "up his legs" start climbing his greatcoat; one bounds up
 * from his shoulder to sit smugly on the bicorne. Nobody gets hurt: they just climb.
 */
export const Beat06Climb: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const legs = segLocal(6, 1); // "hopping over boots and up his legs."
  const tremble = Math.sin(f * 2.2) * 2.5;
  // the hat rabbit: a leap from the right shoulder to the crown, then it rides the hat (hatRabbit)
  const leapAt = legs + 30;
  const leapT = ramp(f, leapAt, leapAt + 12);
  const onHat = f >= leapAt + 12;
  const sh = at(52, -228);
  const seat = at(HAT_SEAT[0], HAT_SEAT[1]);
  const flow = (f / 30) * 0.32;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[NX, 1000]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
          <g opacity={0.35}>
            <Sunburst cx={NX} cy={720} rays={26} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f, -1) * 3} />
          </g>
          <rect x={0} y={HORIZON - 300} width={1080} height={300} fill="url(#ht-mustard)" opacity={0.35} />
          <Plain y={HORIZON} seed={61} />
          <Tufts y0={HORIZON + 30} y1={1800} n={30} seed={19} />
          {/* the far tide behind him */}
          <RabbitSwarm x={540} y={GROUND - 90} width={1500} depth={200} count={90} progress={flow * 0.8} seed={61} facing="left" rabbitScale={0.62} />
          <RabbitSwarm x={540} y={GROUND - 10} width={1400} depth={60} count={26} progress={flow} seed={62} facing="left" rabbitScale={0.85} />
          <Napoleon x={NX + tremble} y={GROUND} scale={NS} facing="right" pose="handInCoat" expression="shocked" />
          {/* climbers on the boots and greatcoat */}
          {CLIMBERS.map(([lx, y0, y1, off, facing, tint], i) => {
            const start = legs + off;
            if (f < start) return null;
            const t = smooth(ramp(f, start, start + 70));
            const [x, y] = at(lx, y0 + (y1 - y0) * t);
            return <Rabbit key={i} x={x + tremble} y={y} scale={1.0} facing={facing} pose="climb" phase={(f - start) / 10} tint={tint} />;
          })}
          {/* the hat rabbit: drawn here in screen space rather than with Napoleon's hatRabbit prop
              (the nested kit rabbit's outlines over-thicken at close-up scale) */}
          {onHat && (
            <g transform={`translate(${tremble},0) rotate(${HAT_TILT} ${seat[0]} ${seat[1]})`}>
              <Rabbit x={seat[0]} y={seat[1]} scale={HAT_RABBIT_S} facing="right" pose="smug" phase={(f - leapAt) / 30} tint="paper" />
            </g>
          )}
          {leapT > 0 && !onHat && (
            <Rabbit
              x={sh[0] + (seat[0] - sh[0]) * leapT}
              y={sh[1] + (seat[1] - sh[1]) * leapT - Math.sin(leapT * Math.PI) * 120}
              scale={HAT_RABBIT_S}
              facing="left"
              pose="hop"
              phase={0.2 + leapT * 0.6}
              tint="paper"
            />
          )}
          {/* boot-hoppers: big foreground rabbits bounding over his boots */}
          {HOPPERS.map(([s0, h, tint], i) => {
            const t = (f - s0) / HOP_LEN;
            if (t < 0 || t > 1) return null;
            const x = 900 - t * 860;
            const arc = Math.sin(t * Math.PI) * h;
            return <Rabbit key={i} x={x} y={GROUND + 30 - arc} scale={1.05} facing="left" pose="hop" phase={0.15 + t * 0.7} tint={tint} />;
          })}
          {/* the near tide, in front */}
          <RabbitSwarm x={540} y={GROUND + 190} width={1400} depth={90} count={22} progress={flow * 1.15} seed={63} facing="left" rabbitScale={1.15} />
        </Layer>
      </PushIn>
    </Paper>
  );
};
