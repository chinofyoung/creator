import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Stamp } from "../../../kit/Stamp";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Dancer } from "../../../kit/figures/Dancer";
import { HOUSE_DOOR, TimberHouse } from "../../../kit/figures/MedievalTown";
import { BeatProps, dancePhase, segLocal, sfxLocal } from "../timeline";
import { Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles, DaySky, SilDefs, Skyline } from "./parts/Town";

const STREET = 1250;
const HOUSE_X = 330;
const HOUSE_S = 0.92;
const DOOR_X = HOUSE_X + HOUSE_DOOR.x * HOUSE_S;
const OUT_X = 560;
const OUT_Y = 1340;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Beat 2: "1518 · STRASBOURG" stamps in over a street of half-timbered houses, the cathedral's
 * spire behind. On "stepped outside…" the door swings open and Frau Troffea steps out onto the
 * cobbles; on "and began to dance" she starts a stiff little jig.
 */
export const Beat02Troffea: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stampAt = sfxLocal(2, "stamp", 12);
  const seg1 = segLocal(2, 1); // "when a woman named Frau Troffea stepped outside…"
  const danceAt = segLocal(2, 2); // "and began to dance."
  const doorAt = seg1 + 34; // on "Frau Troffea"
  const door = interpolate(f, [doorAt, doorAt + 14], [0, 1], clamp);
  const stepAt = doorAt + 22; // "stepped outside…"
  const walk = interpolate(f, [stepAt, stepAt + 30], [0, 1], clamp);
  const ease = walk * walk * (3 - 2 * walk);
  const x = interpolate(ease, [0, 1], [DOOR_X, OUT_X]);
  const y = interpolate(ease, [0, 1], [STREET, OUT_Y]);
  const s = interpolate(ease, [0, 1], [HOUSE_S, 1.2]);
  const visible = door > 0.85; // she appears once the door panel has swung clear
  const walking = walk > 0 && walk < 1;
  const dancing = f >= danceAt;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[OUT_X, 1150]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <SilDefs />
          <DaySky horizon={STREET}>
            <g opacity={0.35}>
              <Sunburst cx={780} cy={700} rays={26} color={ink.khaki} altColor={ink.paper} rotateDeg={raysDeg(f)} radius={1600} />
            </g>
          </DaySky>
          {/* far street: the spire and roofs, inked flat */}
          <g filter="url(#sil-navy2)" opacity={0.9}>
            <Skyline
              y={STREET - 40}
              cathedral={{ x: 650, scale: 0.5 }}
              houses={[
                { x: 590, scale: 0.28, variant: 0 },
                { x: 1010, scale: 0.34, variant: 2, flip: true },
              ]}
            />
          </g>
          <TimberHouse x={HOUSE_X + 545} y={STREET} scale={0.62} variant={2} flip />
          <TimberHouse x={HOUSE_X} y={STREET} scale={HOUSE_S} variant={1} door={door} />
          <Cobbles y={STREET} seed={8} />
          {visible && (
            <Dancer
              x={x}
              y={y}
              scale={s}
              variant="troffea"
              facing="right"
              pose={dancing ? "dance" : walking ? "walk" : "stand"}
              phase={dancing ? dancePhase(f - danceAt, 0, 24) : dancePhase(f, 0, 16)}
              expression="dazed"
            />
          )}
        </Layer>
      </PushIn>
      <Stamp text="1518 · STRASBOURG" color={ink.brick} x={475} y={240} rotateDeg={-4} enterFrame={stampAt} fontSize={60} />
    </Paper>
  );
};
