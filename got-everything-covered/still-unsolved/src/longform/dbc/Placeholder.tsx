import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { MANILA, RED } from "../../kit/inks";
import { TITLE, TYPE } from "../../kit/fonts";
import { DeskWide } from "../kit/DeskWide";
import { BeatProps } from "./timeline";

/** Stand-in for beats not built yet: the desk, the beat ID and its caption. Later tasks replace these via chapters/*.ts. */
export const Placeholder: React.FC<BeatProps> = ({ seg }) => {
  const f = useCurrentFrame();
  return (
    <DeskWide>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: "0 220px", transform: `scale(${1 + f * 0.0003})` }}>
        <div style={{ fontFamily: TITLE, fontWeight: 800, fontSize: 200, color: MANILA, lineHeight: 1 }}>{seg.id}</div>
        <div style={{ fontFamily: TYPE, fontSize: 44, color: MANILA, textAlign: "center", marginTop: 40, opacity: 0.85 }}>{seg.caption}</div>
        <div style={{ fontFamily: TYPE, fontSize: 28, letterSpacing: 4, color: RED, marginTop: 40 }}>PLACEHOLDER</div>
      </AbsoluteFill>
    </DeskWide>
  );
};
