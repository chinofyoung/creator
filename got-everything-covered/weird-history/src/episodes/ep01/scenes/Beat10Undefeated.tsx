import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Emu, EmuPose } from "../../../kit/figures/Emu";
import { BeatProps, segLocal } from "../timeline";
import { enter, Field, Layer, PushIn, raysDeg, Ridge, SkyBands, SkyDefs, Sun } from "./parts/Backdrop";

const TOP = { x: 475, y: 1020 };
const SUN = { x: 475, y: 820, r: 300 };

/** Height of the hill's top edge at x (a smooth dome peaking at TOP). */
const hillY = (x: number) => {
  const d = (x - TOP.x) / 700;
  return TOP.y + 300 * d * d;
};

const hillPath = (() => {
  const p: string[] = [];
  for (let x = -40; x <= 1120; x += 20) p.push(`${x},${hillY(x).toFixed(1)}`);
  return `M${p.join(" L")} L1120,1960 L-40,1960Z`;
})();

/** Everything above the hill's edge (plus a little lip): figures pop up from behind the crest. */
const abovePath = (() => {
  const p: string[] = [];
  for (let x = 1120; x >= -40; x -= 20) p.push(`${x},${(hillY(x) + 26).toFixed(1)}`);
  return `M-40,-200 L1120,-200 L${p.join(" L")}Z`;
})();

type Pal = { x: number; s: number; facing: "left" | "right"; pose: EmuPose; at: number };
/** The rest of the flock, popping up on the slopes on "Still there." (at = frames after the cue). */
const PALS: Pal[] = [
  { x: 300, s: 0.56, facing: "right", pose: "heroic", at: 6 },
  { x: 650, s: 0.56, facing: "left", pose: "heroic", at: 2 },
  { x: 175, s: 0.66, facing: "right", pose: "stand", at: 0 },
  { x: 765, s: 0.64, facing: "left", pose: "stand", at: 4 },
  { x: 115, s: 0.7, facing: "right", pose: "lookBack", at: 9 },
  { x: 885, s: 0.62, facing: "left", pose: "stand", at: 12 },
];

/**
 * Beat 10: "The emus? Still there. Undefeated." Sunset, a sunburst, and the hero emu on the
 * hilltop with a smug half-lidded look. The flock pops up around him on "Still there.", and
 * on "Undefeated." the rays flare and he puffs up.
 */
export const Beat10Undefeated: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stillThere = segLocal(10, 1);
  const undefeated = segLocal(10, 2);
  const pHero = enter(f, 0, 12, 110);
  const heroRise = interpolate(pHero, [0, 1], [260, 0]);
  const flare = interpolate(f - undefeated, [0, 4, 30], [0, 1, 0.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const puff = interpolate(f - undefeated, [0, 5, 16], [0, 1, 0.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const heroS = 1.25 * (1 + puff * 0.06);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[TOP.x, 800]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={SUN.x} cy={SUN.y} rays={28} color={ink.brick} altColor={ink.mustard} rotateDeg={raysDeg(f) * (1 + flare)} />
          {/* flare: a second, brighter ray set fading in on "Undefeated." */}
          <g opacity={flare * 0.6}>
            <Sunburst cx={SUN.x} cy={SUN.y} rays={14} color={ink.paper} altColor="none" rotateDeg={-raysDeg(f) + 6} />
          </g>
          <rect x={0} y={0} width={1080} height={1200} fill="url(#ht-brick)" opacity={0.28} />
          <SkyBands y0={980} y1={1240} opacity={0.6} />
          <Sun cx={SUN.x} cy={SUN.y} r={SUN.r * (1 + flare * 0.04)} />
          <Ridge y={1240} seed={33} amp={40} />
          <Field horizon={1250} stalks={160} color={ink.mustard} />
          {/* the hill */}
          <path d={hillPath} fill={ink.khaki} />
          <path d={hillPath} fill="url(#ht-navy)" opacity={0.5} />
          <path d={hillPath} fill="none" stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
          <defs>
            <clipPath id="b10-above">
              <path d={abovePath} />
            </clipPath>
          </defs>
          <g clipPath="url(#b10-above)">
          {PALS.map((p, i) => {
            const at = stillThere + p.at;
            if (f < at) return null;
            const pp = enter(f, at, 10, 200);
            const y = hillY(p.x) + 14 + interpolate(pp, [0, 1], [120, 0]);
            return <Emu key={i} x={p.x} y={y} scale={p.s} facing={p.facing} pose={p.pose} expression="smug" cycle={(f / 30 + i * 0.17) % 1} />;
          })}
          <g transform={`translate(0,${heroRise})`}>
            <Emu x={TOP.x - 10} y={TOP.y + 16} scale={heroS} facing="right" pose="heroic" expression="smug" cycle={(f / 30) % 1} />
          </g>
          </g>
        </Layer>
      </PushIn>
    </Paper>
  );
};
