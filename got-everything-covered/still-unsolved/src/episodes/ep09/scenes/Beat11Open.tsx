import React from "react";
import {
  ArchiveShelves,
  BerlinClock,
  BuriedSpade,
  CipherDesk,
  CoffeeRing,
  CourtyardScreen,
  DeskStage,
  easeInOutCubic,
  Folder,
  FountainPen,
  lerp,
  LetterTexture,
  PHOTO,
  Pin,
  Print,
  progressAt,
  RED,
  RedString,
  rotPt,
  seg,
  Sheet,
  slideIn,
  SLOW_CAMERA,
  Stamp,
  TabLabel,
  TombDoorway,
  Typed,
} from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { CASE_LABEL, FOLDER } from "./parts/DeskBase";

type Box = { x: number; y: number; w: number; h: number; rot: number };
const B = 16; // exhibit border
// Every exhibit, small and label-free, in folder-body coords (990 x 1240). Image areas ~800:620.
// Built-in tags are off (LetterTexture, ArchiveShelves): too small at this size.
const EXHIBITS: (Box & { scene: React.ReactNode })[] = [
  { x: 40, y: 50, w: 282, h: 226, rot: -2.5, scene: <CourtyardScreen drift={0.6} /> },
  { x: 356, y: 40, w: 282, h: 226, rot: 1.8, scene: <LetterTexture labels={false} drift={0.5} /> },
  { x: 668, y: 56, w: 282, h: 226, rot: -1.5, scene: <CipherDesk drift={1} /> },
  { x: 50, y: 350, w: 282, h: 226, rot: 2, scene: <BuriedSpade drift={1} /> },
  { x: 360, y: 342, w: 282, h: 226, rot: -1.8, scene: <TombDoorway drift={1} /> },
  { x: 664, y: 356, w: 282, h: 226, rot: 2.4, scene: <LetterTexture labels={false} focus={1} drift={1} /> },
  { x: 180, y: 650, w: 282, h: 226, rot: -2, scene: <BerlinClock drift={1} /> },
  { x: 520, y: 644, w: 282, h: 226, rot: 1.6, scene: <ArchiveShelves labels={false} drift={1} /> },
];
// The status slip, bottom centre (22 chars ~ 528 px at 40 px; 33.6 px effective after the pull-back).
const SLIP: Box = { x: 190, y: 960, w: 600, h: 130, rot: -1.4 };
const pinOf = (b: Box): [number, number] => rotPt([b.x + b.w / 2, b.y + 18], [b.x + b.w / 2, b.y + b.h / 2], b.rot);
const PINS = EXHIBITS.map(pinOf);
const SLIP_PIN = pinOf(SLIP);
// One string snaking from the slip through every exhibit: slip -> archive -> clock -> spade -> courtyard
// -> letters -> desk -> K4 close-up -> tomb.
const CHAIN: [number, number][] = [SLIP_PIN, ...[7, 6, 3, 0, 1, 2, 5, 4].map((i) => PINS[i])];

// The slip centre in frame coords (the folder div is rotated about its own centre, tab included).
const TAB_H = 74;
const FOLDER_C: [number, number] = [FOLDER.x + FOLDER.w / 2, FOLDER.y - TAB_H + (FOLDER.h + TAB_H) / 2];
const SLIP_C = rotPt([FOLDER.x + SLIP.x + SLIP.w / 2, FOLDER.y + SLIP.y + SLIP.h / 2], FOLDER_C, FOLDER.rot);
// Camera (as Ep08 beat 11): open close on the slip (scale ZOOM, its centre at FOCUS; the typed line
// stays inside x ~152..918), then pull back to the whole folder (scale 0.84 about (540, 950)) after
// "Somebody knows what K4 says." (ends 57).
const ZOOM = 1.45;
const FOCUS: [number, number] = [535, 760];
const END = { s: 0.84, o: [540, 950] as const };
const PULL = { start: 60, frames: 34 };
// The cover is drawn from the first frame at open 0.999 (folded back off the left edge), so nothing
// pops in when the swing starts. The swing runs straight through 0.5 and never holds there.
const SWING = 26;
const SLAP = 1; // the shared folder clip peaks ~1 frame in (measured, RMS per frame)

/**
 * Beat 11. Close on the slip "K4 · ANSWER NOT PUBLIC" as it slides in (paper cue 0) under "Somebody
 * knows what K4 says." Then the camera pulls back to the whole folder, every exhibit linked by red string
 * (from the pin cue 73, "But no one..."). The cover swings shut during "publicly cracked" and slaps on
 * the folder cue (142 = VO end, "it."); CASE OPEN thuds onto the cover on the stamp cue right after
 * (145, +3), and the lamp flickers once. 19 f dwell. Slow camera. Keyword NO ONE. No bed.
 */
export const Beat11Open: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(11, "paper"); // 0
  const pin = sfxLocal(11, "pin", 0, 73); // 73
  const fold = sfxLocal(11, "folder", 0, 142); // 142
  const stamp = sfxLocal(11, "stamp", 0, 145); // 145
  const t = easeInOutCubic(progressAt(f, PULL.start, PULL.frames));
  // screen = T + s * p (origin 0 0); start: FOCUS = T0 + ZOOM * SLIP_C; end: o + 0.84 (p - o)
  const s = lerp(ZOOM, END.s, t);
  const tx = lerp(FOCUS[0] - ZOOM * SLIP_C[0], END.o[0] * (1 - END.s), t);
  const ty = lerp(FOCUS[1] - ZOOM * SLIP_C[1], END.o[1] * (1 - END.s), t);
  const slipIn = progressAt(f, paper, 16);
  const m = slideIn(slipIn, "bottom", 360);
  const swingStart = fold + SLAP - SWING; // the cover lands on the slap (117 -> 143)
  const string = progressAt(f, pin - 4, Math.max(8, swingStart - 6 - (pin - 4)));
  const open = Math.min(0.999, 1 - progressAt(f, swingStart, SWING));
  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
  const flick = stamp + 8;
  const flicker = Math.sin(seg(f, flick, flick + 8) * Math.PI);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={11.6} flicker={flicker}>
      <div style={{ position: "absolute", inset: 0, transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`, transformOrigin: "0 0" }}>
        <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
        <Folder {...FOLDER} open={open} label={<TabLabel text={CASE_LABEL} size={32} />}>
          {EXHIBITS.map(({ scene, ...b }, i) => (
            <Print key={i} {...b} border={B} scene={scene} />
          ))}
          {slipIn > 0 ? (
            <Sheet {...SLIP} color={PHOTO} shadow={m.lift} transform={m.transform} opacity={m.opacity}>
              <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 10, background: RED, opacity: 0.8 }} />
              <Typed text="K4 · ANSWER NOT PUBLIC" x={36} y={44} size={40} caret={false} />
            </Sheet>
          ) : null}
          {PINS.map(([x, y], i) => (
            <Pin key={i} x={x} y={y} size={28} />
          ))}
          <Pin x={SLIP_PIN[0]} y={SLIP_PIN[1]} size={30} progress={progressAt(f, pin - 3, 5)} />
          <RedString pts={CHAIN} sag={26} progress={string} />
        </Folder>
        <FountainPen />
        <Stamp x={FOLDER.x + FOLDER.w / 2 - 40} y={FOLDER.y + FOLDER.h / 2 - 40} text="CASE OPEN" size={112} rot={-8} dropScale={1.3} progress={stampP} />
      </div>
    </DeskStage>
  );
};
