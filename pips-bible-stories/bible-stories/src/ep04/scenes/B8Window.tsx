import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { CastArm, CastExpr, Person } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, clamp01, keys, ramp, wave } from "../../episode/anim";
import { clampCam, Vignette } from "../../episode/stage";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { NightLayer, NightSky } from "./common";
import { ArkAt, ArkRig, armLerp, Flyer, handPt, LiveSea, pathAt, pathLeft, RIG, rigPt } from "./lateKit";

// Beat 8, the window and the dove (8.1-8.6), Gen 8:6-9. The ark resting on its mountain top, the water still wide
// around it (a few far tops showing); clear day. Pip on the deck at the bow, beak shut (narrator lines) until 8.6.
// 8.1 "Noah opened the window of the ship which he had made.": the camera eases in; the shutters open on "window".
// 8.2 "First he sent out a raven. It went back and forth, back and forth.": a round, smiling black-violet raven flies
//      out of the window on "sent out" and loops right-left-right-left on "back / forth / back / forth", then away.
//      It never lands. Pip's head follows it.
// 8.3 "Then Noah sent out a dove, to see if the water had gone down.": the white dove hops onto the sill on "dove" and
//      flies off over the water at the line's end (the wing-flutter cue).
// 8.4 "But the dove found no place to rest her foot, and she came back.": she circles over open water (no tops near
//      her), hovers, then flies back to the window on "came back".
// 8.5 "He put out his hand, and took her, and brought her to him into the ship.": the window close-up (Ep04KeyWindow):
//      Noah's hand goes out on "put out his hand"; she lands on his palm on "took her"; his arm draws her in on
//      "brought her to him into the ship". Tender.
// 8.6 Pip on the sill: "Aww. Noah took care of her." (a happy self-hug); the dove snuggles on Noah's hand (coo cue).

const S0 = segById("8.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("8").duration;

export const ARK8: ArkAt = [940, 640, 0.55];
export const SEA8_DOWN = 60;

/** The resting-ark page (beats 8 and 9): sky, far range, the sea low around the mountain tops, the ark on its peak. */
export const RestingArk: React.FC<{
  f: number;
  ark: ArkAt;
  down: number;
  window: "open" | "closed";
  children?: React.ReactNode;
  behind?: React.ReactNode;
  sky?: React.ReactNode;
  front?: React.ReactNode;
  /** 0..1 night (plain deep-blue sky, the world dimmed; no stars, no moon) */
  night?: number;
}> = ({ f, ark, down, window, children, behind, sky, front, night = 0 }) => (
  <>
    {sky ?? <WorldPiece name="sky/day" />}
    <NightSky k={night} />
    <NightLayer k={night}>
    <WorldPiece name="weather/cloud-a" x={300 + wave(f, 400, 30)} y={220} scale={0.66} opacity={1 - night} />
    <WorldPiece name="weather/cloud-d" x={1620 + wave(f, 460, 30, 1)} y={170} scale={0.58} opacity={1 - night} />
    <LiveSea
      f={f}
      down={down}
      calm={0.8}
      behind={
        <>
          <WorldPiece name="ararat/peaks-far" />
          {behind}
        </>
      }
      between={
        <>
          <WorldPiece name="ararat/peak-b" x={230} y={960} scale={0.9} />
          <WorldPiece name="ararat/peak-c" x={1730} y={985} scale={1} />
          <WorldPiece name="ararat/peak-ark" x={ark[0]} y={ark[1]} scale={ark[2] * 1.05} />
          <ArkRig x={ark[0]} y={ark[1]} scale={ark[2]} window={window}>
            {children}
          </ArkRig>
          {front}
        </>
      }
    />
    </NightLayer>
  </>
);

// ---- the window close-up (8.5, 8.6, 9.4): Ep04KeyWindow's staging
export const NOAH_CU: [number, number, number] = [1040, 900, 1.4];
export const ARM_REST: CastArm = { shoulder: 18, elbow: -14, hand: "rest" };
export const ARM_OUT: CastArm = { shoulder: 80, elbow: 10, hand: "open" };
export const ARM_IN: CastArm = { shoulder: 40, elbow: -70, hand: "open" };
export const PIP_SILL: [number, number] = [1300, 710];
/** The dove sits ~40 fpx x her scale above the palm. */
export const DOVE_CU_S = 0.9;
export const doveOnHand = (arm: CastArm): [number, number] => {
  const [hx, hy] = handPt(NOAH_CU[0], NOAH_CU[1], NOAH_CU[2], "3q", arm);
  return [hx + 6, hy - 60];
};

export const WindowCloseup: React.FC<{
  f: number;
  arm: CastArm;
  noahExpr: CastExpr;
  noahTilt: number;
  /** the dove: null = not shown; inside = drawn behind the wall (only seen in the opening) */
  dove: null | { x: number; y: number; perch: boolean; leaf?: boolean; flipX?: boolean; inside: boolean; rotate?: number };
  pip?: React.ReactNode;
  golden?: number;
}> = ({ f, arm, noahExpr, noahTilt, dove, pip, golden = 0 }) => {
  const d = dove ? <Flyer kind="dove" x={dove.x} y={dove.y} f={f} s={DOVE_CU_S} perch={dove.perch} leaf={dove.leaf} flipX={dove.flipX} rotate={dove.rotate ?? 0} rate={4} /> : null;
  return (
    <>
      <WorldPiece name="afloat/closeup-room" />
      <WorldPiece name="interior/lamp-bloom" x={980} y={360} scale={0.5} opacity={0.55 + wave(f, 90, 0.05)} />
      <Person
        who="noah"
        x={NOAH_CU[0]}
        y={NOAH_CU[1] + wave(f, 90, 1.5)}
        scale={NOAH_CU[2]}
        view="3q"
        expr={noahExpr}
        headTilt={noahTilt}
        armL={arm}
        blink={blinkAt(f, 104, 21)}
      />
      {dove && dove.inside ? d : null}
      <WorldPiece name="afloat/closeup-wall" />
      {golden > 0.001 ? (
        <AbsoluteFill style={{ background: "rgb(255,190,110)", opacity: 0.12 * golden, mixBlendMode: "multiply", pointerEvents: "none" }} />
      ) : null}
      {dove && !dove.inside ? d : null}
      {pip}
    </>
  );
};

export const B8Window: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b2 = B("8.2");
  const b3 = B("8.3");
  const b4 = B("8.4");
  const b5 = B("8.5");
  const b6 = B("8.6");

  // ---------------------------------------------------------------- 8.5-8.6: the window close-up
  if (f >= b5) {
    // "put out his hand" (@629-641): the arm goes out; "took her" (@671-681) she lands; "brought her to him into the
    // ship" (@709-757) the arm draws in
    const outT = ramp(f, b5 + 8, b5 + 30);
    const inT = ramp(f, b5 + 92, b5 + 138);
    const arm = inT > 0 ? armLerp(ARM_OUT, ARM_IN, inT, "open") : armLerp(ARM_REST, ARM_OUT, outT, outT > 0.3 ? "open" : "rest");
    const land = b5 + 58;
    const onHand = doveOnHand(arm);
    let dove: React.ComponentProps<typeof WindowCloseup>["dove"];
    if (f < land) {
      // flying in from the sky at the top left (outside, in front of the wall)
      const t = ramp(f, b5 - 4, land, (x) => 1 - Math.pow(1 - x, 2));
      const p = pathAt(t, [
        [0, -160, 210],
        [0.6, 520, 360],
        [1, onHand[0], onHand[1]],
      ]);
      dove = { x: p[0], y: p[1] + wave(f, 24, 6) * (1 - t), perch: false, inside: false, rotate: 8 * (1 - t) };
    } else {
      const hopY = f < land + 12 ? -Math.sin(((f - land) / 12) * Math.PI) * 10 : 0;
      dove = { x: onHand[0], y: onHand[1] + hopY, perch: true, inside: f >= land + 2, rotate: f >= b6 ? wave(f, 50, 3) : 0 };
    }
    const nExpr: CastExpr = f < b5 + 50 ? "calm" : "tender";
    const nTilt = f < b5 + 50 ? -4 : keys(f, [b5 + 50, b5 + 70], [-4, 8]) + wave(f, 80, 2);

    // Pip on the sill: watching (beak shut), then "Aww. Noah took care of her." with a happy self-hug
    let pExpr: React.ComponentProps<typeof Pip>["expr"] = "curious";
    let wingL = 12 + wave(f, 50, 3);
    let wingR = 12 + wave(f, 50, 3, 1);
    let tilt = 8 + wave(f, 70, 3);
    if (f >= land) pExpr = "happy";
    if (f >= b6) {
      const hug = ramp(f, b6, b6 + 12);
      wingL = 12 + (-34 - 12) * hug;
      wingR = 12 + (-34 - 12) * hug;
      tilt = -10 + wave(f, 40, 5);
    }
    const zoom = keys(f, [b5, b6 - 10, b6 + 20, END], [1.0, 1.05, 1.12, 1.14]);
    const cam = clampCam(zoom, keys(f, [b5, b6 - 10, b6 + 20], [960, 960, 1060]), keys(f, [b5, b6 - 10, b6 + 20], [520, 520, 540]));
    return (
      <AbsoluteFill style={{ background: "#7A4E33" }}>
        <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
          <WindowCloseup
            f={f}
            arm={arm}
            noahExpr={nExpr}
            noahTilt={nTilt}
            dove={dove}
            pip={
              <Pip
                x={PIP_SILL[0]}
                y={PIP_SILL[1] + wave(f, 70, 1.5)}
                scale={0.55}
                view="3q"
                flipX
                expr={pExpr}
                mouth={mouth}
                headTilt={tilt}
                wingL={wingL}
                wingR={wingR}
                blink={blinkAt(f, 90, 5)}
                scarfAngle={8 + wave(f, 40, 5)}
              />
            }
          />
        </Camera>
        <Vignette />
      </AbsoluteFill>
    );
  }

  // ---------------------------------------------------------------- 8.1-8.4: the ark on its mountain
  const win = rigPt(ARK8, RIG.window);
  const sill: [number, number] = [win[0] + 4, win[1] + 18];
  const windowOpen = f >= 22; // "window" @37: the shutters are open as the word lands

  // the raven: out on "sent out" (@141), loops on back (@196) / forth (@218) / back (@242) / forth (@266), then away
  const RAVEN: [number, number, number][] = [
    [b2 + 26, sill[0], sill[1] - 10],
    [b2 + 72, 1560, 270],
    [b2 + 104, 620, 230],
    [b2 + 132, 1500, 210],
    [b2 + 160, 560, 250],
    [b2 + 200, 1300, 170],
    [b2 + 250, 2200, 90],
  ];
  const ravenOn = f >= b2 + 24 && f < b2 + 252;
  const raven = pathAt(f, RAVEN);

  // the dove: on the sill on "dove" (@348), off at the flutter (@440); circles over open water; back on "came back"
  const DOVE: [number, number, number][] = [
    [b3 + 132, sill[0], sill[1]],
    [b3 + 170, 1560, 300],
    [b4 + 30, 1820, 520],
    [b4 + 58, 1460, 640],
    [b4 + 80, 1260, 600],
    [b4 + 100, 1500, 520],
    [b4 + 136, sill[0], sill[1]],
  ];
  const doveOn = f >= b3 + 40;
  const dovePerched = f < b3 + 132 || f >= b4 + 136;
  const dp = dovePerched ? (f < b3 + 132 ? sill : sill) : pathAt(f, DOVE);
  const doveIn = ramp(f, b3 + 40, b3 + 48);

  // Pip on the bow: watching the window, then the birds (beak shut: narrator lines only here)
  const watch = ravenOn ? raven : doveOn && !dovePerched ? dp : win;
  const pipAt = rigPt(ARK8, RIG.bow);
  const lookRight = watch[0] > pipAt[0];
  const tilt = Math.max(-18, Math.min(18, ((watch[1] - (pipAt[1] - 60)) / 600) * 30)) + wave(f, 60, 2);
  let pExpr: React.ComponentProps<typeof Pip>["expr"] = f >= b2 + 26 ? "amazed" : "curious";
  if (f >= b3 + 40) pExpr = "happy";
  if (f >= b4 && f < b4 + 100) pExpr = "curious";
  if (f >= b4 + 100) pExpr = "happy";

  const zoom = keys(f, [0, 14, b2 - 6, b2 + 30, b3 + 20, b3 + 50, b3 + 128, b3 + 160, b4 + 90, b5], [1.0, 1.0, 1.18, 1.0, 1.0, 1.15, 1.15, 1.0, 1.0, 1.08]);
  const inK = clamp01((zoom - 1) / 0.18);
  const cam = clampCam(zoom, 960 + (win[0] - 120 - 960) * inK, 540 + (win[1] + 40 - 540) * inK);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <RestingArk f={f} ark={ARK8} down={SEA8_DOWN} window={windowOpen ? "open" : "closed"}>
          <Pip
            x={RIG.bow[0]}
            y={RIG.bow[1] + wave(f, 70, 1.5)}
            scale={0.7}
            view="3q"
            flipX={!lookRight}
            expr={pExpr}
            mouth={mouth}
            headTilt={lookRight ? -tilt : tilt}
            wingL={12 + wave(f, 50, 3)}
            wingR={12 + wave(f, 50, 3, 1)}
            blink={blinkAt(f, 92, 11)}
            scarfAngle={10 + wave(f, 40, 5)}
          />
        </RestingArk>
        {ravenOn ? (
          <Flyer kind="raven" x={raven[0]} y={raven[1] + wave(f, 30, 6)} f={f} s={0.5 * ramp(f, b2 + 24, b2 + 36)} flipX={pathLeft(f, RAVEN)} rate={5} rotate={wave(f, 40, 5)} />
        ) : null}
        {doveOn ? (
          <Flyer
            kind="dove"
            x={dp[0]}
            y={dp[1] + (dovePerched ? 0 : wave(f, 28, 7))}
            f={f}
            s={0.42}
            perch={dovePerched}
            flipX={dovePerched ? f >= b4 + 136 : pathLeft(f, DOVE)}
            rate={f >= b4 + 50 && f < b4 + 100 ? 7 : 4}
            opacity={doveIn}
            rotate={dovePerched ? 0 : wave(f, 40, 5)}
          />
        ) : null}
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
