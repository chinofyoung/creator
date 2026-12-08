import React from "react";
import { DeskStage, MarkerCircle, OUTER_BANKS_POINTS, OuterBanksMap, Pin, Print, printPoint, progressAt, Sheet, Typed } from "../../../kit";
import { BeatProps, chunkLocal, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

// Map print: image area 828 x 642 (= 800:620, >= 600 wide so the map tags read >= 32 px).
const MAP = { x: 80, y: 400, w: 880, h: 694, rot: -1.5, border: 26 };

/**
 * Beat 2: the folder tab types "CASE NO. 1587-08 · ROANOKE" (first typewriter cue). The Outer Banks map
 * print slides in and is pinned (paper cue). On "Roanoke Island" the red marker circles the island.
 * A slip typed "~115 SETTLERS" drops in below the map on the second typewriter cue ("about 115").
 */
export const Beat02Roanoke: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const tw1 = sfxLocal(2, "typewriter", 0); // 3
  const paper = sfxLocal(2, "paper"); // 44
  const tw2 = sfxLocal(2, "typewriter", 1); // 105
  const island = chunkLocal(2, 3); // "to [Roanoke Island]."
  const tab = progressAt(f, tw1, 36);
  const map = progressAt(f, paper - 4, 26);
  const circle = progressAt(f, Math.max(island, paper + 30), 18);
  const slip = progressAt(f, tw2 - 10, 10);
  const [rx, ry] = printPoint(MAP, OUTER_BANKS_POINTS.roanoke.x, OUTER_BANKS_POINTS.roanoke.y);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={1.3}>
      <DeskBase tab={tab} />
      <Print {...MAP} enter={map} from="right" pin={{ x: 440, y: 18 }} scene={<OuterBanksMap highlight="roanoke" drift={f / d} />} />
      {map >= 1 ? <MarkerCircle x={rx + 14} y={ry} rx={86} ry={74} rot={-12} progress={circle} strokeWidth={9} /> : null}
      {slip > 0 ? (
        <Sheet
          x={130}
          y={1150}
          w={520}
          h={130}
          rot={-2.5}
          transform={`translateY(${(1 - slip) * -50}px)`}
          opacity={Math.min(1, slip * 4)}
          shadow={1 + (1 - slip)}
        >
          <Typed text="~115 SETTLERS" x={40} y={36} size={48} progress={progressAt(f, tw2, 26)} style={{ letterSpacing: 3 }} />
          <Pin x={484} y={20} size={30} progress={progressAt(f, tw2 - 3, 4)} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
