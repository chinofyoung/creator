import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Dancer } from "../../../kit/figures/Dancer";
import { Musician, Instrument } from "../../../kit/figures/Musician";
import { HELD_SPACING, StrongMan } from "../../../kit/figures/StrongMan";
import { Stage, STAGE_TOP } from "../../../kit/figures/MedievalTown";
import { BeatProps, dancePhase, segLocal } from "../timeline";
import { enter, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles, DaySky, SilDefs, Skyline } from "./parts/Town";

const SQUARE = 1060;
const STAGE = { x: 475, y: 1110, scale: 1.3 };
const DECK = STAGE.y - STAGE_TOP * STAGE.scale;
const HELD = { x: 470, y: 1350, scale: 1.04 };

/** The band on the deck: [instrument, x, loop offset]. */
const BAND: [Instrument, number, number][] = [
  ["drum", 195, 0],
  ["fife", 330, 6],
  ["bagpipe", 470, 12],
];

/** Weary dancers on the deck beside the band: [x, variant, tint, offset, facing]. */
const DECK_DANCERS: [number, "troffea" | "woman" | "man", "khaki" | "brick" | "navy2" | "mustard", number, "left" | "right"][] = [
  [625, "troffea", "khaki", 3, "left"],
  [760, "man", "mustard", 13, "left"],
];

/**
 * Beat 6: the council's answer. A wooden stage thumps up in the square on "built a stage", the
 * band (drum, fife, bagpipe) pops onto it on "hired musicians", and on "paid strong men" two
 * burly men rise into the foreground, holding a weary dancer upright under the arms.
 */
export const Beat06Stage: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stageAt = 4;
  const bandAt = segLocal(6, 1); // "hired musicians,"
  const strongAt = segLocal(6, 2) + 10; // "and paid strong men..."
  const pStage = enter(f, stageAt, 11, 150);
  const stageY = interpolate(pStage, [0, 1], [500, 0]);
  const pHeld = enter(f, strongAt, 13, 120);
  const heldY = interpolate(pHeld, [0, 1], [520, 0]);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1050]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <SilDefs />
          <DaySky horizon={SQUARE}>
            <g opacity={0.4}>
              <Sunburst cx={475} cy={700} rays={24} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} radius={1600} />
            </g>
          </DaySky>
          <g filter="url(#sil-navy2)">
            <Skyline
              y={SQUARE}
              cathedral={{ x: 880, scale: 0.42 }}
              houses={[
                { x: 70, scale: 0.36, variant: 0 },
                { x: 250, scale: 0.3, variant: 1, flip: true },
                { x: 640, scale: 0.32, variant: 2 },
              ]}
            />
          </g>
          <Cobbles y={SQUARE} seed={31} />
          <g transform={`translate(0,${stageY})`}>
            <Stage x={STAGE.x} y={STAGE.y} scale={STAGE.scale} />
            {BAND.map(([inst, x, off], i) => {
              const at = bandAt + i * 5;
              if (f < at) return null;
              const p = enter(f, at, 9, 220);
              return (
                <g key={inst} transform={`translate(${x},${DECK}) scale(${interpolate(p, [0, 1], [0.2, 1])}) translate(${-x},${-DECK})`}>
                  <Musician x={x} y={DECK} scale={0.82} instrument={inst} facing="right" phase={dancePhase(f, off, 20)} />
                </g>
              );
            })}
            {DECK_DANCERS.map(([x, variant, tint, off, facing], i) => (
              <Dancer key={i} x={x} y={DECK} scale={0.78} variant={variant} tint={tint} facing={facing} pose="dance" phase={dancePhase(f, off, 24)} expression={variant === "man" ? "dazed" : "weary"} />
            ))}
          </g>
          {f >= strongAt && (
            <g transform={`translate(0,${heldY})`}>
              <StrongMan x={HELD.x - HELD_SPACING * HELD.scale} y={HELD.y} scale={HELD.scale} facing="right" pose="hold" />
              <StrongMan x={HELD.x + HELD_SPACING * HELD.scale} y={HELD.y} scale={HELD.scale} facing="left" pose="hold" />
              <Dancer x={HELD.x} y={HELD.y} scale={HELD.scale} variant="woman" tint="brick" pose="held" expression="weary" />
            </g>
          )}
        </Layer>
      </PushIn>
    </Paper>
  );
};
