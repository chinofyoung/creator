import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { TitleCard } from "../../../kit/TitleCard";
import { Pig } from "../../../kit/figures/Pig";
import { Soldier1859 } from "../../../kit/figures/Soldier1859";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Ground, SplitSunburst } from "./parts/Island";

const GROUND = 1290;
const SUN = [475, 1060] as const;

/**
 * Beat 1, the hook: "AMERICA VS BRITAIN, OVER..." / "A PIG" slams in over a sunburst split navy (left) and
 * brick (right). A US infantryman and a Royal Marine stand guard either side; in the middle sits a black
 * Berkshire pig, which turns smug, chin up, on "Over a pig."
 */
export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const slam = sfxLocal(1, "slam", 2);
  const shake = jolt(f, slam + 9, 16, 12);
  const overAPig = segLocal(1, 2); // "Over a pig."
  const rise = interpolate(enter(f, 0, 14, 110), [0, 1], [320, 0]);
  const pigPop = enter(f, 10, 9, 160);
  const smug = f >= overAPig - 2;
  const bounce = smug ? 1 + 0.12 * Math.sin(smooth(ramp(f, overAPig - 2, overAPig + 10)) * Math.PI) : 1;
  const pigS = 2.25 * pigPop * bounce;
  // the two soldiers march in from the edges
  const inL = smooth(ramp(f, 14, 44));
  const inR = smooth(ramp(f, 20, 50));
  const marchL = inL < 1 ? (f / 22) % 1 : 0;
  const marchR = inR < 1 ? (f / 22) % 1 : 0;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <SplitSunburst id="hook-sun" cx={SUN[0]} cy={SUN[1]} rotateDeg={raysDeg(f)} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.06} />
          <g transform={`translate(0,${rise})`}>
            <Ground y={GROUND} />
            <Soldier1859
              x={interpolate(inL, [0, 1], [-160, 150])}
              y={GROUND + 6}
              scale={1.12}
              side="us"
              facing="right"
              pose={inL < 1 ? "march" : "stand"}
              phase={marchL}
            />
            <Soldier1859
              x={interpolate(inR, [0, 1], [1220, 830])}
              y={GROUND + 6}
              scale={1.12}
              side="british"
              facing="left"
              pose={inR < 1 ? "march" : "stand"}
              phase={marchR}
            />
            {pigS > 0.02 && <Pig x={490} y={GROUND + 10} scale={pigS} pose={smug ? "smug" : "sit"} facing="right" phase={(f / 30) % 1} />}
          </g>
        </Layer>
      </PushIn>
      <TitleCard ribbon="AMERICA VS BRITAIN, OVER..." big="A PIG" enterFrame={slam} y={300} />
    </Paper>
  );
};
