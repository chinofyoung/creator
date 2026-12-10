import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Piece } from "../../kit/Piece";
import { ArmPose, PersonExpr, ShouldersUpPerson } from "../../kit/ShouldersUpPerson";
import { WorldPiece } from "../../kit/WorldPiece";
import { Frame } from "../../kit/transform";
import { blinkAt, keys, lerp, lin, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, segById } from "../timeline";
import { Lamb, Lion, Rabbit } from "./B7Day6Animals";
import { Bloom, clampCam, DayCard, EveningMorning, eveningMorning, LAND_BOUNDS, Vignette } from "./common";

// Beat 8, Day 6 people (8.1-8.6): the approved Adam and Eve key shot (Task 6, docs/screenshots/ep01-adam-eve-design.png)
// rebuilt in the episode's world pieces. The people are drawn ONLY through <ShouldersUpPerson> (clipped at the
// collarbone inside the component; no clipProbe), with the approved foreground foliage (people-props bushes and
// big leaves, the modesty layer the user approved) always in front of the cut line. Camera zoom stays <= 1.45.
//
// 8.1 "Let's make man in our image": warm light gathers in the middle of the garden (God is only light).
// 8.2 "So God made people, a man and a woman": Adam rises into the light on "man", Eve on "woman".
// 8.3 "God blessed them": a light sweep; push in on the two, wonder; a bird comes to Adam's hand, a butterfly
//     to Eve's. 8.4 plants and fruit to eat (pan to the fruit tree), green plants for the animals and birds
//     (pan back to the lamb; a bird flies across). 8.5 "it was very good": wide, the two smile at each other,
//     a light sweep, and the shot HOLDS. 8.6 evening and morning, the Day 6 card.

const B = (id: string) => segById(id).startFrame - segById("8.1").startFrame;
const END = beatSpan("8").duration;

// the key shot's staging (AdamEveSheet KEY), stage px
const ADAM = { x: 760, y: 730 };
const EVE = { x: 1170, y: 736 };
const ADAM_ARM: ArmPose = { shoulder: 55, elbow: 125, hand: "reach" };
const EVE_ARM: ArmPose = { shoulder: 60, elbow: 125, hand: "open" };
const BIRD_AT: [number, number, number] = [520, 548, -8];
const BUTTERFLY_AT: [number, number, number] = [1392, 560, 12];
const SUN: [number, number] = [960, 300];
const TREE: [number, number] = [1770, 826];

const lift = (t: number, k: number, a: ArmPose): ArmPose => ({ shoulder: a.shoulder * t, elbow: a.elbow * t, hand: k > 0.5 ? a.hand : "open" });

/** The approved foreground foliage (AdamEveSheet), with a gentle sway. It sits in front of the collarbone cut. */
const Foliage: React.FC<{ f: number }> = ({ f }) => {
  const sw = (i: number) => wave(f, 140 + i * 13, 0.8, i);
  return (
    <>
      <Piece name="people-props/bush-a" x={690} y={1108} scale={1.75} rotate={sw(0)} />
      <Piece name="people-props/bush-a" x={1290} y={1112} scale={1.75} flipX rotate={sw(1)} />
      <Piece name="people-props/bush-b" x={990} y={1084} scale={1.7} flipX rotate={sw(2)} />
      <Piece name="people-props/leaf-big" x={120} y={1130} rotate={34 + 2 * sw(3)} scale={1.7} />
      <Piece name="people-props/bush-b" x={300} y={1150} scale={1.45} rotate={sw(4)} />
      <Piece name="people-props/bush-b" x={1660} y={1150} scale={1.45} flipX rotate={sw(5)} />
      <Piece name="people-props/bush-b" x={1000} y={1200} scale={1.5} rotate={sw(6)} />
      <Piece name="people-props/leaf-big" x={1830} y={1140} rotate={-32 + 2 * sw(7)} scale={1.7} />
      <Piece name="people-props/leaf-big" x={1900} y={1110} rotate={-62 + 2 * sw(8)} scale={1.3} />
    </>
  );
};

// meadow flowers behind the people / in front of the foliage: [x, y (flower head), scale, colour]
const MID_FLOWERS: [number, number, number, "white" | "pink"][] = [
  [250, 846, 1.1, "white"],
  [470, 830, 0.9, "pink"],
  [1480, 832, 0.9, "white"],
  [1700, 860, 1.0, "pink"],
  [130, 900, 0.9, "pink"],
];
const FRONT_FLOWERS: [number, number, number, "white" | "pink"][] = [
  [860, 1040, 1.3, "white"],
  [1150, 1060, 1.2, "pink"],
  [520, 1060, 1.2, "pink"],
];
const Flower: React.FC<{ d: [number, number, number, "white" | "pink"]; f: number; i: number }> = ({ d: [x, y, s, c], f, i }) => (
  <WorldPiece name={`plants/flower-${c}`} x={x} y={y + 30 * s} scale={s} rotate={wave(f, 90 + i * 9, 3, i)} />
);

export const B8Day6People: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const b82 = B("8.2");
  const b83 = B("8.3");
  const b84 = B("8.4");
  const b85 = B("8.5");
  const b86 = B("8.6");

  // ---- the light gathers (8.1) and blooms as the people are made (8.2 "people" @31), then settles
  const gather = keys(f, [Math.min(20, b82 + 29), b82 + 30, Math.min(b82 + 100, b83 + 19), b83 + 20, Math.max(END, b83 + 21)], [0, 1, 1, 0.35, 0.3]);

  // ---- Adam rises on "man" (8.2 @65), Eve on "woman" (@91): a short rise from behind the foliage, fading in
  const tA = b82 + 60;
  const tE = b82 + 86;
  const rise = (t: number) => ({ dy: (1 - sp(f, t, 14, 90)) * 70, o: ramp(f, t, t + 14) });
  const rA = rise(tA);
  const rE = rise(tE);

  // ---- expressions: wonder; Eve smiles once blessed; both smile at each other on "very good" (8.5 @156)
  const veryGood = b85 + 152;
  const adamExpr: PersonExpr = f >= veryGood ? "smile" : "wonder";
  const eveExpr: PersonExpr = f >= veryGood ? "smile" : f >= b83 + 70 ? "smile" : "wonder";
  // looking around in wonder (8.2-8.3), then still on the hold
  const look = f < veryGood ? wave(f, 110, 5) : keys(f, [veryGood, veryGood + 16], [0, 4]);
  const adamTilt = look;
  const eveTilt = f < veryGood ? -3 - 0.6 * look : -look;

  // ---- arms: raised for the bird and the butterfly once blessed (8.3); they stay up (as the key shot)
  const armA = ramp(f, b83 + 26, b83 + 50);
  const armE = ramp(f, b83 + 56, b83 + 80);

  // ---- the bird comes to Adam's hand (8.3), the butterfly to Eve's
  const birdT = ramp(f, b83 + 30, b83 + 62, (x) => 1 - Math.pow(1 - x, 2));
  const [bx, by] = qbez(birdT, [-120, 360], [260, 420], [BIRD_AT[0], BIRD_AT[1]]);
  const birdFlap = birdT < 1 || Math.floor(f / 5) % 6 === 0;
  const flyT = ramp(f, b83 + 48, b83 + 96, (x) => 1 - Math.pow(1 - x, 2));
  const [fx, fy] = qbez(flyT, [2050, 420], [1650, 380], [BUTTERFLY_AT[0], BUTTERFLY_AT[1]]);
  // a gold bird flies across for "animals and birds" (8.4 @148)
  const goldT = lin(f, b84 + 120, b84 + 260);

  // ---- the animals answer "green plants for all the animals" (8.4 @132)
  const lambHead = keys(f, [b84 + 128, b84 + 140, b84 + 160, b84 + 172], [0, -10, -10, 0]);
  const lionHead = keys(f, [b84 + 136, b84 + 148, b84 + 168, b84 + 180], [0, 8, 8, 0]);

  // ---- light sweeps: "God blessed them" (8.3 @12), "very good" (8.5 @156)
  const sweep1 = lin(f, b83 + 4, b83 + 90);
  const sweep2 = lin(f, veryGood - 4, veryGood + 90);

  // ---- evening and morning (8.6): the sun sets behind the hills
  const em = eveningMorning(f, b86 + 8, b86 + 52, b86 + 100);
  const sunY = SUN[1] + 420 * em.e;

  // guards: keep the in-segment keys before the next segment start if lines are re-timed shorter
  const k83a = Math.min(b83 + 70, b84 - 1);
  const k84c = Math.min(b84 + 150, b85 - 1);
  const k85b = Math.min(b85 + 120, END - 1);
  // ---- camera (zoom <= 1.45; the approved checks covered 1.0-1.6 on this staging)
  const zoom = keys(
    f,
    [0, b82, b82 + 120, b83 + 10, k83a, b84, b84 + 50, b84 + 110, k84c, b85 + 20, k85b, END],
    [1.0, 1.04, 1.06, 1.08, 1.45, 1.42, 1.15, 1.15, 1.15, 1.12, 1.0, 1.0],
  );
  const cx = keys(
    f,
    [0, b82, b82 + 120, b83 + 10, k83a, b84, b84 + 50, b84 + 110, k84c, b85 + 20, k85b, END],
    [960, 962, 964, 964, 962, 962, 1180, 1180, 780, 800, 960, 960],
  );
  const cy = keys(
    f,
    [0, b82, b83 + 10, k83a, b84, b84 + 50, k84c, b85 + 20, k85b, END],
    [540, 548, 556, 600, 600, 560, 560, 560, 540, 540],
  );
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  const blinkA = blinkAt(f, 110, 10);
  const blinkE = blinkAt(f, 124, 60);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <WorldPiece name="sky/dawn" />
        {em.e > 0.01 ? <WorldPiece name="sky/stars" opacity={0.5 * em.e} /> : null}
        {/* the sun (faceless) between them, as in the key shot; it sets in the evening */}
        <Bloom x={SUN[0]} y={sunY} r={520} opacity={0.75 * (1 - em.e)} inner="255,244,214" outer="255,214,150" />
        <WorldPiece name="sun/rays" x={SUN[0]} y={sunY} scale={0.9} rotate={wave(f, 260, 3)} />
        <WorldPiece name="sun/petals" x={SUN[0]} y={sunY} scale={0.9} rotate={f * 0.06} />
        <WorldPiece name="sun/disc" x={SUN[0]} y={sunY} scale={0.9} />
        <WorldPiece name="sky/cloud-a" x={-90 + wave(f, 1200, 26)} y={-90} />
        <WorldPiece name="sky/cloud-b" x={-20 + wave(f, 1400, 22, 1)} y={-55} />
        <WorldPiece name="land/mountains" />
        <WorldPiece name="land/hills-far" />
        <WorldPiece name="land/hills-mid" />
        <WorldPiece name="land/hills-near" />
        <WorldPiece name="plants/tree-trunk" x={TREE[0]} y={TREE[1]} scale={0.95} />
        <WorldPiece name="plants/tree-canopy" x={TREE[0]} y={TREE[1]} scale={0.95} rotate={wave(f, 170, 1.2)} />
        {MID_FLOWERS.map((d, i) => (
          <Flower key={i} d={d} f={f} i={i} />
        ))}
        {/* a gold bird high up (key shot), and one flying across for "birds" */}
        <WorldPiece name={`birds/gold-${Math.floor(f / 6) % 2 ? "a" : "b"}`} x={560 + wave(f, 260, 30)} y={300 + wave(f, 60, 8)} scale={0.9} rotate={-6} flipX />
        {goldT > 0 && goldT < 1 ? (
          <WorldPiece name={`birds/coral-${Math.floor(f / 5) % 2 ? "a" : "b"}`} x={lerp(-150, 2100, goldT)} y={250 + wave(f, 40, 12)} scale={1.0} rotate={-8} />
        ) : null}
        {/* the light where the people are made: only light, never a figure */}
        <Bloom x={965} y={600} r={620} squashY={0.8} opacity={0.8 * gather} inner="255,248,228" outer="255,220,160" />
        <Bloom x={965} y={590} r={300} squashY={0.9} opacity={0.9 * gather} inner="255,252,238" outer="255,232,186" />
        {/* the people, shoulders up, through the clipped component only */}
        {rA.o > 0 ? (
          <Frame opacity={rA.o}>
            <ShouldersUpPerson
              who="adam"
              x={ADAM.x}
              y={ADAM.y + rA.dy}
              view="3q"
              expr={adamExpr}
              headTilt={adamTilt}
              armL={armA > 0 ? lift(armA, armA, ADAM_ARM) : null}
              blink={blinkA}
            />
          </Frame>
        ) : null}
        {rE.o > 0 ? (
          <Frame opacity={rE.o}>
            <ShouldersUpPerson
              who="eve"
              x={EVE.x}
              y={EVE.y + rE.dy}
              view="3q"
              expr={eveExpr}
              flipX
              headTilt={eveTilt}
              armL={armE > 0 ? lift(armE, armE, EVE_ARM) : null}
              blink={blinkE}
            />
          </Frame>
        ) : null}
        {birdT > 0 ? (
          <WorldPiece
            name={`birds/teal-${birdFlap && Math.floor(f / 4) % 2 ? "b" : "a"}`}
            x={bx}
            y={by + (birdT >= 1 ? wave(f, 50, 4) : 0)}
            rotate={BIRD_AT[2]}
            scale={1.15}
          />
        ) : null}
        {flyT > 0 ? (
          <Piece
            name="people-props/butterfly"
            x={fx + (flyT >= 1 ? wave(f, 90, 14) : 0)}
            y={fy + wave(f, 36, 10)}
            rotate={BUTTERFLY_AT[2] + wave(f, 50, 6)}
            scale={0.95}
            scaleX={0.55 + 0.45 * Math.abs(Math.cos(f / 3))}
          />
        ) : null}
        {/* the foreground: foliage in front of the collarbone cut, then the animals and flowers in front of it */}
        <Foliage f={f} />
        <Lamb x={300} y={1040} s={0.95} flipX f={f} head={lambHead} shadow={false} />
        <Rabbit x={1440} y={1082} s={0.8} f={f} shadow={false} />
        <Lion x={1640} y={1046} s={0.72} f={f} head={lionHead} shadow={false} />
        {FRONT_FLOWERS.map((d, i) => (
          <Flower key={i} d={d} f={f} i={i + 5} />
        ))}
        <WorldPiece name="light/light-sweep" x={-800 + sweep1 * 3500} y={540} opacity={0.24 * Math.sin(Math.PI * sweep1)} />
        <WorldPiece name="light/light-sweep" x={-800 + sweep2 * 3500} y={540} opacity={0.22 * Math.sin(Math.PI * sweep2)} />
        {/* warm sunrise wash from the sun (as the key shot) */}
        <div
          style={{
            position: "absolute",
            left: -100,
            top: -100,
            width: 2120,
            height: 1300,
            background: "radial-gradient(circle at 1060px 400px, rgba(255,201,138,0.30) 0px, rgba(255,201,138,0) 1300px)",
            mixBlendMode: "soft-light",
          }}
        />
      </Camera>
      <EveningMorning {...em} />
      <Vignette />
      <DayCard n={6} f={f} windows={[[b86 + 79, END]]} />
    </AbsoluteFill>
  );
};
