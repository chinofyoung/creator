import React from "react";
import { BroadcastTower, DeskStage, MarkerNote, MICROWAVE_DISH, MicrowaveDish, PHOTO, Pin, Print, printPoint, progressAt, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { MICRO_LABEL, MICRO_PRINT, TOWER_LABEL, TOWER_PRINT } from "./parts/Prints";

// Pre-typed slip naming the link (26 chars ~ 553 px at 38 px). Right edge 820.
const TAG = { x: 120, y: 1124, w: 700, h: 88, rot: 1.0 };
// Pin on the receiving tower's top (the transmitter end of the link).
const TOWER_TOP = printPoint(MICRO_PRINT, MICROWAVE_DISH.tower.x, MICROWAVE_DISH.tower.y - 0.02);

/**
 * Beat 8, the clue: the rooftop microwave-dish print slides in over the resting tower print (paper cue).
 * On "overpowered the stations' own microwave signals" the beam arcs reach out from the dish to the
 * distant tower and keep pulsing; a pre-typed slip "STUDIO-TO-TRANSMITTER LINK" slides on (second paper
 * cue, 32). On "That took skill" a pin goes into the receiving tower (pin cue, 123) and the red marker
 * note "WHO HAD THE GEAR?" is written under the print. Caption keyword MICROWAVE. No bed.
 */
export const Beat08Microwave: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const [paper = 0, paper2 = 32] = sfxLocalAll(8, "paper");
  const [pin = 123] = sfxLocalAll(8, "pin");
  const enter = progressAt(f, paper, 24);
  const reach = progressAt(f, 34, 60); // arcs grow out across "overpowered ... microwave signals"
  // once the beam has reached the tower, the outer arcs breathe (never fully drop back)
  const beam = reach < 1 ? reach : 0.86 + 0.14 * (0.5 + 0.5 * Math.cos(((f - 94) / 20) * Math.PI));
  const tagIn = progressAt(f, paper2 - 2, 14);
  const t = slideIn(tagIn, "left");
  const note = progressAt(f, pin + 6, 26);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={7.8}>
      <DeskBase />
      {enter < 1 ? <Print {...TOWER_PRINT} label={TOWER_LABEL} scene={<BroadcastTower drift={1} beacon={0.4} />} /> : null}
      <Print {...MICRO_PRINT} enter={enter} from="right" label={MICRO_LABEL} scene={<MicrowaveDish drift={f / d} beam={beam} />} />
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed text="STUDIO-TO-TRANSMITTER LINK" x={36} y={20} size={38} caret={false} />
        </Sheet>
      ) : null}
      <Pin x={TOWER_TOP[0]} y={TOWER_TOP[1]} size={30} progress={progressAt(f, pin - 3, 5)} />
      <MarkerNote text="WHO HAD THE GEAR?" x={150} y={1244} size={60} rot={-2} progress={note} />
    </DeskStage>
  );
};
