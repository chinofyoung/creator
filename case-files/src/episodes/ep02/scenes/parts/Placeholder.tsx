import React from "react";
import { DeskStage, MARKER, RED, Sheet, Typed } from "../../../../kit";
import { BeatProps } from "../../timeline";
import { DeskBase } from "./DeskBase";

/**
 * Stand-in for beats Task 4 still has to build: the desk, the folder and a typed note.
 * Replace by creating scenes/BeatNN*.tsx and swapping it into SCENES in Ep02.tsx.
 */
export const makePlaceholder = (n: number, what: string): React.FC<BeatProps> => {
  const P: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => (
    <DeskStage frame={f} duration={d} seed={n} lamp={{ cx: 540, cy: 900 }}>
      <DeskBase />
      <Sheet x={140} y={520} w={760} h={420} rot={-2}>
        <Typed lines={[`BEAT ${String(n).padStart(2, "0")} · TO BUILD`, what]} x={40} y={50} size={40} lh={1.5} />
        <div style={{ position: "absolute", left: 40, top: 230, fontFamily: MARKER, fontSize: 64, color: RED, transform: "rotate(-6deg)" }}>
          PLACEHOLDER
        </div>
      </Sheet>
    </DeskStage>
  );
  P.displayName = `Beat${n}Placeholder`;
  return P;
};
