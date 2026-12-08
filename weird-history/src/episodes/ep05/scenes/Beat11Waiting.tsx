import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { ItalianSoldier, SOLDIER_SEAT_Y } from "../../../kit/figures/ItalianSoldier";
import { Well, WELL_SEAT_Y } from "../../../kit/figures/Bucket";
import { TwoTowers } from "../../../kit/figures/ItalianCities";
import { BeatProps, ramp } from "../timeline";
import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Hills, Plain, Swoosh } from "./parts/Italy";
import { DuskSky, Leaf } from "./parts/Stage";

const HORIZON = 1010;
const W_X = 560;
const W_Y = 1330;
const W_S = 1.2;
const S_S = 1.0;
/** Camera framing: the well and its sitter fill the frame (soldier reads at ~1.3). */
const ZOOM = 1.3;

/**
 * Beat 11: "Bologna is still waiting." Dusk over the plain, the sun half-set behind Bologna's Two
 * Towers. A lone Bologna soldier sits glumly on the rim of the empty well, its hook swinging with
 * nothing on it. A dry leaf tumbles past, tumbleweed-style. He sighs. The camera creeps in.
 */
export const Beat11Waiting: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const leafT = ramp(f, 8, 66);
  const lx = -80 + leafT * 1260;
  const ly = 1230 - Math.abs(Math.sin(leafT * Math.PI * 3)) * 90;
  const sighAt = 52;
  const sigh = ramp(f, sighAt, sighAt + 26);
  const slump = Math.sin(Math.min(1, ramp(f, sighAt - 4, sighAt + 8)) * Math.PI) * 10;
  const seatX = W_X - 60 * W_S;
  const seatY = W_Y + WELL_SEAT_Y * W_S - SOLDIER_SEAT_Y * S_S;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[seatX, seatY - 200]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <g transform={`translate(${W_X},${W_Y}) scale(${ZOOM}) translate(${-W_X},${-W_Y})`}>
            <DuskSky horizon={HORIZON} sun={[300, HORIZON - 30]} sunR={170} />
            <TwoTowers x={790} y={HORIZON + 14} scale={0.55} facing="left" />
            <Hills y={HORIZON} seed={52} amp={22} />
            <Plain y={HORIZON} seed={23} />
            <rect x={0} y={HORIZON} width={1080} height={1920 - HORIZON} fill={ink.brick} opacity={0.18} />
            <ellipse cx={W_X} cy={W_Y + 6} rx={260} ry={28} fill={ink.outline} opacity={0.3} />
            <Well x={W_X} y={W_Y} scale={W_S} hasBucket={false} swing={Math.sin(f / 14) * 0.35} />
            <g transform={`translate(0,${slump})`}>
              <ItalianSoldier x={seatX} y={seatY} scale={S_S} city="bologna" pose="sit" seat={false} expression="glum" variant={0} />
            </g>
            {/* the sigh: a little puff drifting up from him */}
            {sigh > 0 && sigh < 1 && (
              <g opacity={Math.sin(sigh * Math.PI)} transform={`translate(${seatX + 70 + sigh * 40},${seatY - 250 - sigh * 60})`}>
                <path d="M-34,0 Q-40,-26 -14,-28 Q-4,-48 20,-36 Q44,-38 40,-12 Q52,8 28,12 Q10,24 -10,12 Q-36,18 -34,0Z" fill={ink.paper} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
              </g>
            )}
            {leafT > 0 && leafT < 1 && (
              <g>
                <Swoosh x={lx - 70} y={ly} dir={-1} n={2} len={60} opacity={0.6} />
                <Leaf x={lx} y={ly} rot={leafT * 900} s={1} color={ink.mustard} />
              </g>
            )}
          </g>
        </Layer>
      </PushIn>
    </Paper>
  );
};
