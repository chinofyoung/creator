import React from "react";
import {
  CarvedStone,
  CoffeeRing,
  DeskStage,
  easeInOutCubic,
  FloodedShaft,
  Folder,
  FountainPen,
  Headframe,
  IslandFog,
  lerp,
  LogShaftSection,
  NovaScotiaMap,
  OakHollow,
  Pin,
  Print,
  progressAt,
  RedString,
  rotPt,
  seg,
  SinkholeSection,
  SLOW_CAMERA,
  Stamp,
  TabLabel,
} from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { CASE_LABEL, FOLDER } from "./parts/DeskBase";

type Box = { x: number; y: number; w: number; h: number; rot: number };
const B = 16; // exhibit border
// Every exhibit, small and label-free (built-in rings and tags off: they would be under 32 px here), in
// folder-body coords (990 x 1240). Image areas 268 x 208 (~800:620). Rows of 3, 3 and 2.
const EXHIBITS: (Box & { scene: React.ReactNode })[] = [
  { x: 26, y: 74, w: 300, h: 240, rot: -2.4, scene: <IslandFog drift={0.5} /> },
  { x: 346, y: 60, w: 300, h: 240, rot: 1.8, scene: <NovaScotiaMap drift={0.5} highlight={false} labels={false} /> },
  { x: 664, y: 78, w: 300, h: 240, rot: -1.6, scene: <OakHollow drift={0.5} /> },
  { x: 32, y: 434, w: 300, h: 240, rot: 2, scene: <LogShaftSection layers={1} labels={false} /> },
  { x: 350, y: 422, w: 300, h: 240, rot: -1.8, scene: <CarvedStone /> },
  { x: 660, y: 438, w: 300, h: 240, rot: 2.2, scene: null }, // the headframe (drawn per frame; the camera opens on it)
  { x: 170, y: 790, w: 300, h: 240, rot: -2, scene: <FloodedShaft water={1} drift={0.5} /> },
  { x: 520, y: 782, w: 300, h: 240, rot: 1.6, scene: <SinkholeSection drift={0.5} /> },
];
const STONE = EXHIBITS[4];
const LAST = EXHIBITS[5];
const pinOf = (b: Box): [number, number] => rotPt([b.x + b.w / 2, b.y + 18], [b.x + b.w / 2, b.y + b.h / 2], b.rot);
const PINS = EXHIBITS.map(pinOf);
// One string, snaking: flooded -> sinkhole -> headframe -> stone -> log shaft -> fog -> map -> hollow
// (it never crosses the stone print's UNVERIFIED mark). The flooded pin goes in on the pin cue.
const STRING = [6, 7, 5, 4, 3, 0, 1, 2];
// UNVERIFIED on the stone's pale face (print-local; image area 268 x 208 at border 16, face centre ~0.5, 0.5):
// red multiplies cleanly on the light stone, and it is the only red mark on that print besides its pin.
const UNVERIFIED_AT: [number, number] = [STONE.x + 150, STONE.y + 128];

// The headframe centre in frame coords (the folder div is rotated about its own centre, tab included).
const TAB_H = 74;
const FOLDER_C: [number, number] = [FOLDER.x + FOLDER.w / 2, FOLDER.y - TAB_H + (FOLDER.h + TAB_H) / 2];
const LAST_C = rotPt([FOLDER.x + LAST.x + LAST.w / 2, FOLDER.y + LAST.y + LAST.h / 2], FOLDER_C, FOLDER.rot);
// Camera (as Ep07/08 beat 11): open close on the headframe (scale ZOOM, its centre at FOCUS), then pull
// back to the whole folder (scale 0.84 about (540, 950)) under "The digging goes on." (0-38).
const ZOOM = 2.0;
const FOCUS: [number, number] = [540, 760];
const END = { s: 0.84, o: [540, 950] as const };
const PULL = { start: 4, frames: 40 };
// The cover is drawn from the first frame at open 0.999 (folded back off the left edge), so nothing
// pops in when the swing starts. The swing runs straight through 0.5 and never holds there.
const SWING = 26;
const SLAP = 1; // the shared folder clip peaks ~1 frame in (measured)

/**
 * Beat 11. Close on the headframe exhibit, then (paper cue) the camera pulls back to the whole folder:
 * every exhibit re-laid, the stone still marked UNVERIFIED. From the
 * pin cue ("But no one knows", 54) the exhibits are linked by red string. The cover swings shut during
 * "what, if anything, lies at the bottom" and slaps on the folder cue (159, VO end); CASE OPEN thuds onto
 * the cover on the stamp cue (162, just after "bottom."), and the lamp flickers once. Slow camera.
 * Keyword NO ONE KNOWS. Surf bed.
 */
export const Beat11Unknown: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const pin = sfxLocal(11, "pin", 0, 54); // 54
  const fold = sfxLocal(11, "folder", 0, 159); // 159
  const stamp = sfxLocal(11, "stamp", 0, 162); // 162
  const t = easeInOutCubic(progressAt(f, PULL.start, PULL.frames));
  // screen = T + s * p (origin 0 0); start: FOCUS = T0 + ZOOM * LAST_C; end: o + 0.84 (p - o)
  const s = lerp(ZOOM, END.s, t);
  const tx = lerp(FOCUS[0] - ZOOM * LAST_C[0], END.o[0] * (1 - END.s), t);
  const ty = lerp(FOCUS[1] - ZOOM * LAST_C[1], END.o[1] * (1 - END.s), t);
  const swingStart = fold + SLAP - SWING; // 134: the cover lands on the slap (160)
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
            <Print key={i} {...b} border={B} scene={i === 5 ? <Headframe drift={0.3 + 0.5 * (f / d)} /> : scene} />
          ))}
          {/* the beat 5 verdict stays on the stone: the legend's stone is unverified and lost */}
          <Stamp x={UNVERIFIED_AT[0]} y={UNVERIFIED_AT[1]} text="UNVERIFIED" size={36} rot={-8} />
          {PINS.map(([x, y], i) => (
            <Pin key={i} x={x} y={y} size={28} progress={i === 6 ? progressAt(f, pin - 3, 5) : 1} />
          ))}
          <RedString pts={STRING.map((i) => PINS[i])} sag={28} progress={string} />
        </Folder>
        <FountainPen />
        <Stamp x={FOLDER.x + FOLDER.w / 2 - 40} y={FOLDER.y + FOLDER.h / 2 - 40} text="CASE OPEN" size={112} rot={-8} dropScale={1.3} progress={stampP} />
      </div>
    </DeskStage>
  );
};
