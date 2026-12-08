import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { Newsboy, Reader1835 } from "../../figures/MoonHoaxPeople";
import { HeadlineStrip } from "../../figures/NewsProps";
import { NYStreet1835, SunOffice } from "../../figures/NYC1835";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, Stage } from "../parts/stage";
import { FlyingSheet } from "../parts/nightParts";
import { NavyBoard, RivalPage } from "../parts/ch3Parts";

/** 3.1 New York goes wild in the street; 3.2 crowds at The Sun's office, then rival papers reprinting the Moon. */

type Who = { x: number; y: number; s: number; v: "man" | "woman" | "gent"; p: "read" | "point" | "gasp"; tint?: "navy" | "navy2" | "brick" | "khaki" };

/** A jostling crowd of readers, all facing right (a left-facing Reader1835 mirrors "THE SUN"). */
const Crowd: React.FC<{ f: number; who: Who[] }> = ({ f, who }) => (
  <g>
    {who.map((r, i) => (
      <Reader1835 key={i} x={r.x + Math.sin(f / 7 + i * 1.3) * 6} y={r.y - Math.abs(Math.sin(f / 5 + i * 2.1)) * 8} scale={r.s} variant={r.v} pose={r.p} tint={r.tint} facing="right" />
    ))}
  </g>
);

/** 3.1 "New York went wild." */
export const B31Wild: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const cam = camAt(
    [
      [0, { x: 1000, y: 560, scale: 1.0 }],
      [68, { x: 1420, y: 580, scale: 1.14 }],
    ],
    f,
    Easing.out(Easing.quad),
  );
  const who: Who[] = [
    { x: 380, y: 1000, s: 1.55, v: "gent", p: "read" },
    { x: 700, y: 1030, s: 1.6, v: "woman", p: "gasp" },
    { x: 1020, y: 1010, s: 1.55, v: "man", p: "point" },
    { x: 1320, y: 1040, s: 1.65, v: "gent", p: "gasp", tint: "brick" },
    { x: 1640, y: 1005, s: 1.55, v: "woman", p: "read", tint: "brick" },
    { x: 1960, y: 1035, s: 1.6, v: "man", p: "gasp" },
    { x: 2260, y: 1010, s: 1.55, v: "gent", p: "point", tint: "khaki" },
  ];
  return (
    <Stage cam={cam} world={[2600, 1080]}>
      <NYStreet1835 width={2600} height={1080} pan={f * 0.6} t={(f / 50) % 1} cart={false} />
      <Crowd f={f} who={who} />
      {[0, 1].map((i) => {
        const x = 500 + f * (14 + i * 3) + i * 700;
        return <Newsboy key={i} x={x} y={1060 + i * 10} scale={1.45} pose={i === 0 && f > 20 ? "shout" : "run"} phase={(f / 14 + i * 0.4) % 1} facing="right" />;
      })}
      {Array.from({ length: 9 }, (_, i) => {
        const t = f + i * 11;
        return <FlyingSheet key={i} x={300 + i * 260 + t * 4} y={700 - Math.sin(((t % 80) / 80) * Math.PI) * 360 - (i % 3) * 40} rot={t * (5 + i)} s={1.2} />;
      })}
    </Stage>
  );
};

/** 3.2 "Crowds gathered outside The Sun's office for the latest edition. Other newspapers reprinted the story, and some praised it as a triumph of science." */
export const B32Office: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const latest = wordAt("3.2", "latest");
  const other = wordAt("3.2", "Other");
  const papers = wordAt("3.2", "newspapers");
  const reprinted = wordAt("3.2", "reprinted");
  const story = wordAt("3.2", "story");
  const praised = wordAt("3.2", "praised");
  const cut = other - 8;
  const fadeB = lerpF(f, [cut, cut + 10], [0, 1]);

  // A: the office front, the crowd pressing in, a fresh bundle carried out on "latest".
  const camA = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.0 }],
      [cut + 10, { x: 960, y: 520, scale: 1.12 }],
    ],
    f,
  );
  const who: Who[] = [
    { x: 150, y: 1040, s: 1.5, v: "man", p: "point" },
    { x: 360, y: 1060, s: 1.55, v: "woman", p: "read" },
    { x: 560, y: 1050, s: 1.45, v: "man", p: "gasp", tint: "brick" },
    { x: 1330, y: 1060, s: 1.5, v: "woman", p: "read", tint: "brick" },
    { x: 1540, y: 1040, s: 1.5, v: "gent", p: "gasp" },
    { x: 1760, y: 1060, s: 1.55, v: "man", p: "point", tint: "khaki" },
  ];
  const boy = Math.max(0, f - latest + 10);

  // B: the rival papers land on the board one by one, then the praise.
  const camB = camAt(
    [
      [cut, { x: 760, y: 560, scale: 1.1 }],
      [story + 20, { x: 1000, y: 560, scale: 1.0 }],
      [287, { x: 1080, y: 520, scale: 1.05 }],
    ],
    f,
  );
  const drop = (at: number) => lerpF(f, [at - 6, at + 4], [0, 1], Easing.out(Easing.back(1.4)));
  const pages: [string, string[], number, number, number, number][] = [
    ["DAILY ADVERTISER", ["LIFE IN", "THE MOON!"], 470, 560, -4, papers - 4],
    ["MERCANTILE ADVERTISER", ["LUNAR", "DISCOVERIES"], 960, 540, 2, reprinted - 4],
    ["THE NEW-YORKER", ["THE MOON", "PEOPLED!"], 1450, 560, -2, story - 4],
  ];
  const praise = pop(f, praised - 6, 12);
  return (
    <AbsoluteFill>
      {fadeB < 1 && (
        <Stage cam={camA}>
          <NYStreet1835 width={1920} height={1080} pan={f * 0.3} t={(f / 50) % 1} cart={false} />
          <SunOffice x={960} y={860} scale={1.02} />
          {boy > 0 && <Newsboy x={960 + Math.min(boy, 30) * 2} y={880 + Math.min(boy, 20) * 6} scale={1.35} pose="shout" facing="right" />}
          <Crowd f={f} who={who} />
        </Stage>
      )}
      {fadeB > 0 && (
        <AbsoluteFill style={{ opacity: fadeB }}>
          <Stage cam={camB} bg={ink.navy}>
            <NavyBoard w={1920} h={1080} />
            {pages.map(([name, head, x, y, rot, at], i) => {
              const p = drop(at);
              return p > 0 ? <RivalPage key={name} x={x} y={y - (1 - p) * 120} scale={0.82 * (1.15 - 0.15 * p)} rot={rot} name={name} head={head} seed={i + 2} /> : null;
            })}
            {praise > 0 && <HeadlineStrip x={1180} y={930} scale={1.3 * praise} rot={-3} text="A TRIUMPH OF SCIENCE!" tone="mustard" />}
          </Stage>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
