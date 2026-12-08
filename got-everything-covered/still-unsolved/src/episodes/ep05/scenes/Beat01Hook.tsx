import React from "react";
import {
  CoffeeRing,
  DeskStage,
  Folder,
  FountainPen,
  JetNightStairs,
  MANILA,
  Pin,
  Print,
  progressAt,
  Sheet,
  SLOW_CAMERA,
  Stamp,
  StencilTitle,
  TYPE,
  Typed,
} from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";

const LAMP = { cx: 540, cy: 1000 };

/**
 * Beat 1, the hook (Ep01-03 hook layout). Typed "STILL UNSOLVED · CASE 05" (typewriter), the stencil
 * title "THE MAN WHO JUMPED" thuds in (first stamp cue), the night 727 print slides onto the
 * folder with a paper clip (paper cue) and its rear airstair swings down, and the UNSOLVED stamp
 * lands on "night" (second stamp cue). Cabin bed under this beat. Slow camera.
 */
export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const tw = sfxLocal(1, "typewriter"); // 3
  const thud = sfxLocal(1, "stamp", 0); // 27
  const paper = sfxLocal(1, "paper"); // 66
  const unsolved = sfxLocal(1, "stamp", 1); // 186
  const typed = progressAt(f, tw, 30);
  // StencilTitle: line 1 lands at progress ~0.455 of a 24-frame window -> on the thud
  const title = progressAt(f, thud - 11, 24);
  const print = progressAt(f, paper - 3, 30);
  // the rear airstair swings down once the print has settled (from "collected a fortune" into "jumped")
  const stairs = progressAt(f, paper + 54, 36);
  // Stamp impact is at progress 0.6 of a 12-frame window
  const stamp = progressAt(f, unsolved - 7, 12);
  return (
    <DeskStage frame={f} duration={d} lamp={LAMP} {...SLOW_CAMERA} seed={0.7}>
      <CoffeeRing x={905} y={1690} r={95} opacity={0.45} />
      <Folder x={46} y={628} w={990} h={972} rot={-1.6} tabX={40} tabW={640}>
        {/* typed report sheet under the photo (pre-typed) */}
        <Sheet x={56} y={40} w={860} h={880} rot={1.4}>
          <div style={{ position: "absolute", left: 54, top: 606 }}>
            <Typed size={36} lh={1.4} lines={["FLIGHT 305 · 24 NOV 1971"]} />
          </div>
          <div style={{ position: "absolute", left: 50, right: 50, top: 592, height: 2, background: "rgba(18,20,23,0.25)" }} />
        </Sheet>
        <Print
          x={70}
          y={18}
          w={820}
          h={580}
          rot={-2.2}
          border={24}
          enter={print}
          from="right"
          clip={{ x: 42 }}
          scene={<JetNightStairs drift={f / d} stairs={stairs} />}
        />
        <Stamp x={520} y={548} rot={-9} text="UNSOLVED" size={96} progress={stamp} dropScale={1.3} />
      </Folder>
      <FountainPen />
      <CoffeeRing x={140} y={1560} r={70} opacity={0.32} />

      {/* typed series line + stencil title on the desk above the file */}
      <div style={{ position: "absolute", left: 70, top: 200, display: "flex", alignItems: "center", gap: 18 }}>
        {/* a small red push pin as the bullet (red = pins only) */}
        <div style={{ position: "relative", width: 22, height: 22 }}>
          <Pin x={11} y={11} size={22} progress={progressAt(f, tw - 3, 8)} />
        </div>
        <Typed text="STILL UNSOLVED · CASE 05" size={34} color={MANILA} progress={typed} style={{ letterSpacing: 6, fontFamily: TYPE, opacity: 0.85 }} />
      </div>
      <StencilTitle lines={["THE MAN", { text: "WHO JUMPED", size: 116 }]} x={70} y={252} size={110} progress={title} />
    </DeskStage>
  );
};
