import React from "react";
import {
  CoffeeRing,
  CourtyardScreen,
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
 * Beat 1, the hook (Ep01-07 hook layout). Typed "STILL UNSOLVED · CASE 09" (typewriter), the stencil
 * title "THE CODE / NO ONE HAS BROKEN" thuds in (first stamp cue), the courtyard print (S-curved
 * lettered screen beside the pool) slides onto the folder with a paper clip (paper cue), and the
 * UNSOLVED stamp lands on the second stamp cue (212), just after "publicly cracked." (phrase end 210).
 * Caption keyword NEVER (pill "[NEVER] BEEN PUBLICLY CRACKED.").
 * Courtyard bed under beats 1-3 (one continuous bed). Slow camera.
 */
export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const tw = sfxLocal(1, "typewriter"); // 3
  const thud = sfxLocal(1, "stamp", 0); // 24
  const paper = sfxLocal(1, "paper"); // 69
  const unsolved = sfxLocal(1, "stamp", 1); // 212, just after "publicly cracked."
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
            <Typed size={36} lh={1.4} lines={["LANGLEY, VA · NOV 1990"]} />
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
          scene={<CourtyardScreen drift={f / d} />}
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
        <Typed text="STILL UNSOLVED · CASE 09" size={34} color={MANILA} progress={typed} style={{ letterSpacing: 6, fontFamily: TYPE, opacity: 0.85 }} />
      </div>
      <StencilTitle lines={["THE CODE", { text: "NO ONE HAS BROKEN", size: 96 }]} x={70} y={252} size={110} progress={title} />
    </DeskStage>
  );
};
