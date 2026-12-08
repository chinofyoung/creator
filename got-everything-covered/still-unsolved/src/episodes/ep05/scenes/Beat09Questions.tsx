import React from "react";
import { DeskStage, MarkerCircle, MarkerNote, Pin, Print, progressAt, RedString, RiverbankBills, WashingtonSearchMap } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { Bright } from "./parts/Bright";
import { billsRing, searchRing } from "./parts/Rings";

// Both unlabelled; image areas ~800:620 so the anchors map (the map's small tags are switched off).
const MAP = { x: 400, y: 380, w: 560, h: 444, rot: 2.2, border: 22 };
const CASH = { x: 90, y: 800, w: 600, h: 475, rot: -2, border: 22 };

/**
 * Beat 9: the cash print (bottom left, its bills still ringed) and the search-area map (top right,
 * ringed) lie on the folder. On "how did it get there?" a pin goes into the bills (pin cue 1) and red
 * string runs up to the search area, pinned there on "where was the rest?" (pin cue 2), when a red
 * marker "?" is written on the folder beside the string. Asks, claims nothing. Keyword THE REST.
 */
export const Beat09Questions: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const [p1, p2] = sfxLocalAll(9, "pin"); // 9, 57
  const sr = searchRing(MAP, 10);
  const br = billsRing(CASH, 8);
  const from: [number, number] = [br.x, br.y - br.ry * 0.3];
  const to: [number, number] = [sr.x, sr.y];
  const string = progressAt(f, (p1 ?? 9) + 1, (p2 ?? 57) - (p1 ?? 9) - 5);
  const q = progressAt(f, (p2 ?? 57) + 2, 14);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={8.6} push={0.04} origin={[540, 820]}>
      <DeskBase />
      <Print {...MAP} pin={{ x: MAP.w / 2, y: 16 }} scene={<WashingtonSearchMap labels={false} />} />
      <Print {...CASH} pin={{ x: 80, y: 16 }} scene={<RiverbankBills drift={0.5 + f / d / 3} />} />
      <Bright>
        <MarkerCircle x={sr.x} y={sr.y} rx={sr.rx} ry={sr.ry} rot={-4} strokeWidth={7} seed={2} />
        <MarkerCircle x={br.x} y={br.y} rx={br.rx} ry={br.ry} rot={-5} strokeWidth={7} seed={4} />
      </Bright>
      <Pin x={from[0]} y={from[1]} size={32} progress={progressAt(f, (p1 ?? 9) - 3, 5)} />
      <RedString from={from} to={to} sag={40} progress={string} />
      <Pin x={to[0]} y={to[1]} size={32} progress={progressAt(f, (p2 ?? 57) - 3, 5)} />
      <MarkerNote text="?" x={740} y={850} size={170} rot={8} progress={q} />
    </DeskStage>
  );
};
