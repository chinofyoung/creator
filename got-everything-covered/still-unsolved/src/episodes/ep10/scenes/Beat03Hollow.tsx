import React from "react";
import {
  DeskStage,
  easeInOutCubic,
  MarkerArrow,
  MarkerCircle,
  NovaScotiaMap,
  OAK_HOLLOW,
  OakHollow,
  PHOTO,
  Print,
  printPoint,
  progressAt,
  Sheet,
  slideIn,
  Typed,
} from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { HOLLOW_LABEL, HOLLOW_PRINT, MAP_LABEL, MAP_PRINT } from "./parts/Prints";

const TAG = { x: 330, y: 1166, w: 540, h: 100, rot: 1.6 };
const HOLLOW = printPoint(HOLLOW_PRINT, OAK_HOLLOW.x, OAK_HOLLOW.y);
const HRX = OAK_HOLLOW.rx * 800 * 1.15;
const HRY = OAK_HOLLOW.ry * 620 * 1.8;

/**
 * Beat 3, the legend begins. The lone-oak-over-a-hollow print slides in over the resting map (paper
 * cue). A tag slip types "THE STORY · 1795" (typewriter cue) under "The story goes that in 1795",
 * labelling it legend from the first frame. On "a strange hollow" a red marker loop rings the hollow
 * (the art's pale rim is not a dashed ring). On "and started digging" (shovel cue) a red marker
 * arrow strikes down into the hollow. Caption keyword STORY. Surf bed under this beat.
 */
export const Beat03Hollow: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(3, "paper"); // 0
  const tw = sfxLocal(3, "typewriter"); // 12
  const shovel = sfxLocal(3, "shovel", 0, 156); // 156, "and started digging" starts at 157
  const enter = progressAt(f, paper, 24);
  const tagIn = progressAt(f, tw - 8, 10);
  const tagType = progressAt(f, tw, 34);
  // "strange hollow" ~ local 120-148: the loop draws over it
  const loop = easeInOutCubic(progressAt(f, 122, 24));
  const arrow = easeInOutCubic(progressAt(f, shovel, 16));
  const t = slideIn(tagIn, "right");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 560, cy: 860 }} seed={2.3}>
      <DeskBase />
      {enter < 1 ? <Print {...MAP_PRINT} label={MAP_LABEL} scene={<NovaScotiaMap drift={1} />} /> : null}
      <Print {...HOLLOW_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={HOLLOW_LABEL} scene={<OakHollow drift={f / d} />} />
      <MarkerCircle x={HOLLOW[0]} y={HOLLOW[1]} rx={HRX} ry={HRY} rot={-3} progress={loop} seed={4} />
      <MarkerArrow from={[HOLLOW[0] + 150, HOLLOW[1] - 230]} to={[HOLLOW[0] + 24, HOLLOW[1] - 18]} bend={0.14} strokeWidth={9} progress={arrow} />
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed text="THE STORY · 1795" x={40} y={24} size={46} progress={tagType} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
