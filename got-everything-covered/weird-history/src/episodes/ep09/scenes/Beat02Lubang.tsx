import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Onoda } from "../../../kit/figures/Onoda";
import { PhilippinesMap } from "../../../kit/figures/JungleProps";
import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
import { enter, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
import { JungleFloor } from "./parts/Jungle";

const GROUND = 1300;
const MAP = { x: 650, y: 790, s: 1.0 } as const;

/**
 * Beat 2: "1944 · LUBANG ISLAND". A poster map of the Philippines swings up on a mustard sunburst and a brick
 * ring draws itself round Lubang. Young Onoda, crisp khaki and cap, stands to attention in front and salutes.
 */
export const Beat02Lubang: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stampAt = sfxLocal(2, "stamp", 12);
  const mapIn = enter(f, 0, 15, 100);
  const mapY = interpolate(mapIn, [0, 1], [1250, MAP.y]);
  const mapRot = interpolate(mapIn, [0, 1], [7, 2]);
  // the ring round Lubang draws on "...a Philippine island"
  const ring = smooth(ramp(f, 46, 80));
  // Onoda steps up from below the frame edge, then salutes
  const up = interpolate(enter(f, 6, 16, 90), [0, 1], [240, 0]);
  const salute = f >= 30;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[420, 1000]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={MAP.x - 100} cy={MAP.y} rays={30} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f) * 0.5} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.05} />
          <g transform={`translate(${MAP.x},${mapY}) rotate(${mapRot}) translate(${-MAP.x},${-MAP.y})`}>
            <rect x={MAP.x - 260 * MAP.s} y={MAP.y - 350 * MAP.s} width={520 * MAP.s} height={700 * MAP.s} fill={ink.outline} transform="translate(14,16)" />
            <PhilippinesMap x={MAP.x} y={MAP.y} scale={MAP.s} highlight={ring} />
          </g>
          <JungleFloor y={GROUND} />
          <g transform={`translate(0,${up})`}>
            <Onoda x={250} y={GROUND} scale={2.0} facing="right" age={0} pose={salute ? "salute" : "stand"} />
          </g>
        </Layer>
      </PushIn>
      <Layer>
        <InkedStamp f={f} at={stampAt} text="1944 · LUBANG ISLAND" x={460} y={270} color={ink.brick} size={44} rotateDeg={-3} plate />
      </Layer>
    </Paper>
  );
};
