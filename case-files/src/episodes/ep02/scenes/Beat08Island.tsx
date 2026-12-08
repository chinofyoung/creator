import React from "react";
import { CroatoanShoreDusk, DeskStage, OUTER_BANKS_POINTS, OuterBanksMap, Pin, Print, printPoint, progressAt, RED } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

// Map print: image area 648 x 502 (= 800:620, >= 600 wide so the map tags read >= 32 px).
const MAP = { x: 60, y: 350, w: 700, h: 554, rot: -1.5, border: 26 };
// Where the map's route ends, just above Croatoan (fractions of the scene box; see roanoke-map ROUTE).
const ROUTE_END = { x: OUTER_BANKS_POINTS.croatoan.x - 24 / 800, y: OUTER_BANKS_POINTS.croatoan.y - 22 / 620 };
// The shore print sits below the map, clear of the CROATOAN tag and the island.
const SHORE = { x: 300, y: 900, w: 640, h: 430, rot: 2 };

/**
 * Beat 8: the Outer Banks map slides in (first paper cue) with Croatoan highlighted, and a red dotted
 * marker line runs from Roanoke south to Croatoan, pinned at the island (pin cue) on "nearby island".
 * On "home to friendly Native people" a print of the island shore at dusk slides in (second paper
 * cue): trees, houses and cook-fire smoke, no figures. Wind bed under this beat.
 */
export const Beat08Island: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const [paper1, paper2] = sfxLocalAll(8, "paper"); // 0, 70
  const [pin] = sfxLocalAll(8, "pin"); // 36
  const map = progressAt(f, paper1, 20);
  const route = progressAt(f, paper1 + 12, pin - paper1 - 14);
  const shore = progressAt(f, paper2 - 2, 24);
  const [px, py] = printPoint(MAP, ROUTE_END.x, ROUTE_END.y);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={7.3}>
      <DeskBase />
      <Print
        {...MAP}
        enter={map}
        from="right"
        clip={{ x: 60 }}
        scene={<OuterBanksMap highlight="croatoan" route progress={route} routeColor={RED} drift={f / d} />}
      />
      {map >= 1 ? <Pin x={px} y={py} size={34} progress={progressAt(f, pin - 3, 5)} /> : null}
      <Print {...SHORE} enter={shore} from="right" pin={{ x: 320, y: 18 }} label="CROATOAN ISLAND · DUSK" scene={<CroatoanShoreDusk drift={f / d} />} />
    </DeskStage>
  );
};
