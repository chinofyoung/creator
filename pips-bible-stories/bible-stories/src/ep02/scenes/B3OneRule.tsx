import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Piece } from "../../kit/Piece";
import { Pip } from "../../kit/Pip";
import { ArmPose, PersonExpr } from "../../kit/ShouldersUpPerson";
import { blinkAt, flap, keys, lin, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { clampCam, FocusDim, Garden, Hedge, KNOW_TREE, LAND_BOUNDS, Person, Vignette } from "./common";

// Beat 3, one rule (3.1-3.4, Gen 2:15-17).
// 3.1 "God put the man in the garden to work in it, and to take care of it": Adam among the trees (left foreground,
//     behind the bushes), smiling; he reaches up to a fruit branch and a butterfly visits.
// 3.2 "one rule. He could eat from every tree": the camera drifts across the fruit trees; "except one: the tree of
//     the knowledge of good and evil": it settles on that tree, and the rest of the frame dims softly around it
//     (a darkening, not a light: nothing glows on the tree, no God-light).
// 3.3 "If he ate from that tree, he would surely die." Calm: a slow, steady hold; Adam listens, calm.
// 3.4 Pip lands on the bush beside Adam: "Just one rule? That sounds easy!"

const B = (id: string) => segById(id).startFrame - segById("3.1").startFrame;
const END = beatSpan("3").duration;
const B2 = B("3.2");
const B3 = B("3.3");
const B4 = B("3.4");

const ADAM = { x: 520, y: 840, s: 1.0 };
const REACH: ArmPose = { shoulder: -150, elbow: -20, hand: "reach" };
const PIP_PERCH: [number, number] = [860, 900];

export const B3OneRule: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  // Adam: smiling at his work (3.1), arm up to the branch (@60-120), calm while the rule is given (3.2-3.3),
  // smiles at Pip (3.4)
  const arm = ramp(f, 50, 70) * (1 - ramp(f, 118, 138));
  const armR: ArmPose | null = arm > 0.02 ? { shoulder: REACH.shoulder * arm, elbow: REACH.elbow * arm, hand: "reach" } : null;
  let expr: PersonExpr = "smile";
  if (f >= B2 + 30) expr = "calm";
  if (f >= B4 + 40) expr = "smile";
  const look = f < B2 + 140 ? wave(f, 120, 4) : keys(f, [B2 + 140, B2 + 170], [0, -6]);

  // the soft focus on the one tree ("except one" @144 -> "evil" @258), held through 3.3, released for 3.4
  const focus = ramp(f, B2 + 150, B2 + 220) * (1 - ramp(f, B4 - 10, B4 + 20));

  // the butterfly visits the branch while he works (3.1)
  const flyT = ramp(f, 20, 80, (x) => 1 - Math.pow(1 - x, 2));
  const [bx, by] = qbez(flyT, [-80, 400], [300, 380], [430, 520]);

  // ---- Pip flies in and lands on the bush top beside Adam (3.4 "Just one rule?" @0-24, "easy" @67)
  let pip: React.ReactNode = null;
  const land = B4 - 4;
  if (f >= B4 - 34) {
    if (f < land) {
      const t = ramp(f, B4 - 34, land, (x) => 1 - Math.pow(1 - x, 2));
      const [px, py] = qbez(t, [1500, 300], [1100, 500], PIP_PERCH);
      pip = <Pip x={px} y={py} scale={0.7} view="side" flipX expr="happy" wingL={flap(f, 7, 25, 135)} wingR={flap(f, 7, 25, 135, 0.6)} feet="tuck" />;
    } else {
      const k = f - land;
      const settle = (1 - sp(k, 0, 8, 180)) * -10;
      // a little shrug of the wings on "That sounds easy!" (@48-80)
      const shrug = keys(f, [B4 + 46, B4 + 54, B4 + 78, B4 + 88], [12, 70, 70, 12]);
      pip = (
        <Pip
          x={PIP_PERCH[0]}
          y={PIP_PERCH[1] + settle}
          scale={0.7}
          view="3q"
          flipX
          expr={f < B4 + 46 ? "curious" : "happy"}
          mouth={mouth}
          headTilt={f < B4 + 46 ? 12 : wave(k, 40, 5)}
          wingL={shrug}
          wingR={shrug}
          blink={blinkAt(k, 92, 30)}
          scarfAngle={10 + wave(k, 50, 4)}
        />
      );
    }
  }

  // ---- camera: on Adam at work (3.1); across the trees on "every tree" (@104); onto the one tree on "except one"
  // (@144) and a slow, calm hold through 3.3; back to Adam and Pip for 3.4. Zoom <= 1.35.
  const k = [0, B2, B2 + 90, B2 + 140, B2 + 200, B3 + 120, B4 - 10, B4 + 20, END];
  const zoom = keys(f, k, [1.3, 1.26, 1.1, 1.14, 1.3, 1.34, 1.3, 1.3, 1.32]);
  const cx = keys(f, k, [640, 660, 1500, 1350, KNOW_TREE[0] - 10, KNOW_TREE[0] - 30, KNOW_TREE[0] - 40, 720, 730]);
  const cy = keys(f, k, [640, 640, 520, 520, 540, 540, 540, 690, 700]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);
  // the tree's centre on screen for the focus
  const tx = 960 + (KNOW_TREE[0] - cam.x) * cam.zoom;
  const ty = 540 + (KNOW_TREE[1] - 230 - cam.y) * cam.zoom;

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <Garden
          f={f + 900}
          front={
            <>
              <Person
                who="adam"
                x={ADAM.x}
                y={ADAM.y}
                scale={ADAM.s}
                view="3q"
                expr={expr}
                headTilt={look}
                armR={armR}
                blink={blinkAt(f, 110, 10)}
              />
              {flyT > 0 ? (
                <Piece
                  name="people-props/butterfly"
                  x={bx + (flyT >= 1 ? wave(f, 90, 14) : 0)}
                  y={by + wave(f, 36, 10) - lin(f, 90, 160) * 300}
                  rotate={10 + wave(f, 50, 6)}
                  scale={0.8}
                  scaleX={0.55 + 0.45 * Math.abs(Math.cos(f / 3))}
                />
              ) : null}
              <Hedge x={ADAM.x} y={ADAM.y} s={ADAM.s} f={f} />
              {pip}
            </>
          }
        />
      </Camera>
      <FocusDim cx={tx} cy={ty} rx={520} ry={520} k={focus} />
      <Vignette />
    </AbsoluteFill>
  );
};

