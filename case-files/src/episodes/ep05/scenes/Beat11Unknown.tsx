import React from "react";
import { CoffeeRing, DeskStage, easeInOutCubic, Folder, FountainPen, lerp, progressAt, rotPt, seg, SLOW_CAMERA, Stamp, TabLabel } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { CASE_LABEL, FOLDER } from "./parts/DeskBase";
import { FolderExhibits, MEMO } from "./parts/FolderExhibits";

// The memo centre in frame coords (the folder div is rotated about its own centre, tab included).
const TAB_H = 74;
const FOLDER_C: [number, number] = [FOLDER.x + FOLDER.w / 2, FOLDER.y - TAB_H + (FOLDER.h + TAB_H) / 2];
const MEMO_C = rotPt([FOLDER.x + MEMO.x + MEMO.w / 2, FOLDER.y + MEMO.y + MEMO.h / 2], FOLDER_C, FOLDER.rot);
// Camera: open close on the memo (scale ZOOM, its centre at FOCUS; the typed line stays inside
// x 150..890), then pull back to the whole folder (scale 0.84 about (540, 950)) after "in 2016".
const ZOOM = 1.75;
const FOCUS: [number, number] = [520, 760];
const END = { s: 0.84, o: [540, 950] as const };
const PULL = { start: 104, frames: 34 };
// The cover is drawn from the first frame at open 0.999 (folded back off the left edge), so nothing
// pops in when the swing starts; the swing runs straight through 0.5 and never holds there.
const SWING = 26;

/**
 * Beat 11. Close on the FBI memo slip, which types "FBI · NORJAK · 2016" (typewriter cue). After
 * "in twenty sixteen" the camera pulls back to the whole folder, every exhibit linked by red string
 * (from the pin cue, "To this day"). The folder closes during "no one knows who D.B. Cooper" (its
 * swing ends on the folder cue's slap). CASE OPEN thuds onto the cover on the stamp cue, just after
 * the last word "was", and the lamp flickers once. Slow camera. Keyword NO ONE KNOWS.
 */
export const Beat11Unknown: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const tw = sfxLocal(11, "typewriter"); // 18
  const pin = sfxLocal(11, "pin"); // 123 (abs 1698)
  const fold = sfxLocal(11, "folder"); // 180
  const stamp = sfxLocal(11, "stamp"); // 228, just after "was"
  const t = easeInOutCubic(progressAt(f, PULL.start, PULL.frames));
  // screen = T + s * p (origin 0 0); start: FOCUS = T0 + ZOOM * MEMO_C; end: o + 0.84 (p - o)
  const s = lerp(ZOOM, END.s, t);
  const tx = lerp(FOCUS[0] - ZOOM * MEMO_C[0], END.o[0] * (1 - END.s), t);
  const ty = lerp(FOCUS[1] - ZOOM * MEMO_C[1], END.o[1] * (1 - END.s), t);
  const swingStart = fold - SWING + 9; // cover lands ~9 frames into the folder clip (the slap)
  const string = progressAt(f, pin - 4, Math.max(8, swingStart - 6 - (pin - 4)));
  const open = Math.min(0.999, 1 - progressAt(f, swingStart, SWING));
  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
  const flick = stamp + 10;
  const flicker = Math.sin(seg(f, flick, flick + 8) * Math.PI);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={11.5} flicker={flicker}>
      <div style={{ position: "absolute", inset: 0, transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`, transformOrigin: "0 0" }}>
        <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
        <Folder {...FOLDER} open={open} label={<TabLabel text={CASE_LABEL} size={32} />}>
          <FolderExhibits memo={progressAt(f, tw, 40)} string={string} pin={progressAt(f, pin - 3, 5)} />
        </Folder>
        <FountainPen />
        <Stamp x={FOLDER.x + FOLDER.w / 2 - 30} y={FOLDER.y + FOLDER.h / 2 - 40} text="CASE OPEN" size={116} rot={-8} dropScale={1.3} progress={stampP} />
      </div>
    </DeskStage>
  );
};
