import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { ItalianSoldier } from "../../../kit/figures/ItalianSoldier";
import { Ghirlandina, TwoTowers } from "../../../kit/figures/ItalianCities";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { CityName, Plain } from "./parts/Italy";
import { Divider, GlareBeams, InkedStamp } from "./parts/Rivals";

const GROUND = 1290;
const MID = 540;
const S_SCALE = 0.95;

/**
 * Beat 2: split screen. Left, Modena in mustard and navy under the Ghirlandina; right, Bologna in
 * brick and paper under the Two Towers. A soldier of each city glares across the jagged dividing
 * line; on "And they could not stand each other." they lean in and the glares crackle at the seam.
 * "1325 · NORTHERN ITALY" stamps in on the stamp sfx.
 */
export const Beat02Rivals: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stampAt = sfxLocal(2, "stamp", 12);
  const hate = segLocal(2, 1); // "And they could not stand each other."
  const inL = enter(f, 0, 14, 120);
  const inR = enter(f, 4, 14, 120);
  const lx = interpolate(inL, [0, 1], [-560, 0]);
  const rx = interpolate(inR, [0, 1], [560, 0]);
  const lean = smooth(ramp(f, hate - 4, hate + 12));
  const glare = ramp(f, hate + 4, hate + 14);
  const step = 16 * lean; // each soldier edges toward the line
  // a hot little tremble once they square up
  const tremble = lean > 0.9 ? Math.sin(f * 2.3) * 2.5 : 0;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[MID, 1000]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <defs>
            <clipPath id="ep05-b2-left">
              <path d={`M-10,0 L${MID + 30},0 L${MID - 20},640 L${MID + 30},1180 L${MID - 30},1920 L-10,1920Z`} />
            </clipPath>
            <clipPath id="ep05-b2-right">
              <path d={`M1090,0 L${MID + 30},0 L${MID - 20},640 L${MID + 30},1180 L${MID - 30},1920 L1090,1920Z`} />
            </clipPath>
          </defs>
          {/* Modena: navy sky, mustard halftone sun-glow, the Ghirlandina */}
          <g transform={`translate(${lx},0)`} clipPath="url(#ep05-b2-left)">
            <rect x={-10} y={0} width={MID + 60} height={GROUND} fill={ink.navy} />
            <circle cx={260} cy={760} r={420} fill="url(#ht-mustard)" opacity={0.45} />
            <Ghirlandina x={150} y={GROUND + 10} scale={0.9} />
            <Plain y={GROUND} seed={3} fill={ink.mustard} />
          </g>
          {/* Bologna: paper sky with a brick halftone glow, the Two Towers */}
          <g transform={`translate(${rx},0)`} clipPath="url(#ep05-b2-right)">
            <rect x={MID - 40} y={0} width={600} height={GROUND} fill={ink.paper} />
            <circle cx={820} cy={760} r={420} fill="url(#ht-brick)" opacity={0.4} />
            <TwoTowers x={880} y={GROUND + 10} scale={0.92} facing="left" />
            <Plain y={GROUND} seed={6} fill={ink.brick} />
          </g>
          <Divider mid={MID} />
          <g transform={`translate(${lx},0)`}>
            <ItalianSoldier x={300 + step + tremble} y={GROUND + 40} scale={S_SCALE} city="modena" pose="stand" expression="glum" banner variant={0} />
          </g>
          <g transform={`translate(${rx},0)`}>
            <ItalianSoldier x={790 - step - tremble} y={GROUND + 40} scale={S_SCALE} city="bologna" pose="stand" facing="left" expression="glum" banner variant={2} />
          </g>
          <GlareBeams x0={300 + step + 40} x1={790 - step - 40} y={GROUND + 40 - 236 * S_SCALE} t={glare} f={f} />
          <g transform={`translate(${lx},0)`}>
            <CityName x={265} y={560} text="MODENA" fill={ink.mustard} size={104} rotateDeg={-4} />
          </g>
          <g transform={`translate(${rx},0)`}>
            <CityName x={735} y={560} text="BOLOGNA" fill={ink.brick} size={100} rotateDeg={4} />
          </g>
        </Layer>
      </PushIn>
      <Layer>
        <InkedStamp f={f} at={stampAt} text="1325 · NORTHERN ITALY" x={475} y={280} color={ink.brick} size={56} rotateDeg={-3} plate />
      </Layer>
    </Paper>
  );
};
