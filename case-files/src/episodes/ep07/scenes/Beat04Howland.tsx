import React from "react";
import {
  DeskStage,
  easeInOutCubic,
  HOWLAND_POINT,
  HowlandSpeck,
  MarkerCircle,
  PHOTO,
  Print,
  printPoint,
  progressAt,
  Sheet,
  slideIn,
  Typed,
  WorldRouteMap,
} from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { HOWLAND_LABEL, HOWLAND_PRINT, MAP_LABEL, MAP_PRINT } from "./parts/Prints";

const TAG = { x: 120, y: 1170, w: 760, h: 100, rot: -1.6 };
const SPECK = printPoint(HOWLAND_PRINT, HOWLAND_POINT.x, HOWLAND_POINT.y);
const SPECK_R = HOWLAND_POINT.r * (HOWLAND_PRINT.w - 2 * HOWLAND_PRINT.border) * 1.6; // 64, as on the kit sheet

/**
 * Beat 4: the top-down Howland print (one tiny pale island in a vast sea) slides in over the resting
 * route map (paper cue). A tag slip types "HOWLAND ISLAND · 2 JUL 1937" (typewriter cue) during
 * "On July 2nd, they took off for Howland Island" (engine drone on "took off"). On "speck" (pin cue,
 * the pen tap) a red marker loop rings the island. Caption keyword SPECK. Ocean bed under this beat.
 */
export const Beat04Howland: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(4, "paper"); // 0
  const tw = sfxLocal(4, "typewriter"); // 6
  const pen = sfxLocal(4, "pin"); // 107, on "speck" (after "a tiny")
  const enter = progressAt(f, paper, 24);
  const tagIn = progressAt(f, tw - 6, 12);
  const tagType = progressAt(f, tw, 42);
  const loop = easeInOutCubic(progressAt(f, pen, 24)); // loop and pen tap start together on "speck"
  const t = slideIn(tagIn, "left");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 560, cy: 860 }} seed={3.7}>
      <DeskBase />
      {enter < 1 ? <Print {...MAP_PRINT} label={MAP_LABEL} scene={<WorldRouteMap progress={1} ring={false} />} /> : null}
      <Print {...HOWLAND_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={HOWLAND_LABEL} scene={<HowlandSpeck drift={f / d} />} />
      <MarkerCircle x={SPECK[0]} y={SPECK[1]} rx={SPECK_R} ry={SPECK_R * 0.9} progress={loop} seed={2} />
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed text="HOWLAND ISLAND · 2 JUL 1937" x={34} y={24} size={42} progress={tagType} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
