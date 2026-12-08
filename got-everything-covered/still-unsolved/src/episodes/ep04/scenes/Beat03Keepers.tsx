import React from "react";
import { DeskStage, HebridesMap, IndexCard, Pin, Print, progressAt, rotPt } from "../../../kit";
import { BeatProps, sfxLocalAll, sfxLocal } from "../timeline";
import { DeskBase, MAP_PRINT } from "./parts/DeskBase";

const TITLE = "KEEPERS ON DUTY";
const NAMES = ["JAMES DUCAT · PRINCIPAL", "THOMAS MARSHALL", "DONALD MACARTHUR · OCCASIONAL"];
const CARD = { x: 70, y: 860, w: 880, h: 400, rot: -1.4 };
/** Frames each typed line takes to type on. */
const SPAN = 22;

/**
 * Typed characters revealed at beat-local frame f: the title from the first typewriter cue, then each
 * name from its own typewriter cue (one cue per name, each on the spoken name). Converted to the
 * IndexCard's 0..1 typeProgress (which is linear in characters across title + lines).
 */
const typeProgress = (f: number, starts: number[]) => {
  const parts = [TITLE, ...NAMES];
  const total = parts.reduce((n, s) => n + s.length, 0);
  let shown = 0;
  parts.forEach((s, i) => {
    shown += Math.round(progressAt(f, starts[i], SPAN) * s.length);
  });
  return shown / total;
};

/**
 * Beat 3: the roster card slides in over the resting map print (paper cue), types "KEEPERS ON DUTY"
 * (first typewriter cue), then the three names one by one, each on its own typewriter cue as it is
 * spoken. Names only: no portraits, no figures. A red pin holds the card.
 */
export const Beat03Keepers: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(3, "paper"); // 0
  const tws = sfxLocalAll(3, "typewriter"); // 9, 57, 92, 125
  const enter = progressAt(f, paper, 22);
  const [px, py] = rotPt(
    [MAP_PRINT.x + MAP_PRINT.w / 2, MAP_PRINT.y + 18],
    [MAP_PRINT.x + MAP_PRINT.w / 2, MAP_PRINT.y + MAP_PRINT.h / 2],
    MAP_PRINT.rot,
  );
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={2.3}>
      <DeskBase />
      <Print {...MAP_PRINT} label="EXHIBIT A · CHART, 1900" scene={<HebridesMap highlight="flannan" drift={0.5 + f / d / 2} />} />
      <Pin x={px} y={py} />
      <IndexCard
        {...CARD}
        title={TITLE}
        lines={NAMES}
        size={44}
        titleSize={40}
        typeProgress={typeProgress(f, tws)}
        enter={enter}
        from="left"
        pin={{ x: 820, y: 26 }}
      />
    </DeskStage>
  );
};
