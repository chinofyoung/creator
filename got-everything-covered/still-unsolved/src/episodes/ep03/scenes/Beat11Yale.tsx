import React from "react";
import {
  CoffeeRing,
  CrownLetter,
  DeskStage,
  easeInOutCubic,
  Folder,
  FountainPen,
  GlyphLine,
  IndexCard,
  lerp,
  LibraryVault,
  OddPlant,
  Pin,
  Print,
  progressAt,
  RedString,
  rotPt,
  seg,
  SLOW_CAMERA,
  Stamp,
  StarChart,
  TabLabel,
} from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { CASE_LABEL, FOLDER } from "./parts/DeskBase";

type Box = { x: number; y: number; w: number; h: number; rot: number };
// Every exhibit, small and label-free, in folder-body coords (990 x 1240). The library vault is last.
const EXHIBITS: (Box & { scene?: React.ReactNode })[] = [
  { x: 40, y: 50, w: 430, h: 330, rot: -3, scene: <GlyphLine /> },
  { x: 525, y: 70, w: 420, h: 320, rot: 2.5, scene: <StarChart /> },
  { x: 535, y: 450, w: 400, h: 290, rot: -2.5 }, // the Friedman card, FAILED
  { x: 60, y: 450, w: 420, h: 330, rot: 2, scene: <OddPlant /> },
  { x: 50, y: 850, w: 420, h: 320, rot: -1.5, scene: <CrownLetter /> },
  { x: 520, y: 820, w: 430, h: 340, rot: 2, scene: <LibraryVault /> },
];
const pinOf = (b: Box): [number, number] => rotPt([b.x + b.w / 2, b.y + 20], [b.x + b.w / 2, b.y + b.h / 2], b.rot);
const PINS = EXHIBITS.map(pinOf);

// Camera: open close on the vault print (scale ZOOM, its centre at FOCUS on screen; the "MS 408" plate
// sits at the print centre), then pull back to the whole folder (scale 0.84 about (540, 950)) after
// "at Yale today".
const VAULT = EXHIBITS[5];
const VAULT_C: [number, number] = [FOLDER.x + VAULT.x + VAULT.w / 2, FOLDER.y + VAULT.y + VAULT.h / 2];
// 2.6 keeps the FAILED card (just above the vault) and the letter fully off screen in the opening close-up.
const ZOOM = 2.6;
const FOCUS: [number, number] = [520, 700];
const END = { s: 0.84, o: [540, 950] as const };
const PULL = { start: 40, frames: 34 };
// The cover is drawn from the first frame at open 0.999 (folded back off the left edge), so nothing
// pops in when the swing starts. The swing never holds near 0.5.
const SWING = 26;

/**
 * Beat 11. Close on the library vault print: steel shelves of archive boxes, one lit box labelled
 * MS 408. After "at Yale today" the camera pulls back to the whole folder, every exhibit linked by red
 * string (from the pin cue). On "And still," the folder closes (its swing ends on the folder cue's
 * slap). CASE OPEN thuds onto the cover on the stamp cue, just after "a single word", and the lamp
 * flickers once. Slow camera.
 */
export const Beat11Yale: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const pin = sfxLocal(11, "pin"); // 75
  const fold = sfxLocal(11, "folder"); // 99
  const stamp = sfxLocal(11, "stamp"); // just after "word"
  const t = easeInOutCubic(progressAt(f, PULL.start, PULL.frames));
  // screen = T + s * p (origin 0 0); start: FOCUS = T0 + ZOOM * VAULT_C; end: o + 0.84 (p - o)
  const s = lerp(ZOOM, END.s, t);
  const tx = lerp(FOCUS[0] - ZOOM * VAULT_C[0], END.o[0] * (1 - END.s), t);
  const ty = lerp(FOCUS[1] - ZOOM * VAULT_C[1], END.o[1] * (1 - END.s), t);
  const swingStart = fold - SWING + 9; // cover lands ~9 frames into the folder clip (the slap)
  // the string finishes drawing by the time the swing starts
  const string = progressAt(f, pin - 4, Math.max(8, swingStart - (pin - 4)));
  const open = Math.min(0.999, 1 - progressAt(f, swingStart, SWING));
  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
  const flick = stamp + 10;
  const flicker = Math.sin(seg(f, flick, flick + 8) * Math.PI);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={11.3} flicker={flicker}>
      <div style={{ position: "absolute", inset: 0, transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`, transformOrigin: "0 0" }}>
        <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
        <Folder {...FOLDER} open={open} label={<TabLabel text={CASE_LABEL} size={32} />}>
          {EXHIBITS.map(({ scene, ...b }, i) =>
            scene ? (
              <Print key={i} {...b} border={18} scene={scene} />
            ) : (
              <IndexCard key={i} {...b} title="W. FRIEDMAN" lines={[]} titleSize={38}>
                <Stamp x={b.w / 2} y={b.h / 2 + 40} text="FAILED" size={70} rot={-9} />
              </IndexCard>
            ),
          )}
          {PINS.map(([x, y], i) => (
            <Pin key={i} x={x} y={y} size={30} progress={i === 0 ? progressAt(f, pin - 3, 5) : 1} />
          ))}
          <RedString pts={PINS} sag={30} progress={string} />
        </Folder>
        <FountainPen />
        <Stamp x={FOLDER.x + FOLDER.w / 2 - 10} y={FOLDER.y + FOLDER.h / 2 - 40} text="CASE OPEN" size={120} rot={-8} dropScale={1.3} progress={stampP} />
      </div>
    </DeskStage>
  );
};
