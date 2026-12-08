import React from "react";
import { BriefcaseSeat, DeskStage, INK, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
import { BIG_PRINT, DeskBase } from "./parts/DeskBase";

const PR = { ...BIG_PRINT, rot: 1.2 };
const NOTE = { x: 340, y: 1168, w: 560, h: 150, rot: -3 };

/**
 * Beat 3: the print of a closed briefcase on an airline seat slides in (first paper cue). On "handed a
 * flight attendant a note" a folded note slip slides in (second paper cue); on "he had a bomb" it types
 * "…BOMB IN / MY BRIEFCASE…" (typewriter cue). Caption keyword BOMB.
 */
export const Beat03Note: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const [paper1, paper2] = sfxLocalAll(3, "paper"); // 0, 30
  const tw = sfxLocal(3, "typewriter"); // 93
  const enter = progressAt(f, paper1, 24);
  const noteIn = progressAt(f, paper2 - 3, 14);
  const type = progressAt(f, tw, 30);
  const n = slideIn(noteIn, "right");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={2.3}>
      <DeskBase />
      <Print {...PR} enter={enter} from="left" pin={{ x: 466, y: 18 }} label="EXHIBIT B · BRIEFCASE" scene={<BriefcaseSeat drift={f / d} />} />
      {noteIn > 0 ? (
        <Sheet {...NOTE} color={PHOTO} shadow={n.lift} transform={n.transform} opacity={n.opacity}>
          {/* the note's fold crease */}
          <div style={{ position: "absolute", left: 0, right: 0, top: NOTE.h / 2, height: 2, background: INK, opacity: 0.14 }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: NOTE.h / 2 + 2, height: 10, background: "linear-gradient(rgba(0,0,0,0.08), rgba(0,0,0,0))" }} />
          <Typed lines={["…BOMB IN", "MY BRIEFCASE…"]} x={40} y={14} size={44} lh={1.35} progress={type} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
