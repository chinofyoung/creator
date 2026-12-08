import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { IndexCard } from "../../../kit/paper";
import { AftStairs } from "../../figures/aircraft";
import { CompositeSketch } from "../../figures/people";
import { ForestNight } from "../../figures/places";
import { MarkerNote, Stamp, TypedTag } from "../../kit/evidence";
import { BeatProps, wordAt, wordEnd } from "../timeline";
import { camAt, DeskStage, driftAt, lerpF, PrintStage, ramp, typedLines } from "../parts/stage";
import { SerialSheet } from "../parts/places2";
import { Dissolve } from "../parts/shots";

/**
 * Chapter 5, his fate: 5.10 the sketch with a marker "?", then THEORY 1 · DIED IN THE JUMP (the hedge
 * LEANED TOWARD stays up); 5.11 the open airstair again, then the forest far below, blacker, each condition
 * typed as it is named; 5.12 NOT AN EXPERT / NO HELP ON THE GROUND on the card, then WHY NOT SPEND IT? on the
 * serial list; 5.13 THEORY 2 · SURVIVED AND VANISHED beside it, both cards stamped UNPROVEN.
 * No figure is drawn on the stair or under a canopy here: none of these shots depicts the survival theory.
 */

const T1 = { x: 1000, y: 280, w: 780, h: 460 };
const T1_LINES = ["DIED IN THE JUMP", "NOT AN EXPERT", "NO HELP ON THE GROUND"];

/** 5.10 "So what happened to him? The FBI's own investigators leaned toward the simplest answer. He didn't survive." */
export const B510Theory1: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const him = wordEnd("5.10", "him?");
  const leaned = wordAt("5.10", "leaned");
  const simplest = wordAt("5.10", "simplest");
  const he = wordAt("5.10", "He");
  const typed = typedLines(f, ["THEORY 1", T1_LINES[0]], [simplest + 10, he], 0.6);
  const cam = camAt(
    [
      [0, { x: 640, y: 520, scale: 1.4 }],
      [simplest - 4, { x: 760, y: 520, scale: 1.25 }],
      [simplest + 30, { x: 1200, y: 520, scale: 1.2 }],
      [231, { x: 1230, y: 520, scale: 1.26 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam} overlay={<TypedTag text="FBI INVESTIGATORS LEANED TOWARD" x={1150} y={960} size={40} rot={-1.5} dot enterFrame={leaned} typeFrames={18} />}>
      <CompositeSketch x={560} y={520} scale={1.0} rot={-2} label="COMPOSITE · ILLUSTRATION" />
      <MarkerNote text="?" x={760} y={300} size={170} rot={10} enterFrame={him} dur={10} onDark />
      <IndexCard {...T1} rot={1.5} title="THEORY 1" lines={T1_LINES.slice(0, 1)} size={56} titleSize={40} typeProgress={typed} enter={ramp(f, simplest - 6, 16)} from="right" pin={{ x: T1.w / 2, y: 18 }} />
    </DeskStage>
  );
};

/** 5.11 "Think about what he jumped into. Night. Cloud. Freezing air, over steep, wooded hills. A business suit and loafers. A parachute he couldn't steer." */
export const B511Into: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const cloud = wordAt("5.11", "Cloud.");
  const freezing = wordAt("5.11", "Freezing");
  const over = wordAt("5.11", "over");
  const steep = wordAt("5.11", "steep,");
  const suit = wordAt("5.11", "business");
  const chute = wordAt("5.11", "parachute");
  const camA = camAt(
    [
      [0, { x: 900, y: 480, scale: 1.12 }],
      [over, { x: 820, y: 640, scale: 1.28 }],
    ],
    f,
  );
  const camB = camAt(
    [
      [over - 8, { x: 960, y: 420, scale: 1.08 }],
      [361, { x: 960, y: 640, scale: 1.2 }],
    ],
    f,
    Easing.inOut(Easing.sin),
  );
  const a = (
    <PrintStage cam={camA}>
      <AftStairs open={1} wind={0.9} drift={driftAt(f, 0.6, 2)} x={1010} y={140} scale={2.7} />
    </PrintStage>
  );
  const b = (
    <PrintStage cam={camB}>
      <ForestNight descend={lerpF(f, [over, 361], [0.35, 1])} dark={0.6} parallax={lerpF(f, [over, 361], [0, 0.5])} drift={driftAt(f, 0.5)} />
    </PrintStage>
  );
  const tags: [string, number][] = [
    ["NIGHT · CLOUD", cloud],
    ["FREEZING AIR", freezing],
    ["STEEP, WOODED HILLS", steep + 4],
    ["SUIT AND LOAFERS", suit],
    ["A CHUTE HE COULDN'T STEER", chute + 10],
  ];
  return (
    <>
      <Dissolve f={f} at={over - 8} len={14} a={a} b={b} />
      {tags.map(([t, at], i) => (
        <TypedTag key={t} text={t} x={470} y={150 + i * 100} size={40} rot={i % 2 ? 1 : -1.5} dot enterFrame={at} typeFrames={Math.min(16, Math.round(t.length * 0.6))} />
      ))}
    </>
  );
};

/** 5.12 "The FBI came to believe he wasn't an expert skydiver, and had no help on the ground. So if he lived, why was the money never spent?" */
export const B512Spend: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const expert = wordAt("5.12", "expert");
  const no = wordAt("5.12", "no");
  const so = wordAt("5.12", "So");
  const why = wordAt("5.12", "why");
  const typed = typedLines(f, ["THEORY 1", ...T1_LINES], [-80, -60, expert, no], 0.5);
  const cam = camAt(
    [
      [0, { x: 1300, y: 520, scale: 1.3 }],
      [no + 20, { x: 1340, y: 560, scale: 1.36 }],
      [so + 14, { x: 960, y: 560, scale: 1.0 }],
      [277, { x: 940, y: 550, scale: 1.05 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam}>
      <SerialSheet x={170} y={170} w={600} h={780} rot={-3} title="SERIAL LIST · $20 · FBI" seed={5} />
      <IndexCard {...T1} rot={1.5} title="THEORY 1" lines={T1_LINES} size={56} titleSize={40} typeProgress={typed} enter={1} pin={{ x: T1.w / 2, y: 18 }} />
      <MarkerNote text="WHY NOT" x={230} y={420} size={92} rot={-8} enterFrame={why} dur={8} />
      <MarkerNote text="SPEND IT?" x={240} y={530} size={92} rot={-8} enterFrame={why + 8} dur={8} />
    </DeskStage>
  );
};

const T1B = { x: 120, y: 300, w: 780, h: 460 };
const T2 = { x: 1010, y: 320, w: 780, h: 460 };
/** 5.13 "Others think he made it. No body and no parachute have ever been found. To them, the Tena Bar money suggests someone had it after that night." */
export const B513Theory2: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const made = wordAt("5.13", "made");
  const no = wordAt("5.13", "No");
  const tena = wordAt("5.13", "Tena");
  const land = wordEnd("5.13", "found.") + 2;
  const lines = ["THEORY 2", "SURVIVED AND VANISHED", "NO BODY · NO PARACHUTE", "TENA BAR MONEY?"];
  const typed = typedLines(f, lines, [4, made, no, tena], 0.5);
  const cam = camAt(
    [
      [0, { x: 1300, y: 540, scale: 1.3 }],
      [land - 18, { x: 1280, y: 560, scale: 1.25 }],
      [land - 4, { x: 960, y: 560, scale: 1.0 }],
      [tena + 10, { x: 1200, y: 580, scale: 1.2 }],
      [290, { x: 1220, y: 590, scale: 1.24 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam} overlay={<TypedTag text="OTHERS THINK" x={1400} y={140} size={42} rot={1.5} dot enterFrame={-20} />}>
      <IndexCard {...T1B} rot={-1.5} title="THEORY 1" lines={T1_LINES} size={56} titleSize={40} typeProgress={1} enter={1} pin={{ x: T1B.w / 2, y: 18 }} />
      <IndexCard {...T2} rot={1.5} title={lines[0]} lines={lines.slice(1)} size={52} titleSize={40} typeProgress={typed} enter={ramp(f, -6, 14)} from="right" pin={{ x: T2.w / 2, y: 18 }} />
      <Stamp text="UNPROVEN" x={T1B.x + T1B.w / 2} y={T1B.y + T1B.h - 120} rot={-9} size={120} landFrame={land} />
      <Stamp text="UNPROVEN" x={T2.x + T2.w / 2 + 40} y={T2.y + T2.h - 90} rot={-6} size={120} landFrame={land + 8} />
    </DeskStage>
  );
};
