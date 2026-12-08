import React from "react";
import { DeskStage, PHOTO, Pin, Print, progressAt, RED, SagittariusChart, Sheet, slideIn, Stamp, Typed } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { CHART_LABEL, CHART_PRINT, CHART_SOURCE } from "./parts/Chart";

type Slip = { x: number; y: number; rot: number; year: string; from: "left" | "right" | "bottom" };
const W = 270; // slips overlap a little, so the chart's label strip doesn't peek between them
const H = 240;
// Three search slips in a row over the foot of the chart. Rightmost stamp drop stays >= 20 px clear of x 950.
const SLIPS: Slip[] = [
  { x: 92, y: 1060, rot: -2.4, year: "1977", from: "left" },
  { x: 356, y: 1052, rot: 1.6, year: "1995", from: "bottom" },
  { x: 610, y: 1064, rot: -1.2, year: "2012", from: "right" },
];

/**
 * Beat 8: the Sagittarius chart rests in the folder, still pinned at the signal direction ("that
 * spot"). Three search slips "1977", "1995", "2012" slide in one by one, each visible before its pin
 * (pin cues 3/24/45). Just after "It never came back." the three NO SIGNAL stamps land as a rapid
 * triple (stamp cues 147/153/159). Static bed under this beat.
 */
export const Beat08NeverAgain: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const pins = sfxLocalAll(8, "pin"); // 3, 24, 45
  const stamps = sfxLocalAll(8, "stamp"); // 147, 153, 159
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={8.3}>
      <DeskBase />
      <Print {...CHART_PRINT} label={CHART_LABEL} scene={<SagittariusChart drift={0.5 + f / d / 2} />} />
      <Pin x={CHART_SOURCE[0]} y={CHART_SOURCE[1]} size={36} />
      {SLIPS.map((s, i) => {
        const p = pins[i] ?? 3 + 21 * i;
        const st = stamps[i] ?? 147 + 6 * i;
        // fully in one frame before its pin (slip 1 is already mid-slide at the cut)
        const enter = progressAt(f, p - 9, 8);
        if (enter <= 0) return null;
        const m = slideIn(enter, s.from, 420);
        return (
          <Sheet key={s.year} x={s.x} y={s.y} w={W} h={H} rot={s.rot} color={PHOTO} shadow={m.lift} transform={m.transform} opacity={m.opacity}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 10, background: RED, opacity: 0.8 }} />
            <Typed text="SEARCH" x={30} y={34} size={32} caret={false} style={{ letterSpacing: 3 }} />
            <Typed text={s.year} x={30} y={76} size={78} caret={false} />
            <Pin x={W / 2} y={22} size={30} progress={progressAt(f, p - 3, 4)} />
            <Stamp x={W / 2} y={190} text="NO SIGNAL" size={34} rot={-10 + 4 * i} dropScale={1.3} progress={progressAt(f, st - 7, 12)} />
          </Sheet>
        );
      })}
    </DeskStage>
  );
};
