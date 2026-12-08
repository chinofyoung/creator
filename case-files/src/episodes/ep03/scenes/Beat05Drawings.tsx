import React from "react";
import { DeskStage, OddPlant, PipesPools, Pin, Print, progressAt, rotPt, StarChart } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

type Geom = { x: number; y: number; w: number; h: number; rot: number };

// Unlabelled prints (no typewriter cue in this beat), image areas ~1.25-1.35:1. Later prints overlap
// only the image of earlier ones; the third reaches below the caption line as image only (no type).
const PLANT: Geom = { x: 60, y: 350, w: 560, h: 460, rot: -3 };
const CHART: Geom = { x: 430, y: 560, w: 500, h: 420, rot: 3.5 };
const POOLS: Geom = { x: 110, y: 900, w: 640, h: 500, rot: -1.5 };

/** Pin position: top centre of a resting print, in frame coords. */
const pinAt = (g: Geom): [number, number] => rotPt([g.x + g.w / 2, g.y + 18], [g.x + g.w / 2, g.y + g.h / 2], g.rot);

const Pinned: React.FC<{ g: Geom; f: number; slide: number; pin: number; from: "left" | "right"; scene: React.ReactNode }> = ({
  g,
  f,
  slide,
  pin,
  from,
  scene,
}) => {
  const enter = progressAt(f, slide, Math.max(10, pin - slide - 1));
  const [px, py] = pinAt(g);
  return (
    <>
      <Print {...g} enter={enter} from={from} scene={scene} />
      {enter >= 1 ? <Pin x={px} y={py} progress={progressAt(f, pin - 3, 4)} /> : null}
    </>
  );
};

/**
 * Beat 5: three manuscript prints are pinned one by one, each sliding in on its page/paper cue and
 * pinned on the following pin cue: the odd plant with tangled roots ("plants that don't seem to
 * exist"), the circular star chart ("Star charts"), then the pipes and pools ("Strange tubes and
 * pools"; the bathers are only tiny dots at the waterline).
 */
export const Beat05Drawings: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const [pages] = sfxLocalAll(5, "pages"); // 2
  const [paper1, paper2] = sfxLocalAll(5, "paper"); // 88, 128
  const [pin1, pin2, pin3] = sfxLocalAll(5, "pin"); // 14, 96, 136
  const drift = f / d;
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={4.4}>
      <DeskBase />
      <Pinned g={PLANT} f={f} slide={pages - 2} pin={pin1} from="left" scene={<OddPlant drift={drift} />} />
      <Pinned g={CHART} f={f} slide={paper1 - 3} pin={pin2} from="right" scene={<StarChart drift={drift} />} />
      <Pinned g={POOLS} f={f} slide={paper2 - 3} pin={pin3} from="left" scene={<PipesPools drift={drift} />} />
    </DeskStage>
  );
};
