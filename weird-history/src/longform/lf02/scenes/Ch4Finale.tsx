import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Tag } from "../../kit/Tag";
import { HandPress, SunMasthead, SunPage } from "../../figures/NewsProps";
import { NYStreet1835 } from "../../figures/NYC1835";
import { rnd } from "../../figures/lfShared";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, Stage } from "../parts/stage";
import { NavyBoard } from "../parts/ch3Parts";

/** 4.11 the presses spin and the page multiplies across the frame; 4.12 the Moon rises over quiet rooftops (no creatures). */

/** 4.11 "The Great Moon Hoax was one of the first big media hoaxes. A story that spread faster than anyone could check it, because it was exciting, and because it sounded official." */
export const B411Spread: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const story = wordAt("4.11", "story");
  const exciting = wordAt("4.11", "exciting");
  const official = wordAt("4.11", "official");
  const cam = camAt(
    [
      [0, { x: 960, y: 520, scale: 1.25 }],
      [story, { x: 960, y: 540, scale: 1.05 }],
      [exciting, { x: 960, y: 540, scale: 0.72 }],
      [334, { x: 960, y: 540, scale: 0.66 }],
    ],
    f,
  );
  // pages fly out of the press to a loose grid that grows outward, faster and faster
  const N = 56;
  const slots = Array.from({ length: N }, (_, i) => {
    const a = i * 2.39996;
    const r = 380 + Math.sqrt(i) * 205;
    return { x: 960 + Math.cos(a) * r * 1.5, y: 560 + Math.sin(a) * r * 0.75, rot: (rnd(i, 3) - 0.5) * 24, at: story - 4 + Math.round(Math.pow(i / N, 0.7) * 175) };
  });
  const speed = lerpF(f, [0, story, story + 80], [0.03, 0.06, 0.14]);
  const pull = (f * speed) % 1;
  return (
    <Stage
      cam={cam}
      overlay={
        <>
          <Tag text="EXCITING" x={330} y={104} enterFrame={exciting - 4} fontSize={50} />
          <Tag text="OFFICIAL" x={1590} y={104} enterFrame={official - 4} fontSize={50} />
        </>
      }
    >
      <NavyBoard w={1920} h={1080} />
      {slots.map((s, i) => {
        const p = lerpF(f, [s.at, s.at + 14], [0, 1], Easing.out(Easing.cubic));
        if (p <= 0) return null;
        return <SunPage key={i} x={960 + (s.x - 960) * p} y={640 + (s.y - 640) * p} scale={0.36} rot={s.rot * p} day={(i % 6) + 1} />;
      })}
      <Plate d="M560,170 L1360,170 L1360,330 L560,330Z" fill={ink.paper} w={7} off={6} ht="ht-khaki" htOpacity={0.2} />
      <g transform="translate(960,290)">
        <SunMasthead w={7} size={118} />
      </g>
      <HandPress x={960} y={1010} scale={1.15} pullT={pull} />
    </Stage>
  );
};

/** 4.12 "Nearly two hundred years later, that part hasn't changed at all." */
export const B412Rooftops: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const cam = camAt(
    [
      [0, { x: 960, y: 900, scale: 1.08 }],
      [178, { x: 960, y: 560, scale: 1.0 }],
    ],
    f,
    Easing.inOut(Easing.sin),
  );
  return (
    <Stage cam={cam} world={[1920, 1440]} bg={ink.navy}>
      <NYStreet1835 width={1920} height={1440} night t={(f / 60) % 1} moon={lerpF(f, [0, 178], [0.15, 0.85])} pan={f * 0.4} cart={false} />
    </Stage>
  );
};
