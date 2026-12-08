import React from "react";
import { Sunburst } from "../../../../kit/Sunburst";
import { ink } from "../../../../kit/palette";
import { Dancer } from "../../../../kit/figures/Dancer";
import { Musician, Instrument } from "../../../../kit/figures/Musician";
import { HELD_SPACING, StrongMan } from "../../../../kit/figures/StrongMan";
import { Stage, STAGE_TOP } from "../../../../kit/figures/MedievalTown";
import { raysDeg } from "../../../ep01/scenes/parts/Backdrop";
import { dancePhase } from "../../timeline";
import { Cobbles, DaySky, Skyline } from "./Town";

/**
 * The beat 6 square, stage and band, as one set, so beat 7 can pick up exactly where beat 6
 * left off (same layout and the same loop phases) and then freeze it. Beat 8 reuses the empty
 * stage. Needs HalftoneDefs, SkyDefs and SilDefs in the same svg.
 */
export const SQUARE = 1060;
export const STAGE = { x: 475, y: 1110, scale: 1.3 };
export const DECK = STAGE.y - STAGE_TOP * STAGE.scale;
export const HELD = { x: 470, y: 1350, scale: 1.04 };

/** The band on the deck: [instrument, x, loop offset]. */
export const BAND: [Instrument, number, number][] = [
  ["drum", 195, 0],
  ["fife", 330, 6],
  ["bagpipe", 470, 12],
];
export const MUSICIAN_SCALE = 0.82;

const DECK_DANCERS: [number, "troffea" | "man", "khaki" | "mustard", number, "left" | "right"][] = [
  [625, "troffea", "khaki", 3, "left"],
  [760, "man", "mustard", 13, "left"],
];

/** Sky, skyline and cobbles behind the stage. `rays` is the sunburst's animation frame. */
export const SquareBackdrop: React.FC<{ rays: number }> = ({ rays }) => (
  <g>
    <DaySky horizon={SQUARE}>
      <g opacity={0.4}>
        <Sunburst cx={475} cy={700} rays={24} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(rays)} radius={1600} />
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
  </g>
);

/** The full beat 6 set at animation frame `t` (band, deck dancers and the held trio, all in place). */
export const StageSet: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <SquareBackdrop rays={t} />
    <Stage x={STAGE.x} y={STAGE.y} scale={STAGE.scale} />
    {BAND.map(([inst, x, off]) => (
      <Musician key={inst} x={x} y={DECK} scale={MUSICIAN_SCALE} instrument={inst} facing="right" phase={dancePhase(t, off, 20)} />
    ))}
    {DECK_DANCERS.map(([x, variant, tint, off, facing], i) => (
      <Dancer key={i} x={x} y={DECK} scale={0.78} variant={variant} tint={tint} facing={facing} pose="dance" phase={dancePhase(t, off, 24)} expression={variant === "man" ? "dazed" : "weary"} />
    ))}
    <StrongMan x={HELD.x - HELD_SPACING * HELD.scale} y={HELD.y} scale={HELD.scale} facing="right" pose="hold" />
    <StrongMan x={HELD.x + HELD_SPACING * HELD.scale} y={HELD.y} scale={HELD.scale} facing="left" pose="hold" />
    <Dancer x={HELD.x} y={HELD.y} scale={HELD.scale} variant="woman" tint="brick" pose="held" expression="weary" />
  </g>
);
