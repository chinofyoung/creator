import React from "react";
import { AbsoluteFill } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { bodyFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Tenements, Wagon } from "../../../kit/figures/Boston1919";
import { MolassesPool } from "../../../kit/figures/MolassesWave";
import { BeatProps, ramp, segLocal, smooth } from "../timeline";
import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles } from "../../ep03/scenes/parts/Town";
import { FarSkyline, WinterSky } from "./parts/Boston";

const HORIZON = 1180;
const STREET = 1262;
/** The still flood: its surface sits just over the tenements' stoops (14 units × 1.3). */
const SURFACE = STREET - 24;
const POOL_BOTTOM = STREET + 200;

/**
 * Beat 7: "Twenty-one people died. About a hundred and fifty were hurt."
 * Quiet. The same street after the wave, empty and still, drowned in dark molasses up to the
 * doorsteps, the overturned wagon half sunk in it. A plain paper card states the toll. No stamp,
 * no slam, no SFX: the scene rises out of dark, the card fades in and out, and the only motion
 * is a very slow push and the glints drifting on the surface.
 */
export const Beat07Toll: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const rise = 1 - smooth(ramp(f, 0, 22)); // fade up from dark
  const cardIn = smooth(ramp(f, 8, 40));
  const line2In = smooth(ramp(f, segLocal(7, 1) - 6, segLocal(7, 1) + 22));
  const cardOut = 1 - smooth(ramp(f, d - 30, d - 6));
  const card = Math.min(cardIn, cardOut);
  return (
    <Paper>
      <PushIn frame={f} duration={d} origin={[475, 1150]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <WinterSky horizon={HORIZON} />
          <FarSkyline y={HORIZON - 40} steepleX={760} />
          <Tenements x={-150} y={STREET} scale={1.3} variant={1} />
          <Tenements x={520} y={STREET} scale={1.34} variant={2} />
          <Tenements x={1190} y={STREET} scale={1.28} variant={0} />
          <Cobbles y={STREET} seed={71} />
          {/* the overturned wagon, half sunk */}
          <Wagon x={650} y={STREET + 120} scale={0.7} tip={1} />
          <MolassesPool x={540} y={POOL_BOTTOM} width={1180} level={POOL_BOTTOM - SURFACE} phase={f / 600} />
          {/* a quiet, grey wash over everything: no hard contrast in this beat */}
          <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} opacity={0.16} />
        </Layer>
      </PushIn>
      {card > 0.01 && (
        <Layer style={{ opacity: card }}>
          <g transform="translate(475,340)">
            <rect x={-350 + 10} y={-150 + 12} width={700} height={300} fill={ink.outline} opacity={0.85} />
            <rect x={-350} y={-150} width={700} height={300} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
            <rect x={-330} y={-130} width={660} height={260} fill="none" stroke={ink.outline} strokeWidth={2} opacity={0.5} />
            <text x={0} y={-12} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={92} letterSpacing={4} fill={ink.outline}>
              21 LIVES LOST
            </text>
            <g opacity={line2In}>
              <path d="M-60,26 L60,26" stroke={ink.outline} strokeWidth={3} opacity={0.6} />
              <text x={0} y={102} textAnchor="middle" fontFamily={bodyFont} fontWeight={500} fontSize={64} letterSpacing={4} fill={ink.navy}>
                ~150 INJURED
              </text>
            </g>
          </g>
        </Layer>
      )}
      {rise > 0.01 && <AbsoluteFill style={{ backgroundColor: ink.outline, opacity: rise }} />}
    </Paper>
  );
};
