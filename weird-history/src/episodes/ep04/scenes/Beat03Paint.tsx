import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { bodyFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { MolassesTank, TANK_RADIUS } from "../../../kit/figures/MolassesTank";
import { BeatProps, ramp, segLocal, smooth } from "../timeline";
import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { WinterSky } from "./parts/Boston";

const TANK_X = 520;
const TANK_Y = 1590;
const TANK_S = 2.6;
/** The LEAKS? notice, in tank-local units: centre and size. */
const TAG = { x: 60, y: -400, w: 150, h: 54, rot: -5 };

/**
 * Beat 3: close on the tank wall. Dark drips ooze from the seams; on "the company painted it
 * brown" a roller sweeps a brown coat over them, left to right, and paints over a pinned
 * "LEAKS?" notice. Quiet and matter-of-fact: no gag.
 */
export const Beat03Paint: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const paintAt = segLocal(3, 1) + 4; // "the company painted it brown to hide the drips."
  const leak = interpolate(smooth(ramp(f, 0, 40)), [0, 1], [0.45, 1]);
  const paint = smooth(ramp(f, paintAt, paintAt + 66));
  const R = TANK_RADIUS;
  const paintX = -R - 8 + paint * (2 * R + 16); // the tank's wet edge, tank-local
  const tagIn = enter(f, 10, 12, 170);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 800]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <WinterSky horizon={1500} />
          <MolassesTank x={TANK_X} y={TANK_Y} scale={TANK_S} leak={leak} paint={paint} />
          <g transform={`translate(${TANK_X},${TANK_Y}) scale(${TANK_S})`}>
            <defs>
              <clipPath id="ep04-b3-tagclip">
                <rect x={paintX + 4} y={-600} width={600} height={800} />
              </clipPath>
            </defs>
            {tagIn > 0.01 && paint < 0.99 && (
              <g clipPath="url(#ep04-b3-tagclip)">
                <g transform={`translate(${TAG.x},${TAG.y}) rotate(${TAG.rot}) scale(${0.6 + 0.4 * tagIn})`} opacity={Math.min(1, tagIn * 2)}>
                  <rect x={-TAG.w / 2 + 3} y={-TAG.h / 2 + 4} width={TAG.w} height={TAG.h} fill={ink.outline} />
                  <rect x={-TAG.w / 2} y={-TAG.h / 2} width={TAG.w} height={TAG.h} fill={ink.paper} stroke={ink.outline} strokeWidth={2.6} />
                  <rect x={-TAG.w / 2 + 5} y={-TAG.h / 2 + 5} width={TAG.w - 10} height={TAG.h - 10} fill="none" stroke={ink.brick} strokeWidth={1.4} />
                  <text x={0} y={13} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={36} letterSpacing={2} fill={ink.brick}>
                    LEAKS?
                  </text>
                  {/* tacks */}
                  <circle cx={-TAG.w / 2 + 9} cy={-TAG.h / 2 + 8} r={3.2} fill={ink.mustard} stroke={ink.outline} strokeWidth={1.2} />
                  <circle cx={TAG.w / 2 - 9} cy={-TAG.h / 2 + 8} r={3.2} fill={ink.mustard} stroke={ink.outline} strokeWidth={1.2} />
                </g>
              </g>
            )}
          </g>
        </Layer>
      </PushIn>
    </Paper>
  );
};
