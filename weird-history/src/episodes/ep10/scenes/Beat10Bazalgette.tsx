import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { bodyFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Bazalgette } from "../../../kit/figures/Victorian";
import { SEWER_MAIN_DEPTH, SewerCrossSection } from "../../../kit/figures/StinkProps";
import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
import { enter, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { InkedStamp } from "../../ep05/scenes/parts/Rivals";

const SEC = { x: 520, y: 640, w: 900 } as const;
const MAIN_Y = SEC.y + SEWER_MAIN_DEPTH * SEC.w;
const BZ = { x: 170, s: 0.95 } as const;
/** Zoom-in framing before the pull-back: Bazalgette's middle (FOCUS) sits at screen SPOT, ZOOM× up. */
const ZOOM = 2.2;
const FOCUS: [number, number] = [BZ.x + 20, SEC.y - 190];
const SPOT: [number, number] = [290, 920];

/**
 * Beat 10, the payoff. "Engineer Joseph Bazalgette": tight on Bazalgette standing proud on a London street, rolled plan
 * held up like a baton, over a turning mustard sunburst, with a brick name ribbon. The camera pulls back to show the
 * whole street, and on the dig sfx the ground is cut away in a growing circle from the great egg-shaped main outward,
 * revealing his brick tunnels branching under the houses ("built over a thousand miles of sewers"), with clods of earth
 * flying off the reveal edge. A brick "1,000+ MILES" tag thumps on above the rooftops.
 */
export const Beat10Bazalgette: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const digAt = sfxLocal(10, "dig", 58);
  const pull = smooth(ramp(f, digAt - 20, digAt + 4));
  const z = ZOOM + (1 - ZOOM) * pull;
  const tx = (SPOT[0] - ZOOM * FOCUS[0]) * (1 - pull);
  const ty = (SPOT[1] - ZOOM * FOCUS[1]) * (1 - pull);
  const reveal = smooth(ramp(f, digAt, digAt + 62));
  const milesAt = digAt + 34;
  const nameIn = enter(f, 4, 12, 170);
  const nameOut = smooth(ramp(f, digAt - 20, digAt - 8));
  // the reveal circle's edge on screen (SewerCrossSection: r = reveal × 1050 local, local = width / 1000)
  const edgeR = reveal * 1050 * (SEC.w / 1000);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 900]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <g transform={`translate(${tx},${ty}) scale(${z})`}>
            <Sunburst cx={BZ.x + 60} cy={SEC.y - 220} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
            <rect x={-400} y={-400} width={1900} height={2800} fill="url(#ht-ink)" opacity={0.05} />
            <SewerCrossSection x={SEC.x} y={SEC.y} width={SEC.w} reveal={reveal} />
            {/* clods of earth flung off the reveal's edge while it grows */}
            {reveal > 0.02 &&
              reveal < 0.98 &&
              [0, 1, 2, 3, 4, 5].map((i) => {
                const a = -Math.PI / 2 + (i - 2.5) * 0.9 + Math.sin(f / 6 + i) * 0.1;
                const r = edgeR + ((f * 3 + i * 17) % 40);
                const cx = SEC.x + Math.cos(a) * r;
                const cy = MAIN_Y + Math.sin(a) * r;
                const inside = cx > SEC.x - SEC.w / 2 && cx < SEC.x + SEC.w / 2 && cy > SEC.y + 40 && cy < SEC.y + 0.95 * SEC.w;
                return inside ? <circle key={i} cx={cx} cy={cy} r={9 + (i % 3) * 3} fill={ink.khaki} stroke={ink.outline} strokeWidth={4} /> : null;
              })}
            <Bazalgette x={BZ.x} y={SEC.y + 6} scale={BZ.s} facing="right" pose="proud" />
          </g>
        </Layer>
      </PushIn>
      <Layer>
        {nameOut < 1 && (
          <g opacity={1 - nameOut} transform={`translate(${interpolate(nameIn, [0, 1], [-900, 0])},0)`}>
            <path d="M100,294 L840,280 L822,340 L840,400 L100,386 L118,340 Z" fill={ink.outline} transform="translate(8,9)" />
            <path d="M100,294 L840,280 L822,340 L840,400 L100,386 L118,340 Z" fill={ink.brick} stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
            <text x={470} y={364} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={64} letterSpacing={4} fill={ink.paper}>
              JOSEPH BAZALGETTE
            </text>
            <text x={470} y={452} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={40} letterSpacing={8} fill={ink.outline}>
              ENGINEER
            </text>
          </g>
        )}
        <InkedStamp f={f} at={milesAt} text="1,000+ MILES" x={590} y={300} color={ink.brick} size={62} rotateDeg={-4} plate />
      </Layer>
    </Paper>
  );
};
