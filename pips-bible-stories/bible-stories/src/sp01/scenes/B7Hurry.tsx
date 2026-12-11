import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import type { CastArm, CastExpr } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { blinkAt, flap, keys, lerp, qbez, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import {
  Angel,
  clampCam,
  GloryLight,
  HillsBack,
  HillsideField,
  Host,
  Lamb,
  LAND_BOUNDS,
  Manger,
  NightSky,
  ShelterBack,
  ShelterFront,
  Vignette,
} from "./common";
import { ANGEL, ANGEL_S, HUB_X, PIP_ROCK } from "./fieldCast";
import { FadeIn, Folk, walkT } from "./lateKit";

// Beat 7, "Let's go to Bethlehem" (7.1-7.4), Luke 2:15-16. Continues beat 6's field staging (fieldCast.tsx) and
// beat 3's shelter staging (common ShelterBack / Manger), so nothing jumps at the beat change.
// 7.1 "When the angels went away into the sky, the shepherds said to one another, 'Let's go to Bethlehem, now...'":
//      the camera pulls back from Pip on his rock as the host, the angel and the glory light rise and fade into the
//      stars; the shepherds lower their arms, turn to one another (talking), the young one points up at Bethlehem's
//      lights on the far hill, and they set off to the left (the boy's lamb trots after him).
// 7.2 Pip: "Hurry, hurry! Wait for me! Let's go too!": he flutters up off his rock after them.
// 7.3 "They came with haste, and found Mary and Joseph, and the baby lying in the feeding trough...": the shelter
//      where the animals were fed; the shepherds come in from the right, Mary and Joseph smile at them, and they
//      kneel by the manger on "the baby". Pip flutters in through the doorway to his straw spot by the cow (beat 3's).
// 7.4 Pip, a wing to his beak: "Shh... there he is. The baby in the manger!" The camera eases in on the manger.
// No halos: the lamp's glow sits on the lamp (upper left), the baby is a real baby, Pip stays far from any light.

const S0 = segById("7.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("7").duration;

/** Beat 3's shelter staging (B3NoRoom): manger 960/930, Mary kneels at 700, Joseph stands at 1240; Pip by the cow. */
export const SHELTER = {
  mary: [700, 960] as [number, number],
  joseph: [1240, 950] as [number, number],
  pip: [1795, 905] as [number, number],
};
export const PEOPLE_S = 0.8;

// Task 8: was shoulder -128 / elbow -18, which tucked the hand behind his head covering (no point was visible). Positive
// shoulder raises the near arm clear of the head: a plain "up there, let's go!" point into the sky.
const ARM_POINT_UP: CastArm = { shoulder: 125, elbow: 12, hand: "point" };
const ARM_TALK = (f: number): CastArm => ({ shoulder: -45 + wave(f, 30, 8), elbow: -50, hand: "open" });
const CROOK_ARM: CastArm = { shoulder: -30, elbow: -60, hand: "grip" };

export const B7Hurry: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b3 = B("7.3");
  return f < b3 ? <Hill f={f} mouth={mouth} /> : <Stable f={f - b3} mouth={mouth} />;
};

// ------------------------------------------------------------------ 7.1-7.2 the field
const Hill: React.FC<{ f: number; mouth: number }> = ({ f, mouth }) => {
  const b2 = B("7.2");
  // "the angels went away into the sky" (@24-60): host, angel and glory light rise and fade
  const gone = ramp(f, 4, 96);
  const praise = 1 - ramp(f, 40, 90); // beat 6's raised hands come down
  const talk = f >= 100; // "said to one another" (@102)
  const point = f >= 150 && f < 250; // "Let's go to Bethlehem" (@146-196)
  const turnAt = 236;
  const goBoy = walkT(f, 250, 300);
  const goElder = walkT(f, 262, 310);
  const goYoung = walkT(f, 280, 320);
  const exprOf = (base: CastExpr): CastExpr => (f < 60 ? "happy" : f < 100 ? "awe" : talk ? (point ? "happy" : "talk") : base);

  // Pip: on his rock (beat 6's spot), then (7.2) he flutters up and off after them
  const flyT = ramp(f, b2 + 4, END, (x) => x);
  const [px, py] = flyT <= 0 ? PIP_ROCK : qbez(flyT, PIP_ROCK, [560, 520], [-260, 600]);
  const flying = flyT > 0;
  const pWingL = flying ? flap(f, 8, 20, 125) : 30 + wave(f, 50, 3);
  const pWingR = flying ? flap(f, 8, 20, 125, 0.6) : 30 + wave(f, 50, 3, 1);

  // camera: beat 6 ends at zoom 1.4 on Pip (500, 690); pull back as the angels go, then drift left after the walkers
  const zoom = keys(f, [0, 110, b2, END], [1.4, 1.0, 1.04, 1.06]);
  const cx = keys(f, [0, 110, 230, b2, END], [500, 960, 880, 700, 560]);
  const cy = keys(f, [0, 110, END], [690, 540, 580]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#1B2346" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <NightSky f={f} />
        <HillsBack />
        <GloryLight f={f} k={1 - gone} hubX={HUB_X} />
        <Host f={f} k={1 - gone} dy={-260 * gone} />
        <Angel x={ANGEL[0]} y={ANGEL[1] - 320 * gone} s={ANGEL_S} f={f} k={1 - ramp(f, 4, 80)} />
        <HillsideField f={f} fire={0.5 + 0.5 * gone} />
        {/* the boy's lamb trots after him */}
        <Lamb x={lerp(300, -330, walkT(f, 256, 290))} y={1018} s={0.5} f={f} flipX={f < turnAt} />
        <Folk
          who="shepherd-boy"
          f={f}
          x={lerp(430, -240, goBoy)}
          y={1012}
          scale={0.58}
          view="3q"
          flipX={f >= turnAt - 8}
          expr={exprOf("happy")}
          armL={praise > 0.02 ? { shoulder: 70 + 80 * praise, elbow: 10, hand: "point" } : undefined}
          headTilt={f < 100 ? -10 : undefined}
          walk={goBoy > 0 && goBoy < 1 ? 1 : 0}
          phase={3}
        />
        <Folk
          who="shepherd-elder"
          f={f}
          x={lerp(610, -320, goElder)}
          y={965}
          scale={0.72}
          view="3q"
          flipX={f >= turnAt}
          expr={exprOf("calm")}
          armL={CROOK_ARM}
          armR={praise > 0.02 ? { shoulder: 140 * praise, elbow: 20, hand: "open" } : undefined}
          crook="crook"
          headTilt={f < 100 ? -8 : undefined}
          walk={goElder > 0 && goElder < 1 ? 1 : 0}
          phase={0}
        />
        {/* the young one turns from the angel to the others (left) and points up at Bethlehem's lights */}
        <Folk
          who="shepherd-young"
          f={f}
          x={lerp(1010, -300, goYoung)}
          y={990}
          scale={0.72}
          view="3q"
          flipX={f >= 96}
          expr={exprOf("calm")}
          armL={
            praise > 0.02
              ? { shoulder: 30 + 120 * praise, elbow: 10, hand: "open" }
              : point
                ? ARM_POINT_UP
                : talk && f < turnAt
                  ? ARM_TALK(f)
                  : undefined
          }
          armR={praise > 0.02 ? { shoulder: -30 - 120 * praise, elbow: -10, hand: "open" } : undefined}
          headTilt={f < 100 ? -8 : point ? -6 : undefined}
          walk={goYoung > 0 && goYoung < 1 ? 1 : 0}
          phase={1.5}
        />
        <Pip
          x={px}
          y={py + (flying ? wave(f, 24, 8) : wave(f, 70, 1.5))}
          scale={flying ? 0.46 : 0.42}
          view="3q"
          flipX={flying}
          expr={f >= b2 ? "happy" : f < 100 ? "amazed" : "curious"}
          mouth={mouth}
          headTilt={wave(f, 50, 4)}
          wingL={pWingL}
          wingR={pWingR}
          feet={flying ? "tuck" : "stand"}
          blink={blinkAt(f, 90, 11)}
          scarfAngle={flying ? 30 + wave(f, 20, 6) : 8 + wave(f, 45, 4)}
        />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 7.3-7.4 the shelter
const Stable: React.FC<{ f: number; mouth: number }> = ({ f, mouth }) => {
  const b4 = B("7.4") - B("7.3");
  const end = END - B("7.3");
  // the shepherds come in from the right "with haste" (@0-48) and kneel on "the baby" (@108-130)
  const inYoung = walkT(f, 2, 100);
  const inBoy = walkT(f, 10, 100);
  const inElder = walkT(f, 18, 105);
  const kneelBoy = f >= 118;
  const kneelElder = f >= 128;
  const found = f >= 64; // "found Mary and Joseph" (@55-103)
  const quiet = f >= 186; // "just as the angel had said" and Pip's "Shh": everyone gentle
  const SH = 2160;

  // Pip flutters in through the starry doorway (@40-104) to beat 3's straw spot by the cow
  const pin = ramp(f, 40, 104, (x) => 1 - Math.pow(1 - x, 2));
  const [px, py] = pin >= 1 ? SHELTER.pip : qbez(pin, [1980, 420], [1700, 540], SHELTER.pip);
  const flying = pin > 0 && pin < 1;
  const shh = f >= b4 - 4 && f < b4 + 30; // "Shh..." a wing to his beak
  const pWingL = flying ? flap(f, 8, 20, 125) : shh ? 112 : 18 + wave(f, 50, 3);
  const pWingR = flying ? flap(f, 8, 20, 125, 0.6) : 18 + wave(f, 50, 3, 1);

  const zoom = keys(f, [0, 120, b4, end], [1.0, 1.03, 1.06, 1.14]);
  const cx = keys(f, [0, 120, b4, end], [980, 1000, 1060, 1040]);
  const cy = keys(f, [0, end], [560, 620]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#1B2346" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <ShelterBack f={f} />
        <Manger f={f} />
        <Folk who="mary" f={f} x={SHELTER.mary[0]} y={SHELTER.mary[1]} scale={PEOPLE_S} view="3q" pose="kneel" expr={found && !quiet ? "happy" : "tender"} phase={4} />
        <Folk who="joseph" f={f} x={SHELTER.joseph[0]} y={SHELTER.joseph[1]} scale={PEOPLE_S} view="3q" flipX expr={found && !quiet ? "happy" : "calm"} phase={2} />
        {/* the shepherds, back to front: the young one stands behind, the boy and the elder kneel in front */}
        <Folk
          who="shepherd-young"
          f={f}
          x={lerp(SH + 60, 1520, inYoung)}
          y={955}
          scale={0.72}
          view="3q"
          flipX
          expr={quiet ? "tender" : f >= 120 ? "awe" : "happy"}
          walk={inYoung < 1 ? 1 : 0}
          phase={1}
        />
        <Folk
          who="shepherd-boy"
          f={f}
          x={lerp(SH, 1400, inBoy)}
          y={1012}
          scale={0.58}
          view="3q"
          flipX
          pose={kneelBoy ? "kneel" : "stand"}
          expr={kneelBoy ? (quiet ? "tender" : "awe") : "happy"}
          walk={inBoy < 1 ? 1 : 0}
          phase={3}
        />
        <Folk
          who="shepherd-elder"
          f={f}
          x={lerp(SH + 140, 1610, inElder)}
          y={1005}
          scale={0.72}
          view="3q"
          flipX
          pose={kneelElder ? "kneel" : "stand"}
          expr={kneelElder ? (quiet ? "tender" : "awe") : "calm"}
          armL={kneelElder ? undefined : CROOK_ARM}
          crook={kneelElder ? undefined : "crook"}
          walk={inElder < 1 ? 1 : 0}
          phase={0}
        />
        <ShelterFront />
        <Pip
          x={px}
          y={py + (flying ? wave(f, 24, 8) : wave(f, 70, 1.5))}
          scale={0.5}
          view="3q"
          flipX
          expr={f >= b4 + 60 ? "happy" : f >= b4 ? "amazed" : "curious"}
          mouth={mouth}
          headTilt={shh ? 8 : wave(f, 60, 4)}
          wingL={pWingL}
          wingR={pWingR}
          feet={flying ? "tuck" : "stand"}
          blink={blinkAt(f, 88, 7)}
          scarfAngle={flying ? 30 + wave(f, 20, 6) : 8 + wave(f, 45, 4)}
        />
      </Camera>
      <FadeIn t={f} />
      <Vignette />
    </AbsoluteFill>
  );
};
