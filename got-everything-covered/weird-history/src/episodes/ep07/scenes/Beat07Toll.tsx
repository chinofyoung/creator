import React from "react";
import { AbsoluteFill } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { GeorgianHouse } from "../../../kit/figures/Georgian";
import { BeatProps, ramp, smooth } from "../timeline";
import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles } from "../../ep03/scenes/parts/Town";
import { FarRooftops, LondonSky, PorterSheet } from "./parts/London";
import { TollCard } from "./parts/Aftermath";

const HORIZON = 1060;
const STREET = 1290;
/** Ankle-deep: the still porter only just covers the doorsteps. */
const LEVEL = 34;

/**
 * Beat 7: "Eight people lost their lives."
 * Quiet. The lane after the flood, empty and still, lying ankle-deep in dark porter; where two
 * houses stood there is a low heap of rubble. A plain paper card states the toll. No figures, no
 * stamp, no slam, no SFX: the scene rises out of dark, the card fades in and out, and the only
 * motion is a very slow push and the foam drifting on the surface.
 */
export const Beat07Toll: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const rise = 1 - smooth(ramp(f, 0, 22)); // fade up from dark
  const cardIn = smooth(ramp(f, 8, 40));
  const cardOut = 1 - smooth(ramp(f, d - 30, d - 6));
  const card = Math.min(cardIn, cardOut);
  return (
    <Paper>
      <PushIn frame={f} duration={d} origin={[475, 1180]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <LondonSky horizon={HORIZON} />
          <FarRooftops y={HORIZON} spireX={640} seed={71} />
          <Cobbles y={HORIZON} seed={77} />
          <GeorgianHouse x={95} y={STREET + 10} scale={1.3} variant={0} />
          {/* where the two houses stood: one low heap of rubble */}
          <GeorgianHouse x={430} y={STREET + 12} scale={1.15} variant={2} collapse={1} />
          <GeorgianHouse x={610} y={STREET + 12} scale={1.15} variant={1} collapse={1} />
          <GeorgianHouse x={900} y={STREET + 10} scale={1.3} variant={1} />
          <PorterSheet x0={-60} x1={1140} y={STREET + 220} level={LEVEL + 220} phase={f / 900} />
          {/* a quiet, grey wash over everything: no hard contrast in this beat */}
          <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} opacity={0.18} />
        </Layer>
      </PushIn>
      {card > 0.01 && (
        <Layer style={{ opacity: card }}>
          <TollCard x={475} y={360} text="8 LIVES LOST" />
        </Layer>
      )}
      {rise > 0.01 && <AbsoluteFill style={{ backgroundColor: ink.outline, opacity: rise }} />}
    </Paper>
  );
};
