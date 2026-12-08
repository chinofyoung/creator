import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Napoleon } from "../../../kit/figures/Napoleon";
import { Hunter } from "../../../kit/figures/Hunter";
import { RabbitCrate } from "../../../kit/figures/HuntProps";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, Layer, PushIn, SkyDefs, SkyBands, Sun } from "../../ep01/scenes/parts/Backdrop";
import { Hills, Plain } from "../../ep05/scenes/parts/Italy";
import { Notes, Treeline, Tufts } from "./parts/Meadow";

const HORIZON = 640;
const CRATE_Y = 1250;
const CRATE_S = 0.78;
const B4_CRATES = [560, 725, 890];
const HUNTER_Y = 905;
const HUNTERS: [number, 0 | 1 | 2][] = [
  [330, 0],
  [450, 1],
  [570, 2],
  [690, 0],
  [810, 1],
  [930, 2],
];
const NAP: [number, number, number] = [235, 1300, 1.5];

/**
 * Beat 4: the hunt is set. Three rabbit crates in the foreground; behind, the hunters stand in line,
 * muskets shouldered (muzzles up, never levelled), and on "The hunters got ready." snap to attention. Napoleon
 * stands proudly at the front, hand in coat. The crate doors drop open one after another on the
 * cages sfx; the hunting-horn fanfare sends notes floating up.
 */
export const Beat04Cages: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const cages = sfxLocal(4, "cages", 3);
  const fanfare = sfxLocal(4, "fanfare", 18);
  const ready = segLocal(4, 1); // "The hunters got ready."
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[520, 1150]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
          <SkyBands y0={HORIZON - 420} y1={HORIZON} opacity={0.35} />
          <rect x={0} y={HORIZON - 280} width={1080} height={280} fill="url(#ht-mustard)" opacity={0.3} />
          <Sun cx={790} cy={400} r={105} />
          <Hills y={HORIZON} seed={41} amp={36} />
          <Treeline y={HORIZON + 2} seed={23} size={40} />
          <Plain y={HORIZON} seed={33} />
          <Tufts y0={HORIZON + 30} y1={1700} n={36} seed={17} />
          {HUNTERS.map(([x, v], i) => {
            // muskets stay shouldered throughout; on "got ready" each man snaps to attention down the line
            const t = (f - ready - 2 - i * 2) / 7;
            const snap = t > 0 && t < 1 ? Math.sin(t * Math.PI) * 14 : 0;
            return <Hunter key={i} x={x} y={HUNTER_Y - snap} scale={0.85} facing="left" pose="shoulder" variant={v} />;
          })}
          {B4_CRATES.map((x, i) => {
            const open = smooth(ramp(f, cages + i * 4, cages + i * 4 + 9));
            return <RabbitCrate key={i} x={x} y={CRATE_Y} scale={CRATE_S} open={open} />;
          })}
          <Notes f={f} at={fanfare} x={930} y={HUNTER_Y - 250} n={5} dir={-1} />
          <Napoleon x={NAP[0]} y={NAP[1]} scale={NAP[2] * (0.98 + 0.02 * enter(f, 0, 14, 120))} facing="right" pose="handInCoat" expression="proud" />
        </Layer>
      </PushIn>
    </Paper>
  );
};
