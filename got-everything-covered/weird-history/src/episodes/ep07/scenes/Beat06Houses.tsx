import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { GeorgianHouse, PubFront } from "../../../kit/figures/Georgian";
import { BeerWave } from "../../../kit/figures/BeerWave";
import { ParentScale } from "../../../kit/figures/shared";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { jolt, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles } from "../../ep03/scenes/parts/Town";
import { SpeedStreaks } from "../../ep04/scenes/parts/Boston";
import { FarRooftops, LondonSky, PorterSheet } from "./parts/London";

const HORIZON = 1060;
const STREET = 1290;
const GROUND = STREET + 28;
const H1: [number, number, 0 | 1 | 2] = [360, 1.2, 0];
const H2: [number, number, 0 | 1 | 2] = [590, 1.2, 1];
const PUB_X = 1560;
const PUB_S = 1.35;
/** World x of the pub's side wall (the front's left corner minus the receding side, PubFront: 170 + 140). */
const PUB_SIDE = PUB_X - 310 * PUB_S;
/** The street is magnified Z× about (0, GROUND) so it fills the frame. */
const Z = 1.2;
/** Final camera offset (screen px, applied outside the zoom): the breached side wall lands at x ~190. */
const CAM_END = 190 - Z * PUB_SIDE;

/**
 * Beat 6: "It knocked down two houses," the wave slams into two rookery houses and they fold down,
 * one after the other, into rubble (on the wall sfx). The camera follows the wave right to the
 * Tavistock Arms: "and crashed through the wall of a pub" — its side wall bursts open and porter
 * pours through. The street is empty; no people anywhere in frame.
 */
export const Beat06Houses: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const wall = sfxLocal(6, "wall", 15);
  const pub = segLocal(6, 1); // "and crashed through the wall of a pub."
  const hitPub = pub + 4;
  const waveX = interpolate(f, [0, wall, hitPub, durationInFrames], [-380, -60, PUB_SIDE - 470, PUB_SIDE - 380], {
    extrapolateRight: "clamp",
  });
  const waveS = 1.12;
  const progress = 0.6 + 0.4 * ramp(f, 0, hitPub);
  // the wave spends itself on the pub: lower and flatter once it hits
  const height = interpolate(f, [0, hitPub, hitPub + 45], [0.85, 0.85, 0.6], { extrapolateRight: "clamp" });
  const c1 = smooth(ramp(f, wall - 2, wall + 26));
  const c2 = smooth(ramp(f, wall + 9, wall + 37));
  const breach = smooth(ramp(f, hitPub - 2, hitPub + 30));
  const cam = interpolate(smooth(ramp(f, wall + 20, hitPub - 4)), [0, 1], [0, CAM_END]);
  const shake = [jolt(f, wall, 18, 14), jolt(f, wall + 10, 12, 12), jolt(f, hitPub, 18, 14)].reduce((a, b) => [a[0] + b[0], a[1] + b[1]]);
  const toe = waveX + 430 * waveS;
  const tail = waveX + (-470 + 70) * waveS;
  return (
    <Paper>
      <Layer>
        <HalftoneDefs />
        <SkyDefs />
        <g transform={`translate(${shake[0]},${shake[1]})`}>
          <LondonSky horizon={HORIZON} />
          <g transform={`translate(${cam * 0.3},0)`}>
            <FarRooftops y={HORIZON} spireX={1300} seed={65} />
            <g transform="translate(1080,0)">
              <FarRooftops y={HORIZON} spireX={-200} seed={66} />
            </g>
          </g>
          {/* the cobbles pan with the camera but are not zoomed, so their tiles meet without a seam */}
          <g transform={`translate(${cam},0)`}>
            {[0, 1, 2, 3].map((k) => (
              <g key={k} transform={`translate(${k * 1080},0)`}>
                <Cobbles y={GROUND - (GROUND - STREET) * Z} seed={53} />
              </g>
            ))}
          </g>
          <ParentScale.Provider value={Z}>
            <g transform={`translate(${cam},0) translate(0,${GROUND}) scale(${Z}) translate(0,${-GROUND})`}>
                <GeorgianHouse x={130} y={STREET} scale={1.15} variant={2} />
                <GeorgianHouse x={840} y={STREET} scale={1.12} variant={2} />
                <GeorgianHouse x={1960} y={STREET} scale={1.15} variant={0} />
                <PorterSheet x0={-420} x1={tail} y={GROUND} level={46} phase={f / 90} />
                <SpeedStreaks x0={toe - 40} x1={toe + 240} y0={GROUND - 400} y1={GROUND - 30} t={f} n={7} seed={7} opacity={0.8 * (1 - breach)} />
                <BeerWave x={waveX} y={GROUND} scale={waveS} progress={progress} height={height} />
                {/* the houses and the pub are drawn over the wave, so they are seen being struck */}
                <GeorgianHouse x={H1[0]} y={GROUND - 20} scale={H1[1]} variant={H1[2]} collapse={c1} />
                <GeorgianHouse x={H2[0]} y={GROUND - 20} scale={H2[1]} variant={H2[2]} collapse={c2} />
                {c1 > 0.6 && <PorterSheet x0={H1[0] - 200} x1={H2[0] + 200} y={GROUND + 6} level={22} phase={f / 80} />}
                <PubFront x={PUB_X} y={GROUND - 10} scale={PUB_S} breach={breach} />
                {breach > 0.5 && <PorterSheet x0={PUB_SIDE - 120} x1={PUB_X + 300} y={GROUND + 8} level={18 + 10 * breach} phase={f / 70} />}
            </g>
          </ParentScale.Provider>
        </g>
      </Layer>
    </Paper>
  );
};
