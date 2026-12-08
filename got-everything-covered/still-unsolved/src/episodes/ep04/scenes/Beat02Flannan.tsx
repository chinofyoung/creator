import React from "react";
import { DeskStage, HebridesMap, LighthouseStorm, PHOTO, Pin, Print, progressAt, rotPt, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
import { DeskBase, MAP_PRINT } from "./parts/DeskBase";

// The hook's storm print, resting in the folder from the cut so it never reads empty.
const STORM = { x: 90, y: 420, w: 680, h: 520, rot: 2.4, border: 24 };
const NOTE = { x: 150, y: 1170, w: 700, h: 120, rot: -1.6 };

/**
 * Beat 2: the folder tab types "CASE NO. 1900-12 · FLANNAN ISLES" (first typewriter cue) over the
 * resting storm print. The Hebrides map print slides in (paper cue) and is pinned (pin cue). The map's
 * own dashed ring marks Eilean Mòr (no red circle stacked on it). A typed note slip,
 * "EILEAN MÒR · OUTER HEBRIDES", types on the second typewriter cue.
 */
export const Beat02Flannan: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const [tw1, tw2] = sfxLocalAll(2, "typewriter"); // 3, 90
  const paper = sfxLocal(2, "paper"); // 30
  const pin = sfxLocal(2, "pin"); // 60
  const tab = progressAt(f, tw1, 36);
  const map = progressAt(f, paper - 3, 24);
  const noteIn = progressAt(f, tw2 - 12, 12);
  const noteType = progressAt(f, tw2, 34);
  const n = slideIn(noteIn, "left");
  const [px, py] = rotPt(
    [MAP_PRINT.x + MAP_PRINT.w / 2, MAP_PRINT.y + 18],
    [MAP_PRINT.x + MAP_PRINT.w / 2, MAP_PRINT.y + MAP_PRINT.h / 2],
    MAP_PRINT.rot,
  );
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={1.6}>
      <DeskBase tab={tab} />
      <Print {...STORM} scene={<LighthouseStorm drift={0.5} />} />
      <Print {...MAP_PRINT} enter={map} from="right" label="EXHIBIT A · CHART, 1900" scene={<HebridesMap highlight="flannan" drift={f / d} />} />
      {map >= 1 ? <Pin x={px} y={py} progress={progressAt(f, pin - 3, 4)} /> : null}
      {noteIn > 0 ? (
        <Sheet {...NOTE} color={PHOTO} shadow={n.lift} transform={n.transform} opacity={n.opacity}>
          <Typed text="EILEAN MÒR · OUTER HEBRIDES" x={36} y={34} size={44} progress={noteType} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
