import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { HERALD_SCROLL, ItalianSoldier } from "../../../kit/figures/ItalianSoldier";
import { BeatProps, segLocal, sfxLocal } from "../timeline";
import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Plain } from "./parts/Italy";
import { InkedStamp } from "./parts/Rivals";

const GROUND = 1330;
const H_X = 690;
const H_S = 2.5;
const LINES = ["RETURN", "OUR", "BUCKET"];

/**
 * Beat 4: a big Bologna herald holds up his scroll, its demand lettering itself in word by word on
 * "Bologna demanded it back." — RETURN / OUR / BUCKET. On "Modena said no." a small Modenese
 * soldier pops up, arms proud, and a mustard "NO." stamp slams across the scroll on the stamp sfx.
 * The herald's face falls.
 */
export const Beat04Demand: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stampAt = sfxLocal(4, "stamp", 127);
  const demand = segLocal(4, 1); // "Bologna demanded it back."
  const no = segLocal(4, 2); // "Modena said no."
  const hIn = enter(f, 0, 13, 120);
  const hy = interpolate(hIn, [0, 1], [700, 0]);
  const shown = LINES.filter((_, i) => f >= demand + 2 + i * 13).length;
  const mIn = enter(f, no - 6, 10, 170);
  const my = interpolate(mIn, [0, 1], [420, 0]);
  const shake = jolt(f, stampAt, 16, 12);
  // scroll centre on screen (the herald faces left, so the scroll sits on his left)
  const sx = H_X - (HERALD_SCROLL.x + HERALD_SCROLL.width / 2) * H_S;
  const sy = GROUND + (HERALD_SCROLL.y + HERALD_SCROLL.height / 2) * H_S;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[sx, sy]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={sx} cy={sy} rays={26} color={ink.brick} altColor={ink.paper} rotateDeg={raysDeg(f)} />
          <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} opacity={0.55} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-brick)" opacity={0.18} />
          <Plain y={GROUND - 10} seed={12} />
          <g transform={`translate(0,${hy})`}>
            <ItalianSoldier
              x={H_X}
              y={GROUND + 40}
              scale={H_S}
              city="bologna"
              pose="herald"
              facing="left"
              expression={f >= stampAt + 4 ? "glum" : "proud"}
              variant={1}
              scrollText={shown > 0 ? LINES.slice(0, shown) : [" "]}
            />
          </g>
          {mIn > 0.01 && (
            <g transform={`translate(0,${my})`}>
              <ItalianSoldier x={130} y={GROUND + 60} scale={1.1} city="modena" pose="stand" facing="right" expression="proud" variant={0} />
            </g>
          )}
        </Layer>
      </PushIn>
      <Layer>
        <InkedStamp f={f} at={stampAt} text="NO." x={sx} y={sy + 10} color={ink.mustard} size={200} rotateDeg={-14} />
      </Layer>
    </Paper>
  );
};
