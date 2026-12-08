import React from "react";
import { DeskStage, FREQ_CHART_TOP, FrequencyChart, GLYPH_LINE_WORD, GlyphLine, Pin, Print, printPoint, progressAt, RedString } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

// Glyph detail print, top right, unlabelled (image area 488 x 378 = 800:620).
const GLY = { x: 430, y: 360, w: 540, h: 430, rot: 2.5, border: 26 };
// The chart print, lower left (image area 748 x 576 ~ 800:620, so FREQ_CHART_TOP maps); label margin 72,
// its label clear above the two-line caption pill.
const CH = { x: 80, y: 600, w: 800, h: 674, rot: -1.5, border: 26, bottom: 72 };

/**
 * Beat 8: the glyph detail print lands top right and the chart print slides in under it (paper cue).
 * On "follows patterns" the hand-drawn bars of glyph frequencies grow, falling away like letter counts
 * in a real language. On "like a real language" red string runs from the tallest bar up to the glyph
 * print and is pinned there (pin cue). Caption keyword PATTERNS.
 */
export const Beat08Patterns: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(8, "paper"); // 0
  const pin = sfxLocal(8, "pin"); // 60
  const glyIn = progressAt(f, paper, 20);
  const chIn = progressAt(f, paper + 6, 22);
  const bars = progressAt(f, 22, 34);
  const string = progressAt(f, pin - 14, 14);
  const from = printPoint(CH, FREQ_CHART_TOP.x, FREQ_CHART_TOP.y - 0.03);
  // pinned on the glyph text itself: the lower half of the middle word of row 2 (visible above the chart)
  const to = printPoint(GLY, GLYPH_LINE_WORD.x, GLYPH_LINE_WORD.y + GLYPH_LINE_WORD.h * 0.25);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={8.1} push={0.04}>
      <DeskBase />
      <Print {...GLY} enter={glyIn} from="right" pin={{ x: GLY.w / 2, y: 18 }} scene={<GlyphLine />} />
      <Print {...CH} enter={chIn} from="left" pin={{ x: CH.w - 60, y: 18 }} label="EXHIBIT · GLYPH FREQUENCY" scene={<FrequencyChart progress={bars} />} />
      <Pin x={from[0]} y={from[1]} size={30} progress={progressAt(f, pin - 16, 4)} />
      <RedString from={from} to={to} sag={36} progress={string} />
      <Pin x={to[0]} y={to[1]} size={34} progress={progressAt(f, pin - 3, 5)} />
    </DeskStage>
  );
};
