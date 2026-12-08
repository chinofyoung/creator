import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { CARRY_BUCKET, CARRY_BUCKET_SCALE, ItalianSoldier } from "../../../kit/figures/ItalianSoldier";
import { Bucket, Well, WELL_BUCKET, WELL_BUCKET_SCALE } from "../../../kit/figures/Bucket";
import { CityWall } from "../../../kit/figures/ItalianCities";
import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles } from "../../ep03/scenes/parts/Town";
import { CreakTicks, NightSky, Swoosh } from "./parts/Italy";

const HORIZON = 1180;
const GROUND = 1300;
const WELL_X = 790;
const WELL_S = 0.85;
const S = 0.78; // close enough for the sneaky faces to read
const ARRIVE = 112; // the lead soldier reaches the well
const LEAD_STOP = 650;
const GAP = 175;
const ZOOM = 1.14;
const ZOOM_O: [number, number] = [560, GROUND];

/** Lead soldier's x: tiptoes in from off-left, waits at the well, then sneaks back off left. */
const leadX = (f: number, grab: number) => {
  if (f < ARRIVE) return interpolate(f, [6, ARRIVE], [-140, LEAD_STOP], { extrapolateLeft: "clamp" });
  if (f < grab + 12) return LEAD_STOP;
  return LEAD_STOP - (f - grab - 12) * 7.5;
};

/**
 * Beat 3, night: two Modenese soldiers tiptoe along Bologna's moonlit wall to the town well. The
 * lead one waits by the well; on the creak the bucket is unhooked and swung up overhead, and the
 * pair sneak back the way they came with it held high. The empty hook swings behind them.
 */
export const Beat03Steal: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const grab = sfxLocal(3, "creak", 148);
  const taken = f >= grab;
  const lx = leadX(f, grab);
  const turned = f >= grab + 12;
  // the second soldier: follows behind, stops, then turns and leads the getaway
  const fx =
    f < ARRIVE + 4
      ? interpolate(f, [0, ARRIVE + 4], [-140 - GAP, LEAD_STOP - GAP], { extrapolateLeft: "clamp" })
      : f < grab + 4
        ? LEAD_STOP - GAP
        : LEAD_STOP - GAP - (f - grab - 4) * 7.5;
  const followerLeft = f >= grab + 4;
  // bucket flight from the hook to over the lead's head
  const flight = smooth(ramp(f, grab, grab + 8));
  const hook: [number, number] = [WELL_X + WELL_BUCKET[0] * WELL_S, GROUND + WELL_BUCKET[1] * WELL_S];
  const carry: [number, number] = [LEAD_STOP + CARRY_BUCKET[0] * S, GROUND + CARRY_BUCKET[1] * S];
  const bx = interpolate(flight, [0, 1], [hook[0], carry[0]]);
  const by = interpolate(flight, [0, 1], [hook[1], carry[1]]) - Math.sin(flight * Math.PI) * 50;
  const bs = interpolate(flight, [0, 1], [WELL_BUCKET_SCALE * WELL_S, CARRY_BUCKET_SCALE * S]);
  const inFlight = taken && f < grab + 8;
  const hookSwing = taken ? Math.sin((f - grab) / 4) * Math.exp(-(f - grab) / 30) * 0.9 : 0;
  // frozen mid-tiptoe while he waits at the well, then the bucket goes up overhead
  const leadPose = taken && !inFlight ? "carryBucket" : "tiptoe";
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[620, 1100]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <NightSky horizon={HORIZON} moon={[230, 430]} moonR={105} twinkle={f} />
          <g transform={`translate(${ZOOM_O[0]},${ZOOM_O[1]}) scale(${ZOOM}) translate(${-ZOOM_O[0]},${-ZOOM_O[1]})`}>
            <CityWall x={250} y={GROUND - 40} scale={0.82} width={2300} gate open={1} />
            {/* moonlit night wash over the wall */}
            <rect x={0} y={760} width={1080} height={GROUND - 760} fill={ink.navy} opacity={0.42} />
            <Cobbles y={GROUND - 40} seed={31} fill={ink.navy2} />
            <rect x={0} y={GROUND - 40} width={1080} height={700} fill={ink.navy} opacity={0.25} />
            <Well x={WELL_X} y={GROUND} scale={WELL_S} hasBucket={!taken} swing={hookSwing} />
            <CreakTicks x={hook[0]} y={hook[1] - 70} t={ramp(f, grab - 4, grab + 18)} r={80} />
            {/* the follower */}
            <ItalianSoldier
              x={fx}
              y={GROUND + 30}
              scale={S}
              city="modena"
              pose="tiptoe"
              phase={f < ARRIVE + 4 || followerLeft ? (f / 30 + 0.5) % 1 : ((ARRIVE + 4) / 30 + 0.5) % 1}
              facing={followerLeft ? "left" : "right"}
              expression="sneaky"
              variant={2}
            />
            {/* the lead */}
            <ItalianSoldier
              x={lx}
              y={GROUND + 20}
              scale={S}
              city="modena"
              pose={leadPose}
              phase={f < ARRIVE || turned ? (f / 30) % 1 : (ARRIVE / 30) % 1}
              facing={turned ? "left" : "right"}
              expression="sneaky"
              variant={0}
            />
            {inFlight && (
              <g>
                <Swoosh x={bx + 50} y={by - 40} dir={1} opacity={0.9} />
                <Bucket x={bx} y={by} scale={bs} swing={-0.4 * Math.sin(flight * Math.PI)} />
              </g>
            )}
          </g>
        </Layer>
      </PushIn>
    </Paper>
  );
};
