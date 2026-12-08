import React from "react";
import { useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { Tag } from "../../kit/Tag";
import { DocStamp } from "../../kit/DocStamp";
import { Reader1835 } from "../../figures/MoonHoaxPeople";
import { SunPage } from "../../figures/NewsProps";
import { BeatProps, wordAt } from "../timeline";
import { camAt, pop, ramp, Stage } from "../parts/stage";
import { WorldOverlay } from "../parts/nightParts";
import { ClaimChart, NavyBoard } from "../parts/ch3Parts";
import { LaughPuff } from "../parts/ch4Parts";

/**
 * 4.4 The Sun never retracted (stamp on the page; readers laugh it off). Per the fact ruling, no dated
 * "admission" item is shown. 4.5 the Sun's own sales line stays roughly level (no spike), labelled as its claim.
 */

const READERS: { x: number; v: "man" | "woman" | "gent"; tint: "navy" | "navy2" | "brick" | "khaki" }[] = [
  { x: 180, v: "gent", tint: "navy" },
  { x: 430, v: "woman", tint: "brick" },
  { x: 1530, v: "man", tint: "khaki" },
  { x: 1790, v: "gent", tint: "navy2" },
];

/** 4.4 "And The Sun? It never retracted the story, and it never really apologised." */
export const B44Never: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const never = wordAt("4.4", "never");
  const retracted = wordAt("4.4", "retracted");
  const and = wordAt("4.4", "and", 2);
  const never2 = wordAt("4.4", "never", 2);
  const really = wordAt("4.4", "really");
  const apologised = wordAt("4.4", "apologised");
  const cam = camAt(
    [
      [0, { x: 960, y: 330, scale: 1.45 }],
      [never + 6, { x: 960, y: 540, scale: 1.0 }],
      [and - 10, { x: 960, y: 540, scale: 1.04 }],
      [and + 36, { x: 960, y: 600, scale: 0.8 }],
      [172, { x: 960, y: 610, scale: 0.84 }],
    ],
    f,
  );
  const laughAt = [and - 4, never2, really, apologised];
  return (
    <Stage
      cam={cam}
      overlay={
        <WorldOverlay cam={cam}>
          <DocStamp text="NEVER RETRACTED" x={960} y={640} rotate={-8} enterFrame={retracted - 2} fontSize={84} />
        </WorldOverlay>
      }
    >
      <NavyBoard w={1920} h={1080} />
      <SunPage x={960} y={560} scale={0.95} day={1} />
      {READERS.map((r, i) => {
        const bob = f > laughAt[i] ? Math.abs(Math.sin((f - laughAt[i]) / 4)) * 14 : Math.abs(Math.sin(f / 20 + i)) * 4;
        return <Reader1835 key={i} x={r.x} y={1130 - bob} scale={1.6} variant={r.v} pose="read" tint={r.tint} expression={f > laughAt[i] ? "relieved" : "neutral"} facing="right" />;
      })}
      {READERS.map((r, i) => (
        <LaughPuff key={i} x={r.x + 20} y={560} p={pop(f, laughAt[i], 10)} f={f + i * 7} size={72} />
      ))}
    </Stage>
  );
};

/** 4.5 "People were amused, and The Sun stayed one of the most popular papers in New York." */
export const B45Popular: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const amused = wordAt("4.5", "amused");
  const stayed = wordAt("4.5", "stayed");
  const cam = camAt(
    [
      [0, { x: 900, y: 560, scale: 1.12 }],
      [162, { x: 1020, y: 540, scale: 1.0 }],
    ],
    f,
  );
  const v = 0.5 + 0.5 * ramp(f, stayed - 10, 90);
  return (
    <Stage cam={cam} overlay={<Tag text="THE SUN CLAIMED" x={420} y={104} enterFrame={2} fontSize={50} />}>
      <NavyBoard w={1920} h={1080} />
      <ClaimChart x={800} y={580} scale={0.88} value={v} />
      <Reader1835 x={1600} y={1100 - Math.abs(Math.sin(f / 4)) * (f > amused ? 12 : 0)} scale={1.55} variant="woman" pose="read" tint="brick" expression="relieved" facing="right" />
      <LaughPuff x={1620} y={520} p={pop(f, amused - 4, 10)} f={f} size={70} />
    </Stage>
  );
};
