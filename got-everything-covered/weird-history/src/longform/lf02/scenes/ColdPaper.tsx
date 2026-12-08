import React from "react";
import { Easing, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ink } from "../../../kit/palette";
import { starD } from "../../figures/lfShared";
import { Moon } from "../../figures/MoonPlaces";
import { SunPage } from "../../figures/NewsProps";
import { DocStamp } from "../../kit/DocStamp";
import { BeatProps, voAt, wordAt } from "../timeline";
import { camAt, lerpF, pop, Stage } from "../parts/stage";
import { Cobbles, NightSky, Vignette, WorldOverlay } from "../parts/nightParts";

/**
 * Cold open, the newspaper beats: C.1 the Sun drops onto night cobbles; C.2 its headline dissolves up into the Moon;
 * C.6 HOAX slams onto the same page and the camera pulls back. C.1 ends on the pose C.2 starts from.
 */

const PX = 960;
const PY = 560;
const PROT = -5;
const LAMP: [number, number] = [1380, 260];

/** The page on the cobbles with its shadow. `drop` 0..1 = falling .. landed. */
const DroppedPage: React.FC<{ drop?: number; x?: number; y?: number; rot?: number; scale?: number }> = ({ drop = 1, x = PX, y = PY, rot = PROT, scale = 1 }) => {
  const s = scale * (1 + (1 - drop) * 0.35);
  const r = rot - (1 - drop) * 14;
  const lift = (1 - drop) * 90;
  return (
    <g>
      <rect x={-300 * scale} y={-420 * scale} width={600 * scale} height={840 * scale} fill={ink.outline} opacity={0.35 + 0.35 * drop} transform={`translate(${x + 26 + lift * 0.6},${y + 30 + lift}) rotate(${r})`} />
      <SunPage x={x} y={y - lift * 0.3} scale={s} rot={r} day={0} />
    </g>
  );
};

/** C.1 "In the summer of 1835, a New York newspaper announced the greatest scientific discovery in history." */
export const C1Drop: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = voAt("C.1");
  const drop = spring({ frame: f - 6, fps, config: { damping: 15, stiffness: 140, mass: 0.8 } });
  const paper = wordAt("C.1", "newspaper");
  const cam = camAt(
    [
      [0, { x: PX, y: 540, scale: 0.9 }],
      [paper, { x: PX + 10, y: 460, scale: 1.1 }],
      [236, C1_END],
    ],
    f,
  );
  const glow = 0.88 + 0.12 * Math.sin(f / 7) * Math.sin(f / 3.1);
  return (
    <Stage cam={cam} bg={ink.outline} grain={0.22} overlay={<Vignette strength={0.7} />}>
      <Cobbles w={1920} h={1080} lx={LAMP[0]} ly={LAMP[1]} glow={glow} />
      <DroppedPage drop={drop} />
      {/* a moth circling the lamp light, for life */}
      <path d={starD(9, 0.4, 4)} transform={`translate(${LAMP[0] - 200 + Math.cos((f + v) / 11) * 160},${LAMP[1] + 80 + Math.sin((f + v) / 7) * 70})`} fill={ink.paper} opacity={0.7} />
    </Stage>
  );
};

/** End pose of C.1 = start pose of C.2: the masthead, date line and headline. */
const C1_END = { x: PX + 20, y: 340, scale: 1.48 };

/** C.2 "A giant telescope had been pointed at the Moon. And on the Moon, there was life." */
export const C2Dissolve: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const moonW = wordAt("C.2", "Moon");
  const life = wordAt("C.2", "life");
  const dis = lerpF(f, [moonW - 16, moonW + 30], [0, 1], Easing.inOut(Easing.cubic));
  const grow = lerpF(f, [moonW - 16, 184], [0, 1], Easing.out(Easing.cubic));
  const cam = camAt(
    [
      [0, C1_END],
      [moonW - 20, { x: PX + 20, y: 380, scale: 1.62 }],
      [moonW + 34, { x: 960, y: 540, scale: 1.0 }],
      [184, { x: 960, y: 540, scale: 1.07 }],
    ],
    f,
  );
  const r = 300 + grow * 230;
  return (
    <Stage cam={cam} bg={ink.navy} grain={0.22} overlay={<Vignette strength={0.55} />}>
      <NightSky w={1920} h={1080} f={f} />
      <g opacity={0.25 + 0.75 * dis}>
        <Moon x={960} y={540 + (1 - grow) * 120} r={r} glow={0.6} />
      </g>
      {/* on "life": tiny lights wink on across the Moon */}
      {[
        [-0.35, -0.2],
        [0.22, -0.32],
        [0.4, 0.18],
        [-0.15, 0.3],
        [0.05, -0.02],
      ].map(([u, w], i) => {
        const p = pop(f, life + i * 3, 9);
        return p > 0 ? <path key={i} d={starD(16 * p, 0.35, 4)} transform={`translate(${960 + u * r},${540 + w * r}) rotate(${f * 2})`} fill={ink.mustard} stroke={ink.outline} strokeWidth={3} /> : null;
      })}
      <g opacity={1 - dis}>
        <Cobbles w={1920} h={1080} lx={LAMP[0]} ly={LAMP[1]} />
        <DroppedPage y={PY - dis * 260} />
      </g>
    </Stage>
  );
};

/** C.6 "None of it was true. This is the story of the newspaper that found life on the Moon, and got away with it." */
export const C6Hoax: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const hit = wordAt("C.6", "true");
  const story = wordAt("C.6", "story");
  const t = f - hit;
  const shake = t >= 0 && t < 10 ? Math.sin(t * 2.7) * (10 - t) * 1.4 : 0;
  const base = camAt(
    [
      [0, { x: PX, y: 470, scale: 1.3 }],
      [hit - 3, { x: PX, y: 480, scale: 1.4 }],
      [hit + 4, { x: PX, y: 500, scale: 1.32 }],
      [story, { x: PX, y: 520, scale: 1.26 }],
      [230, { x: PX, y: 560, scale: 0.78 }],
      [247, { x: PX, y: 560, scale: 0.76 }],
    ],
    f,
  );
  const cam = { ...base, x: base.x + shake, y: base.y - shake * 0.5 };
  const flash = t >= 0 ? lerpF(t, [0, 8], [0.35, 0]) : 0;
  return (
    <Stage
      cam={cam}
      bg={ink.outline}
      grain={0.22}
      overlay={
        <>
          <WorldOverlay cam={cam}>
            <DocStamp text="HOAX" x={PX + 10} y={PY + 120} rotate={-12} enterFrame={hit - 2} fontSize={170} />
          </WorldOverlay>
          <Vignette strength={0.7} />
          <div style={{ position: "absolute", inset: 0, background: ink.brick, opacity: flash, mixBlendMode: "multiply" }} />
        </>
      }
    >
      <g transform="translate(-400,-300)">
        <Cobbles w={2720} h={1680} lx={LAMP[0] + 400} ly={LAMP[1] + 300} />
      </g>
      {/* more copies scattered in the street, revealed by the pull-back */}
      <DroppedPage x={-120} y={260} rot={24} scale={0.8} />
      <DroppedPage x={2080} y={820} rot={-31} scale={0.85} />
      <DroppedPage x={1900} y={-40} rot={12} scale={0.7} />
      <DroppedPage />
    </Stage>
  );
};
