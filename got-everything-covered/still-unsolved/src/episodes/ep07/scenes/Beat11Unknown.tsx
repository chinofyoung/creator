import React from "react";
import {
  CoffeeRing,
  DeskStage,
  easeInOutCubic,
  Folder,
  FountainPen,
  HowlandSpeck,
  ItascaCutter,
  lerp,
  Pin,
  Print,
  progressAt,
  RadioSet,
  RedString,
  rotPt,
  SearchPlaneSea,
  seg,
  SLOW_CAMERA,
  SonarStrip,
  Stamp,
  TabLabel,
  WorldRouteMap,
} from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { CASE_LABEL, FOLDER } from "./parts/DeskBase";

type Box = { x: number; y: number; w: number; h: number; rot: number };
const B = 18; // exhibit border
// Every exhibit, small and label-free (no built-in tags or rings: they would be under 32 px here), in
// folder-body coords (990 x 1240). Image areas are ~800:620. The sonar strip is last (the camera opens on it)
// and keeps a small RULED OUT stamp from beat 10.
const EXHIBITS: (Box & { scene: React.ReactNode })[] = [
  { x: 40, y: 50, w: 430, h: 334, rot: -3, scene: <WorldRouteMap progress={1} labels={false} ring={false} /> },
  { x: 525, y: 70, w: 420, h: 326, rot: 2.5, scene: <HowlandSpeck /> },
  { x: 60, y: 450, w: 420, h: 326, rot: 2, scene: <ItascaCutter /> },
  { x: 535, y: 455, w: 400, h: 311, rot: -2.5, scene: <RadioSet dim={1} /> },
  { x: 50, y: 850, w: 420, h: 326, rot: -1.5, scene: <SearchPlaneSea /> },
  { x: 520, y: 820, w: 430, h: 334, rot: 2, scene: null }, // the sonar strip (drawn per frame)
];
const pinOf = (b: Box): [number, number] => rotPt([b.x + b.w / 2, b.y + 20], [b.x + b.w / 2, b.y + b.h / 2], b.rot);
const PINS = EXHIBITS.map(pinOf);
// One string: sonar -> search (bottom row), up to Itasca, across to the radio, up to Howland, then across
// the top margin into the route map's pin. Nothing hangs below the map's pin, so no string crosses its
// red route.
const STRING = [5, 4, 2, 3, 1, 0];
const LAST = EXHIBITS[5];

// The sonar print centre in frame coords (the folder div is rotated about its own centre, tab included).
const TAB_H = 74;
const FOLDER_C: [number, number] = [FOLDER.x + FOLDER.w / 2, FOLDER.y - TAB_H + (FOLDER.h + TAB_H) / 2];
const LAST_C = rotPt([FOLDER.x + LAST.x + LAST.w / 2, FOLDER.y + LAST.y + LAST.h / 2], FOLDER_C, FOLDER.rot);
// Camera (as Ep04-06 beat 11): open close on the sonar exhibit (scale ZOOM, its centre at FOCUS), then
// pull back to the whole folder (scale 0.84 about (540, 950)) under "Nearly ninety years later,".
const ZOOM = 2.0;
const FOCUS: [number, number] = [520, 760];
const END = { s: 0.84, o: [540, 950] as const };
const PULL = { start: 8, frames: 38 };
// The cover is drawn from the first frame at open 0.999 (folded back off the left edge), so nothing
// pops in when the swing starts. The swing runs straight through 0.5 and never holds there.
const SWING = 26;
const SLAP = 1; // the folder clip's slap is ~1 frame in (measured)

/**
 * Beat 11. Close on the sonar exhibit, then (paper cue, "Nearly ninety years later,") the camera pulls
 * back to the whole folder; from the pin cue the exhibits are linked by red string. The cover swings
 * shut during "...what happened to Amelia Earhart" and slaps on the folder cue right after "Earhart."
 * (local 146); CASE OPEN thuds onto the cover on the stamp cue (local 149), and the lamp flickers once.
 * Slow camera. No bed.
 */
export const Beat11Unknown: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const pin = sfxLocal(11, "pin", 0, 30); // 30
  const fold = sfxLocal(11, "folder", 0, 146); // 146 = VO end
  const stamp = sfxLocal(11, "stamp", 0, 149); // 149
  const t = easeInOutCubic(progressAt(f, PULL.start, PULL.frames));
  // screen = T + s * p (origin 0 0); start: FOCUS = T0 + ZOOM * LAST_C; end: o + 0.84 (p - o)
  const s = lerp(ZOOM, END.s, t);
  const tx = lerp(FOCUS[0] - ZOOM * LAST_C[0], END.o[0] * (1 - END.s), t);
  const ty = lerp(FOCUS[1] - ZOOM * LAST_C[1], END.o[1] * (1 - END.s), t);
  const swingStart = fold + SLAP - SWING; // 121: the cover lands on the slap (147)
  const string = progressAt(f, pin - 4, Math.max(8, swingStart - 6 - (pin - 4)));
  const open = Math.min(0.999, 1 - progressAt(f, swingStart, SWING));
  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
  const flick = stamp + 8;
  const flicker = Math.sin(seg(f, flick, flick + 8) * Math.PI);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={11.7} flicker={flicker}>
      <div style={{ position: "absolute", inset: 0, transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`, transformOrigin: "0 0" }}>
        <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
        <Folder {...FOLDER} open={open} label={<TabLabel text={CASE_LABEL} size={32} />}>
          {EXHIBITS.map(({ scene, ...b }, i) => (
            <Print key={i} {...b} border={B} scene={i === 5 ? <SonarStrip drift={0.3 + 0.5 * (f / d)} /> : scene} />
          ))}
          {PINS.map(([x, y], i) => (
            <Pin key={i} x={x} y={y} size={30} progress={i === 5 ? progressAt(f, pin - 3, 5) : 1} />
          ))}
          <RedString pts={STRING.map((i) => PINS[i])} sag={30} progress={string} />
          {/* the beat-10 verdict stays on the sonar exhibit: it was rock, not the plane */}
          <Stamp x={LAST.x + LAST.w / 2 - 40} y={LAST.y + LAST.h - 139} text="RULED OUT" size={44} rot={-8} />
        </Folder>
        <FountainPen />
        <Stamp x={FOLDER.x + FOLDER.w / 2 - 40} y={FOLDER.y + FOLDER.h / 2 - 40} text="CASE OPEN" size={112} rot={-8} dropScale={1.3} progress={stampP} />
      </div>
    </DeskStage>
  );
};
