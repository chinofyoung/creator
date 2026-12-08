import React from "react";
import { BroadcastTower, DeskStage, LivingRoomTv, MarkerCircle, MarkerNote, PHOTO, Print, printPoint, progressAt, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { LIVING_LABEL, LIVING_PRINT, TOWER_LABEL, TOWER_PRINT } from "./parts/Prints";

// The note sits between the slip and the two-line caption pill (pill top ~1332).
// "ABOUT 90 SECONDS" slip under the tower print (16 chars ~ 412 px at 46 px). Right edge 640.
const TAG = { x: 120, y: 1126, w: 520, h: 96, rot: -1.4 };
// The transmitter hut at the tower's foot (fractions of the 800 x 620 box; see BroadcastTower).
const HUT = printPoint(TOWER_PRINT, 515 / 800, 520 / 620);
// Beacon blink: on ~0.6 s of every 1.2 s, eased so it glows rather than strobes.
const blink = (f: number) => {
  const t = (f % 36) / 36;
  return t < 0.5 ? Math.sin((t / 0.5) * Math.PI) : 0.08;
};

/**
 * Beat 7: the broadcast-tower print (a guyed lattice transmitter at night, transmitter hut at its foot)
 * slides in over the resting living-room print (paper cue); its red aircraft beacon blinks all beat.
 * On "about ninety seconds" the slip types "ABOUT 90 SECONDS" (typewriter cue, 42). On "Nobody was at
 * the transmitter" a red marker loop rings the empty hut and "NO ONE ON DUTY" is written on the folder.
 * Caption keyword NINETY. TV static bed under this beat.
 */
export const Beat07NinetySeconds: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(7, "paper"); // 0
  const tw = sfxLocal(7, "typewriter", 0, 42); // 42, on "about ninety"
  const enter = progressAt(f, paper, 24);
  const tagIn = progressAt(f, tw - 8, 10);
  const tagType = progressAt(f, tw, 30);
  const t = slideIn(tagIn, "left");
  const ring = progressAt(f, 92, 16); // "Nobody was at the transmitter" starts at ~90
  const note = progressAt(f, 106, 20);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={6.7}>
      <DeskBase />
      {enter < 1 ? <Print {...LIVING_PRINT} label={LIVING_LABEL} scene={<LivingRoomTv drift={1} />} /> : null}
      <Print {...TOWER_PRINT} enter={enter} from="right" label={TOWER_LABEL} scene={<BroadcastTower drift={f / d} beacon={blink(f)} />} />
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed text="ABOUT 90 SECONDS" x={40} y={20} size={46} progress={tagType} />
        </Sheet>
      ) : null}
      <MarkerCircle x={HUT[0]} y={HUT[1]} rx={80} ry={52} rot={-5} progress={ring} seed={3} />
      <MarkerNote text="NO ONE ON DUTY" x={300} y={1240} size={56} rot={-2} progress={note} />
    </DeskStage>
  );
};
