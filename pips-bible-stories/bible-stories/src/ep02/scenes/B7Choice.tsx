import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { PersonExpr } from "../../kit/ShouldersUpPerson";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, lerp, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { clampCam, GardenSky, Hedge, LAND_BOUNDS, Person, Serpent, SERPENT_NECK, Tree, Vignette } from "./common";
import { CoolTint, DriftLeaves, FigCover, handAt, LIFT_FRONT, liftPose, PaperTurn, turnFlip } from "./late";

// Beat 7, the choice (7.1-7.4, Gen 3:6-7). Quiet, never dramatic.
// 7.1 "The woman saw that the fruit was good for food": Eve, under the tree of knowledge (the serpent still on its
//     branch), looks up at a fruit hanging there. "So she took some of its fruit": her hand lifts beside her face and
//     the fruit comes down into it. "and ate": only the hand holding the fruit near her face (no bite, no close-up);
//     the hand goes down and the light cools a little.
// 7.2 "Then she gave some to her husband with her": she turns to Adam and hands him a fruit; he holds it near his
//     face, "and he ate it, too": his hand goes down; the light cools a little more.
// 7.3 Pip (flutters in at the right during 7.2's last words), worried: "Uh-oh..."
// 7.4 "Their eyes were opened, and they felt ashamed": both ashamed, eyes down. "They sewed fig leaves together":
//     a few fig leaves float down and the sewn fig-leaf coverings appear on both, then the bushes settle a little
//     lower so they show by "and made coverings for themselves". Modesty: the Hedge in front of each cut line until the coverings are
//     fully there; then the coverings themselves cover the cut line and the lowered bushes hide their lower edge.

const B = (id: string) => segById(id).startFrame - segById("7.1").startFrame;
const END = beatSpan("7").duration;
const B2 = B("7.2");
const B3 = B("7.3");
const B4 = B("7.4");

const KNOW: [number, number] = [560, 800];
const KS = 0.95;
const EVE = { x: 1170, y: 905, s: 1 };
const ADAM = { x: 1590, y: 912, s: 1 };
const PIP_AT: [number, number] = [1800, 480];
/** the fruit Eve takes, hanging under the branch (tree frame -> stage) */
const HANG: [number, number] = [KNOW[0] + 395 * KS, KNOW[1] - 128 * KS];

export const B7Choice: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  // ---- the cool: a little on "ate" (7.1 @230), a little more on 7.2 "ate it, too" (@94), held through 7.4
  const cool = 0.45 * ramp(f, 228, 270) + 0.3 * ramp(f, B2 + 92, B2 + 130);

  // ---- Eve: looks up at the fruit (7.1 "saw" @19), wonder; lifts her hand (@163 "So she took"), the fruit comes
  // down into it (@179-200), holds it near her face; on "ate" (@230) the hand goes down
  const eveLift = ramp(f, 160, 186) * (1 - ramp(f, 236, 262));
  // 7.2: she turns to Adam (@0-12) and lifts a fruit to him on "gave some" (@17-40)
  const eveTurnT = ramp(f, B2 - 2, B2 + 12, (t) => t);
  const eveFlip = turnFlip(true, eveTurnT);
  const eveGive = ramp(f, B2 + 14, B2 + 34) * (1 - ramp(f, B2 + 60, B2 + 84));
  let eveExpr: PersonExpr = "calm";
  if (f >= 14) eveExpr = "wonder";
  if (f >= 240) eveExpr = "calm";
  if (f >= B4 + 70) eveExpr = "ashamed";
  const eveTilt = f < B2 ? keys(f, [0, 20, 160, 190], [0, 9, 9, 3]) : f < B4 + 60 ? 2 + wave(f, 120, 2) : undefined;

  // ---- Adam: there with her (calm), reaches for the fruit (7.2 @30-50), holds it, hand down after "ate it, too"
  const adamLift = ramp(f, B2 + 30, B2 + 52) * (1 - ramp(f, B2 + 98, B2 + 122));
  let adamExpr: PersonExpr = "calm";
  if (f >= B4 + 70) adamExpr = "ashamed";
  const adamTilt = f < B4 + 60 ? wave(f, 130, 2, 1) : undefined;

  // hands and fruit (stage px)
  const eveFlipNow = eveTurnT > 0 ? eveFlip : true;
  const evePose = liftPose(f < B2 ? eveLift : eveGive, LIFT_FRONT);
  const adamPose = liftPose(adamLift, LIFT_FRONT);
  const eveHand = handAt("3q", "R", evePose ?? LIFT_FRONT, EVE.x, EVE.y, EVE.s, eveFlipNow);
  const adamHand = handAt("3q", "R", adamPose ?? LIFT_FRONT, ADAM.x, ADAM.y, ADAM.s, true);

  // fruit 1 (7.1): hangs under the branch, drops into her hand on "took" (@179-200), follows the hand down after "ate"
  let fruit1: [number, number, number] | null = null; // x, y, opacity
  if (f < B2) {
    const take = ramp(f, 178, 200);
    if (take <= 0) fruit1 = [HANG[0] + wave(f, 80, 2), HANG[1] + wave(f, 60, 1.5), 1];
    else {
      const [hx, hy] = evePose ? handAt("3q", "R", evePose, EVE.x, EVE.y, EVE.s, true) : eveHand;
      const p = qbez(take, HANG, [lerp(HANG[0], hx, 0.5), HANG[1] - 40], [hx, hy]);
      fruit1 = [p[0], p[1], 1];
    }
  }
  // fruit 2 (7.2): rises in Eve's hand toward Adam, passes to his hand (@36-54), then follows his hand down
  let fruit2: [number, number] | null = null;
  if (f >= B2 + 14 && f < B2 + 130) {
    const pass = ramp(f, B2 + 36, B2 + 54);
    const eh = evePose ? handAt("3q", "R", evePose, EVE.x, EVE.y, EVE.s, false) : null;
    const ah = adamPose ? handAt("3q", "R", adamPose, ADAM.x, ADAM.y, ADAM.s, true) : adamHand;
    if (pass <= 0 && eh) fruit2 = eh;
    else if (pass < 1 && eh) fruit2 = qbez(pass, eh, [(eh[0] + ah[0]) / 2, Math.min(eh[1], ah[1]) - 30], ah);
    else fruit2 = ah;
  }

  // ---- 7.4 the coverings: fig leaves float down ("fig" @137), the coverings appear ("coverings" @194-216),
  // then the bushes settle lower (@222-260) so the coverings show
  const leavesT = ramp(f, B4 + 96, B4 + 200, (t) => t);
  const cover = ramp(f, B4 + 128, B4 + 150);
  // once the coverings are on (they hang below the cut and cover it), the band sinks so they read
  const sink = ramp(f, B4 + 152, B4 + 192);

  // ---- Pip: flutters in at the right near the end of 7.2, worried; "Uh-oh..." (7.3), stays, quiet, through 7.4
  let pip: React.ReactNode = null;
  if (f >= B3 - 30) {
    const t = ramp(f, B3 - 30, B3 - 2, (x) => 1 - Math.pow(1 - x, 2));
    const out = ramp(f, B4 + 30, B4 + 70, (x) => x * x);
    const [px0, py0] = qbez(t, [2150, 260], [1950, 330], PIP_AT);
    const [px, py] = out > 0 ? qbez(out, PIP_AT, [1950, 420], [2200, 240]) : [px0, py0];
    const hover = t >= 1 && out <= 0;
    pip = (
      <Pip
        x={px}
        y={py + (hover ? wave(f, 50, 5) : 0)}
        scale={0.72}
        view={hover ? "3q" : "side"}
        flipX={out <= 0}
        expr="worried"
        mouth={mouth}
        headTilt={hover ? 6 + wave(f, 90, 2) : undefined}
        wingL={hover ? (f >= B3 && f < B3 + 50 ? -10 + wave(f, 40, 4) : flap(f, 18, 40, 110)) : flap(f, 7, 40, 140)}
        wingR={hover ? (f >= B3 && f < B3 + 50 ? -10 + wave(f, 40, 4, 1) : flap(f, 18, 50, 110, 0.5)) : flap(f, 7, 50, 140, 0.5)}
        feet="tuck"
        blink={hover && blinkAt(f, 90, 30)}
        scarfAngle={20 + wave(f, 10, 10)}
      />
    );
  }

  // ---- the serpent rests on the branch through the beat, a slow sly tilt
  const sx = SERPENT_NECK[0];
  const sy = SERPENT_NECK[1];
  const sO = 1;

  // ---- camera: the tree, the serpent and Eve (7.1), in on Eve and the fruit ("took"), right to the two of them
  // (7.2), a touch right for Pip (7.3), the quiet two-shot (7.4). Zoom <= 1.35.
  const k = [0, 150, 205, B2 + 10, B2 + 70, B3 - 10, B3 + 40, B4 + 40, END];
  const zoom = keys(f, k, [1.12, 1.22, 1.32, 1.24, 1.24, 1.2, 1.2, 1.28, 1.32]);
  const cx = keys(f, k, [920, 1000, 1010, 1200, 1300, 1300, 1300, 1350, 1350]);
  const cy = keys(f, k, [600, 640, 660, 650, 650, 620, 620, 690, 700]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  const eveNode = (
    <Person
      who="eve"
      x={EVE.x}
      y={EVE.y}
      scale={EVE.s}
      view="3q"
      flipX={eveFlipNow}
      expr={eveExpr}
      headTilt={eveTilt}
      blink={blinkAt(f, 124, 60)}
      armR={evePose}
      figLeaves={cover >= 1}
    />
  );

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <GardenSky f={f + 5300} />
        <WorldPiece name="garden/ground" />
        <Tree kind="fruit-tree-c" x={1880} y={740} scale={0.55} f={f} phase={3} />
        <Tree kind="tree-life" x={180} y={760} scale={0.6} f={f} phase={1} />
        <Tree kind="fruit-tree-b" x={1640} y={720} scale={0.48} f={f} phase={4} />
        <Tree kind="tree-knowledge" x={KNOW[0]} y={KNOW[1]} scale={KS} f={f} branch phase={2}>
          {sO > 0 ? <Serpent x={sx} y={sy} f={f} tilt={keys(f, [0, 40, 180, 240], [-4, 4, 4, -6])} opacity={sO} /> : null}
        </Tree>
        <PaperTurn x={EVE.x} t={eveTurnT}>
          {eveNode}
        </PaperTurn>
        {fruit1 ? <WorldPiece name="garden/knowledge-fruit" x={fruit1[0]} y={fruit1[1]} scale={1.05} rotate={wave(f, 90, 4)} opacity={fruit1[2]} /> : null}
        <Person
          who="adam"
          x={ADAM.x}
          y={ADAM.y}
          scale={ADAM.s}
          view="3q"
          flipX
          expr={adamExpr}
          headTilt={adamTilt}
          blink={blinkAt(f, 110, 10)}
          armR={adamPose}
          figLeaves={cover >= 1}
        />
        {fruit2 ? <WorldPiece name="garden/knowledge-fruit" x={fruit2[0]} y={fruit2[1]} scale={1.05} rotate={wave(f, 90, 4)} /> : null}
        {cover > 0 && cover < 1 ? (
          <>
            <FigCover x={EVE.x} y={EVE.y} s={EVE.s} flipX={eveFlipNow} opacity={cover} grow={0.94 + 0.06 * sp(f, B4 + 128, 12, 140)} />
            <FigCover x={ADAM.x} y={ADAM.y} s={ADAM.s} flipX opacity={cover} grow={0.94 + 0.06 * sp(f, B4 + 132, 12, 140)} />
          </>
        ) : null}
        <DriftLeaves
          f={f}
          t={leavesT}
          name="garden/fig-leaf"
          list={[
            [1380, 380, -10, 500, 0.44, 0],
            [830, 420, 10, 480, 0.42, 0.7],
            [1900, 420, -10, 460, 0.44, 1.3],
          ]}
        />
        <Hedge x={EVE.x} y={EVE.y} s={EVE.s} f={f} lift={-130 * sink} />
        <Hedge x={ADAM.x} y={ADAM.y} s={ADAM.s} f={f} flip phase={2} lift={-130 * sink} />
        {pip}
      </Camera>
      <CoolTint k={cool} />
      <Vignette />
    </AbsoluteFill>
  );
};
