import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Onoda } from "../../../kit/figures/Onoda";
import { Taniguchi } from "../../../kit/figures/Taniguchi";
import { BeatProps, segLocal, sfxLocal } from "../timeline";
import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
import { Canopy, Fronds, JungleBackdrop } from "./parts/Jungle";
import { Tag } from "./parts/Props";
import { Calm } from "./parts/Calm";

const GROUND = 1300;
const S = 1.85;

/**
 * Beat 10: "So his old commander, now a bookseller, flew out and read him the order." Major Taniguchi (navy
 * suit, glasses, a book under his arm) stands in the clearing opposite the older Onoda; a "BOOKSELLER" tag pops
 * on "now a bookseller". On "flew out and read him the order." he lifts the sheet and reads; Onoda stands
 * stern and still, listening. On the stamp sfx, "ORDER · MARCH 9, 1974" thumps on.
 */
export const Beat10Order: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stampAt = sfxLocal(10, "stamp", 126);
  const bookseller = segLocal(10, 1);
  const reads = segLocal(10, 2);
  const shake = jolt(f, stampAt, 6, 10);
  const tagPop = enter(f, bookseller, 12, 180);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[520, 1150]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <JungleBackdrop f={f} ground={GROUND} />
          <Taniguchi x={290} y={GROUND} scale={S} facing="right" pose={f >= reads ? "read" : "stand"} />
          <Calm mode="wary">
            <Onoda x={770} y={GROUND} scale={S} facing="left" age={1} pose="shake" phase={0} />
          </Calm>
          <Fronds f={f} />
          <Canopy f={f} y={330} />
        </Layer>
      </PushIn>
      <Layer>
        <Tag x={290} y={640} text="BOOKSELLER" color={ink.navy} pop={f >= bookseller ? tagPop : 0} size={40} />
        <InkedStamp f={f} at={stampAt} text="ORDER · MARCH 9, 1974" x={470} y={300} color={ink.brick} size={42} rotateDeg={-4} plate />
      </Layer>
    </Paper>
  );
};
