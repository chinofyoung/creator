import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { CastWho, Person } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, lerp, popScale, ramp, wave } from "../../episode/anim";
import { clampCam, Vignette } from "../../episode/stage";
import type { SceneComponent } from "../../episode/sceneTypes";
import { PaperHeart } from "../../ep02/scenes/late";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { ViewerGlow } from "./common";
import { ArkRig } from "./lateKit";

// Beat 11, the big idea (11.1-11.4), Ep01-Ep03's big-idea page on the dry ground after the flood: a clear sunny sky
// (no sun disc near Pip), the ark small in the distance with the family and a few animals beside it, Pip close to us,
// a little left of centre.
// 11.1 "God kept Noah's family and the animals safe through the storm.": Pip listens, happy on "safe".
// 11.2 "God remembered Noah. And God remembers you, too.": a soft warm glow reaches out toward the viewer on
//      "remembers you" (God only as light; beside Pip, never around him); Pip looks at us.
// 11.3 Pip, shy, a wing on his chest: "Even when it's raining... and I feel a little scared?"
// 11.4 "Yes, Pip. Even then. God never forgets you.": Pip smiles and hugs himself; a small paper heart rises beside
//      him on "never forgets you".

const B = (id: string) => segById(id).startFrame - segById("11.1").startFrame;
const END = beatSpan("11").duration;

const SPOT: [number, number] = [800, 960];
const PIP_S = 1.9;

/** The far family beside the small ark (the big-idea page and the end card). */
const FAR_FAMILY: [CastWho, number, number][] = [
  ["noah", 1300, 812],
  ["noah-wife", 1346, 816],
  ["shem", 1392, 810],
  ["shem-wife", 1434, 815],
  ["ham", 1200, 818],
  ["ham-wife", 1244, 822],
  ["japheth", 1100, 820],
  ["japheth-wife", 1146, 824],
];

/** The sunny dry-ground page: sky, far hills, the olive tree, the ground, the ark small (door open, ramp down). */
export const SunnyGround: React.FC<{ f: number; family?: boolean; ark?: [number, number, number] }> = ({ f, family = true, ark = [1680, 790, 0.32] }) => (
  <>
    <WorldPiece name="sky/day" />
    <WorldPiece name="weather/cloud-a" x={380 + wave(f, 600, 30)} y={190} scale={0.5} />
    <WorldPiece name="weather/cloud-c" x={1500 + wave(f, 640, 30, 1)} y={140} scale={0.46} />
    <WorldPiece name="dryland/hills-far" />
    <WorldPiece name="dryground/olive-tree" x={170} y={800} scale={0.7} rotate={wave(f, 160, 1)} />
    <WorldPiece name="dryground/ground" />
    <WorldPiece name="ark/shadow" x={ark[0]} y={ark[1]} scale={ark[2]} />
    <ArkRig x={ark[0]} y={ark[1]} scale={ark[2]} doorOpen ramp roofLift={1} window="open" />
    {family
      ? FAR_FAMILY.map(([who, x, y], i) => (
          <Person key={who} who={who} x={x} y={y + wave(f, 90, 0.6, i)} scale={0.24} view="front" expr="happy" blink={blinkAt(f, 111, i * 29)} />
        ))
      : null}
    <WorldPiece name="dryground/sprouts" x={420} y={1000} scale={1.1} rotate={wave(f, 90, 2)} />
    <WorldPiece name="dryground/sprouts" x={1340} y={1040} scale={1.0} rotate={wave(f, 96, 2, 1)} flipX />
  </>
);

export const B11BigIdea: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b2 = B("11.2");
  const b3 = B("11.3");
  const b4 = B("11.4");

  // ---- Pip
  let expr: React.ComponentProps<typeof Pip>["expr"] = "neutral";
  let headTilt: number | undefined = wave(f, 80, 5);
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  // 11.1: "God kept" (@14) listening, happy on "safe" (@94)
  if (f >= 88) expr = "happy";
  // 11.2: "God remembered Noah" (@142-180) happy; "And God remembers you, too" (@209-257) looking at us
  if (f >= b2 + 60 && f < b3 - 6) {
    expr = "neutral";
    headTilt = keys(f, [b2 + 60, b2 + 72], [6, 0]);
  }
  // 11.3: shy, looking down, a wing on his chest
  if (f >= b3 - 6 && f < b4 + 20) {
    expr = "worried";
    headTilt = 12 + wave(f, 60, 2);
    wingL = keys(f, [b3 - 6, b3 + 6], [12, -38]);
  }
  // 11.4: "Yes, Pip." (@426-440) brightening; "Even then." a happy self-hug
  if (f >= b4 + 20) {
    expr = "happy";
    headTilt = -6 + wave(f, 60, 3);
    const hug = ramp(f, b4 + 36, b4 + 50);
    wingL = lerp(-38, -30, hug);
    wingR = lerp(12, -30, hug);
  }

  // ---- the glow toward the viewer on "And God remembers you, too" (11.2 @209), staying soft after
  const glow = keys(f, [b2 + 62, b2 + 100, b3, b4 + 20, END], [0, 1, 0.7, 0.85, 0.85]);

  // ---- the heart rises beside Pip on "never forgets you" (11.4 @520)
  const hAt = b4 + 96;
  const hs = popScale(f, hAt) * (1 + 0.05 * Math.sin((f - hAt) / 6));
  const rise = ramp(f, hAt + 6, END - 6);
  const hx = lerp(SPOT[0] + 300, SPOT[0] + 420, rise);
  const hy = lerp(SPOT[1] - 260, SPOT[1] - 520, rise) + wave(f, 50, 4);

  const cam = clampCam(keys(f, [0, END], [1.0, 1.12]), keys(f, [0, END], [960, 900]), keys(f, [0, END], [540, 610]));

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <SunnyGround f={f} />
        <WorldPiece name="land/contact-shadow" x={SPOT[0]} y={SPOT[1] + 4} scale={1.1} opacity={0.55} />
        <Pip
          x={SPOT[0]}
          y={SPOT[1] + wave(f, 70, 2)}
          scale={PIP_S}
          view="front"
          expr={expr}
          mouth={mouth}
          headTilt={headTilt}
          wingL={wingL}
          wingR={wingR}
          blink={blinkAt(f, 90, 30)}
          scarfAngle={8 + wave(f, 45, 4)}
        />
        <PaperHeart x={hx} y={hy} s={0.9 * hs} id="ep04bigidea" rotate={wave(f, 80, 6)} />
      </Camera>
      <ViewerGlow k={glow} x={1380} y={560} />
      <Vignette />
    </AbsoluteFill>
  );
};
