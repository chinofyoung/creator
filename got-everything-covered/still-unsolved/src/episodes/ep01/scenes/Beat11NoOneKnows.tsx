import React from "react";
import {
  BarrelVapour,
  CoffeeRing,
  DeskStage,
  easeInOutCubic,
  EmptyDeck,
  EmptySeaDusk,
  Folder,
  IndexCard,
  Pin,
  Print,
  progressAt,
  RedString,
  seg,
  ShipScene,
  SLOW_CAMERA,
  Stamp,
  TabLabel,
  TwoShipsFog,
} from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { CASE_LABEL, FOLDER, FountainPen, rotPt } from "./parts/DeskBase";

type Box = { x: number; y: number; w: number; h: number; rot: number };
// Every exhibit, small and label-free, laid out in folder-body coords (990 x 1240).
const EXHIBITS: (Box & { scene?: React.ReactNode })[] = [
  { x: 40, y: 50, w: 430, h: 330, rot: -3, scene: <ShipScene /> },
  { x: 525, y: 70, w: 420, h: 320, rot: 2.5, scene: <TwoShipsFog /> },
  { x: 535, y: 450, w: 400, h: 290, rot: -2.5 }, // the log card
  { x: 60, y: 450, w: 420, h: 330, rot: 2, scene: <EmptyDeck /> },
  { x: 50, y: 850, w: 420, h: 320, rot: -1.5, scene: <BarrelVapour /> },
  { x: 520, y: 820, w: 430, h: 340, rot: 2, scene: <EmptySeaDusk /> },
];
const pinOf = (b: Box): [number, number] => rotPt([b.x + b.w / 2, b.y + 20], [b.x + b.w / 2, b.y + b.h / 2], b.rot);
const PINS = EXHIBITS.map(pinOf);

// Pull back: the content starts a little closer than the folder framing and eases out to show it all.
const PULL = { from: 1.1, to: 0.84, frames: 44, origin: [540, 950] as const };
// The cover is drawn from the first frame at open 0.999 (lying folded back off the left edge, as an open
// folder's cover does), so nothing pops in when the swing starts. The swing never holds near 0.5.
const SWING = 26;

/**
 * Beat 11. Pull back to the whole folder: every exhibit, linked by red string (drawn from the pin cue).
 * On "no one knows" the folder closes (its swing ends on the folder cue's slap). CASE OPEN thuds onto
 * the cover on the stamp cue, by the last word, and the lamp flickers once. Then the end card cuts in.
 */
export const Beat11NoOneKnows: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const pin = sfxLocal(11, "pin"); // 6
  const fold = sfxLocal(11, "folder"); // 69
  const stamp = sfxLocal(11, "stamp"); // 99, just after "Celeste"
  const pull = easeInOutCubic(progressAt(f, 0, PULL.frames));
  const scale = PULL.from + (PULL.to - PULL.from) * pull;
  const string = progressAt(f, pin, 36);
  const swingStart = fold - SWING + 9; // cover lands ~9 frames into the folder clip (the slap)
  const open = Math.min(0.999, 1 - progressAt(f, swingStart, SWING));
  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
  const flick = stamp + 10;
  const flicker = Math.sin(seg(f, flick, flick + 8) * Math.PI);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={11.2} flicker={flicker}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${scale.toFixed(4)})`,
          transformOrigin: `${PULL.origin[0]}px ${PULL.origin[1]}px`,
        }}
      >
        <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
        <Folder {...FOLDER} open={open} label={<TabLabel text={CASE_LABEL} size={32} />}>
          {EXHIBITS.map(({ scene, ...b }, i) =>
            scene ? (
              <Print key={i} {...b} border={18} scene={scene} />
            ) : (
              <IndexCard key={i} {...b} title="" lines={[]} size={34} />
            ),
          )}
          {PINS.map(([x, y], i) => (
            <Pin key={i} x={x} y={y} size={30} progress={i === 0 ? progressAt(f, pin - 3, 5) : 1} />
          ))}
          <RedString pts={[PINS[0], PINS[1], PINS[2], PINS[3], PINS[4], PINS[5]]} sag={30} progress={string} />
        </Folder>
        <FountainPen />
        <Stamp x={FOLDER.x + FOLDER.w / 2 - 10} y={FOLDER.y + FOLDER.h / 2 - 40} text="CASE OPEN" size={120} rot={-8} dropScale={1.3} progress={stampP} />
      </div>
    </DeskStage>
  );
};
