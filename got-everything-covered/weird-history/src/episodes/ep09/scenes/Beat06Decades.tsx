import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Onoda } from "../../../kit/figures/Onoda";
import { Hut } from "../../../kit/figures/JungleProps";
import { BeatProps, sfxLocal } from "../timeline";
import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Canopy, Fronds, JungleBackdrop } from "./parts/Jungle";
import { YearCalendar, yearAt } from "./parts/Props";

const GROUND = 1300;
const FIRST = 1946;
const LAST = 1973;

/**
 * Page tear frames (beat-local). Three slow flips on "So he stayed in the jungle." (1946 → 1949), then the
 * pages sfx starts the fast run on "For years. Then decades.": the remaining 24 pages, fastest at first and
 * slowing as they go (the gaps grow), so the pad settles on 1973 a few frames before the beat ends.
 */
const flipsFrom = (fast: number): number[] => {
  const slow = [18, 36, 52];
  const n = LAST - FIRST - slow.length; // 24
  const end = 136;
  const fastFlips = Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1);
    return Math.round(fast + (end - fast) * (0.55 * t + 0.45 * t * t));
  });
  return [...slow, ...fastFlips];
};

/**
 * Beat 6: "So he stayed in the jungle. For years. Then decades." A small palm-thatch hut and a cooking fire in a
 * clearing; Onoda stands guard beside it. A tear-off calendar above flies from 1946 to 1973, and as the
 * years go by his uniform fades and gathers patches and his hair greys (Onoda `age` 0 → 1, tied to the year).
 */
export const Beat06Decades: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const fast = sfxLocal(6, "pages", 66);
  const flips = flipsFrom(fast);
  const year = yearAt(f, FIRST, flips);
  const age = Math.max(0, Math.min(1, (year - FIRST) / (LAST - FIRST)));
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[560, 1200]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <JungleBackdrop f={f} ground={GROUND} />
          <Hut x={250} y={GROUND + 10} scale={1.25} fire={(f / 12) % 1} />
          <Onoda x={760} y={GROUND} scale={1.85} facing="left" age={age} pose="shake" phase={0} />
          <Fronds f={f} />
          <Canopy f={f} />
        </Layer>
      </PushIn>
      <Layer>
        <YearCalendar x={475} y={300} f={f} first={FIRST} flips={flips} />
      </Layer>
    </Paper>
  );
};
