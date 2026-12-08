import React from "react";
import { DeskStage, JetNightStairs, Print, progressAt, TICKET_FIELDS, TicketStub, Typed } from "../../../kit";
import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
import { BIG_PRINT, DeskBase, JET_REST } from "./parts/DeskBase";

const PR = { ...BIG_PRINT, rot: -1 };
/** Image area of BIG_PRINT (880 x 682 = 800:620): scale from the scene's 800 x 620 box. */
const IMG_W = BIG_PRINT.w - 2 * BIG_PRINT.border;
const K = IMG_W / 800;
const NAME = "DAN COOPER";
const FROM = "PORTLAND";
const TO = "SEATTLE";

/** Typed text centred vertically in one of the ticket's blank fields (image-area px). */
const Field: React.FC<{ field: { x: number; y: number; w: number; h: number }; text: string; size: number; progress: number }> = ({
  field,
  text,
  size,
  progress,
}) => {
  const top = field.y * 620 * K + (field.h * 620 * K - size * 1.2) / 2;
  return <Typed text={text} x={field.x * 800 * K + 12} y={top} size={size} lh={1.2} progress={progress} caret={progress < 1} />;
};

/**
 * Beat 2: the folder tab types "CASE NO. 1971-11 · NORJAK" (first typewriter cue) over the resting
 * hook jet print. The ticket print slides in on "Dan Cooper" (paper cue) and, on the second typewriter
 * cue ("short flight"), its blank fields type the alias it was bought under, "DAN COOPER", then
 * "PORTLAND" → "SEATTLE". The ticket art carries no printed name; the alias is only typed here.
 */
export const Beat02Ticket: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const [tw1, tw2] = sfxLocalAll(2, "typewriter"); // 3, 90
  const paper = sfxLocal(2, "paper"); // 60
  const tab = progressAt(f, tw1, 36);
  const enter = progressAt(f, paper - 3, 24);
  // all three fields type inside the one 45-frame typewriter clip
  const name = progressAt(f, tw2, 16);
  const from = progressAt(f, tw2 + 20, 11);
  const to = progressAt(f, tw2 + 33, 10);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={1.6}>
      <DeskBase tab={tab} />
      <Print {...JET_REST} scene={<JetNightStairs drift={0.5} />} />
      <Print
        {...PR}
        enter={enter}
        from="right"
        pin={{ x: 466, y: 18 }}
        label="EXHIBIT A · PASSENGER TICKET"
        scene={
          <>
            <TicketStub />
            {name > 0 ? <Field field={TICKET_FIELDS.name} text={NAME} size={42} progress={name} /> : null}
            {from > 0 ? <Field field={TICKET_FIELDS.from} text={FROM} size={34} progress={from} /> : null}
            {to > 0 ? <Field field={TICKET_FIELDS.to} text={TO} size={34} progress={to} /> : null}
          </>
        }
      />
    </DeskStage>
  );
};
