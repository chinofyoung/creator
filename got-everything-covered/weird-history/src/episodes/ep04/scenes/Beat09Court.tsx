import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Gentleman } from "../../../kit/figures/Gentleman";
import { Blueprint, BENCH_TOP, Judge, JudgeBench } from "../../../kit/figures/Courtroom";
import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
import { jolt, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { BombPoster, CourtWall, Easel } from "./parts/Court";

const DADO = 640;
const FLOOR = 1010;
const BENCH = { x: 440, s: 1.35 };
const EASEL_X = 715;
const LEDGE = 1390;
const POSTER_S = 1.12;
const BP_S = 0.98;
const MAN = { x: 215, y: 1490, s: 1.6 };

type Cam = { z: number; o: [number, number] };
/** Opening: close on the company man and his exhibit. */
const CAM_MAN: Cam = { z: 1.1, o: [470, 1420] };
/** On the gavel: the whole room, judge included. */
const CAM_ROOM: Cam = { z: 1, o: [475, 900] };
/** For the stamp: in on the blueprint so UNSAFE reads at phone size. */
const CAM_BP: Cam = { z: 1.32, o: [830, 1577] }; // blueprint lands at x≈420–940, y≈955–1330, above the caption plate

const camAt = (a: Cam, b: Cam, t: number): Cam => ({
  z: interpolate(t, [0, 1], [a.z, b.z]),
  o: [interpolate(t, [0, 1], [a.o[0], b.o[0]]), interpolate(t, [0, 1], [a.o[1], b.o[1]])],
});

/**
 * Beat 9: "The company blamed anarchists. The court blamed the tank."
 * Courtroom. Close on the company man pointing at his exhibit, a "BOMB?" poster on an easel.
 * The camera pulls back to the judge's bench; on the gavel sfx the judge's gavel falls and the
 * poster drops off the easel, revealing the tank's blueprint. The camera moves in on it and it is
 * stamped UNSAFE on the stamp sfx. A courtroom stamp is the only stamp; no gags.
 */
export const Beat09Court: React.FC<BeatProps> = ({ beatFrame: f }) => {
  const gavelAt = sfxLocal(9, "gavel", 64);
  const stampAt = sfxLocal(9, "stamp", 79);
  const pull = smooth(ramp(f, gavelAt - 20, gavelAt - 3));
  const push = smooth(ramp(f, gavelAt + 4, stampAt - 2));
  const cam = push > 0 ? camAt(CAM_ROOM, CAM_BP, push) : camAt(CAM_MAN, CAM_ROOM, pull);
  const gavel = ramp(f, gavelAt - 7, gavelAt);
  const fall = ramp(f, gavelAt + 1, gavelAt + 13);
  const stamp = ramp(f, stampAt - 1, stampAt + 4);
  const shake = [jolt(f, gavelAt, 9, 10), jolt(f, stampAt, 8, 10)].reduce((a, b) => [a[0] + b[0], a[1] + b[1]]);
  const pointing = f < gavelAt - 12;
  const t = `translate(${shake[0]},${shake[1]}) translate(${cam.o[0]},${cam.o[1]}) scale(${cam.z}) translate(${-cam.o[0]},${-cam.o[1]})`;
  return (
    <Paper>
      <Layer>
        <HalftoneDefs />
        <SkyDefs />
        <g transform={t}>
          <CourtWall dado={DADO} floor={FLOOR} />
          <JudgeBench x={BENCH.x} y={FLOOR} scale={BENCH.s} />
          <Judge x={BENCH.x} y={FLOOR - BENCH_TOP * BENCH.s} scale={BENCH.s} gavel={gavel} />
          <Easel x={EASEL_X} y={MAN.y} top={900} ledgeY={LEDGE} />
          <Blueprint x={EASEL_X} y={LEDGE} scale={BP_S} stamp stampProgress={stamp} />
          {fall < 1 && (
            <g
              opacity={1 - smooth(ramp(f, gavelAt + 5, gavelAt + 13))}
              transform={`translate(${-40 * fall},${520 * fall * fall}) rotate(${-16 * fall} ${EASEL_X} ${LEDGE})`}
            >
              <BombPoster x={EASEL_X} y={LEDGE} scale={POSTER_S} spark={0.5 + 0.5 * Math.sin(f * 1.7)} />
            </g>
          )}
          <Gentleman
            x={MAN.x}
            y={MAN.y}
            scale={MAN.s}
            variant="dealer"
            tint="navy2"
            pose={pointing ? "point" : "stand"}
            expression={pointing ? "smug" : "neutral"}
          />
        </g>
      </Layer>
    </Paper>
  );
};
