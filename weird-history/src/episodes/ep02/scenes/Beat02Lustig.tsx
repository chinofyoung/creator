import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Stamp } from "../../../kit/Stamp";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Gentleman } from "../../../kit/figures/Gentleman";
import { BeatProps, segLocal, sfxLocal } from "../timeline";
import { enter, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { ParisSkyline } from "./parts/ParisSkyline";
import { LampPost, Pavement } from "./parts/Street";

const STREET = 1010;
const FOOT_Y = 1335;

/**
 * Beat 2: the "1925 · PARIS" tag stamps in; Victor Lustig, dapper in his pinstripes, strolls
 * in and tips his hat with a wink, in front of a Paris skyline with the tower small behind.
 */
export const Beat02Lustig: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stampAt = sfxLocal(2, "stamp", 12);
  const pIn = enter(f, 0, 14, 120);
  const x = interpolate(pIn, [0, 1], [-260, 400]);
  const tipAt = 16;
  const conMan = segLocal(2, 1); // "He was a con man."
  // a small bob as the hat comes off, and a smug lean on "con man"
  const bob = f >= tipAt ? Math.sin(Math.min(1, (f - tipAt) / 8) * Math.PI) * -10 : 0;
  const pCon = enter(f, conMan, 12, 160);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={690} cy={760} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
          <rect x={0} y={0} width={1080} height={STREET} fill="url(#ht-brick)" opacity={0.18} />
          <ParisSkyline y={STREET} seed={11} near={[120, 210]} domeAt={140} tower={{ x: 690, scale: 0.42 }} open />
          <Pavement y={STREET} />
          <LampPost x={860} y={FOOT_Y - 40} scale={1.05} />
          <g transform={`translate(0,${bob}) rotate(${pCon * -3} ${x} ${FOOT_Y})`}>
            <Gentleman
              x={x}
              y={FOOT_Y}
              scale={1.75}
              variant="lustig"
              pose={f >= tipAt ? "tipHat" : "stand"}
              expression={f >= tipAt ? "wink" : "smug"}
            />
          </g>
        </Layer>
      </PushIn>
      <Stamp text="1925 · PARIS" color={ink.brick} x={475} y={250} rotateDeg={-4} enterFrame={stampAt} fontSize={64} />
    </Paper>
  );
};
