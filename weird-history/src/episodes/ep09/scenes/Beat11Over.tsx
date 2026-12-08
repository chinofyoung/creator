import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Onoda } from "../../../kit/figures/Onoda";
import { JungleLayer } from "../../../kit/figures/JungleProps";
import { BeatProps, ramp, segLocal, smooth } from "../timeline";
import { Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { JungleFloor, swayOf } from "./parts/Jungle";
import { GroundRifle, PresentingOnoda } from "./parts/Present";
import { Calm } from "./parts/Calm";

const GROUND = 1300;
/** Sun and figure share one centre line, as in the hook (beat 1): a bookend, now in colour and at sunrise. */
const SUN_X = 475;

const ONODA_X = SUN_X - 20;
const S = 2.1;
/** Crossfade length from the salute to the presentation. */
const XFADE = 8;

/**
 * Beat 11: "After twenty-nine years, Hiroo Onoda's war was finally over." The older Onoda salutes on "After
 * twenty-nine years,". On "Hiroo Onoda's war was finally over." the salute softly crossfades into the
 * presentation: upright, head a little bowed, he holds his sheathed sword out horizontally in both hands
 * toward the frame edge, his rifle laid down flat at his feet. Calm face throughout (no scowl, no grin). Through
 * the final hold he settles into a very slight further bow while the sunrise keeps widening. Behind him the hook's navy sunburst gives way to a pale sunrise that widens out from the sun: the sun climbs over a
 * dark tree line. Quiet: no SFX, only a slow push-in.
 */
export const Beat11Over: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const over = segLocal(11, 1);
  const x = smooth(ramp(f, over, over + XFADE));
  const settle = smooth(ramp(f, over + XFADE, durationInFrames)) * 1.6; // degrees forward, about the feet
  const soft = smooth(ramp(f, 24, durationInFrames));
  const sunY = interpolate(smooth(ramp(f, 10, 170)), [0, 1], [GROUND + 140, GROUND - 330]);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[520, 1100]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          {/* the hook's navy rays, fading out */}
          <Sunburst cx={SUN_X} cy={sunY} rays={28} color={ink.navy} altColor={ink.paper} rotateDeg={raysDeg(f) * 0.3} />
          {/* the sunrise: pale paper sky and soft mustard rays, revealed in a circle that widens out from the sun
              (a radial wipe rather than a crossfade, so the navy never muddies into grey) */}
          <defs>
            <clipPath id="ep09-sunrise">
              <circle cx={SUN_X} cy={sunY} r={soft * 1500} />
            </clipPath>
          </defs>
          <g clipPath="url(#ep09-sunrise)">
            <rect x={-100} y={-100} width={1280} height={GROUND + 100} fill={ink.paper} />
            <g opacity={0.35}>
              <Sunburst cx={SUN_X} cy={sunY} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f) * 0.3} />
            </g>
          </g>
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.05} />
          {/* the rising sun */}
          <circle cx={SUN_X + 10} cy={sunY + 10} r={210} fill={ink.outline} />
          <circle cx={SUN_X} cy={sunY} r={210} fill={ink.brick} />
          <circle cx={SUN_X} cy={sunY} r={168} fill={ink.mustard} />
          <circle cx={SUN_X} cy={sunY} r={168} fill="url(#ht-brick)" opacity={0.2} />
          <circle cx={SUN_X} cy={sunY} r={210} fill="none" stroke={ink.outline} strokeWidth={7} />
          {/* a dark tree line on the horizon, in front of the sun */}
          <g filter="url(#silhouette)">
            <JungleLayer x={540} y={GROUND + 20} width={1500 / 0.7} depth={0.6} scale={0.7} seed={29} sway={swayOf(f, 0.3)} />
          </g>
          <JungleFloor y={GROUND} />
          {x > 0 && (
            <g opacity={x}>
              <GroundRifle x={ONODA_X + 30} y={GROUND} scale={S * 0.9} />
            </g>
          )}
          {x < 1 && (
            <g opacity={1 - x}>
              <Calm mode="calm">
                <Onoda x={ONODA_X} y={GROUND} scale={S} facing="right" age={1} pose="salute" />
              </Calm>
            </g>
          )}
          {x > 0 && (
            <g opacity={x} transform={`rotate(${settle} ${ONODA_X} ${GROUND})`}>
              <PresentingOnoda x={ONODA_X} y={GROUND} scale={S} />
            </g>
          )}
        </Layer>
      </PushIn>
    </Paper>
  );
};
