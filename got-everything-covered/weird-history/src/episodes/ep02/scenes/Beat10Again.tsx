import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Gentleman } from "../../../kit/figures/Gentleman";
import { Gendarme } from "../../../kit/figures/Gendarme";
import { EiffelTower } from "../../../kit/figures/EiffelTower";
import { BeatProps, segLocal, sfxLocal } from "../timeline";
import { Dust, enter, jolt, Layer, PushIn, SkyDefs, SpeedLines } from "../../ep01/scenes/parts/Backdrop";
import { HotelWall, Table } from "./parts/Hotel";
import { HangingSign } from "./parts/Bits";
import { Fedora, SwivelChair } from "./parts/Escape";
import { GUESTS } from "./parts/Guests";

const DADO = 1010;
const FLOOR = 1250;
const TABLE_Y = 1170;
const CHAIR = { x: 475, y: 1314, scale: 1.15 };
const LUSTIG_SCALE = 1.25;
const SEAT_FOOT = 1306;
/** Where Lustig's hat sits on his head while he is seated (screen coords). */
const HAT_HOME = { x: CHAIR.x + 6, y: 948 };
/** Where it leaves through the window (the night sky, upper right of the panes). */
const HAT_OUT = { x: 560, y: 600 };
const MODEL = { x: 330, y: TABLE_Y + 22 };

/**
 * Beat 10: Lustig rolls back in on a swivel chair at a second hotel ("ANOTHER HOTEL") and
 * puts a model tower up "FOR SALE" again. On "This time" a police whistle: gendarmes burst
 * in from both sides, but with a puff Lustig is gone, the empty chair spinning. His hat
 * hangs in the air a beat, then floats out of the window. Comedic; nobody is hurt.
 */
export const Beat10Again: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const again = segLocal(10, 1); // "and tried to sell it again."
  const whistle = sfxLocal(10, "whistle", 110); // "This time," + whistle
  const heard = segLocal(10, 3); // "the police heard."
  const whoosh = sfxLocal(10, "whoosh", 175); // "He escaped anyway." hat out the window
  const poof = whistle + 14;
  const gone = f >= poof;
  // Lustig rolls in on the chair from the left
  const pRoll = enter(f, 0, 15, 90);
  const rollX = interpolate(pRoll, [0, 1], [-300, 0]);
  // the empty chair spins, slowing
  const ts = Math.max(0, f - poof);
  const spin = gone ? 0.7 * 34 * (1 - Math.exp(-ts / 34)) : 0;
  const blur = gone ? Math.exp(-ts / 45) : 0;
  // gendarmes: left one bursts in with the whistle, right one just after
  const pG1 = enter(f, whistle - 8, 14, 150);
  const pG2 = enter(f, whistle + 2, 14, 150);
  const g1x = interpolate(pG1, [0, 1], [-260, 150]);
  const g2x = interpolate(pG2, [0, 1], [1340, 815]);
  const shake = jolt(f, whistle, 9, 10);
  // the hat: hangs in the air after the puff, then sails out of the window on the whoosh
  const hatT = interpolate(f, [whoosh - 6, whoosh + 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ease = hatT * hatT * (3 - 2 * hatT);
  const hatX = HAT_HOME.x + (HAT_OUT.x - HAT_HOME.x) * ease + Math.sin(f / 5) * 4 * (1 - ease);
  const hatY = HAT_HOME.y + (HAT_OUT.y - HAT_HOME.y) * ease - Math.sin(ease * Math.PI) * 60 + (gone && hatT === 0 ? Math.sin((f - poof) / 4) * 5 : 0);
  const hatScale = interpolate(ease, [0, 1], [LUSTIG_SCALE * 0.95, 0.22]);
  const lookUp = f >= whoosh - 4;
  const dealer = (gi: number, x: number, facing: "left" | "right") => {
    const g = GUESTS[gi];
    return (
      <Gentleman
        x={x}
        y={SEAT_FOOT}
        scale={1.1}
        variant={g.variant}
        tint={g.tint}
        facing={facing}
        pose="sit"
        expression={gone ? "shocked" : f >= again ? "greedy" : g.ex}
      />
    );
  };
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1050]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <HotelWall dado={DADO} floor={FLOOR} winTop={460} plaque="ANOTHER HOTEL" towerInWindow={false} />
          {dealer(1, 225, "right")}
          {dealer(3, 725, "left")}
          <g transform={`translate(${rollX},0)`}>
            <SwivelChair x={CHAIR.x} y={CHAIR.y} scale={CHAIR.scale} spin={spin} blur={blur} />
            {!gone && (
              <Gentleman
                x={CHAIR.x - 20}
                y={SEAT_FOOT - 10}
                scale={LUSTIG_SCALE}
                variant="lustig"
                pose={f >= again && f < whistle ? "point" : "sit"}
                chair={false}
                facing={f >= again && f < whistle ? "left" : "right"}
                expression={f >= whistle ? "shocked" : "smug"}
                cane={false}
              />
            )}
          </g>
          {pRoll < 0.9 && f > 1 && <SpeedLines x={CHAIR.x - 140 + rollX} y={1060} dx={1} dy={0} len={120} spread={60} n={3} w={7} />}
          <Table y={TABLE_Y} foot={1345} x0={120} x1={830} />
          {/* the model tower, up for sale again */}
          {f >= again - 4 && (
            <g transform={`translate(${MODEL.x},${MODEL.y}) scale(${enter(f, again - 4, 11, 200)}) translate(${-MODEL.x},${-MODEL.y})`}>
              <EiffelTower x={MODEL.x} y={MODEL.y} scale={0.2} />
            </g>
          )}
          <HangingSign f={f} at={again + 6} x={MODEL.x} y={MODEL.y - 62} text="FOR SALE" size={34} drop={30} spread={30} />
          {/* the puff where Lustig was */}
          {f >= poof && f < poof + 18 && (
            <g opacity={interpolate(f, [poof, poof + 18], [1, 0])}>
              <Dust x={CHAIR.x} y={1060} r={interpolate(f, [poof, poof + 10], [40, 110], { extrapolateRight: "clamp" })} />
              <Dust x={CHAIR.x + 80} y={960} r={interpolate(f, [poof, poof + 10], [20, 70], { extrapolateRight: "clamp" })} />
            </g>
          )}
          {gone && hatT < 1 && <Fedora x={hatX} y={hatY} scale={hatScale} rotateDeg={-8 + ease * 40} />}
          {f >= whoosh && hatT < 0.9 && (
            <SpeedLines x={hatX} y={hatY} dx={HAT_OUT.x - HAT_HOME.x} dy={HAT_OUT.y - HAT_HOME.y} len={70} spread={30} n={3} w={5} />
          )}
          {/* the gendarmes burst in; whistles and outrage, no contact */}
          {f >= whistle - 8 && (
            <Gendarme
              x={g1x}
              y={1340}
              scale={1.3}
              facing="right"
              pose={pG1 < 0.9 ? "run" : f < heard + 10 ? "blowWhistle" : "stand"}
              expression={lookUp ? "shocked" : "angry"}
            />
          )}
          {f >= whistle + 2 && (
            <Gendarme x={g2x} y={1340} scale={1.3} facing="left" pose={pG2 < 0.9 ? "run" : "stand"} expression={lookUp || f >= heard ? "shocked" : "angry"} />
          )}
        </Layer>
      </PushIn>
    </Paper>
  );
};
