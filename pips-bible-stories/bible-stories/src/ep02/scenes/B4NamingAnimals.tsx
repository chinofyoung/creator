import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { ArmPose, PersonExpr } from "../../kit/ShouldersUpPerson";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, lerp, lin, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { Elephant, Giraffe, Lamb, Lion, Rabbit } from "../../ep01/scenes/B7Day6Animals";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { clampCam, Dusk, Garden, Hedge, LAND_BOUNDS, Person, Vignette } from "./common";

// Beat 4, naming the animals (4.1-4.5, Gen 2:18-20).
// 4.1 "It is not good for the man to be alone.": Adam alone among the bushes, calm, looking around; a slow push in.
// 4.2 "God brought the animals and the birds to the man, to see what he would call them": the Ep01 animals come in
//     from the right one by one and sit in a row before him (lion, lamb, rabbit); on the far hill the giraffe and the
//     elephant. Adam points to each in turn (a raised hand) and each gives a little hop as it is named.
// 4.3 Pip pops up from behind the bush beside Adam, wing up like a hand in class: "Ooh! Ooh! What would he call me?"
// 4.4 "Birds too, Pip!" birds swoop in round Pip (he giggles); "livestock ... birds of the sky ... every animal".
// 4.5 "But none of them was just right to be his helper.": the animals settle; Adam calm and a little wistful; Pip
//     looks up at him. The light starts to soften toward evening (beat 5).

const B = (id: string) => segById(id).startFrame - segById("4.1").startFrame;
const END = beatSpan("4").duration;
const B2 = B("4.2");
const B3 = B("4.3");
const B4 = B("4.4");
const B5 = B("4.5");

const ADAM = { x: 520, y: 820, s: 1.05 };
const PIP_AT: [number, number] = [860, 880];
const POINT: ArmPose = { shoulder: -70, elbow: -60, hand: "open" };

// the animals (on the green between the right-hand streams): arrive frame, seat x, ground y, scale, named frame
const LION = { at: B2 + 34, x: 1440, y: 1035, s: 0.8, named: B2 + 100 };
const LAMB = { at: B2 + 60, x: 1660, y: 1010, s: 0.85, named: B2 + 128 };
const RABBIT = { at: B2 + 84, x: 1850, y: 1060, s: 0.8, named: B4 + 112 };

const walkIn = (f: number, at: number, x: number) => lerp(x + 900, x, ramp(f, at, at + 50, (t) => 1 - Math.pow(1 - t, 2)));
const hop = (f: number, at: number) => -Math.max(0, Math.sin(Math.PI * ramp(f, at, at + 14, (t) => t))) * 26;
const step = (f: number, at: number) => (f >= at && f < at + 50 ? -Math.abs(Math.sin(((f - at) / 50) * Math.PI * 4)) * 14 : 0);

export const B4NamingAnimals: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  // Adam points to each animal as it is named (a raised hand near the face, toward the right)
  const pointK = Math.max(
    ramp(f, LION.named - 12, LION.named) * (1 - ramp(f, LION.named + 20, LION.named + 32)),
    ramp(f, LAMB.named - 12, LAMB.named) * (1 - ramp(f, LAMB.named + 20, LAMB.named + 32)),
    ramp(f, RABBIT.named - 12, RABBIT.named) * (1 - ramp(f, RABBIT.named + 20, RABBIT.named + 32)),
  );
  const armR: ArmPose | null = pointK > 0.02 ? { shoulder: POINT.shoulder * pointK, elbow: POINT.elbow * pointK, hand: "open" } : null;
  let expr: PersonExpr = "calm";
  if (f >= B2 + 30) expr = "wonder";
  if (f >= B2 + 90) expr = "smile";
  if (f >= B3 + 20 && f < B4) expr = "wonder"; // looks at Pip
  if (f >= B5 + 10) expr = "calm";
  const look =
    f < B2 ? wave(f, 120, 5) : f < B5 + 10 ? -5 + wave(f, 90, 3) : keys(f, [B5 + 10, B5 + 40], [-5, 8]); // bows a little in 4.5

  // the far animals on the hill (4.2 "animals" @36) and the birds (4.2 "birds" @62, 4.4 "Birds too" @0)
  const farS = sp(f, B2 + 40, 9, 150, 0.6);
  const birdIn = (d: number) => lin(f, B4 - 6 + d, B4 + 110 + d);

  // ---- Pip pops up from behind the bush (4.3), hand-up bounce; giggles at "Birds too, Pip!" (4.4)
  const pop = sp(f, B3 - 8, 10, 140, 0.7);
  const bounce = f >= B3 && f < B3 + 40 ? -Math.abs(Math.sin(((f - B3) / 20) * Math.PI)) * 18 : 0;
  let pipExpr: React.ComponentProps<typeof Pip>["expr"] = "amazed";
  if (f >= B3 + 22) pipExpr = "curious";
  if (f >= B4) pipExpr = "giggling";
  if (f >= B4 + 60) pipExpr = "happy";
  if (f >= B5) pipExpr = "neutral";
  const pip =
    f >= B3 - 8 ? (
      <Pip
        x={PIP_AT[0]}
        y={PIP_AT[1] + (1 - pop) * 200 + bounce + wave(f, 60, 2)}
        scale={0.72}
        view="3q"
        flipX
        expr={pipExpr}
        mouth={mouth}
        headTilt={pipExpr === "curious" ? 12 : pipExpr === "neutral" ? -8 : undefined}
        wingL={f < B3 + 50 ? 150 + wave(f, 8, 10) : 14 + wave(f, 50, 3)}
        wingR={f >= B4 && f < B4 + 50 ? flap(f, 8, 20, 90) : 14 + wave(f, 50, 3, 1)}
        blink={blinkAt(f, 90, 20)}
        scarfAngle={10 + wave(f, 40, 4)}
      />
    ) : null;

  const dusk = ramp(f, B5 + 40, END) * 0.35;

  // ---- camera: in on Adam alone (4.1); wide as the animals come (4.2); Adam and Pip (4.3); wide for the birds and
  // every animal (4.4); slowly back in on Adam (4.5). Zoom <= 1.35.
  const k = [0, B2 - 10, B2 + 40, B3 - 10, B3 + 10, B4 + 10, B4 + 60, B5, END];
  const zoom = keys(f, k, [1.16, 1.3, 1.06, 1.08, 1.3, 1.28, 1.06, 1.06, 1.24]);
  const cx = keys(f, k, [640, 620, 1000, 1000, 700, 700, 1000, 980, 680]);
  const cy = keys(f, k, [600, 640, 580, 580, 680, 680, 580, 580, 640]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <Garden
          f={f + 1600}
          knowledgeExtra={null}
          front={
            <>
              {/* far animals on the hill, left of the middle trees' trunks */}
              {farS > 0.01 ? (
                <>
                  <Giraffe x={1060} y={770} s={0.55 * farS} f={f} />
                  <Elephant x={1530} y={790} s={0.6 * farS} f={f} />
                </>
              ) : null}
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
              {pip}
              <Hedge x={ADAM.x} y={ADAM.y} s={ADAM.s} f={f} />
              {f >= LION.at ? (
                <Lion x={walkIn(f, LION.at, LION.x)} y={LION.y + step(f, LION.at) + hop(f, LION.named)} s={LION.s} f={f} />
              ) : null}
              {f >= LAMB.at ? (
                <Lamb x={walkIn(f, LAMB.at, LAMB.x)} y={LAMB.y + step(f, LAMB.at) + hop(f, LAMB.named)} s={LAMB.s} f={f} />
              ) : null}
              {f >= RABBIT.at ? (
                <Rabbit x={walkIn(f, RABBIT.at, RABBIT.x)} y={RABBIT.y + step(f, RABBIT.at) * 2 + hop(f, RABBIT.named)} s={RABBIT.s} f={f} />
              ) : null}
            </>
          }
        />
        {/* birds: two with the animals (4.2), a flock for "Birds too, Pip!" (4.4) */}
        {f >= B2 + 56 ? (
          <WorldPiece name={`birds/teal-${Math.floor(f / 5) % 2 ? "a" : "b"}`} x={lerp(2100, 1250, ramp(f, B2 + 56, B2 + 120))} y={300 + wave(f, 50, 10)} rotate={-6} scale={0.8} flipX />
        ) : null}
        {[0, 10, 22, 34].map((d, i) => {
          const t = birdIn(d);
          if (t <= 0 || t >= 1) return null;
          const kind = ["coral", "gold", "teal", "dove"][i];
          return (
            <WorldPiece
              key={i}
              name={`birds/${kind}-${Math.floor((f + i * 2) / 5) % 2 ? "a" : "b"}`}
              x={lerp(2100 + i * 60, -200, t)}
              y={420 + i * 70 + wave(f, 44 + i * 6, 14, i) - Math.sin(Math.PI * t) * 120}
              rotate={-6}
              scale={0.75 - i * 0.06}
              flipX
            />
          );
        })}
      </Camera>
      <Dusk e={dusk} />
      <Vignette />
    </AbsoluteFill>
  );
};
