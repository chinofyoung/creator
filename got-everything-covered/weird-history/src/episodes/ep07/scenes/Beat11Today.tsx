import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Plaque, TheatreFacade } from "../../../kit/figures/Georgian";
import { BeatProps, ramp, segLocal, smooth } from "../timeline";
import { Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { EveningSky, ModernBlock, Passerby, Pavement, StreetLamp } from "./parts/Today";

const STREET = 1262;
const THEATRE = { x: 585, s: 1.05 };
const PLAQUE = { x: 150, y: 1040, s: 1.4 };
/** Push-in on "Few who pass by…": about the plaque's side, so the marquee type stays left of x 950. */
const ZOOM = { to: 1.12, o: [170, 1000] as [number, number] };

/** Passers-by: [start x, foot y, height, speed px/f, coat, bag?, long coat?, phase offset]. */
const WALKERS: [number, number, number, number, string, boolean, boolean, number][] = [
  [-40, STREET + 30, 128, 1.25, ink.navy2, false, true, 0],
  [380, STREET + 26, 120, -1.1, ink.brick, true, false, 0.4],
  [820, STREET + 34, 132, -1.3, ink.khaki, false, true, 0.7],
  [160, STREET + 62, 146, 1.05, ink.brick, false, false, 0.2],
  [1000, STREET + 66, 150, -1.2, ink.navy, true, true, 0.55],
];

/**
 * Beat 11: "Today, a theatre stands where the brewery was. Few who pass by know what happened here."
 * Evening on the same spot now: a generic theatre front (no real name or logo) whose marquee bulbs
 * light in a chase, plain modern blocks either side, a street lamp. Tiny passers-by stroll past in
 * both directions without looking up. On "Few who pass by…" the camera eases toward the small
 * round plaque on the neighbouring wall, and a glint crosses it.
 */
export const Beat11Today: React.FC<BeatProps> = ({ beatFrame: f }) => {
  const few = segLocal(11, 2); // "Few who pass by know what happened here."
  const lights = ramp(f, 4, 44);
  const push = smooth(ramp(f, few - 10, few + 60));
  const z = interpolate(push, [0, 1], [1, ZOOM.to]);
  const glint = ramp(f, few + 24, few + 58);
  const cam = `translate(${ZOOM.o[0]},${ZOOM.o[1]}) scale(${z}) translate(${-ZOOM.o[0]},${-ZOOM.o[1]})`;
  return (
    <Paper>
      <Layer>
        <HalftoneDefs />
        <SkyDefs />
        <g transform={cam}>
          <EveningSky horizon={STREET} />
          <ModernBlock x0={-60} x1={262} top={560} y={STREET} fill={ink.brick} seed={5} />
          <ModernBlock x0={850} x1={1140} top={640} y={STREET} fill={ink.navy2} seed={9} />
          <TheatreFacade x={THEATRE.x} y={STREET} scale={THEATRE.s} lights={lights} />
          <Plaque x={PLAQUE.x} y={PLAQUE.y} scale={PLAQUE.s} glint={glint} />
          <Pavement y={STREET} />
          <StreetLamp x={965} y={STREET + 40} h={520} />
          {WALKERS.map(([x0, y, h, v, coat, bag, long, ph], i) => (
            <Passerby key={i} x={x0 + v * f} y={y} h={h} phase={(f / 34 + ph) % 1} dir={v > 0 ? 1 : -1} coat={coat} bag={bag} long={long} />
          ))}
        </g>
      </Layer>
    </Paper>
  );
};
