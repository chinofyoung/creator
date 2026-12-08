import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { RowBoat, ROWBOAT_FLOOR } from "../../../kit/figures/PigWarProps";
import { Soldier1859 } from "../../../kit/figures/Soldier1859";
import { Warship } from "../../../kit/figures/Warship";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { jolt, Layer, SkyBands, SkyDefs, Sun } from "../../ep01/scenes/parts/Backdrop";
import { ImpactTicks } from "../../ep03/scenes/parts/Props";
import { Treeline } from "../../ep06/scenes/parts/Meadow";
import { Beach, Sea, SeaDefs, SideTag } from "./parts/Island";

const HORIZON = 840;
const SHORE = 1440;
const BEACH_TOP = 1250;
const PAN = 900; // world px the camera travels right, from the beach to the open water
const FLAG = { x: 330, y: BEACH_TOP + 46 } as const;
const BOAT = { x: 700, y: 1400, s: 1.05 } as const;

/** The three British ships: world target x, waterline y, scale, frame offset after the British line starts. */
const SHIPS = [
  { x: 1240, y: 1150, s: 0.6, d: -4 },
  { x: 1760, y: 1060, s: 0.46, d: 6 },
  { x: 1480, y: 1330, s: 0.9, d: 0 },
] as const;

/**
 * Beat 6. One seascape, panned. On "American soldiers landed on the island" a rowing boat of US infantry
 * (navy, kepis) noses onto the beach while a third soldier marches up the sand and plants the Stars and
 * Stripes on the drum roll. On "The British sent warships" the camera pans right over open water as three
 * black-hulled steam-and-sail warships, guns run out, glide in from the right, brick pennants flying.
 */
export const Beat06Landing: React.FC<BeatProps> = ({ beatFrame: f }) => {
  const landed = segLocal(6, 1); // "American soldiers landed on the island."
  const british = segLocal(6, 2); // "The British sent warships."
  const drums = sfxLocal(6, "drums", 45);
  const ships = sfxLocal(6, "ships", 129);
  const pan = smooth(ramp(f, british - 14, british + 16));
  const camX = -PAN * pan;
  const shake = jolt(f, drums, 10, 10);
  // the boat glides in from the right and grounds just before the drum roll
  const boatIn = smooth(ramp(f, 0, drums - 8));
  const boatX = interpolate(boatIn, [0, 1], [BOAT.x + 520, BOAT.x]);
  const rowing = boatIn < 1;
  // the flag-bearer marches up the beach, then plants the flag on the drums
  const walk = smooth(ramp(f, landed, drums));
  const planted = f >= drums;
  const bearerX = interpolate(walk, [0, 1], [FLAG.x + 260, FLAG.x]);
  const hop = planted && f < drums + 10 ? Math.sin(((f - drums) / 10) * Math.PI) * 18 : 0;
  return (
    <Paper>
      <Layer>
        <HalftoneDefs />
        <SkyDefs />
        <SeaDefs />
        <g transform={`translate(${shake[0]},${shake[1]})`}>
          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
          <SkyBands y0={160} y1={HORIZON} opacity={0.55} />
          <Sun cx={820 + camX * 0.15} cy={520} r={100} />
          <g transform={`translate(${camX * 0.4},0)`}>
            <Treeline y={HORIZON + 4} seed={9} size={42} x0={-200} x1={1700} />
          </g>
          <g transform={`translate(${camX},0)`}>
            <Sea y0={HORIZON} x0={-200} x1={PAN + 1300} t={f} />
            {/* British ships, far to near */}
            {SHIPS.map((s, i) => {
              const t = smooth(ramp(f, british + s.d - 10, british + s.d + 40));
              if (t <= 0) return null;
              const x = interpolate(t, [0, 1], [s.x + 700, s.x]);
              return <Warship key={i} x={x} y={s.y} scale={s.s} facing="left" bob={((f + i * 23) / 60) % 1} />;
            })}
            <Beach y={BEACH_TOP} sea={SHORE} x0={-220} edge={620} />
            <RowBoat x={boatX} y={BOAT.y} scale={BOAT.s} facing="left" bob={(f / 50) % 1}>
              <Soldier1859 x={-60} y={ROWBOAT_FLOOR[1]} side="us" pose="row" facing="left" phase={rowing ? (f / 24) % 1 : 0.2} />
              <Soldier1859 x={90} y={ROWBOAT_FLOOR[1]} side="us" pose="row" facing="left" phase={rowing ? (f / 24 + 0.15) % 1 : 0.2} />
            </RowBoat>
            <g transform={`translate(0,${-hop})`}>
              <Soldier1859
                x={bearerX}
                y={FLAG.y + hop}
                scale={1.05}
                side="us"
                facing="left"
                pose={planted ? "plantFlag" : f >= landed ? "march" : "stand"}
                phase={planted ? (f / 30) % 1 : (f / 20) % 1}
              />
            </g>
            <ImpactTicks x={FLAG.x - 60} y={FLAG.y} f={f - drums} r={90} />
          </g>
        </g>
        <SideTag x={300} y={300} text="U.S. ARMY" color={ink.navy} opacity={smooth(ramp(f, landed, landed + 8)) * (1 - pan)} />
        <SideTag x={600} y={300} text="ROYAL NAVY" color={ink.brick} opacity={smooth(ramp(f, british + 10, british + 18))} />
        {/* the ships' bell on the ships sfx: a tiny tick over the nearest ship */}
        <ImpactTicks x={SHIPS[2].x + camX} y={SHIPS[2].y - 470 * SHIPS[2].s} f={f - ships} r={60} />
      </Layer>
    </Paper>
  );
};
