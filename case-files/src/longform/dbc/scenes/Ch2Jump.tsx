import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { AftStairs, Boeing727 } from "../../figures/aircraft";
import { Blur, D0, FigSvg, FH, FW, Silhouette, Skeleton, useIds } from "../../figures/common";
import { ATTENDANT_POSES, CabinAisle, CooperSilhouette } from "../../figures/people";
import { ForestNight } from "../../figures/places";
import { Stamp, TypedTag } from "../../kit/evidence";
import { BeatProps, wordAt, wordEnd } from "../timeline";
import { Handset } from "../parts/places2";
import { Dissolve } from "../parts/shots";
import { camAt, driftAt, lerpF, PrintStage, ramp } from "../parts/stage";

/**
 * Chapter 2, the jump: 2.7 the jet climbs into black cloud with its gear hanging, then the last flight
 * attendant walks forward up the aisle to the cockpit curtain; 2.8 the cabin darkens down to one shape
 * in the back row; 2.9 the interphone handset, the call light, LAST CONTACT; 2.10 the jolt at about
 * 8:13, timed to "jolt" (the thump): the print shudders, the tail kicks and the stair bounces; 2.11 the
 * empty aft stair over the forest, JUMPED (believed) stamped after the word; 2.12 a slow descent through
 * the cloud to the forest canopy, the hedge "BY MOST ACCOUNTS" up for its whole line.
 */

/** 2.7 "At about twenty to eight, the jet took off again. Minutes later, Cooper sent the last flight attendant to the cockpit, and told her to stay there." */
export const B27Takeoff: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const took = wordAt("2.7", "took");
  const minutes = wordAt("2.7", "Minutes");
  const stay = wordAt("2.7", "stay");
  const id = useIds("dbc27");
  const climb = lerpF(f, [0, minutes + 10], [0, 1], Easing.inOut(Easing.sin));
  const camA = camAt(
    [
      [0, { x: 960, y: 600, scale: 1.04 }],
      [minutes + 10, { x: 1040, y: 480, scale: 1.16 }],
    ],
    f,
  );
  const a = (
    <PrintStage cam={camA} vignette={1.25} overlay={<TypedTag text="ABOUT 7:40 PM" x={420} y={150} size={44} rot={-2} dot enterFrame={4} typeFrames={10} />}>
      <Boeing727 view="side" lights rain gear drift={driftAt(f, 0.5)} x={lerpF(f, [0, minutes + 10], [420, 700])} y={lerpF(f, [0, minutes + 10], [400, 250])} scale={1.05} tilt={-8 * ramp(f, took - 20, 30)} />
      <FigSvg>
        <rect width={FW} height={FH} fill={D0} opacity={0.25 * climb} />
      </FigSvg>
    </PrintStage>
  );
  // she walks up the aisle, away from us, to the curtain at the far end
  const walk = lerpF(f, [minutes + 4, stay], [0, 1], Easing.inOut(Easing.sin));
  const step = Math.sin(walk * Math.PI * 9);
  const base = ATTENDANT_POSES.standing;
  const sk: Skeleton = { ...base, legFar: [[-10, -90], [-11 - 10 * step, -6 * Math.max(0, step)]], legNear: [[10, -90], [11 + 10 * step, 6 * Math.min(0, step)]] };
  const ax = 560 + 10 * Math.sin(walk * Math.PI * 4.5);
  const ay = 590 - walk * 260;
  const as = 1.0 - walk * 0.58;
  const gone = ramp(f, stay - 6, 18);
  const camB = camAt(
    [
      [minutes - 6, { x: 960, y: 600, scale: 1.12 }],
      [263, { x: 980, y: 470, scale: 1.3 }],
    ],
    f,
  );
  const b = (
    <PrintStage cam={camB}>
      <FigSvg>
        <defs>
          <Blur id={id("b")} sd={10} />
        </defs>
        <CabinAisle id={id} drift={driftAt(f, 0.2)} />
        <g opacity={1 - gone}>
          <ellipse cx={ax} cy={ay + 4} rx={110 * as} ry={10 * as} fill={D0} opacity={0.6} filter={`url(#${id("b")})`} />
          <g transform={`translate(${ax},${ay + Math.abs(step) * -4}) scale(${as})`}>
            <Silhouette s={sk} dress={{ kind: "skirt", hat: "cap" }} />
          </g>
        </g>
      </FigSvg>
    </PrintStage>
  );
  return <Dissolve f={f} at={minutes - 6} len={12} a={a} b={b} />;
};

/** 2.8 "She was the last of the crew to see him." */
export const B28LastSeen: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const id = useIds("dbc28");
  const dark = ramp(f, 6, 60, Easing.inOut(Easing.sin));
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.0 }],
      [81, { x: 990, y: 560, scale: 1.14 }],
    ],
    f,
  );
  return (
    <PrintStage cam={cam} vignette={1 + 0.4 * dark}>
      <CooperSilhouette pose="seated" drift={driftAt(f, 0.3, 0.4)} />
      <FigSvg>
        <defs>
          <radialGradient id={id("spot")} cx={560 / FW} cy={380 / FH} r="0.42">
            <stop offset="0" stopColor={D0} stopOpacity={0} />
            <stop offset="0.55" stopColor={D0} stopOpacity={0.55} />
            <stop offset="1" stopColor={D0} stopOpacity={0.95} />
          </radialGradient>
        </defs>
        <rect width={FW} height={FH} fill={`url(#${id("spot")})`} opacity={dark} />
      </FigSvg>
    </PrintStage>
  );
};

/** 2.9 "A little after eight, the crew called back to the cabin. Cooper answered. It is the last time he is known to have spoken." */
export const B29Intercom: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const called = wordAt("2.9", "called");
  const answered = wordAt("2.9", "answered.");
  const last = wordAt("2.9", "last");
  const blink = f >= called - 2 && f < answered + 4 ? (Math.floor((f - called + 2) / 7) % 2 === 0 ? 1 : 0.25) : f >= answered + 4 ? 0.3 : 0;
  const cam = camAt(
    [
      [0, { x: 900, y: 520, scale: 1.08 }],
      [answered, { x: 960, y: 500, scale: 1.2 }],
      [229, { x: 1000, y: 480, scale: 1.3 }],
    ],
    f,
  );
  return (
    <PrintStage
      cam={cam}
      overlay={
        <>
          <TypedTag text="A LITTLE AFTER 8 PM" x={460} y={150} size={42} rot={-2} dot enterFrame={2} typeFrames={12} />
          <TypedTag text="LAST CONTACT" x={1460} y={900} size={52} rot={1.5} dot enterFrame={last - 2} typeFrames={10} />
        </>
      }
    >
      <Handset drift={driftAt(f, 0.4)} call={blink} lift={ramp(f, answered - 6, 20)} />
    </PrintStage>
  );
};

/** 2.10 "Then, at about 8:13, the crew felt a sudden jolt. The tail lurched, and the cabin pressure shifted." */
export const B210Jolt: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const jolt = wordAt("2.10", "jolt."); // the thump sfx sits here
  const tail = wordAt("2.10", "tail");
  const k = f >= jolt ? Math.exp(-(f - jolt) / 14) : 0;
  const shakeX = k * 16 * Math.sin((f - jolt) * 2.3);
  const shakeY = k * 12 * Math.cos((f - jolt) * 3.1);
  // the tail kicks up, then a slower lurch as it settles
  const tilt = (f >= jolt ? 4 * Math.exp(-(f - jolt) / 10) * Math.cos((f - jolt) / 3) : 0) + 1.6 * ramp(f, tail - 4, 20) * (1 - ramp(f, tail + 40, 40));
  // the hanging stair springs up as the weight leaves it, then falls back
  const stairs = f >= jolt ? 1 - 0.45 * Math.exp(-(f - jolt) / 8) * Math.abs(Math.cos((f - jolt) / 4)) : 1;
  const cam = camAt(
    [
      [0, { x: 900, y: 560, scale: 1.05 }],
      [jolt, { x: 860, y: 560, scale: 1.18 }],
      [236, { x: 820, y: 580, scale: 1.26 }],
    ],
    f,
  );
  return (
    <PrintStage cam={{ ...cam, x: cam.x + shakeX, y: cam.y + shakeY }} overlay={<TypedTag text="ABOUT 8:13 PM" x={1480} y={150} size={50} rot={2} dot enterFrame={18} typeFrames={8} />}>
      <Boeing727 view="side" lights rain stairs={stairs} drift={driftAt(f, 0.5)} x={620} y={300} tilt={tilt} />
      {k > 0.05 ? (
        <FigSvg>
          <rect width={FW} height={FH} fill="#e8e6e0" opacity={0.18 * k} />
        </FigSvg>
      ) : null}
    </PrintStage>
  );
};

/** 2.11 "Investigators believe that was the moment he jumped." */
export const B211Jumped: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const land = wordEnd("2.11", "jumped.") + 2;
  const cam = camAt(
    [
      [0, { x: 820, y: 480, scale: 1.1 }],
      [land, { x: 760, y: 560, scale: 1.24 }],
      [133, { x: 750, y: 580, scale: 1.28 }],
    ],
    f,
  );
  return (
    <PrintStage cam={cam} overlay={<Stamp text="JUMPED" sub="BELIEVED" x={1340} y={780} rot={-8} size={130} landFrame={land} />}>
      <AftStairs open={1} wind={0.9} drift={driftAt(f, 0.6)} x={1010} y={140} scale={2.7} />
    </PrintStage>
  );
};

/** 2.12 "Below him: cloud, freezing air, by most accounts rain, and miles of dark forest north of Portland." */
export const B212Below: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const by = wordAt("2.12", "by");
  const forest = wordAt("2.12", "forest");
  const cam = camAt(
    [
      [0, { x: 960, y: 430, scale: 1.06 }],
      [257, { x: 960, y: 640, scale: 1.16 }],
    ],
    f,
    Easing.inOut(Easing.sin),
  );
  return (
    <PrintStage
      cam={cam}
      overlay={
        <>
          <TypedTag text="RAIN · BY MOST ACCOUNTS" x={560} y={150} size={42} rot={-1.5} dot enterFrame={by} typeFrames={16} />
          <TypedTag text="NORTH OF PORTLAND" x={1420} y={920} size={42} rot={1.5} dot enterFrame={forest + 2} typeFrames={12} />
        </>
      }
    >
      <ForestNight descend={lerpF(f, [0, 257], [0, 1], Easing.inOut(Easing.sin))} parallax={lerpF(f, [0, 257], [0, 0.6])} drift={driftAt(f, 0.5)} />
    </PrintStage>
  );
};
