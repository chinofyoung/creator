import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Onoda } from "../../../kit/figures/Onoda";
import { Newspaper } from "../../../kit/figures/JungleProps";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Canopy, Fronds, JungleBackdrop } from "./parts/Jungle";

const GROUND = 1300;
const ONODA = { x: 600, s: 1.9 } as const;

/**
 * Beat 4: "In 1945, the war ended. But he didn't believe it." Deep in the jungle Onoda keeps watch, hand
 * shading his eyes. On "the war ended" a "WAR ENDS" newspaper flutters in from the left on the wind,
 * high over his head, and fades away before it reaches him: he never sees it. On "But he didn't believe it."
 * the camera eases in on him, still watching.
 */
export const Beat04WarEnds: React.FC<BeatProps> = ({ beatFrame: f }) => {
  const paperAt = sfxLocal(4, "paper", 51);
  const doubt = segLocal(4, 2); // "But he didn't believe it."
  // the paper's flight: in from the left, fluttering, gone (faded) before its type passes x ≈ 850
  const fly = ramp(f, paperAt - 12, paperAt + 46);
  const px = interpolate(fly, [0, 1], [-260, 640]);
  const py = 560 + Math.sin(fly * Math.PI * 2.2) * 60 + fly * 80;
  const prot = Math.sin(fly * Math.PI * 3) * 16 - 6;
  const pflip = 0.75 + 0.25 * Math.cos(fly * Math.PI * 4); // the sheet flutters edge-on and back
  const pop = fly <= 0 || fly >= 1 ? 0 : interpolate(fly, [0, 0.1, 0.72, 1], [0, 1, 1, 0]);
  // a slow ease in on Onoda for the last line
  const zoom = 1 + 0.08 * smooth(ramp(f, doubt - 6, doubt + 40));
  return (
    <Paper>
      <Layer>
        <HalftoneDefs />
        <SkyDefs />
        <g transform={`translate(${ONODA.x},1150) scale(${zoom}) translate(${-ONODA.x},-1150)`}>
          <JungleBackdrop f={f} ground={GROUND} />
          <Onoda x={ONODA.x} y={GROUND} scale={ONODA.s} facing="left" age={0.02} pose="watch" />
          <Fronds f={f} />
          <Canopy f={f} />
        </g>
        {pop > 0 && (
          <g opacity={pop} transform={`translate(${px},${py}) scale(${pflip},1) translate(${-px},${-py})`}>
            <Newspaper x={px} y={py} scale={0.85} rot={prot} />
          </g>
        )}
      </Layer>
    </Paper>
  );
};
