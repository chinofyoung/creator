import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { JET_STAIR_HINGE } from "../../../kit/scenes/cooper-shapes";
import { AftStairs, Boeing727 } from "../../figures/aircraft";
import { FigSvg, RainW } from "../../figures/common";
import { CooperFigure } from "../../figures/people";
import { EvidencePrint, TypedTag } from "../../kit/evidence";
import { BeatProps, wordAt, wordEnd } from "../timeline";
import { WindowRain } from "../parts/places";
import { camAt, DeskStage, driftAt, lerpF, PrintStage, ramp } from "../parts/stage";

/**
 * Cold open, the flight: C.1 a print of the 727 in the rain slides onto the lamp-lit desk and the camera
 * pushes in until it fills the frame; C.2 the low angle on the tail as the aft stair hangs open; C.3 a
 * faceless figure walks down the stair and steps off into the dark, leaving the stair empty.
 */

/** C.1's print at rest (world px). Its image area is centred on (960, 507). */
const P = { x: 360, y: 150, w: 1200, h: 760 };
const IMG_C = { x: 960, y: 507 };

/** C.1 "On the night before Thanksgiving, 1971, a jetliner flew slowly south through the dark, over southwest Washington." */
export const C1Jet: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const jet = wordAt("C.1", "jetliner");
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 0.92 }],
      [jet - 10, { x: 960, y: 535, scale: 1.02 }],
      [236, { x: IMG_C.x, y: IMG_C.y, scale: 1.76 }],
      [262, { x: IMG_C.x, y: IMG_C.y, scale: 1.8 }],
    ],
    f,
  );
  const rainOn = lerpF(f, [0, 12, 120, 210], [0, 1, 1, 0]);
  return (
    <DeskStage cam={cam} lamp={lerpF(f, [0, 20], [0.6, 1])} overlay={<WindowRain opacity={rainOn} />}>
      <EvidencePrint {...P} rot={0} enterFrame={0} dur={24} from="right" label="EXHIBIT A · FLIGHT 305" labelSize={34}>
        <Boeing727 view="side" lights rain drift={driftAt(f, 0.35)} x={lerpF(f, [0, 262], [470, 640])} y={lerpF(f, [0, 262], [290, 310])} />
      </EvidencePrint>
    </DeskStage>
  );
};

/** C.2 "Its rear stairs were hanging open, down into the wind and the rain." */
export const C2Tail: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const hang = wordAt("C.2", "hanging");
  const stairs = 0.12 + 0.88 * ramp(f, hang - 6, 34, Easing.inOut(Easing.quad));
  const cam = camAt(
    [
      [0, { x: 960, y: 520, scale: 1.0 }],
      [144, { x: 960, y: 640, scale: 1.14 }],
    ],
    f,
  );
  const bob = Math.sin(f / 14) * 4;
  return (
    <PrintStage cam={{ ...cam, y: cam.y + bob }}>
      <Boeing727 view="rear" stairs={stairs} drift={driftAt(f, 0.5)} tilt={Math.sin(f / 30) * 1.2} />
    </PrintStage>
  );
};

/** AftStairs framing for C.3 (viewBox units), recentred so the stair sits mid-frame. */
const AS = { x: 1010, y: 140, scale: 2.7 };
const VB = 1920 / 1100; // viewBox -> frame px (the 1100 x 620 box slices to fill 1920 x 1080)

/** C.3 "Somewhere back there, a man in a business suit walked down those stairs, with a parachute and two hundred thousand dollars. He was never seen again." */
export const C3Stairs: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const walk = wordAt("C.3", "walked");
  const down = wordEnd("C.3", "stairs");
  const never = wordAt("C.3", "never");
  const gone = wordAt("C.3", "He");
  // stair geometry (same maths as AftStairs, open = 1)
  const [hx, hy] = JET_STAIR_HINGE;
  const a = (34 * Math.PI) / 180;
  const k = 0.55;
  const top: [number, number] = [AS.x + AS.scale * hx, AS.y + AS.scale * hy];
  const foot: [number, number] = [AS.x + AS.scale * (hx - 118 * k * Math.cos(a)), AS.y + AS.scale * (hy + 118 * k * Math.sin(a))];
  const t = lerpF(f, [walk - 4, down + 6], [0.12, 1], Easing.inOut(Easing.sin));
  const sway = Math.sin(f / 9) * 1.5;
  const fx = top[0] + (foot[0] - top[0]) * t + 34 + sway;
  const fy = top[1] + (foot[1] - top[1]) * t - 12;
  // the step off: he drops away below the stair and is gone
  const drop = lerpF(f, [gone + 2, gone + 18], [0, 1], Easing.in(Easing.sin));
  const fs = (0.4 * AS.scale) / 2.9;
  const camMid = (p: [number, number]) => ({ x: p[0] * VB, y: p[1] * VB });
  const mid = camMid([(top[0] + foot[0]) / 2, (top[1] + foot[1]) / 2]);
  const cam = camAt(
    [
      [0, { x: mid.x + 120, y: mid.y - 40, scale: 1.05 }],
      [down, { x: mid.x - 40, y: mid.y + 30, scale: 1.22 }],
      [gone + 10, { x: mid.x - 60, y: mid.y + 50, scale: 1.26 }],
      [302, { x: mid.x + 60, y: mid.y + 10, scale: 1.08 }],
    ],
    f,
  );
  return (
    <PrintStage
      cam={cam}
      overlay={<TypedTag text="24 NOV 1971" x={1520} y={150} size={46} rot={-2} dot enterFrame={never} />}
    >
      <AftStairs open={1} wind={0.75} drift={driftAt(f, 0.45)} x={AS.x} y={AS.y} scale={AS.scale} />
      {drop < 1 ? (
        <FigSvg>
          <g opacity={1 - drop}>
            <CooperFigure pose={drop > 0.15 ? "jump" : "stairs"} x={fx - drop * 60} y={fy + drop * 360} scale={fs} />
          </g>
          <RainW seed={951} n={60} opacity={0.3} slant={1.3} drift={driftAt(f, 0.45)} len={1.3} />
        </FigSvg>
      ) : null}
    </PrintStage>
  );
};
