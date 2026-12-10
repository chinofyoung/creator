import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, lin, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import {
  CREATION_SUN,
  CREATION_TREE,
  CreationFarLand,
  CreationFront,
  CreationMidLand,
  CreationSky,
  Elephant,
  ELEPHANT_AT,
  Giraffe,
  GIRAFFE_AT,
  Lamb,
  LAMB_AT,
  Lion,
  LION_AT,
  Rabbit,
  RABBIT_AT,
} from "./B7Day6Animals";
import { Bloom, clampCam, DayCard, LAND_BOUNDS, PaperTwig, Vignette } from "./common";

// Beat 9, Day 7 (9.1-9.4). The whole finished world (the Creation frame: sun, hills, stream, tree, every animal
// from Day 6), very still. The camera starts close on Pip on his twig in the fruit tree and slowly pushes out to
// the whole world (9.1-9.2). On "So He rested" Pip yawns, tucks his feet and curls up asleep: eyes closed, slow
// breathing. 9.3 "God blessed the seventh day, and made it holy": a soft warm glow of light over the page.
// 9.4 Pip murmurs in his sleep ("Mmm... a day of rest. That sounds lovely."), smiles, and sleeps on.
// No frame is static: the push, Pip's breathing and the cloud drift keep it gently alive.

const B = (id: string) => segById(id).startFrame - segById("9.1").startFrame;
const END = beatSpan("9").duration;

// Pip's perch on a low twig at the left of the Creation tree's canopy (clear of the sun)
const PERCH: [number, number] = [CREATION_TREE[0] - 250, CREATION_TREE[1] - 200];
const PIP_S = 0.8;
const FAR_S = 0.72;

export const B9Day7: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b92 = B("9.2");
  const b93 = B("9.3");
  const b94 = B("9.4");

  // ---- Pip: awake and content (9.1); stretches sleepily (beak closed) on "So He rested" (9.2 @130-142), curls up asleep
  const yawn0 = b92 + 118;
  const curl = ramp(f, b92 + 150, b92 + 180); // 0 awake -> 1 curled up
  const asleep = f >= b92 + 168;
  // 9.4 sleep-talk: smiles on "That sounds lovely" (@86-108), then sleeps on
  const smileOn = f >= b94 + 84 && f < b94 + 140;
  let expr: React.ComponentProps<typeof Pip>["expr"] = "happy";
  let blink = blinkAt(f, 120, 40);
  let wings = 10 + wave(f, 80, 2);
  let headTilt = -6 + wave(f, 160, 5); // looking slowly over the world
  if (f >= yawn0 && f < yawn0 + 34) {
    // a sleepy stretch: eyes squeezed shut (happy arcs), wings stretch up, head tips back. The beak stays
    // closed: this is under the narrator's 9.2 line, and Pip never opens his beak on narrator segments.
    expr = "happy";
    blink = false;
    wings = keys(f, [yawn0, yawn0 + 10, yawn0 + 24, yawn0 + 34], [10, 70, 70, 10]);
    headTilt = -10;
  }
  if (asleep) {
    expr = "neutral";
    blink = true;
    wings = 2;
    headTilt = 10 + wave(f, 90, 1.5);
  }
  if (smileOn) {
    expr = "happy"; // happy eyes are closed arcs: still asleep, smiling
    blink = false;
  }
  const breathe = asleep ? 1 + 0.018 * Math.sin((2 * Math.PI * f) / 75) : 1;
  const sinkY = curl * 10; // the curled-up body settles onto the twig

  // ---- 9.3 "made it holy" (@86): a soft warm glow over the whole page, and a slow light sweep
  const holy = keys(f, [b93 + 20, Math.min(b93 + 90, b94 + 39), b94 + 40, Math.max(END, b94 + 41)], [0, 1, 0.55, 0.4]);
  const sweep = lin(f, b93 + 60, b93 + 200);

  // ---- camera: close on Pip, a slow push-out to the whole world, very still; a gentle drift back toward Pip
  const zoom = keys(f, [0, 30, b93 - 10, b94, END], [1.36, 1.36, 1.0, 1.02, 1.14]);
  const cx = keys(f, [0, 30, b93 - 10, b94, END], [PERCH[0] - 60, PERCH[0] - 60, 960, 980, 1150]);
  const cy = keys(f, [0, 30, b93 - 10, b94, END], [PERCH[1] + 60, PERCH[1] + 60, 540, 540, 530]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <CreationSky f={f} birds={false} />
        <CreationFarLand />
        <Giraffe x={GIRAFFE_AT[0]} y={GIRAFFE_AT[1]} s={FAR_S} f={f * 0.5} />
        <Elephant x={ELEPHANT_AT[0]} y={ELEPHANT_AT[1]} s={FAR_S} f={f * 0.5} />
        <CreationMidLand f={f}>
          <PaperTwig id="day7" x={PERCH[0] + 20} y={PERCH[1]} scale={(1.5 * PIP_S) / 1.08} flip />
        </CreationMidLand>
        <Lion x={LION_AT[0]} y={LION_AT[1]} f={f * 0.5} />
        <Lamb x={LAMB_AT[0]} y={LAMB_AT[1]} f={f * 0.5} />
        <Rabbit x={RABBIT_AT[0]} y={RABBIT_AT[1]} f={f * 0.5} />
        {/* Pip on his twig; breathing is a slow scaleY about his perch point */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 0,
            height: 0,
            transformOrigin: `${PERCH[0]}px ${PERCH[1]}px`,
            transform: `scale(1, ${breathe})`,
          }}
        >
          <Pip
            x={PERCH[0]}
            y={PERCH[1] + sinkY}
            scale={PIP_S}
            view="3q"
            flipX
            expr={expr}
            mouth={mouth}
            headTilt={headTilt}
            wingL={wings}
            wingR={wings + 4}
            feet={curl > 0.5 ? "tuck" : "perch"}
            blink={blink}
            scarfAngle={10 + wave(f, 70, 3)}
          />
        </div>
        <CreationFront f={f * 0.5} />
        <Bloom x={CREATION_SUN[0]} y={CREATION_SUN[1]} r={900} opacity={0.35 * holy} inner="255,240,200" outer="255,214,150" />
        <WorldPiece name="light/light-sweep" x={-800 + sweep * 3500} y={540} opacity={0.22 * Math.sin(Math.PI * sweep)} />
      </Camera>
      <Vignette />
      <DayCard n={7} f={f} windows={[[b92, b92 + 150]]} />
    </AbsoluteFill>
  );
};
