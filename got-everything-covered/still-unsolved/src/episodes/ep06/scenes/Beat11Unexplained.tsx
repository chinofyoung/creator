import React from "react";
import {
  BigEarField,
  CoffeeRing,
  DeskStage,
  easeInOutCubic,
  EMPTY_FIELD_TAG,
  EmptyField,
  Folder,
  FountainPen,
  lerp,
  PHOTO,
  Pin,
  Print,
  PrintoutStack,
  progressAt,
  RedString,
  rotPt,
  SagittariusChart,
  seg,
  SkySweep,
  SLOW_CAMERA,
  Stamp,
  TabLabel,
  Typed,
  WowPrintout,
} from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { CASE_LABEL, FOLDER } from "./parts/DeskBase";

type Box = { x: number; y: number; w: number; h: number; rot: number };
const B = 18; // exhibit border
// Every exhibit, small and label-free, in folder-body coords (990 x 1240). The empty field is last.
// Image areas are ~800:620. The printout keeps its own red loop and "Wow!" (no kit marks stacked on it).
const EXHIBITS: (Box & { scene: React.ReactNode })[] = [
  { x: 40, y: 50, w: 430, h: 334, rot: -3, scene: <BigEarField /> },
  { x: 525, y: 70, w: 420, h: 326, rot: 2.5, scene: <WowPrintout /> },
  { x: 60, y: 450, w: 420, h: 326, rot: 2, scene: <SagittariusChart /> },
  { x: 535, y: 455, w: 400, h: 311, rot: -2.5, scene: <SkySweep sweep={0.96} /> },
  { x: 50, y: 850, w: 420, h: 326, rot: -1.5, scene: <PrintoutStack /> },
  { x: 520, y: 820, w: 430, h: 334, rot: 2, scene: null }, // the empty field (drawn per frame, with its tag)
];
const pinOf = (b: Box): [number, number] => rotPt([b.x + b.w / 2, b.y + 20], [b.x + b.w / 2, b.y + b.h / 2], b.rot);
const PINS = EXHIBITS.map(pinOf);
// Main string: field -> stack (bottom row), up the left (chart, Big Ear), then across the top margin into
// the printout's pin from the left. Branch: field -> sky-sweep pin only (it stops at the sweep print's top
// edge). Nothing runs below the printout's pin, so no string crosses its red loop or the "Wow!".
const STRING_MAIN = [5, 4, 2, 0, 1];
const STRING_BRANCH = [5, 3];
const FIELD = EXHIBITS[5];
const IMG = { w: FIELD.w - 2 * B, h: FIELD.h - 2 * B };
const TAG_SIZE = 38;

// The field print centre in frame coords (the folder div is rotated about its own centre, tab included).
const TAB_H = 74;
const FOLDER_C: [number, number] = [FOLDER.x + FOLDER.w / 2, FOLDER.y - TAB_H + (FOLDER.h + TAB_H) / 2];
const FIELD_C = rotPt([FOLDER.x + FIELD.x + FIELD.w / 2, FOLDER.y + FIELD.y + FIELD.h / 2], FOLDER_C, FOLDER.rot);
// Camera (as Ep04/05 beat 11): open close on the empty field (scale ZOOM, its centre at FOCUS), then
// pull back to the whole folder (scale 0.84 about (540, 950)) after "Big Ear is gone now."
const ZOOM = 2.0;
const FOCUS: [number, number] = [520, 760];
const END = { s: 0.84, o: [540, 950] as const };
const PULL = { start: 44, frames: 34 };
// The cover is drawn from the first frame at open 0.999 (folded back off the left edge), so nothing
// pops in when the swing starts. The swing runs straight through 0.5 and never holds there.
const SWING = 26;
const SLAP = 1; // the folder clip's slap is ~1 frame in (measured)

/**
 * Beat 11. Close on the empty field where Big Ear stood, tagged "DEMOLISHED 1998" (typewriter cue).
 * After "gone now" the camera pulls back to the whole folder, every exhibit linked by red string (from
 * the pin cue, "But the Wow signal"). The cover swings shut during the last words and slaps on the
 * folder cue just after "explained"; CASE OPEN thuds onto the cover on the stamp cue right after, and
 * the lamp flickers once. Slow camera. No bed (by design).
 */
export const Beat11Unexplained: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const tw = sfxLocal(11, "typewriter", 0, 3); // 3
  const pin = sfxLocal(11, "pin", 0, 66); // 66
  const fold = sfxLocal(11, "folder", 0, 132); // 132 = VO end
  const stamp = sfxLocal(11, "stamp", 0, 137); // 137
  const t = easeInOutCubic(progressAt(f, PULL.start, PULL.frames));
  // screen = T + s * p (origin 0 0); start: FOCUS = T0 + ZOOM * FIELD_C; end: o + 0.84 (p - o)
  const s = lerp(ZOOM, END.s, t);
  const tx = lerp(FOCUS[0] - ZOOM * FIELD_C[0], END.o[0] * (1 - END.s), t);
  const ty = lerp(FOCUS[1] - ZOOM * FIELD_C[1], END.o[1] * (1 - END.s), t);
  const swingStart = fold + SLAP - SWING; // the cover lands on the slap
  const string = progressAt(f, pin - 4, Math.max(8, swingStart - 6 - (pin - 4)));
  const open = Math.min(0.999, 1 - progressAt(f, swingStart, SWING));
  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
  const flick = stamp + 8;
  const flicker = Math.sin(seg(f, flick, flick + 8) * Math.PI);
  const tagX = Math.max(10, EMPTY_FIELD_TAG.x * IMG.w - 140);
  const tagY = EMPTY_FIELD_TAG.y * IMG.h - 26;
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={11.6} flicker={flicker}>
      <div style={{ position: "absolute", inset: 0, transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`, transformOrigin: "0 0" }}>
        <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
        <Folder {...FOLDER} open={open} label={<TabLabel text={CASE_LABEL} size={32} />}>
          {EXHIBITS.map(({ scene, ...b }, i) =>
            i === 5 ? (
              <Print key={i} {...b} border={B}>
                <EmptyField w={IMG.w} h={IMG.h} drift={0.2 + 0.6 * (f / d)} />
                <Typed
                  text="DEMOLISHED 1998"
                  x={tagX}
                  y={tagY}
                  size={TAG_SIZE}
                  progress={progressAt(f, tw, 24)}
                  caret={false}
                  style={{ background: PHOTO, padding: "4px 10px", whiteSpace: "nowrap" }}
                />
              </Print>
            ) : (
              <Print key={i} {...b} border={B} scene={scene} />
            ),
          )}
          {PINS.map(([x, y], i) => (
            <Pin key={i} x={x} y={y} size={30} progress={i === 5 ? progressAt(f, pin - 3, 5) : 1} />
          ))}
          <RedString pts={STRING_MAIN.map((i) => PINS[i])} sag={30} progress={string} />
          <RedString pts={STRING_BRANCH.map((i) => PINS[i])} sag={24} progress={progressAt(f, pin - 4, 14)} />
        </Folder>
        <FountainPen />
        <Stamp x={FOLDER.x + FOLDER.w / 2 - 40} y={FOLDER.y + FOLDER.h / 2 - 40} text="CASE OPEN" size={112} rot={-8} dropScale={1.3} progress={stampP} />
      </div>
    </DeskStage>
  );
};
