import React from "react";
import { DeskStage, EMPTY_SEA_HORIZON, EmptySeaDusk, MarkerNote, Print, progressAt, SLOW_CAMERA } from "../../../kit";
import { BeatProps, voLocal } from "../timeline";
import { DeskBase, printPoint } from "./parts/DeskBase";

// image area 888 x 690 (~1.29:1, so EMPTY_SEA_HORIZON maps exactly); label margin 72
const PRINT = { x: 56, y: 400, w: 940, h: 788, rot: -1, border: 26, bottom: 72 };
const Q_SIZE = 64;

/**
 * Beat 10, the held pause. The empty sea at dusk already lies on the folder. On "never found" a tiny red
 * "?" is drawn on the horizon, away from the sun. Otherwise nothing moves except the slow camera and the
 * sea's own drift; no SFX beyond the roomtone and sea beds.
 */
export const Beat10NeverFound: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const [qx, qy] = printPoint(PRINT, 0.76, EMPTY_SEA_HORIZON);
  // "never" starts ~frame 25 of VO 10 (per-frame RMS: gap after "was" at 22-24)
  const q = progressAt(f, voLocal(10) + 26, 14);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} {...SLOW_CAMERA} seed={9.6}>
      <DeskBase />
      <Print {...PRINT} label="EXHIBIT C · NO TRACE" scene={<EmptySeaDusk drift={f / d} />} />
      {/* the "?" sits on the horizon line: its baseline is about 0.85 of the line box */}
      {/* isolated so the marker's multiply blend doesn't sink the red into the dark sky */}
      <div style={{ position: "absolute", inset: 0, isolation: "isolate" }}>
        <MarkerNote text="?" x={qx - Q_SIZE * 0.2} y={qy - Q_SIZE * 1.0} size={Q_SIZE} rot={-4} progress={q} />
      </div>
    </DeskStage>
  );
};
