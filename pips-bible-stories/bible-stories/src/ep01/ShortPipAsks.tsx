import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Pip } from "../kit/Pip";
import { blinkAt, dropY, keys, ramp, wave } from "../episode/anim";
import { Bloom } from "./scenes/common";
import {
  CoverWorld,
  FadeIn,
  Overlay,
  PlanAudio,
  planMouth,
  planSeg,
  ep01Src,
  ReframedEp01,
  SHORT2,
  ShortProps,
  VDayCard,
  wordAt,
} from "./shortKit";

// Ep01Short2: Short 2 "Pip Asks: How was there light before the sun?" (1080x1920 @ 30 fps), planned in
// shorts-timeline.json "S2". Answer from Gen 1:3-5 and 1:14-19: God made light on day one and the sun on day four;
// the light came from God. God is shown only as light. Nothing is in the sky except in the Day 4 block.
//   S2.1  Pip asks, in the Day 1 light (Ep01 beat 2.4, no sun), under the cover's hook lettering (frame 0 = cover)
//   S2.2  "On the very first day..." the dark Before (Ep01 beat 1), then "Let there be light": the light dissolves in
//         (Ep01 beat 2.2); the Day 1 card
//   S2.3  "The sun came later... on day four": Ep01 beat 5.1, the sun rises; the Day 4 card
//   S2.4  "...It came from God!": back in the Day 1 light (Ep01 2.2, slowed), a soft wash of light from above
//   S2.5  Pip's reaction in the finished world (the Short 1 cover world), then the "Pip's Bible Stories" card

const P = SHORT2;
const XF = P.crossfadeFrames;
const S = (id: string) => planSeg(P, id);
const s21 = S("S2.1");
const s22 = S("S2.2");
const s23 = S("S2.3");
const s24 = S("S2.4");
const s25 = S("S2.5");
const card = S("CARD");
const voEnd = (s: typeof s21) => (s.voStartFrame as number) + Math.ceil((s.voDurationSec as number) * P.fps);
export const SHORT2_FRAMES = P.durationFrames;

// ---------------------------------------------------------------- S2.1: the question (Ep01 2.4, Day 1 light)
// Ep01 source frames are derived from timeline.json segments (ep01Src throws if a range leaves its segments).
const ASK_LEN = s22.startFrame + XF - s21.startFrame;
// Ep01 2.4 +24: Pip front, amazed, in the divided light; the episode's Day 1 card (out at 2.4 +0..+18) has gone.
// Reads into 2.5 (Pip nods), never past the end of beat 2.
const ASK_SRC = ep01Src("2.4", 24, ASK_LEN, "2.4", "2.5");
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  // a little closer and framed from the top, so Pip sits centred under the hook lettering; the Day 1 light
  // washes softly down from above (light only: no disc, no hot spot) and breathes a little
  return (
    <AbsoluteFill>
      <ReframedEp01 abs={ASK_SRC + f} fx={940} zoom={1.12} fy={0} mouth={planMouth(s21, s21.startFrame + f)} />
      <AbsoluteFill
        style={{
          background: "linear-gradient(to bottom, rgba(255,206,130,0.85) 0%, rgba(255,196,120,0.55) 55%, rgba(255,190,120,0.15) 100%)",
          mixBlendMode: "soft-light",
        }}
      />
      <Bloom x={620} y={-320} r={1500} opacity={0.75 + 0.05 * Math.sin(f / 22)} />
      <Bloom x={1060} y={760} r={900} opacity={0.4} squashY={1.4} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- S2.2: the first day (dark, then light)
const B22_LEN = s23.startFrame + XF - s22.startFrame;
const FL = wordAt(s22, "light") - s22.startFrame; // "Let there be light"
const DARK_RATE = 0.42;
// Ep01 1.4 +33: Pip hovering in the dark over the waters (Before), played at 0.42x while the dark shows
// (until FL + 18). It must end before 2.1 +10, where the episode's own Day 1 card drops in.
const DARK_SRC = ep01Src("1.4", 33, Math.floor((FL + 18) * DARK_RATE) + 1, "1.4", "1.4", 10);
// Ep01 2.2 +37: the light fills the page, after the episode's Day 1 card has gone; stays inside 2.2.
const LIGHT_SRC = ep01Src("2.2", 37, B22_LEN - FL + 1);
const FirstDay: React.FC = () => {
  const g = useCurrentFrame();
  const fl = FL;
  const mix = ramp(g, fl - 6, fl + 18);
  const firstDay = wordAt(s22, "first") - s22.startFrame;
  return (
    <AbsoluteFill>
      {mix < 1 ? <ReframedEp01 abs={DARK_SRC + Math.floor(g * DARK_RATE)} fx={700} /> : null}
      {mix > 0 ? (
        <AbsoluteFill style={{ opacity: mix }}>
          <ReframedEp01 abs={LIGHT_SRC + Math.max(0, g - fl)} fx={700} />
        </AbsoluteFill>
      ) : null}
      {/* the light pours in from above (God only as light: a wide soft wash, no disc, no figure) */}
      <Bloom x={540} y={-200} r={1250} opacity={0.55 * mix * (1 - 0.4 * ramp(g, fl + 30, fl + 90))} />
      <VDayCard n={1} f={g} inAt={firstDay - 6} outAt={s22.durationFrames - 8} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- S2.3: the sun, on day four (Ep01 5.1)
// Ep01 5.1 +63: the sun rises (first made on Day 4); stays inside 5.1. The episode's own Day 4 card is at stage
// x 370, outside this block's vertical window (fx >= 900).
const SUN_SRC = ep01Src("5.1", 63, s24.startFrame + XF - s23.startFrame);
const DayFour: React.FC = () => {
  const g = useCurrentFrame();
  const god = wordAt(s23, "god") - s23.startFrame; // "God made the sun on day four."
  return (
    <AbsoluteFill>
      <ReframedEp01 abs={SUN_SRC + g} fx={keys(g, [0, s23.durationFrames], [900, 940])} />
      <VDayCard n={4} f={g} inAt={god - 4} outAt={s23.durationFrames - 6} at={[540, 1080]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- S2.4: the light came from God (Ep01 2.2, slowed)
const SOURCE_RATE = 0.24;
// Ep01 2.2 +112: the golden half divides the light from the darkness (played at 0.24x); stays inside 2.2.
const SOURCE_SRC = ep01Src("2.2", 112, Math.floor((s25.startFrame + XF - s24.startFrame) * SOURCE_RATE) + 1);
const Source: React.FC = () => {
  const g = useCurrentFrame();
  const from = wordAt(s24, "came", 0) - s24.startFrame; // "...where that first light came from"
  const god = wordAt(s24, "came", 1) - s24.startFrame; // "It came from God!"
  // the payoff: on "It came from God!" a warm gold-white light floods softly down from above and stays (God shown
  // only as light: full-frame gradients and a very wide blurred bloom, no disc, no shape, no hot spot)
  const pre = ramp(g, from - 10, from + 30);
  const gk = ramp(g, god - 8, god + 36);
  const breathe = 1 + 0.05 * Math.sin(g / 20);
  return (
    <AbsoluteFill>
      <ReframedEp01 abs={SOURCE_SRC + Math.floor(g * SOURCE_RATE)} fx={keys(g, [0, s24.durationFrames], [720, 790])} />
      <AbsoluteFill
        style={{
          opacity: 0.35 * pre + 0.65 * gk,
          background: "linear-gradient(to bottom, rgba(255,214,140,0.95) 0%, rgba(255,204,130,0.7) 55%, rgba(255,196,128,0.3) 100%)",
          mixBlendMode: "soft-light",
        }}
      />
      <AbsoluteFill
        style={{
          opacity: (0.2 * pre + 0.65 * gk) * breathe,
          background:
            "linear-gradient(to bottom, rgba(255,250,232,0.9) 0%, rgba(255,240,205,0.42) 28%, rgba(255,228,180,0.16) 60%, rgba(255,220,170,0) 90%)",
          mixBlendMode: "screen",
        }}
      />
      <Bloom x={540} y={-300} r={1500} opacity={(0.3 * pre + 0.6 * gk) * breathe} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- S2.5 + card: Pip's reaction, the brand card
const Finale: React.FC = () => {
  const g = useCurrentFrame();
  const abs = s25.startFrame + g;
  const c = card.startFrame - s25.startFrame;
  const mouth = planMouth(s25, abs);
  const first = wordAt(s25, "light") - s25.startFrame; // "Light first..."
  const later = wordAt(s25, "later") - s25.startFrame; // "...and the sun later."
  const both = wordAt(s25, "god") - s25.startFrame; // "God made them both!"
  // wings: one up on "Light first", the other on "sun later", both up on "God made them both!", wave on the card
  const wingL = keys(g, [first - 4, first + 6, later - 6, later + 2, both - 4, both + 6, c - 4, c + 6], [40, 115, 115, 50, 50, 120, 120, 66]);
  const wingR = g < c ? keys(g, [later - 4, later + 6, both - 4, both + 6], [40, 115, 115, 120]) : 60 + Math.max(0, wave(g - c, 16, 60));
  const expr: React.ComponentProps<typeof Pip>["expr"] = g < both ? "amazed" : "happy";
  const lift = ramp(g, c - 6, c + 24); // Pip settles lower as the lettering drops in
  return (
    <AbsoluteFill>
      <CoverWorld f={g} span={P.durationFrames - s25.startFrame} />
      <AbsoluteFill>
        {/* off to the left of the sun and its rays' hub (540, 1345), so the rays never frame Pip's head like a halo:
            Pip is never a symbol of God. Lower on the card, under the lettering's ribbon. */}
        <Pip
          x={300}
          y={1120 + 110 * lift + wave(g, 64, 10)}
          scale={1.35 - 0.1 * lift}
          view="front"
          expr={expr}
          mouth={mouth}
          headTilt={g >= both ? wave(g - both, 30, 6) : undefined}
          wingL={wingL}
          wingR={wingR}
          feet="tuck"
          blink={blinkAt(g, 88, 30)}
          scarfAngle={8 + wave(g, 45, 4)}
        />
      </AbsoluteFill>
      {g >= c - 2 ? (
        <AbsoluteFill style={{ transform: `translateY(${dropY(g, c + 4, -900)}px)` }}>
          <Overlay src="short/ep01-short1-brand.png" />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the hook lettering (frame 0 = the cover)
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const end = voEnd(s21);
  const lift = ramp(f, end - 4, end + 22);
  return (
    <Overlay
      src="short/ep01-short2-hook.png"
      style={{ transform: `translateY(${-lift * 760}px) rotate(${-lift * 3}deg)`, opacity: 1 - ramp(f, end + 8, end + 22) }}
    />
  );
};

// ---------------------------------------------------------------- the composition
const blocks: { from: number; to: number; el: React.ReactNode; name: string }[] = [
  { from: s21.startFrame, to: s22.startFrame + XF, el: <Ask />, name: "S2.1 ask" },
  { from: s22.startFrame, to: s23.startFrame + XF, el: <FirstDay />, name: "S2.2 first day" },
  { from: s23.startFrame, to: s24.startFrame + XF, el: <DayFour />, name: "S2.3 day four" },
  { from: s24.startFrame, to: s25.startFrame + XF, el: <Source />, name: "S2.4 from God" },
  { from: s25.startFrame, to: P.durationFrames, el: <Finale />, name: "S2.5 + card" },
];

export const Ep01Short2: React.FC<ShortProps> = ({ muteVo = false }) => (
  <AbsoluteFill style={{ background: "#1B2552" }}>
    {blocks.map((b, i) => (
      <Sequence key={b.name} from={b.from} durationInFrames={b.to - b.from} name={b.name}>
        {i === 0 ? b.el : <FadeIn xf={XF}>{b.el}</FadeIn>}
      </Sequence>
    ))}
    <Sequence from={0} durationInFrames={voEnd(s21) + 24} name="hook">
      <Hook />
    </Sequence>
    <PlanAudio plan={P} muteVo={muteVo} />
  </AbsoluteFill>
);
