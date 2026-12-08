import React from "react";
import { DeskStage, IslandFog, NovaScotiaMap, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { MAP_LABEL, MAP_PRINT } from "./parts/Prints";

// The hook's island print, resting in the folder from the cut so it never reads empty.
const REST = { x: 100, y: 470, w: 820, h: 580, rot: 2.2, border: 24 };
const TAG = { x: 150, y: 1166, w: 700, h: 100, rot: -1.4 };

/**
 * Beat 2: the folder tab types "CASE NO. 1795 · OAK ISLAND" (first typewriter cue) over the resting
 * island print. The Nova Scotia map print slides in (paper cue) under "It's Oak Island"; its built-in
 * dashed ring sits on the island (no red MarkerCircle on top) and arrives with the print. A tag
 * slip types "MAHONE BAY · NOVA SCOTIA" (second typewriter cue) under "in Mahone Bay, Nova Scotia".
 * Built-in HALIFAX / ATLANTIC tags on (42 px, inside the safe area at this placement). Surf bed.
 */
export const Beat02Island: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const tw = sfxLocal(2, "typewriter", 0); // 3
  const paper = sfxLocal(2, "paper"); // 15
  const tw2 = sfxLocal(2, "typewriter", 1); // 39, "in Mahone Bay" starts at ~39
  const tab = progressAt(f, tw, 30);
  const enter = progressAt(f, paper - 3, 24);
  const tagIn = progressAt(f, tw2 - 8, 10);
  const tagType = progressAt(f, tw2, 40);
  const t = slideIn(tagIn, "left");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={1.6}>
      <DeskBase tab={tab} />
      {enter < 1 ? <Print {...REST} scene={<IslandFog drift={1} />} /> : null}
      <Print {...MAP_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={MAP_LABEL} scene={<NovaScotiaMap highlight drift={f / d} />} />
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed text="MAHONE BAY · NOVA SCOTIA" x={34} y={24} size={44} progress={tagType} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
