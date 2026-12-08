import React from "react";
import { Easing, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Tag } from "../../kit/Tag";
import { Banknote, NOTE_W } from "../../figures/Poyais";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, Stage } from "../parts/stage";
import { DeskTexture, NoteShadow, NoteSheen, Vignette } from "../parts/noteParts";

/**
 * Cold open, the banknote beats (the hero prop): C.1 slide-in, C.2 engraving glide, C.4 hold, C.5 stamp.
 * The note sits at world centre; C.4 ends on the pose C.5 starts from so the cut is invisible.
 */

const CX = 960;
const CY = 540;

/** C.1 "This is a banknote from the country of Poyais." Black; the note whips in, lands, the sunburst blooms. */
export const C1Note: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const land = spring({ frame: f - 3, fps, config: { damping: 14, stiffness: 120, mass: 0.9 } });
  const x = CX + (1 - land) * 1500;
  const rot = -14 * (1 - land) - 3;
  const lift = (1 - land) * -60;
  const burst = lerpF(f, [16, 48], [0, 1], Easing.out(Easing.cubic));
  const sheenAt = wordAt("C.1", "Poyais");
  const cam = camAt(
    [
      [0, { x: CX, y: CY, scale: 0.98 }],
      [112, { x: CX + 40, y: CY + 10, scale: 1.24 }],
    ],
    f,
    Easing.out(Easing.quad),
  );
  return (
    <Stage cam={cam} bg={ink.outline} grain={0.22} overlay={<Vignette strength={0.6} />}>
      <rect width={1920} height={1080} fill={ink.outline} />
      <g opacity={burst} transform={`rotate(${f * 0.08} ${CX} ${CY})`}>
        <Sunburst cx={CX} cy={CY} rays={28} color={ink.navy} altColor={ink.outline} radius={1500} />
      </g>
      <circle cx={CX} cy={CY} r={620 * burst} fill="url(#ht-navy)" opacity={0.5 * burst} />
      <g transform={`translate(${x},${CY + lift}) rotate(${rot})`}>
        <NoteShadow scale={2.1} />
        <Banknote x={0} y={0} scale={2.1} />
        <NoteSheen scale={2.1} at={sheenAt} f={f} />
      </g>
    </Stage>
  );
};

/** C.2 the camera glides over the engraving: crest, ONE DOLLAR, BANK OF POYAIS; pulls out on "Britain". */
export const C2Engraving: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const S = 3.0;
  const crest = { x: CX + (-NOTE_W / 2 + 92) * S, y: CY + 8 * S };
  const dollar = { x: CX + 42 * S, y: CY - 10 * S };
  const bank = { x: CX + 42 * S, y: CY - 50 * S };
  const tagAt = wordAt("C.2", "Britain");
  const cam = camAt(
    [
      [0, { ...crest, scale: 2.0 }],
      [wordAt("C.2", "It") - 6, { x: dollar.x - 120, y: dollar.y, scale: 1.75 }],
      [tagAt - 18, { ...bank, scale: 1.9 }],
      [tagAt + 40, { x: CX, y: CY + 20, scale: 1.08 }],
      [191, { x: CX, y: CY + 20, scale: 1.04 }],
    ],
    f,
  );
  return (
    <Stage cam={cam} bg={ink.navy} overlay={<Tag text="EDINBURGH, 1822" x={500} y={960} enterFrame={tagAt} />}>
      <DeskTexture />
      <g transform={`translate(${CX},${CY}) rotate(-2)`}>
        <NoteShadow scale={S} />
        <Banknote x={0} y={0} scale={S} />
        <NoteSheen scale={S} at={40} f={f} slow />
      </g>
    </Stage>
  );
};

/** End pose of C.4 = start pose of C.5. */
const HOLD_END = { x: CX, y: CY + 6, scale: 1.1 };

/** C.4 "There was just one problem." The note alone, very still; the room darkens around it. */
export const C4Hold: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const cam = camAt(
    [
      [0, { x: CX - 30, y: CY - 10, scale: 1.0 }],
      [96, HOLD_END],
    ],
    f,
    Easing.inOut(Easing.sin),
  );
  const dark = lerpF(f, [0, 80], [0.35, 0.85]);
  return (
    <Stage cam={cam} bg={ink.navy} overlay={<Vignette strength={dark} />}>
      <DeskTexture />
      <g transform={`translate(${CX},${CY}) rotate(-2)`}>
        <NoteShadow scale={2.4} />
        <Banknote x={0} y={0} scale={2.4} />
      </g>
    </Stage>
  );
};

/** C.5 "Poyais did not exist." DOES NOT EXIST slams onto the note on "exist"; the frame jolts. */
export const C5Stamp: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const hit = wordAt("C.5", "exist");
  const sp = lerpF(f, [hit - 4, hit], [0, 1], Easing.in(Easing.quad));
  const t = f - hit;
  const shake = t >= 0 && t < 12 ? Math.sin(t * 2.6) * (12 - t) * 1.6 : 0;
  const cam = camAt(
    [
      [0, HOLD_END],
      [hit - 4, { ...HOLD_END, scale: 1.13 }],
      [hit + 3, { x: CX, y: CY, scale: 1.02 }],
      [86, { x: CX + 10, y: CY, scale: 1.16 }],
    ],
    f,
  );
  const flash = t >= 0 ? lerpF(t, [0, 8], [0.45, 0]) : 0;
  return (
    <Stage
      cam={{ ...cam, x: cam.x + shake, y: cam.y - shake * 0.5 }}
      bg={ink.navy}
      overlay={
        <>
          <Vignette strength={0.85} />
          <div style={{ position: "absolute", inset: 0, background: ink.brick, opacity: flash, mixBlendMode: "multiply" }} />
        </>
      }
    >
      <DeskTexture />
      <g transform={`translate(${CX},${CY}) rotate(-2)`}>
        <NoteShadow scale={2.4} />
        <Banknote x={0} y={0} scale={2.4} stamp="DOES NOT EXIST" stampProgress={sp} />
      </g>
    </Stage>
  );
};
