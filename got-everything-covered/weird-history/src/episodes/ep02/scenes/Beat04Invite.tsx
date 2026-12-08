import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Stamp } from "../../../kit/Stamp";
import { ink } from "../../../kit/palette";
import { Gentleman } from "../../../kit/figures/Gentleman";
import { BeatProps, segLocal, sfxLocal } from "../timeline";
import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { ForgedLetter } from "./parts/Letter";
import { Chandelier, HotelWall, Table } from "./parts/Hotel";
import { GUESTS } from "./parts/Guests";

const DADO = 1010;
const FLOOR = 1260;
const TABLE_Y = 1200;
const SEAT_FOOT = 1330;

/**
 * Beat 4: an official-looking letter writes itself under a quill, takes a wax seal and a
 * "MINISTRY" stamp; on "and invited scrap metal dealers" a wipe cuts to a grand hotel suite
 * with chandeliers, where the bowler-hatted dealers pop into their seats around the table.
 */
export const Beat04Invite: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stampAt = sfxLocal(4, "stamp", 52);
  const cut = segLocal(4, 1); // "and invited scrap metal dealers..."
  const shake = jolt(f, stampAt, 12, 10);
  const wipe = interpolate(f, [cut - 2, cut + 7], [1100, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const h = f - cut;
  return (
    <Paper>
      {wipe > 0 && (
        <>
          <PushIn frame={f} duration={cut + 10} origin={[475, 760]} shake={shake}>
            <Layer>
              <HalftoneDefs />
              <SkyDefs />
              <ForgedLetter f={f} writeEnd={30} sealAt={34} />
            </Layer>
          </PushIn>
          <Stamp text="MINISTRY" color={ink.brick} x={500} y={700} rotateDeg={-14} enterFrame={stampAt} fontSize={110} />
        </>
      )}
      {f >= cut - 2 && (
        <AbsoluteFill style={{ transform: `translateX(${wipe}px)` }}>
          <PushIn frame={Math.max(0, h)} duration={durationInFrames - cut} origin={[475, 1100]}>
            <Layer>
              <HalftoneDefs />
              <SkyDefs />
              <HotelWall dado={DADO} floor={FLOOR} winTop={480} plaque="GRAND HOTEL" />
              <Chandelier x={190} len={250} scale={0.75} deg={Math.sin(f / 22) * 1.5} />
              <Chandelier x={760} len={250} scale={0.75} deg={Math.sin(f / 22 + 1) * 1.5} />
              {GUESTS.map((g, i) => {
                const at = cut + 6 + i * 7;
                if (f < at) return null;
                const p = enter(f, at, 10, 200);
                const dy = Math.min(0, interpolate(p, [0, 1], [-140, 0])); // never bounce below the tablecloth
                return (
                  <g key={i} transform={`translate(0,${dy})`}>
                    <Gentleman x={g.x} y={SEAT_FOOT} scale={1.1} variant={g.variant} tint={g.tint} facing={g.facing} pose="sit" expression={g.ex} />
                  </g>
                );
              })}
              <Table y={TABLE_Y} foot={1360} x0={50} x1={900} />
            </Layer>
          </PushIn>
          {/* the wipe's leading edge */}
          {wipe > 1 && <div style={{ position: "absolute", left: -18, top: 0, width: 18, height: 1920, background: ink.outline }} />}
        </AbsoluteFill>
      )}
    </Paper>
  );
};
