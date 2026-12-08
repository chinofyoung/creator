import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Onoda } from "../../../kit/figures/Onoda";
import { OrdersCard } from "../../../kit/figures/JungleProps";
import { BeatProps, sfxLocal } from "../timeline";
import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
import { JungleFloor } from "./parts/Jungle";

const GROUND = 1300;
const CARD = { x: 560, y: 425, s: 1.6 } as const;

/**
 * Beat 3: "His orders: never surrender." A sealed orders card rises big over a khaki sunburst; on the stamp
 * "NEVER SURRENDER" thumps onto it. Below, Onoda reads his own copy, then lowers it, stands straight and
 * gives one small, firm nod.
 */
export const Beat03Orders: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stampAt = sfxLocal(3, "stamp", 39);
  const cardIn = enter(f, 0, 14, 120);
  const cardY = interpolate(cardIn, [0, 1], [-300, CARD.y]);
  const shake = jolt(f, stampAt, 8, 10);
  // reads until just after the stamp, then stands, stern (the "shake" pose at phase 0 is the stern stand), and
  // nods once: a 3° forward dip of the whole figure about the feet
  const done = f >= stampAt + 8;
  const nodT = f - (stampAt + 12);
  const nod = nodT >= 0 && nodT < 12 ? Math.sin((nodT / 12) * Math.PI) * 3 : 0; // degrees forward, about the feet
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 900]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={CARD.x - 80} cy={CARD.y + 200} rays={26} color={ink.khaki} altColor={ink.paper} rotateDeg={raysDeg(f) * 0.5} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.05} />
          <JungleFloor y={GROUND} />
          <g transform={`rotate(${nod} 340 ${GROUND})`}>
            <Onoda x={340} y={GROUND} scale={2.05} facing="right" age={0} pose={done ? "shake" : "read"} phase={0} />
          </g>
          <OrdersCard x={CARD.x} y={cardY} scale={CARD.s} rot={-4} />
          <InkedStamp f={f} at={stampAt} text="NEVER SURRENDER" x={CARD.x - 40} y={CARD.y + 30} color={ink.brick} size={50} rotateDeg={-9} />
        </Layer>
      </PushIn>
    </Paper>
  );
};
