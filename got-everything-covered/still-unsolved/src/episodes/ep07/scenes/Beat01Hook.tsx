import React from "react";
import {
    CoffeeRing,
  ElectraOverSea,
  DeskStage,
  Folder,
  FountainPen,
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
 * Beat 1, the hook (Ep01-06 hook layout). Typed "STILL UNSOLVED · CASE 07" (typewriter), the stencil
 * title "LOST OVER THE PACIFIC" thuds in (first stamp cue), the Electra-over-the-sea print slides onto
 * the folder with a paper clip (paper cue, engine drone under it), and the UNSOLVED stamp lands on the
 * second stamp cue, just after "never found." Ocean bed under this beat. Slow camera.
 * The plane is a distant plan-view silhouette, climbing: no crash imagery, no people.
 */
export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const tw = sfxLocal(1, "typewriter"); // 3
  const thud = sfxLocal(1, "stamp", 0); // 24
  const paper = sfxLocal(1, "paper"); // 61 (engine drone starts with it)
  const unsolved = sfxLocal(1, "stamp", 1); // 188, just after "never found."
  const typed = progressAt(f, tw, 30);
  // StencilTitle: line 1 lands at progress ~0.455 of a 24-frame window -> on the thud
  const title = progressAt(f, thud - 11, 24);
  const print = progressAt(f, paper - 3, 30);
  // Stamp impact is at progress 0.6 of a 12-frame window
  const stamp = progressAt(f, unsolved - 7, 12);
  return (
    <DeskStage frame={f} duration={d} lamp={LAMP} {...SLOW_CAMERA} seed={0.7}>
      <CoffeeRing x={905} y={1690} r={95} opacity={0.45} />
      <Folder x={46} y={628} w={990} h={972} rot={-1.6} tabX={40} tabW={640}>
        {/* typed report sheet under the photo (pre-typed) */}
        <Sheet x={56} y={40} w={860} h={880} rot={1.4}>
          <div style={{ position: "absolute", left: 54, top: 606 }}>
            <Typed size={36} lh={1.4} lines={["A. EARHART · JULY 1937"]} />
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
          scene={<ElectraOverSea drift={f / d} />}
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
        <Typed text="STILL UNSOLVED · CASE 07" size={34} color={MANILA} progress={typed} style={{ letterSpacing: 6, fontFamily: TYPE, opacity: 0.85 }} />
      </div>
      <StencilTitle lines={["LOST OVER", { text: "THE PACIFIC", size: 116 }]} x={70} y={252} size={110} progress={title} />
    </DeskStage>
  );
};
