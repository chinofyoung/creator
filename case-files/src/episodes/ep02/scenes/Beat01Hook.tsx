import React from "react";
import {
  CoffeeRing,
  DeskStage,
  EmptyPalisade,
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
 * Beat 1, the hook (Ep01 hook layout). Typed "STILL UNSOLVED · CASE 02" (typewriter), the stencil
 * title "THE COLONY THAT VANISHED" thuds in on "fifteen ninety" (first stamp cue), the empty-palisade
 * print slides onto the open folder with a paper clip (paper cue), and the UNSOLVED stamp lands on
 * "Everyone was gone" (second stamp cue). Slow camera; wind bed under this beat.
 */
export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const tw = sfxLocal(1, "typewriter"); // 3
  const thud = sfxLocal(1, "stamp", 0); // 19
  const paper = sfxLocal(1, "paper"); // 58
  const unsolved = sfxLocal(1, "stamp", 1); // 139
  const typed = progressAt(f, tw, 30);
  // StencilTitle: line 1 lands at progress ~0.455 of a 24-frame window -> on the thud
  const title = progressAt(f, thud - 11, 24);
  const print = progressAt(f, paper - 3, 30);
  // Stamp impact is at progress 0.6 of a 12-frame window
  const stamp = progressAt(f, unsolved - 7, 12);
  return (
    <DeskStage frame={f} duration={d} lamp={LAMP} {...SLOW_CAMERA} seed={0.4}>
      <CoffeeRing x={905} y={1690} r={95} opacity={0.45} />
      <Folder x={46} y={628} w={990} h={972} rot={-1.6} tabX={40} tabW={640}>
        {/* typed report sheet under the photo (pre-typed) */}
        <Sheet x={56} y={40} w={860} h={880} rot={1.4}>
          <div style={{ position: "absolute", left: 54, top: 606 }}>
            <Typed size={37} lh={1.4} lines={["FOUND DESERTED .... AUG 1590", "~115 SETTLERS ..... NEVER FOUND"]} />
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
          scene={<EmptyPalisade drift={f / d} />}
        />
        <Stamp x={590} y={548} rot={-9} text="UNSOLVED" size={96} progress={stamp} />
      </Folder>
      <FountainPen />
      <CoffeeRing x={140} y={1560} r={70} opacity={0.32} />

      {/* typed series line + stencil title on the desk above the file */}
      <div style={{ position: "absolute", left: 70, top: 200, display: "flex", alignItems: "center", gap: 18 }}>
        {/* a small red push pin as the bullet (red = pins only) */}
        <div style={{ position: "relative", width: 22, height: 22 }}>
          <Pin x={11} y={11} size={22} progress={progressAt(f, tw - 3, 8)} />
        </div>
        <Typed text="STILL UNSOLVED · CASE 02" size={34} color={MANILA} progress={typed} style={{ letterSpacing: 6, fontFamily: TYPE, opacity: 0.85 }} />
      </div>
      <StencilTitle lines={["THE COLONY", { text: "THAT VANISHED", size: 140 }]} x={70} y={252} size={110} progress={title} />
    </DeskStage>
  );
};
