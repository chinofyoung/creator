import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Onoda } from "../../../kit/figures/Onoda";
import { Leaflet } from "../../../kit/figures/JungleProps";
import { BeatProps, ramp, segLocal, smooth } from "../timeline";
import { enter, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Canopy, FallingLeaflets, Fronds, JungleBackdrop } from "./parts/Jungle";
import { Tag } from "./parts/Props";

const GROUND = 1300;
const ONODA = { x: 440, s: 1.95 } as const;
/** Where his hands hold a sheet in the "read" pose (Onoda.tsx prop at local 64,-226). */
const HAND: [number, number] = [ONODA.x + 64 * ONODA.s, GROUND - 226 * ONODA.s];

/** The other leaflets (even = in front of Onoda, kept clear of his hands; odd = behind him): x, fall speed px/f, sway amp, sway period, spin°, delay, scale. */
const DROPS = [
  { x: 160, v: 9, amp: 40, per: 70, spin: 30, d: 0, s: 0.8 },
  { x: 820, v: 8, amp: 50, per: 80, spin: 35, d: 4, s: 0.7 },
  { x: 290, v: 10, amp: 30, per: 60, spin: 25, d: 14, s: 0.9 },
  { x: 300, v: 7, amp: 45, per: 90, spin: 40, d: 24, s: 0.6 },
  { x: 940, v: 9, amp: 35, per: 75, spin: 30, d: 32, s: 0.75 },
  { x: 90, v: 8, amp: 40, per: 85, spin: 35, d: 46, s: 0.7 },
  { x: 820, v: 11, amp: 30, per: 65, spin: 20, d: 56, s: 0.85 },
  { x: 380, v: 8, amp: 50, per: 80, spin: 30, d: 70, s: 0.65 },
  { x: 880, v: 7, amp: 40, per: 95, spin: 35, d: 84, s: 0.6 },
  { x: 210, v: 9, amp: 35, per: 70, spin: 25, d: 98, s: 0.75 },
  { x: 230, v: 8, amp: 45, per: 85, spin: 30, d: 112, s: 0.7 },
];

/**
 * Beat 5: "Leaflets fell from the sky saying the war was over. He thought they were enemy tricks." Paper
 * leaflets drift down through the canopy. One floats down into Onoda's hands; he reads it. On "He thought
 * they were enemy tricks." he frowns and crumples it in his fist, and a "TRICK?" tag appears beside him.
 */
export const Beat05Leaflets: React.FC<BeatProps> = ({ beatFrame: f }) => {
  const tricks = segLocal(5, 1); // "He thought they were enemy tricks."
  // the hero leaflet: from the canopy into his hands by CATCH
  const CATCH = 84;
  const h = smooth(ramp(f, 10, CATCH));
  const hx = interpolate(h, [0, 1], [760, HAND[0]]) + Math.sin(f / 11) * 50 * (1 - h);
  const hy = interpolate(h, [0, 1], [120, HAND[1]]);
  const hrot = Math.sin(f / 9) * 30 * (1 - h);
  const caught = f >= CATCH;
  const crumpled = f >= tricks;
  const pose = crumpled ? "crumple" : caught ? "read" : "watch";
  const tagPop = enter(f, tricks + 10, 12, 180);
  return (
    <Paper>
      <Layer>
        <HalftoneDefs />
        <SkyDefs />
        <JungleBackdrop f={f} ground={GROUND} />
        {/* the far leaflets drift behind him */}
        <FallingLeaflets f={f} drops={DROPS.filter((_, i) => i % 2 === 1)} top={60} />
        <Onoda x={ONODA.x} y={GROUND} scale={ONODA.s} facing="right" age={0.05} pose={pose} />
        {!caught && <Leaflet x={hx} y={hy} scale={0.75} rot={hrot} />}
        <FallingLeaflets f={f} drops={DROPS.filter((_, i) => i % 2 === 0)} top={60} />
        <Fronds f={f} />
        <Canopy f={f} />
        <Tag x={760} y={760} text="TRICK?" color={ink.brick} pop={f >= tricks + 10 ? tagPop : 0} size={58} />
      </Layer>
    </Paper>
  );
};
