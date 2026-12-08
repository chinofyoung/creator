import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { JET_STAIR_HINGE } from "../../../kit/scenes/cooper-shapes";
import { slideIn } from "../../../kit/anim";
import { MarkerCircle } from "../../../kit/marks";
import { AftStairs } from "../../figures/aircraft";
import { NewspaperClip } from "../../figures/papers";
import { MarkerNote, Stamp, TypedTag } from "../../kit/evidence";
import { BeatProps, wordAt, wordEnd } from "../timeline";
import { OnDark, vbToScreen } from "../parts/shots";
import { camAt, DeskStage, driftAt, lerpF, PrintStage, ramp } from "../parts/stage";

/**
 * Chapter 3, the copycats and the fix: 3.8 a spread of period-style clippings (generic, marked
 * ILLUSTRATIVE), each stamped CAUGHT one after another as "None got away" lands; 3.9 the 727's tail,
 * the hinged paddle ringed in red, swinging down into the airflow so the aft stair cannot lower:
 * COOPER VANE.
 */

const CLIPS = [
  { cx: 400, cy: 560, rot: -4, head: "SKYJACKER DEMANDS RANSOM, PARACHUTES" },
  { cx: 790, cy: 520, rot: 2.5, head: "HIJACKER LEAPS FROM JETLINER" },
  { cx: 1180, cy: 580, rot: -2, head: "ANOTHER JET SEIZED FOR CASH" },
  { cx: 1560, cy: 530, rot: 3.5, head: "PARACHUTE HIJACK TRIED AGAIN" },
];

/** 3.8 "What did turn up was copycats. In 1972, more than a dozen hijackers tried the same trick on American planes. Several jumped. None got away." */
export const B38Copycats: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const copy = wordAt("3.8", "copycats.");
  const year = wordAt("3.8", "nineteen");
  // CAUGHT lands after "jumped.", "None", "got" and "away." (the two stamp sfx are retimed to the first two)
  const lands = [wordEnd("3.8", "jumped.") + 2, wordEnd("3.8", "None") + 2, wordEnd("3.8", "got") + 3, wordEnd("3.8", "away.") + 1];
  const cam = camAt(
    [
      [0, { x: 760, y: 560, scale: 1.2 }],
      [year, { x: 900, y: 550, scale: 1.08 }],
      [250, { x: 1060, y: 545, scale: 1.04 }],
      [341, { x: 980, y: 545, scale: 1.0 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam} overlay={<TypedTag text="1972" x={180} y={150} size={56} rot={-3} dot enterFrame={year - 2} typeFrames={6} />}>
      {CLIPS.map((c, i) => {
        const e = ramp(f, copy - 30 + i * 12, 18);
        if (e <= 0) return null;
        const s = slideIn(e, i % 2 ? "top" : "bottom", 300);
        return (
          <div key={i} style={{ position: "absolute", inset: 0, transformOrigin: `${c.cx}px ${c.cy}px`, transform: s.transform, opacity: s.opacity }}>
            <NewspaperClip x={c.cx} y={c.cy} headline={c.head} scale={0.54} rot={c.rot} w={620} headlineSize={64} />
          </div>
        );
      })}
      {CLIPS.map((c, i) => (
        <Stamp key={i} text="CAUGHT" x={c.cx} y={c.cy + 40} rot={-10 + i * 5} size={74} landFrame={lands[i]} />
      ))}
    </DeskStage>
  );
};

/** AftStairs framing for 3.9 (viewBox units): tail mid-left, the vane hinge near frame centre. */
const AS = { x: 1250, y: 330, scale: 2.9 };

/** 3.9 "So a small hinged paddle was fitted under the 727's tail. In flight, the airflow holds it in place, and the rear stairs can't be lowered. It is still called the Cooper vane." */
export const B39Vane: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const paddle = wordAt("3.9", "paddle");
  const flight = wordAt("3.9", "flight,");
  const rear = wordAt("3.9", "rear");
  const lowered = wordEnd("3.9", "lowered.");
  const cooper = wordAt("3.9", "Cooper");
  const vane = 0.12 + 0.88 * ramp(f, flight - 4, 40, Easing.out(Easing.back(1.3)));
  // the stair tries to lower and is held shut
  const open = lerpF(f, [rear - 6, rear + 10, rear + 18, lowered], [0, 0.16, 0.05, 0], Easing.inOut(Easing.sin));
  const vx = AS.x + AS.scale * (JET_STAIR_HINGE[0] - 100);
  const vy = AS.y + AS.scale * 6;
  const cam = camAt(
    [
      [0, { x: 760, y: 540, scale: 1.15 }],
      [paddle, { x: 720, y: 560, scale: 1.3 }],
      [flight + 30, { x: 760, y: 580, scale: 1.36 }],
      [353, { x: 800, y: 590, scale: 1.3 }],
    ],
    f,
  );
  // circle follows the paddle's middle as it swings down (same rotation AftStairs applies)
  const th = ((-80 + 80 * vane) * Math.PI) / 180;
  const [sx, sy] = vbToScreen(cam, [vx - 40 * Math.sin(th), vy + 40 * Math.cos(th)]);
  const c = cam;
  const zs = Math.max(c.scale, 1);
  return (
    <PrintStage
      cam={cam}
      overlay={
        <>
          <TypedTag text="DIAGRAM · NOT TO SCALE" x={1440} y={140} size={38} rot={1.5} dot enterFrame={paddle - 12} typeFrames={12} />
          <OnDark>
            <MarkerCircle x={sx} y={sy} rx={90 * zs} ry={110 * zs} rot={-4} progress={ramp(f, paddle + 4, 14)} strokeWidth={7} />
            <MarkerNote text="COOPER VANE" x={sx + 110} y={sy + 150} size={88} rot={-6} enterFrame={cooper} dur={16} />
          </OnDark>
        </>
      }
    >
      <AftStairs open={open} wind={0.5} vane={vane} forest={false} drift={driftAt(f, 0.5)} x={AS.x} y={AS.y} scale={AS.scale} />
    </PrintStage>
  );
};
