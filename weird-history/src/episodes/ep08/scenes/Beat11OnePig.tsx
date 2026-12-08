import React from "react";
import { spring } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { bodyFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Pig } from "../../../kit/figures/Pig";
import { FramedPortrait } from "../../../kit/figures/PigWarProps";
import { Soldier1859 } from "../../../kit/figures/Soldier1859";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Ground } from "./parts/Island";

const FRAME = { x: 475, y: 1040, s: 1.55 } as const;
/** The nail the portrait hangs from (it swings about this point). */
const NAIL: [number, number] = [FRAME.x, FRAME.y - (184 + 150 + 70) * FRAME.s];
const GROUND = 1330;

/** The "THE ONLY CASUALTY" plate under the portrait: a mustard plaque with Oswald type, popping in at `at`. */
const Plaque: React.FC<{ f: number; at: number; x: number; y: number }> = ({ f, at, x, y }) => {
  const t = f - at;
  if (t < 0) return null;
  const p = spring({ frame: t, fps: 30, config: { damping: 10, stiffness: 220, mass: 0.6 } });
  const text = "THE ONLY CASUALTY";
  const size = 44;
  const w = text.length * size * 0.56 + 70;
  const h = size + 40;
  return (
    <g transform={`translate(${x},${y}) scale(${0.5 + 0.5 * p})`} opacity={Math.min(1, t / 3)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={ink.outline} transform="translate(8,9)" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={ink.mustard} stroke={ink.outline} strokeWidth={6} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="url(#ht-khaki)" opacity={0.35} />
      <rect x={-w / 2 + 10} y={-h / 2 + 10} width={w - 20} height={h - 20} rx={5} fill="none" stroke={ink.outline} strokeWidth={3} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={4} fill={ink.outline}>
        {text}
      </text>
    </g>
  );
};

/** Little mustard four-point twinkles around (x, y) for a beat after `at`. */
const Twinkles: React.FC<{ f: number; at: number; x: number; y: number }> = ({ f, at, x, y }) => {
  const t = f - at;
  if (t < 0 || t > 30) return null;
  const spots: [number, number, number][] = [
    [-150, -220, 0],
    [160, -170, 4],
    [-190, 60, 8],
    [180, 90, 2],
    [0, -330, 6],
  ];
  return (
    <g>
      {spots.map(([dx, dy, d], i) => {
        const k = Math.max(0, Math.min(1, (t - d) / 10));
        const s = Math.sin(k * Math.PI) * 26;
        if (s <= 0.5) return null;
        return (
          <path
            key={i}
            d={`M${x + dx},${y + dy - s} Q${x + dx + 3},${y + dy - 3} ${x + dx + s},${y + dy} Q${x + dx + 3},${y + dy + 3} ${x + dx},${y + dy + s} Q${x + dx - 3},${y + dy + 3} ${x + dx - s},${y + dy} Q${x + dx - 3},${y + dy - 3} ${x + dx},${y + dy - s}Z`}
            fill={ink.mustard}
            stroke={ink.outline}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        );
      })}
    </g>
  );
};

/**
 * Beat 11, the button. On a soft mustard sunburst a small gilt oval portrait swings gently on its nail: the
 * pig, sitting proud and smug in a tiny laurel wreath. A US infantryman and a Royal Marine stand either side.
 * On "One pig." the plaque "THE ONLY CASUALTY" pops in beneath it and both soldiers raise their mugs to the
 * pig in a gentle salute; on the ding a few twinkles light the frame. Affectionate, never morbid.
 */
export const Beat11OnePig: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const onePig = segLocal(11, 1); // "One pig."
  const ding = sfxLocal(11, "ding", 98);
  const swing = 5 * Math.sin(f / 10) * Math.exp(-f / 45);
  const salute = f >= onePig + 4;
  const nudge = salute ? Math.sin(smooth(ramp(f, onePig + 4, onePig + 16)) * Math.PI) * 10 : 0;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[FRAME.x, 800]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={FRAME.x} cy={760} rays={30} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f, 0.5)} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.05} />
          <Ground y={GROUND} />
          <g transform={`rotate(${swing} ${NAIL[0]} ${NAIL[1]})`}>
            <FramedPortrait x={FRAME.x} y={FRAME.y} scale={FRAME.s}>
              <Pig x={-14} y={4} scale={0.98} facing="right" pose="smug" laurel phase={(f / 40) % 1} />
            </FramedPortrait>
          </g>
          <Twinkles f={f} at={ding} x={FRAME.x} y={FRAME.y - 290} />
          <Soldier1859 x={130} y={GROUND + 6 - nudge} scale={1.05} side="us" facing="right" pose={salute ? "toast" : "stand"} />
          <Soldier1859 x={820} y={GROUND + 6 - nudge} scale={1.05} side="british" facing="left" pose={salute ? "toast" : "stand"} />
        </Layer>
      </PushIn>
      <Layer>
        <Plaque f={f} at={onePig - 2} x={FRAME.x} y={FRAME.y + 90} />
      </Layer>
    </Paper>
  );
};
