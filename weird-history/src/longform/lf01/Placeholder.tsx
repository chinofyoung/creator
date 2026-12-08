import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { bodyFont, titleFont } from "../../kit/fonts";
import { ink } from "../../kit/palette";
import { PaperWide } from "../kit/PaperWide";
import { BeatProps } from "./timeline";

/** Stand-in for beats not built yet: paper, the beat ID and its caption. Tasks 6–8 replace these via beats.ts. */
export const Placeholder: React.FC<BeatProps> = ({ seg }) => {
  const f = useCurrentFrame();
  return (
    <PaperWide>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: "0 180px", transform: `scale(${1 + f * 0.0002})` }}>
        <div style={{ fontFamily: titleFont, fontSize: 220, color: ink.brick, lineHeight: 1 }}>{seg.id}</div>
        <div style={{ fontFamily: bodyFont, fontWeight: 500, fontSize: 48, color: ink.outline, textAlign: "center", marginTop: 40 }}>
          {seg.caption}
        </div>
        <div style={{ fontFamily: bodyFont, fontWeight: 700, fontSize: 26, letterSpacing: 4, color: ink.khaki, marginTop: 40 }}>PLACEHOLDER</div>
      </AbsoluteFill>
    </PaperWide>
  );
};
