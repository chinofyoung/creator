import React from "react";
import { AbsoluteFill } from "remotion";
import { Biscuit, BiscuitExpression, BiscuitPose } from "./characters/Biscuit";
import { colors, displayFont } from "./theme";

// Model sheet for Biscuit (Jess's cat): poses on the top row, expressions below.
const POSES: { pose: BiscuitPose; label: string; extra?: object }[] = [
  { pose: "sit", label: "sit · scheme" },
  { pose: "sit", label: "sit · paw reach", extra: { paw: { reach: 1, lift: 0.3 }, expression: "narrow" } },
  { pose: "loaf", label: "loaf · content", extra: { expression: "content" } },
  { pose: "pounce", label: "pounce · huge", extra: { expression: "huge", tailSwish: 1 } },
  { pose: "held", label: "held · smug", extra: { expression: "smug" } },
];
const EXPR: BiscuitExpression[] = ["scheme", "innocent", "narrow", "huge", "smug", "content", "alert"];

export const BiscuitSheet: React.FC = () => (
  <AbsoluteFill style={{ background: colors.skyPale }}>
    {POSES.map((p, i) => (
      <React.Fragment key={i}>
        <Biscuit x={200 + i * 380} y={p.pose === "held" ? 330 : 420} pose={p.pose} blink={false} {...(p.extra ?? {})} />
        <div style={{ position: "absolute", left: 200 + i * 380 - 150, width: 300, top: 450, textAlign: "center", fontFamily: displayFont, fontWeight: 700, fontSize: 30, color: colors.ink }}>{p.label}</div>
      </React.Fragment>
    ))}
    {EXPR.map((e, i) => (
      <React.Fragment key={e}>
        <Biscuit x={150 + i * 270} y={900} scale={0.75} pose="sit" expression={e} blink={false} meow={0} />
        <div style={{ position: "absolute", left: 150 + i * 270 - 120, width: 240, top: 930, textAlign: "center", fontFamily: displayFont, fontWeight: 700, fontSize: 30, color: colors.ink }}>{e}</div>
      </React.Fragment>
    ))}
  </AbsoluteFill>
);
