import React from "react";
import { DeskStage, FloodedShaft, Headframe, HEADFRAME, PHOTO, Pin, Print, printPoint, progressAt, RED, RedString, rotPt, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { FLOOD_LABEL, FLOOD_PRINT, HEADFRAME_LABEL, HEADFRAME_PRINT } from "./parts/Prints";

// Typed card below the headframe print (the name is typed only: no portrait). 22 chars at 42 px ~ 517 px.
const CARD = { x: 104, y: 1098, w: 640, h: 206, rot: -1.2 };
const LINES = ["OLD GOLD SALVAGE GROUP", "1909", "F. D. ROOSEVELT"];
const CARD_PIN_LOCAL: [number, number] = [CARD.w - 54, 26];
const CARD_PIN = rotPt([CARD.x + CARD_PIN_LOCAL[0], CARD.y + CARD_PIN_LOCAL[1]], [CARD.x + CARD.w / 2, CARD.y + CARD.h / 2], CARD.rot);
// The string runs up to a pin at the shaft mouth under the headframe ("joined a dig").
const SHAFT_PIN = printPoint(HEADFRAME_PRINT, HEADFRAME.shaft.x + 0.06, HEADFRAME.shaft.y);

/**
 * Beat 8: the headframe print slides back in from the left over the resting flooded print (paper cue).
 * A typed card slides up and types "OLD GOLD SALVAGE GROUP / 1909 / F. D. ROOSEVELT" (typewriter cue,
 * 3) under "Even a young Franklin Roosevelt". On "joined a dig" a pin goes into the card (pin cue, 60)
 * and red string runs from it to a pin at the headframe's shaft mouth. Roosevelt appears only as a
 * typed name. Caption keyword FRANKLIN ROOSEVELT. No bed.
 */
export const Beat08Roosevelt: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(8, "paper"); // 0
  const tw = sfxLocal(8, "typewriter", 0, 3); // 3
  const pin = sfxLocal(8, "pin", 0, 60); // 60
  const enter = progressAt(f, paper, 24);
  const cardIn = progressAt(f, tw - 3, 12);
  const c = slideIn(cardIn, "bottom", 420);
  const string = progressAt(f, pin + 1, 16);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={7.3}>
      <DeskBase />
      {enter < 1 ? <Print {...FLOOD_PRINT} pin={{ x: 426, y: 18 }} label={FLOOD_LABEL} scene={<FloodedShaft water={1} drift={1} />} /> : null}
      <Print {...HEADFRAME_PRINT} enter={enter} from="left" pin={{ x: 426, y: 18 }} label={HEADFRAME_LABEL} scene={<Headframe drift={f / d} />} />
      {cardIn > 0 ? (
        <Sheet {...CARD} color={PHOTO} shadow={c.lift} transform={c.transform} opacity={c.opacity}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 10, background: RED, opacity: 0.8 }} />
          <Typed lines={LINES} x={40} y={30} size={42} lh={1.3} progress={progressAt(f, tw + 2, 44)} caret={f < tw + 50} />
        </Sheet>
      ) : null}
      <Pin x={SHAFT_PIN[0]} y={SHAFT_PIN[1]} size={28} progress={progressAt(f, pin + 12, 5)} />
      <Pin x={CARD_PIN[0]} y={CARD_PIN[1]} size={30} progress={progressAt(f, pin - 3, 5)} />
      <RedString from={CARD_PIN} to={SHAFT_PIN} sag={18} progress={string} />
    </DeskStage>
  );
};
