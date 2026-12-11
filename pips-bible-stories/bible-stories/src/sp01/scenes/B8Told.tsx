import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import type { CastArm } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, lerp, popScale, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { PEOPLE_S, SHELTER } from "./B7Hurry";
import { clampCam, LAND_BOUNDS, Manger, NightSky, ShelterBack, ShelterFront, TownBack, TownStreet, Vignette } from "./common";
import { FadeIn, Folk, Glint, Heart } from "./lateKit";

// Beat 8, "They told everyone; Mary kept these things in her heart" (8.1-8.5), Luke 2:17-19.
// 8.1 "Then the shepherds told everyone what the angel had said about this child.": Bethlehem's street at night; the
//      three shepherds tell the townsfolk, turning from one group to the next, hands open.
// 8.2 "All who heard it wondered at what the shepherds told them.": lit windows open and townsfolk lean out,
//      amazed (bethlehem/window-folk) on "wondered".
// 8.3 "But Mary kept all these sayings, pondering them in her heart.": back in the quiet shelter, close on Mary by
//      the manger; a small paper heart rises beside her on "heart" (beside her, never round her head).
// 8.4 "She thought about them quietly, again and again.": Mary peaceful, the heart pulses on each "again".
// 8.5 Pip, on the straw near the manger, hugs himself: "Like keeping a treasure, safe inside."

const S0 = segById("8.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("8").duration;

const TALK = (f: number, ph = 0): CastArm => ({ shoulder: -55 + wave(f, 26, 12, ph), elbow: -45 + wave(f, 26, 10, ph + 1), hand: "open" });

export const B8Told: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b3 = B("8.3");
  return f < b3 ? <Street f={f} /> : <Ponder f={f - b3} mouth={mouth} />;
};

// ------------------------------------------------------------------ 8.1-8.2 the street
const WINDOWS: [number, number, number, number][] = [
  // x, y, scale, pop frame (8.2 "wondered" @43 = 152 + 43)
  [470, 690, 0.42, 192],
  [1640, 700, 0.42, 200],
  [1090, 520, 0.36, 210],
];

const Street: React.FC<{ f: number }> = ({ f }) => {
  const b2 = B("8.2");
  // the shepherds turn from group to group as they tell (they face left, then right, then left)
  const faceL = (ph: number) => Math.floor((f + ph) / 70) % 2 === 0;
  const zoom = keys(f, [0, b2, B("8.3")], [1.06, 1.04, 1.0]);
  const cx = keys(f, [0, b2, B("8.3")], [880, 960, 1000]);
  const cam = clampCam(zoom, cx, keys(f, [0, B("8.3")], [600, 560]), LAND_BOUNDS);
  return (
    <AbsoluteFill style={{ background: "#1B2346" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <NightSky f={f} />
        <TownBack />
        <TownStreet f={f} crowd={0} />
        {WINDOWS.map(([x, y, s, at], i) => {
          const k = f >= at ? popScale(f, at) : 0;
          return k > 0.01 ? (
            <React.Fragment key={i}>
              <Glint f={f} at={at} x={x} y={y - 40} r={120} />
              <WorldPiece name="bethlehem/window-folk" x={x} y={y} scale={s * k} rotate={wave(f, 90, 1.5, i)} />
            </React.Fragment>
          ) : null;
        })}
        {/* townsfolk listening (silhouettes drift a little) */}
        <WorldPiece name="bethlehem/crowd-a" x={250 + wave(f, 140, 8)} y={1020} scale={0.85} />
        <WorldPiece name="bethlehem/crowd-b" x={1560 + wave(f, 150, 8, 1)} y={1015} scale={0.85} flipX />
        <Folk
          who="shepherd-elder"
          f={f}
          x={640}
          y={1010}
          scale={0.66}
          view="3q"
          flipX={faceL(0)}
          expr={f >= b2 + 40 ? "happy" : "talk"}
          armL={TALK(f)}
          phase={0}
        />
        <Folk who="shepherd-boy" f={f} x={900} y={1030} scale={0.52} view="3q" flipX={faceL(35)} expr="happy" armL={TALK(f, 2)} phase={2} />
        <Folk
          who="shepherd-young"
          f={f}
          x={1240}
          y={1015}
          scale={0.66}
          view="3q"
          flipX={!faceL(15)}
          expr={f >= b2 + 40 ? "happy" : "talk"}
          armL={TALK(f, 1)}
          phase={1}
        />
      </Camera>
      <FadeIn t={f} />
      <Vignette />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 8.3-8.5 Mary ponders
const PIP_AT = SHELTER.pip;

const Ponder: React.FC<{ f: number; mouth: number }> = ({ f, mouth }) => {
  const b4 = B("8.4") - B("8.3");
  const b5 = B("8.5") - B("8.3");
  const end = END - B("8.3");
  const heartAt = 116; // "heart" (@120)
  const pulse = (at: number) => 0.12 * Math.sin(Math.PI * Math.min(1, Math.max(0, (f - at) / 16)));
  const hs = 0.42 * (1 + pulse(b4 + 79) + pulse(b4 + 101));

  // Pip: on the straw by the manger; a self-hug on "safe inside" (8.5 @53)
  const hug = ramp(f, b5 + 48, b5 + 62);
  const talking = f >= b5;
  const wingL = talking ? lerp(20 + wave(f, 40, 6), -30, hug) : 14 + wave(f, 50, 3);
  const wingR = talking ? lerp(20 + wave(f, 40, 6, 1), -30, hug) : 14 + wave(f, 50, 3, 1);

  const zoom = keys(f, [0, b5 - 10, b5 + 26, end], [1.3, 1.36, 1.2, 1.18]);
  const cx = keys(f, [0, b5 - 10, b5 + 26, end], [840, 820, 1250, 1260]);
  const cy = keys(f, [0, b5 - 10, b5 + 26, end], [760, 770, 740, 730]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);
  return (
    <AbsoluteFill style={{ background: "#1B2346" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <ShelterBack f={f} />
        <Manger f={f} />
        <Folk who="joseph" f={f} x={SHELTER.joseph[0]} y={SHELTER.joseph[1]} scale={PEOPLE_S} view="3q" flipX expr="calm" phase={2} />
        <Folk
          who="mary"
          f={f}
          x={SHELTER.mary[0]}
          y={SHELTER.mary[1]}
          scale={PEOPLE_S}
          view="3q"
          pose="kneel"
          expr="tender"
          headTilt={8 + wave(f, 110, 2)}
          phase={4}
        />
        <Heart f={f} at={heartAt} x={800} y={790} s={hs * 1.15} rise={ramp(f, heartAt + 10, b5, (x) => x) * 30} />
        <WorldPiece name="land/contact-shadow" x={PIP_AT[0]} y={PIP_AT[1] + 4} scale={0.5} opacity={0.45} />
        <Pip
          x={PIP_AT[0]}
          y={PIP_AT[1] + wave(f, 70, 1.5)}
          scale={0.5}
          view="3q"
          flipX
          expr={talking ? "happy" : "neutral"}
          mouth={mouth}
          headTilt={talking ? -6 + wave(f, 50, 3) : 6 + wave(f, 80, 2)}
          wingL={wingL}
          wingR={wingR}
          blink={blinkAt(f, 92, 40)}
          scarfAngle={8 + wave(f, 45, 4)}
        />
        <ShelterFront />
      </Camera>
      <FadeIn t={f} />
      <Vignette />
    </AbsoluteFill>
  );
};
