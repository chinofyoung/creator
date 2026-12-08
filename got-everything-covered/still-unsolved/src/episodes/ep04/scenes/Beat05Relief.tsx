import React from "react";
import { DeskStage, PHOTO, Pin, Print, progressAt, RED, ReliefShipSeas, Sheet, Typed } from "../../../kit";
import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
import { BIG_PRINT, DeskBase } from "./parts/DeskBase";

const PR = { ...BIG_PRINT, rot: -1.4 };
const SLIP = { x: 540, y: 1050, w: 390, h: 250, rot: -4 };

/**
 * Beat 5: the relief ship in heavy seas slides in (first paper cue). On "December twenty-sixth" a
 * calendar slip drops in (second paper cue), is pinned, and types "15–26 DEC" over a big
 * "11 DAYS" (typewriter cue). Storm bed under this beat.
 */
export const Beat05Relief: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const [paper1, paper2] = sfxLocalAll(5, "paper"); // 0, 54
  const tw = sfxLocal(5, "typewriter"); // 60
  const enter = progressAt(f, paper1, 24);
  const drop = progressAt(f, paper2 - 8, 10);
  const type = progressAt(f, tw, 30);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={4.4}>
      <DeskBase />
      <Print {...PR} enter={enter} from="right" pin={{ x: 466, y: 18 }} label="EXHIBIT C · HESPERUS" scene={<ReliefShipSeas drift={f / d} />} />
      {drop > 0 ? (
        <Sheet
          {...SLIP}
          color={PHOTO}
          transform={`translateY(${(1 - drop) * -60}px)`}
          opacity={Math.min(1, drop * 4)}
          shadow={1 + (1 - drop)}
        >
          {/* calendar-page header bar (red rule as on the index cards) */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 14, background: RED, opacity: 0.8 }} />
          <Typed text="15–26 DEC" x={34} y={40} size={40} progress={Math.min(1, type * 2)} />
          <Typed text="11 DAYS" x={28} y={108} size={80} progress={Math.max(0, type * 2 - 1)} style={{ letterSpacing: 2 }} />
          <Pin x={200} y={30} size={30} progress={progressAt(f, paper2 + 1, 4)} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
