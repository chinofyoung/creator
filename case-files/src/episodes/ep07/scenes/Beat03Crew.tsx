import React from "react";
import {
  DeskStage,
  easeInOutCubic,
  MarkerCircle,
  PHOTO,
  Pin,
  Print,
  printPoint,
  progressAt,
  Sheet,
  slideIn,
  Typed,
  WORLD_ROUTE_POINTS,
  WorldRouteMap,
} from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { MAP_LABEL, MAP_PRINT } from "./parts/Prints";

const CARD = { x: 110, y: 1136, w: 780, h: 150, rot: -1.4 };
// "7,000 MI TO GO" slip in the open South Pacific of the map, clear of Australia / NZ and the tags
const TAG = { x: 500, y: 892, w: 392, h: 74, rot: 2 };
const HOWLAND = printPoint(MAP_PRINT, WORLD_ROUTE_POINTS.howland.x, WORLD_ROUTE_POINTS.howland.y);

/**
 * Beat 3: the route map rests (route ends at Lae). A crew card slides in and types
 * "PILOT: A. EARHART" / "NAVIGATOR: F. NOONAN" (typewriter cue) under "navigator Fred Noonan". Names
 * only: no portraits, no figures. The "7,000 MI TO GO" slip slides onto the Pacific (paper cue) and is
 * pinned (pin cue) as "seven thousand miles" begins; then a red marker loop rings Howland, the goal.
 * The map's own slate ring is off under the red loop.
 */
export const Beat03Crew: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const tw = sfxLocal(3, "typewriter"); // 3
  const paper = sfxLocal(3, "paper"); // 46 = pin - 10, just before "seven thousand" (~68)
  const pin = sfxLocal(3, "pin"); // 56
  const cardIn = progressAt(f, tw - 3, 12);
  const cardType = progressAt(f, tw, 42);
  const tagIn = progressAt(f, paper, 7); // settled by 53, as its pin starts
  const loop = easeInOutCubic(progressAt(f, pin + 8, 30));
  const c = slideIn(cardIn, "left");
  const t = slideIn(tagIn, "right");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={2.3}>
      <DeskBase />
      <Print {...MAP_PRINT} pin={{ x: 426, y: 18 }} label={MAP_LABEL} scene={<WorldRouteMap progress={1} ring={false} drift={0.5 + f / d / 2} />} />
      <MarkerCircle x={HOWLAND[0]} y={HOWLAND[1]} rx={34} ry={30} progress={loop} seed={3} strokeWidth={8} />
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed text="7,000 MI TO GO" x={24} y={12} size={40} caret={false} />
          <Pin x={196} y={-2} size={30} progress={progressAt(f, pin - 3, 4)} />
        </Sheet>
      ) : null}
      {cardIn > 0 ? (
        <Sheet {...CARD} color={PHOTO} shadow={c.lift} transform={c.transform} opacity={c.opacity}>
          <Typed lines={["PILOT: A. EARHART", "NAVIGATOR: F. NOONAN"]} x={40} y={18} size={44} lh={1.3} progress={cardType} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
