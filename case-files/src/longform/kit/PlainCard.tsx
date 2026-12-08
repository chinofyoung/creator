import React from "react";
import { useCurrentFrame } from "remotion";
import { INK, PHOTO } from "../../kit/inks";
import { easeOutCubic, progressAt } from "../../kit/anim";
import { Sheet } from "../../kit/paper";
import { Typed } from "../../kit/type";
import { DeskWide } from "./DeskWide";

/**
 * Sober typed card for serious beats: one plain sheet under a dimmed lamp, a thin double rule,
 * and centred typewriter lines. No stamp, no marker, no string: a slow fade and a calm type-on.
 * Timing from enterFrame: fade f0-20, lines type f10 .. f10+typeFrames (default 40).
 */
export const PlainCard: React.FC<{ lines: string[]; enterFrame?: number; fontSize?: number; typeFrames?: number }> = ({
  lines,
  enterFrame = 0,
  fontSize = 56,
  typeFrames = 40,
}) => {
  const t = useCurrentFrame() - enterFrame;
  const o = easeOutCubic(progressAt(t, 0, 20));
  const w = 1320;
  const h = 640;
  const blockH = lines.length * fontSize * 1.5;
  return (
    <DeskWide lamp={0.75} lampX={960} lampY={540}>
      <div style={{ position: "absolute", inset: 0, opacity: o, transform: `translateY(${(1 - o) * 16}px)` }}>
        <Sheet x={(1920 - w) / 2} y={(1080 - h) / 2} w={w} h={h} rot={-0.6} color={PHOTO} shadow={1.4}>
          <div style={{ position: "absolute", inset: 34, border: `3px solid ${INK}`, opacity: 0.55 }} />
          <div style={{ position: "absolute", inset: 46, border: `1.5px solid ${INK}`, opacity: 0.4 }} />
          <Typed
            lines={lines}
            x={0}
            y={(h - blockH) / 2}
            size={fontSize}
            lh={1.5}
            color={INK}
            progress={progressAt(t, 10, typeFrames)}
            style={{ width: w, textAlign: "center" }}
          />
        </Sheet>
      </div>
    </DeskWide>
  );
};
