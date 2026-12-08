import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { ShoreMemorial } from "../../../kit/figures/JungleProps";
import { BeatProps, ramp } from "../timeline";
import { Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { DuskSky, IslandSilhouette, Shore } from "./parts/Dusk";

const HORIZON = 1060;
const SHORE = 1250;

/**
 * Beat 7: "Tragically, about thirty islanders were killed during his long holdout." Sober and still. Lubang at
 * dusk as a dark silhouette across the water; on the near shore, a quiet row of small candles and flowers.
 * No figures, no weapons, no SFX, no camera move: the only motion is the slow candle flicker. The scene eases
 * in from a slight dim, then holds through the pause after the line.
 */
export const Beat07Memorial: React.FC<BeatProps> = ({ beatFrame: f }) => {
  const dim = 0.45 * (1 - ramp(f, 0, 14));
  return (
    <Paper>
      <Layer>
        <HalftoneDefs />
        <SkyDefs />
        <DuskSky horizon={HORIZON} />
        <IslandSilhouette horizon={HORIZON} />
        <Shore y={SHORE} />
        <ShoreMemorial x={475} y={SHORE + 34} width={560} scale={1.4} flicker={(f / 60) % 1} />
        {dim > 0 && <rect x={0} y={0} width={1080} height={1920} fill={ink.outline} opacity={dim} />}
      </Layer>
    </Paper>
  );
};
