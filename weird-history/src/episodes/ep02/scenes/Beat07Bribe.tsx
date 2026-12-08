import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Gentleman } from "../../../kit/figures/Gentleman";
import { Lady } from "../../../kit/figures/Lady";
import { BeatProps, segLocal } from "../timeline";
import { enter, Layer, PushIn, SkyDefs, SpeedLines } from "../../ep01/scenes/parts/Backdrop";
import { Chandelier, HotelWall, Table } from "./parts/Hotel";
import { NamePlate } from "./parts/Props";
import { Envelope, SpeechBubble } from "./parts/Bits";
import { GUESTS } from "./parts/Guests";

const DADO = 1000;
const FLOOR = 1250;
const TABLE_Y = 1125;
const LUSTIG_X = 235;
const POISSON_X = 600;
const WIFE_X = 800;
const ENV_Y = TABLE_Y + 30;

/**
 * Beat 7, the twist: Lustig leans in and whispers his "confession" (a "CROOKED OFFICIAL" plate
 * pops over him); on "asked for a bribe" he points at the table and Poisson slides a small
 * envelope across. On "Now they believed him" the Poissons turn to each other and nod,
 * "OF COURSE!", while Lustig winks at us: the joke is that the bribe made the con convincing.
 */
export const Beat07Bribe: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const crooked = 44; // "...he was a crooked official…" (about 1.5 s into segment 0)
  const ask = segLocal(7, 1); // "and asked for a bribe."
  const believed = segLocal(7, 2); // "Now they believed him."
  const slide0 = ask + 14;
  const slide1 = ask + 30;
  const envX = interpolate(f, [slide0, slide1], [POISSON_X + 40, LUSTIG_X + 130], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  const sliding = f >= slide0 && f < slide1 + 2;
  const pLean = enter(f, 4, 14, 90);
  const turned = f >= believed;
  // the Poissons' nod: two dips after they turn to each other
  const nod = turned && f < believed + 36 ? Math.abs(Math.sin(((f - believed - 4) / 18) * Math.PI)) * 12 : 0;
  const poisson = GUESTS[2];
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <HotelWall dado={DADO} floor={FLOOR} winTop={500} />
          <Chandelier x={475} len={248} scale={0.85} deg={Math.sin(f / 24) * 1.2} />
          {/* Lustig leans in to whisper, points at the table on "a bribe", winks at us at the end */}
          <g transform={`rotate(${pLean * 5 * (turned ? 0.4 : 1)} ${LUSTIG_X} ${FLOOR})`}>
            <Gentleman
              x={LUSTIG_X}
              y={FLOOR}
              scale={1.5}
              variant="lustig"
              pose={turned ? "tipHat" : f >= ask ? "point" : "whisper"}
              expression={turned ? "wink" : "smug"}
              cane={false}
            />
          </g>
          <g transform={`translate(0,${nod})`}>
            <Gentleman
              x={POISSON_X}
              y={FLOOR}
              scale={1.5}
              variant={poisson.variant}
              facing={turned ? "right" : "left"}
              pose="stand"
              expression="eager"
            />
          </g>
          <g transform={`translate(0,${nod * 0.8})`}>
            <Lady
              x={WIFE_X}
              y={FLOOR}
              scale={1.42}
              facing="left"
              pose={turned ? "nod" : "armsCrossed"}
              expression={turned ? "convinced" : "suspicious"}
            />
          </g>
          <Table y={TABLE_Y} foot={1345} x0={120} x1={880} depth={70} />
          {f >= slide0 - 6 && (
            <g>
              {sliding && <SpeedLines x={envX + 60} y={ENV_Y} dx={-1} dy={0} len={80} spread={26} n={3} w={5} />}
              <Envelope x={envX} y={ENV_Y} scale={1} rotateDeg={interpolate(f, [slide0, slide1], [8, -4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
            </g>
          )}
          <NamePlate f={f} at={crooked} x={265} y={600} text="CROOKED OFFICIAL" size={40} rotateDeg={-6} />
          <SpeechBubble f={f} at={believed + 6} x={700} y={560} tx={680} ty={700} text="OF COURSE!" w={370} h={136} size={60} />
        </Layer>
      </PushIn>
    </Paper>
  );
};
