import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { EiffelTower } from "../../../kit/figures/EiffelTower";
import { BeatProps, segLocal } from "../timeline";
import { enter, Layer, PushIn, raysDeg, SkyDefs, Sun } from "../../ep01/scenes/parts/Backdrop";
import { ParisSkyline } from "./parts/ParisSkyline";
import { HangingSign, Twinkle } from "./parts/Bits";

const STREET = 1300;
const TOWER_X = 475;
const TOWER_SCALE = 0.92;

/** Twinkles round the tower on "Still standing.": [x, y, r, delay]. */
const TWINKLES: [number, number, number, number][] = [
  [300, 520, 40, 0],
  [660, 430, 48, 4],
  [250, 800, 30, 8],
  [720, 760, 34, 11],
];

/**
 * Beat 11: the tower rises, heroic, against a setting sun and a turning brick-and-mustard
 * sunburst above a Paris skyline. Twinkles on "Still standing."; on "Still not for sale." a
 * "NOT FOR SALE" sign swings down and hangs under its great arch.
 */
export const Beat11NotForSale: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const standing = segLocal(11, 1); // "Still standing."
  const notForSale = segLocal(11, 2); // "Still not for sale."
  const pRise = enter(f, 0, 13, 90);
  const riseY = interpolate(pRise, [0, 1], [320, 0]);
  const signTop = STREET - 150 * TOWER_SCALE + riseY;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[TOWER_X, 1150]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={TOWER_X} cy={1060} rays={28} color={ink.brick} altColor={ink.mustard} rotateDeg={raysDeg(f)} />
          <Sun cx={TOWER_X} cy={1120 + riseY * 0.4} r={300} />
          <g transform={`translate(0,${riseY})`}>
            <EiffelTower x={TOWER_X} y={STREET} scale={TOWER_SCALE} />
          </g>
          <ParisSkyline y={STREET} seed={41} near={[70, 130]} domeAt={860} clear={[TOWER_X - 250, TOWER_X + 250]} farRow={false} />
          <rect x={0} y={STREET} width={1080} height={1920 - STREET} fill={ink.navy} />
          <rect x={0} y={STREET} width={1080} height={1920 - STREET} fill="url(#ht-navy)" opacity={0.5} />
          {TWINKLES.map(([x, y, r, d], i) => {
            const at = standing + d;
            if (f < at) return null;
            const p = enter(f, at, 9, 220);
            const pulse = 1 + Math.sin((f - at) / 5) * 0.08;
            return <Twinkle key={i} x={x} y={y} r={r * interpolate(p, [0, 1], [0.2, 1]) * pulse} rotateDeg={(f - at) * 2} fill={ink.paper} />;
          })}
          <HangingSign f={f} at={notForSale} x={TOWER_X} y={signTop} text="NOT FOR SALE" size={44} drop={46} spread={40} />
        </Layer>
      </PushIn>
    </Paper>
  );
};
