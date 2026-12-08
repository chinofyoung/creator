import React from "react";
import { ARCHIVE_BOX, ArchiveShelves, clamp01, DeskStage, MarkerNote, PHOTO, Print, progressAt, RED, Sheet, slideIn, SLOW_CAMERA, Stamp, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { loopPath } from "./parts/K4Band";
import { ARCHIVE_LABEL, ARCHIVE_PRINT } from "./parts/Prints";

// Typed slip under the archive print (28 chars at 42 px ~ 706 px). Right edge 902.
const SLIP = { x: 112, y: 1034, w: 790, h: 100, rot: -1.2 };
const BX = ARCHIVE_BOX.x * 800;
const BY = ARCHIVE_BOX.y * 620;

/**
 * Beat 10 (slow camera). Hard reset to the clean folder (as Ep08 beat 10): the archive-shelves print
 * slides in (paper cue 0);
 * its built-in typed tag "SANBORN PAPERS" (42 px at this 1:1 slot) hangs from the one pulled-out box.
 * On "two writers found the answer" the slip "2025 · FOUND, NOT DECIPHERED" slides in and types
 * (typewriter cue 50), and on "in his archived papers" a red marker loop rings that box (no built-in
 * ring on this piece). On "sealed" (drawer cue 214, its clunk peaks ~4 f in) the marker note "PAPERS
 * SEALED" is written on the folder. NOT PUBLIC thuds onto the folder under it just after "buyer." (phrase
 * end 301, stamp cue 303; 10 f dwell). Nobody is named. Caption keyword ARCHIVED PAPERS. No bed.
 */
export const Beat10Archive: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(10, "paper"); // 0
  const tw = sfxLocal(10, "typewriter", 0, 50); // 50
  const drawer = sfxLocal(10, "drawer", 0, 214); // 214
  const stamp = sfxLocal(10, "stamp", 0, 303); // 303
  const enter = progressAt(f, paper, 24);
  const slipIn = progressAt(f, tw - 8, 10);
  const s = slideIn(slipIn, "left");
  const ring = progressAt(f, 100, 18); // "in his archived papers" ~ 98-129
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} {...SLOW_CAMERA} seed={10.6}>
      <DeskBase />
      <Print
        {...ARCHIVE_PRINT}
        enter={enter}
        from="right"
        pin={{ x: 426, y: 18 }}
        label={ARCHIVE_LABEL}
        scene={
          <>
            <ArchiveShelves drift={f / d} />
            {ring > 0 ? (
              <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }}>
                <path
                  d={loopPath(BX + 6, BY, 78, 74, 4)}
                  pathLength={1}
                  fill="none"
                  stroke={RED}
                  strokeWidth={8}
                  strokeLinecap="round"
                  strokeDasharray={`${clamp01(ring)} 2`}
                  opacity={0.95}
                />
              </svg>
            ) : null}
          </>
        }
      />
      {slipIn > 0 ? (
        <Sheet {...SLIP} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
          <Typed text="2025 · FOUND, NOT DECIPHERED" x={34} y={24} size={42} progress={progressAt(f, tw + 2, 40)} caret={f < tw + 46} />
        </Sheet>
      ) : null}
      <MarkerNote text="PAPERS SEALED" x={150} y={1144} size={50} rot={-2} progress={progressAt(f, drawer, 20)} />
      {/* on the manila under the note (reads full red, unlike over the dark print). ~470 px wide settled;
          at dropScale 1.3 its right edge stays <= ~830, >= 20 px clear of x 950 */}
      <Stamp x={520} y={1262} text="NOT PUBLIC" size={72} rot={-6} dropScale={1.3} progress={progressAt(f, stamp - 7, 12)} />
    </DeskStage>
  );
};
