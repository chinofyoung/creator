import React from "react";
import { DeskStage, easeInOutCubic, MarkerCircle, PHOTO, Print, printPoint, progressAt, Sheet, slideIn, SLOW_CAMERA, SONAR_BLOB, SonarStrip, Stamp, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { SONAR_LABEL, SONAR_PRINT } from "./parts/Prints";

const TAG = { x: 150, y: 1160, w: 620, h: 108, rot: -1.6 };
const BLOB = printPoint(SONAR_PRINT, SONAR_BLOB.x, SONAR_BLOB.y);
// RULED OUT left of and below the blob (its text clears the red loop) so the 1.3x drop (plus the slow push) stays well clear of x 950.
const STAMP = { x: 500, y: BLOB[1] + 80 };

/**
 * Beat 10, hedged. The side-scan sonar strip print slides in (paper cue); a tag types "2024 SONAR
 * TARGET" (typewriter cue) under "In 2024". On "looked like her plane" a red marker loop rings the
 * plane-shaped return (the print has no ring of its own). Just after "It turned out to be rocks." RULED
 * OUT lands across it (stamp cue, local 171; ~12 f of dwell). Caption keyword ROCKS. Ocean bed. Slow camera.
 */
export const Beat10Sonar: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(10, "paper"); // 0
  const tw = sfxLocal(10, "typewriter", 0, 9); // 9
  const stamp = sfxLocal(10, "stamp", 0, 171); // 171 = "rocks." end + 2
  const enter = progressAt(f, paper, 22);
  const tagIn = progressAt(f, tw - 6, 12);
  const t = slideIn(tagIn, "left");
  const loop = easeInOutCubic(progressAt(f, 76, 24)); // "looked like her plane" (~70-107)
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} {...SLOW_CAMERA} seed={10.3}>
      <DeskBase />
      <Print {...SONAR_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={SONAR_LABEL} scene={<SonarStrip drift={f / d} />} />
      {enter >= 1 ? <MarkerCircle x={BLOB[0]} y={BLOB[1]} rx={118} ry={84} progress={loop} seed={5} strokeWidth={8} /> : null}
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed text="2024 SONAR TARGET" x={40} y={26} size={52} progress={progressAt(f, tw + 4, 30)} caret={f < tw + 40} />
        </Sheet>
      ) : null}
      <Stamp {...STAMP} text="RULED OUT" size={92} rot={-8} dropScale={1.3} progress={progressAt(f, stamp - 7, 12)} />
    </DeskStage>
  );
};
