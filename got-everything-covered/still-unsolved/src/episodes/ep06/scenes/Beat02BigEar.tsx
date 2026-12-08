import React from "react";
import { BigEarField, BigEarNight, DeskStage, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
import { BIG_PRINT, DeskBase } from "./parts/DeskBase";

// The hook's night print, resting in the folder from the cut so it never reads empty.
const NIGHT = { x: 90, y: 420, w: 680, h: 520, rot: 2.4, border: 24 };
const PR = { ...BIG_PRINT, rot: -1 };
const CARD = { x: 130, y: 1172, w: 700, h: 120, rot: -1.6 };

/**
 * Beat 2: the folder tab types "CASE NO. 1977-08 · BIG EAR" (first typewriter cue) over the resting
 * night print. The Big Ear field print (reflector field and tilted lattice wall) slides in (paper cue)
 * as "Big Ear" is spoken. A typed card, "BIG EAR · OHIO STATE UNIV.", types on the second typewriter cue.
 */
export const Beat02BigEar: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const [tw1, tw2] = sfxLocalAll(2, "typewriter"); // 3, 52
  const paper = sfxLocal(2, "paper"); // 27
  const tab = progressAt(f, tw1, 36);
  const enter = progressAt(f, paper - 3, 24);
  const cardIn = progressAt(f, tw2 - 12, 12);
  const cardType = progressAt(f, tw2, 34);
  const c = slideIn(cardIn, "left");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={1.6}>
      <DeskBase tab={tab} />
      <Print {...NIGHT} scene={<BigEarNight drift={0.5} />} />
      <Print {...PR} enter={enter} from="right" pin={{ x: 466, y: 18 }} label="EXHIBIT A · BIG EAR, OHIO" scene={<BigEarField drift={f / d} />} />
      {cardIn > 0 ? (
        <Sheet {...CARD} color={PHOTO} shadow={c.lift} transform={c.transform} opacity={c.opacity}>
          <Typed text="BIG EAR · OHIO STATE UNIV." x={36} y={34} size={44} progress={cardType} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
