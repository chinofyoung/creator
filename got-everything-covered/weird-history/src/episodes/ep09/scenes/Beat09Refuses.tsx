import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Onoda } from "../../../kit/figures/Onoda";
import { BeatProps, ramp, segEndLocal, segLocal, smooth } from "../timeline";
import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Fronds, JungleBackdrop } from "./parts/Jungle";
import { RouteMap } from "./parts/RouteMap";
import { Calm } from "./parts/Calm";

const GROUND = 1300;
const MAP = { x: 470, y: 395, s: 0.78 } as const;

/**
 * Beat 9: "Onoda still wouldn't surrender. Not unless his commanding officer ordered it." In the clearing the
 * older Onoda shakes his head slowly, rifle held upright at his side. Above him a poster map card: on "Not
 * unless his commanding officer ordered it." a dotted brick line draws from Lubang back to Japan.
 */
export const Beat09Refuses: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const refuseEnd = segEndLocal(9, 0);
  const unless = segLocal(9, 1);
  // two slow head shakes through "Onoda still wouldn't surrender.", ending at rest
  const SHAKE = 26;
  const shakes = Math.min(2, Math.floor(refuseEnd / SHAKE));
  const phase = f >= 6 && f < 6 + shakes * SHAKE ? ((f - 6) / SHAKE) % 1 : 0;
  const mapIn = enter(f, 2, 15, 110);
  const mapY = interpolate(mapIn, [0, 1], [-420, MAP.y]);
  const route = smooth(ramp(f, unless + 4, unless + 56));
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[520, 1200]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <JungleBackdrop f={f} ground={GROUND} />
          <Calm mode="wary">
            <Onoda x={500} y={GROUND} scale={1.85} facing="right" age={1} pose="shake" phase={phase} />
          </Calm>
          <Fronds f={f} />
        </Layer>
      </PushIn>
      <Layer>
        <RouteMap x={MAP.x} y={mapY} route={route} rot={-2} scale={MAP.s} />
      </Layer>
    </Paper>
  );
};
