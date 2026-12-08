import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { ItalianSoldier } from "../../../kit/figures/ItalianSoldier";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { DaySky } from "../../ep03/scenes/parts/Town";
import { Hills, Plain, SpearForest } from "./parts/Italy";
import { InkedStamp } from "./parts/Rivals";
import { BrawlCloud, VictoryBanner } from "./parts/Battle";

const HORIZON = 1000;
const GROUND = 1250;
const CLOUD: [number, number] = [520, 1000];
/** Charging lines: [start x, end x, y offset, scale, variant, banner]. */
const MODENA: [number, number, number, number, 0 | 1 | 2, boolean][] = [
  [-420, 250, -30, 0.74, 1, true],
  [-260, 330, 10, 0.95, 0, false],
  [-560, 190, 34, 0.86, 2, false],
];
const BOLOGNA: [number, number, number, number, 0 | 1 | 2, boolean][] = [
  [1500, 800, -30, 0.74, 2, true],
  [1340, 720, 10, 0.95, 1, false],
  [1640, 860, 34, 0.86, 0, false],
];

/**
 * Beat 7: "They met at Zappolino." Both lines charge in from the edges, spears levelled, and vanish
 * into a cartoon brawl cloud on the clash — spears and pennants jabbing out, impact stars, no one
 * ever hurt on screen. "And somehow…" Bologna's men pop out of the right side and scurry off, their
 * spears dropping out of the cloud one by one. "Modena won." The cloud poofs: three Modenese
 * soldiers cheer under a mustard sunburst, the middle one hoisting the bucket, and a mustard
 * VICTORY banner unfurls. Stylized and bloodless throughout.
 */
export const Beat07Zappolino: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const clash = sfxLocal(7, "clash", 17);
  const somehow = segLocal(7, 1); // "And somehow…"
  const won = segLocal(7, 2); // "Modena won."
  const cheer = sfxLocal(7, "cheer", 124);
  const charge = smooth(ramp(f, 0, clash + 2));
  const pop = enter(f, clash - 1, 9, 230);
  const poof = ramp(f, won - 4, won + 5);
  const flee = ramp(f, somehow + 4, won);
  const shake = jolt(f, clash, 18, 14);
  const vIn = enter(f, won - 3, 11, 170);
  const glow = ramp(f, won - 2, won + 10);
  const banner = smooth(ramp(f, won + 2, won + 16));
  const hop = f >= cheer ? Math.abs(Math.sin(((f - cheer) / 9) * Math.PI)) * 34 * Math.exp(-(f - cheer) / 20) : 0;
  const charging = f < clash + 4;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[CLOUD[0], CLOUD[1]]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <DaySky horizon={HORIZON + 10} />
          {glow > 0 && (
            <g opacity={glow}>
              <Sunburst cx={475} cy={HORIZON} rays={26} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} radius={1500} />
              <rect x={0} y={0} width={1080} height={HORIZON} fill="url(#ht-mustard)" opacity={0.25} />
            </g>
          )}
          <Hills y={HORIZON} seed={27} amp={34} />
          <Plain y={HORIZON} seed={14} />
          {/* the rest of both hosts on the far horizon */}
          <SpearForest y={HORIZON + 6} x0={-40} x1={330} rows={3} scroll={0} seed={5} flag="modena" color={ink.mustard} />
          <SpearForest y={HORIZON + 6} x0={700} x1={1120} rows={3} scroll={-f * 0.4 * (1 + flee * 4)} seed={8} />
          {charging &&
            MODENA.map(([x0, x1, dy, s, v, b], i) => (
              <ItalianSoldier
                key={`m${i}`}
                x={interpolate(charge, [0, 1], [x0, x1])}
                y={GROUND + dy}
                scale={s}
                city="modena"
                pose="charge"
                phase={((f + i * 5) / 14) % 1}
                expression="proud"
                variant={v}
                banner={b}
              />
            ))}
          {charging &&
            BOLOGNA.map(([x0, x1, dy, s, v, b], i) => (
              <ItalianSoldier
                key={`b${i}`}
                x={interpolate(charge, [0, 1], [x0, x1])}
                y={GROUND + dy}
                scale={s}
                city="bologna"
                pose="charge"
                facing="left"
                phase={((f + i * 4) / 14) % 1}
                expression="proud"
                variant={v}
                banner={b}
              />
            ))}
          <BrawlCloud cx={CLOUD[0]} cy={CLOUD[1]} r={350} pop={pop} f={f} poof={poof} bolognaShare={1 - flee} />
          {/* Bologna's men scurry out of the right side of the cloud and off the frame */}
          {flee > 0 &&
            flee < 1 &&
            [0, 1, 2].map((i) => {
              const t = ramp(f, somehow + 4 + i * 9, somehow + 30 + i * 9);
              if (t <= 0 || t >= 1) return null;
              return (
                <ItalianSoldier
                  key={`r${i}`}
                  x={interpolate(t, [0, 1], [720, 1340])}
                  y={GROUND - 20 + i * 26}
                  scale={0.82}
                  city="bologna"
                  pose="march"
                  phase={((f + i * 3) / 8) % 1}
                  expression="nervous"
                  variant={(i % 3) as 0 | 1 | 2}
                  banner={i === 1}
                />
              );
            })}
          {/* victory: the cloud is gone, Modena cheers, the bucket goes up */}
          {vIn > 0.01 && (
            <g transform={`translate(0,${interpolate(vIn, [0, 1], [460, 0])}) translate(475,1290) scale(1.22) translate(-475,-1290)`}>
              <ItalianSoldier x={215} y={GROUND + 20} scale={0.8} city="modena" pose="cheer" phase={((f + 6) / 20) % 1} expression="proud" variant={1} banner />
              <ItalianSoldier x={745} y={GROUND + 20} scale={0.8} city="modena" pose="cheer" facing="left" phase={(f / 20) % 1} expression="proud" variant={2} banner />
              <ItalianSoldier x={475} y={GROUND + 60 - hop} scale={1.0} city="modena" pose="carryBucket" phase={0.25} expression="proud" variant={0} />
            </g>
          )}
        </Layer>
      </PushIn>
      <Layer>
        <InkedStamp f={f} at={8} text="ZAPPOLINO" x={475} y={290} color={ink.navy} size={84} rotateDeg={-4} plate />
        <VictoryBanner x={475} y={520} t={banner} text="VICTORY" width={640} size={150} f={f} />
      </Layer>
    </Paper>
  );
};
