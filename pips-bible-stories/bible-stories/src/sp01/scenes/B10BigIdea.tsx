import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { clampCam, Vignette } from "../../episode/stage";
import { blinkAt, keys, lerp, popScale, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { NightSky } from "./common";
import { FadeIn, Heart, StableCard } from "./lateKit";

// Beat 10, the big idea (10.1-10.5). A quiet night page: the starry sky, the far hill with Bethlehem's lights, Pip
// close to us on the left.
// 10.1 "Long ago, God made a promise. And on that very first Christmas, God kept His promise.": Pip listens; on
//       "kept His promise" a framed picture of the stable (StableCard: beat 3's shelter) pops in on the right with
//       the baby in the manger, then Mary and Joseph pop in inside it. Never the family out in the night field.
// 10.2 "He sent the best gift ever: baby Jesus, the Savior.": the picture leans toward us on "baby Jesus".
//       The baby is a real baby: no glow, no halo (the stable's oil lamp on the ledge is the only warm light).
// 10.3 "Good news of great joy, for all the people. For grown-ups and children, near and far. And that includes
//       you.": the shepherds pop into the stable picture on "grown-ups" (the boy on "children"), Pip turns to us, wings open, on "includes you".
// 10.4 Pip, shy, a wing on his chest: "...Even for a little sparrow?"
// 10.5 "Yes, Pip. God never forgets even one little sparrow.": Pip hugs himself; a paper heart rises beside him.

const S0 = segById("10.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("10").duration;

const PIP: [number, number] = [430, 975];
const PIP_S = 1.55;

export const B10BigIdea: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b2 = B("10.2");
  const b3 = B("10.3");
  const b4 = B("10.4");
  const b5 = B("10.5");

  const pop = (at: number) => (f >= at ? popScale(f, at) : 0);
  const mangerK = pop(172); // "kept" (@175)
  const maryK = pop(190);
  const josephK = pop(200);
  const elderK = pop(b3 + 128); // "grown-ups" (@130)
  const youngK = pop(b3 + 138);
  const boyK = pop(b3 + 156); // "children" (@158)

  // ---- Pip
  let expr: React.ComponentProps<typeof Pip>["expr"] = "neutral";
  let headTilt: number | undefined = wave(f, 80, 4);
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  let view: "front" | "3q" = "3q";
  if (f >= 170) expr = "happy";
  if (f >= b2 + 85 && f < b3) expr = "amazed"; // "baby Jesus"
  if (f >= b3 + 228 && f < b4 - 4) {
    // "And that includes you": turns to us, wings open
    view = "front";
    expr = "happy";
    const o = ramp(f, b3 + 228, b3 + 244);
    wingL = lerp(12, 70, o) + wave(f, 40, 4);
    wingR = lerp(12, 70, o) + wave(f, 40, 4, 1);
  }
  if (f >= b4 - 4 && f < b5 + 20) {
    view = "front";
    expr = "worried";
    headTilt = 12;
    wingL = keys(f, [b4 - 4, b4 + 8], [70, -38]);
    wingR = keys(f, [b4 - 4, b4 + 8], [70, 12]);
  }
  if (f >= b5 + 20) {
    view = "front";
    expr = "happy";
    headTilt = -6 + wave(f, 60, 3);
    const hug = ramp(f, b5 + 20, b5 + 34);
    wingL = lerp(-38, -30, hug);
    wingR = lerp(12, -30, hug);
  }

  const zoom = keys(f, [0, b2 + 80, b3, b3 + 220, b4, b5 + 30, END], [1.0, 1.08, 1.04, 1.0, 1.12, 1.14, 1.16]);
  const cx = keys(f, [0, b2 + 80, b3, b3 + 220, b4, b5 + 30, END], [960, 990, 970, 960, 760, 740, 730]);
  // the stable picture: pops in on "kept", leans toward us on "baby Jesus", settles back for 10.3
  const lean = 1 + 0.07 * ramp(f, b2 + 70, b2 + 100) - 0.07 * ramp(f, b3, b3 + 24);
  const cy = keys(f, [0, b4, END], [560, 600, 610]);
  const cam = clampCam(zoom, cx, cy);

  return (
    <AbsoluteFill style={{ background: "#1B2346" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <NightSky f={f} />
        <WorldPiece name="shepherds/hills-far" />
        <WorldPiece name="shepherds/hills-mid" />
        <WorldPiece name="shepherds/hillside" />
        {/* "near and far": no glint here (Task 8). A round bloom over Bethlehem's far lights read as a star rising over
            the town, right beside Pip's head (a star-of-Bethlehem read and a halo risk), so the lights stay as they are. */}
        <WorldPiece name="land/contact-shadow" x={PIP[0]} y={PIP[1] + 4} scale={1.0} opacity={0.5} />
        <Pip
          x={PIP[0]}
          y={PIP[1] + wave(f, 70, 2)}
          scale={PIP_S}
          view={view}
          expr={expr}
          mouth={mouth}
          headTilt={headTilt}
          wingL={wingL}
          wingR={wingR}
          blink={blinkAt(f, 90, 30)}
          scarfAngle={8 + wave(f, 45, 4)}
        />
        {/* "sparrow" (10.5 @122): a paper heart rises beside Pip (to his right, never over his head) */}
        <Heart f={f} at={b5 + 118} x={PIP[0] + 190} y={PIP[1] - 400} s={0.55} rise={ramp(f, b5 + 128, END, (x) => x) * 150} />
      </Camera>
      {/* Mary, Joseph and the baby are shown IN the stable (a framed picture), never out in the field */}
      <StableCard
        f={f}
        cx={1350}
        cy={540}
        s={0.46 * lean}
        k={mangerK}
        maryK={maryK}
        josephK={josephK}
        elderK={elderK}
        youngK={youngK}
        boyK={boyK}
      />
      <FadeIn t={f} />
      <Vignette />
    </AbsoluteFill>
  );
};
