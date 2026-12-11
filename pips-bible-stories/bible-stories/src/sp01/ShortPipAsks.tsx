import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Pip } from "../kit/Pip";
import { blinkAt, dropY, keys, ramp, wave } from "../episode/anim";
import {
  BRAND,
  CoverWorld,
  FadeIn,
  Overlay,
  PlanAudio,
  planMouth,
  planSeg,
  ReframedSp01,
  SHORT2,
  ShortProps,
  sp01Src,
  wordAt,
} from "./shortKit";
import { segById } from "./timeline";

// Sp01Short2: Short 2 "Pip Asks: Why Were the Shepherds So Happy?" (1080x1920 @ 30 fps), planned in
// shorts-timeline.json "S2". Answer from Luke 2:9-11: the angel's good news of great joy, a Savior born that day.
// God only as light (the glory light from above over the shepherds); angels faceless; no star of Bethlehem.
//   S2.1  Pip asks, puzzled, a wing to his chin, in the Short 1 cover world (the shepherds' hillside at night), under
//         the hook lettering (frame 0 = cover, with {"cover": true} or without: the hook is on from frame 0)
//   S2.2  "...An angel came to them, and said to them, 'Don't be afraid...'": sp01 5.1-5.3 at speed (the angel fades in
//         at the right as the Short says "angel"; the window pans from the shepherds to the angel and back)
//   S2.3  "...a baby was born that day, in David's city, 'a Savior...'": sp01 3.2, slowed (the baby in the manger,
//         Mary kneeling beside him; lamplight only, no glow on the baby)
//   S2.4  "That's why they were so happy! God had sent a Savior...": sp01 6.1-6.2 (the host fills the sky, the
//         shepherds lift their hands)
//   S2.5  Pip's happy realisation in the cover world (x 300), then the "Pip's Bible Stories" card
// Re-framing only crops the episode frame (fx = episode frame x). Pip sits on his rock at the far left of beats 5-6
// (frame x ~190), outside every crop that holds the glory light; he is not in beat 3's shelter until 3.5.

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

// ---------------------------------------------------------------- S2.1: the question (Pip in the cover world)
const ASK_LEN = s22.startFrame + XF - s21.startFrame;
const W_HMM = wordAt(s21, "Hmm") - s21.startFrame;
const W_WHY = wordAt(s21, "why") - s21.startFrame;
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  // frame 0 (the cover): curious, eyes open; "Hmm...": a wing to his chin, head tilted (thinking); "why were the
  // shepherds so happy?": curious, wings out
  const think = f >= W_HMM - 6 && f < W_WHY - 4;
  const expr: React.ComponentProps<typeof Pip>["expr"] = think ? "thinking" : "curious";
  const wingR = f < W_WHY - 4 ? keys(f, [W_HMM - 6, W_HMM + 4], [60, 110]) : keys(f, [W_WHY - 4, W_WHY + 8], [110, 96]) + wave(f, 22, 6);
  const wingL = f < W_WHY - 4 ? 40 + wave(f, 50, 3) : keys(f, [W_WHY - 4, W_WHY + 8], [40, 96]) + wave(f, 22, 6, 0.5);
  return (
    <AbsoluteFill>
      <CoverWorld f={f} span={ASK_LEN + 60} />
      <AbsoluteFill>
        <Pip
          x={300}
          y={1120 + wave(f, 64, 12)}
          scale={1.5}
          view="front"
          expr={expr}
          mouth={planMouth(s21, s21.startFrame + f)}
          headTilt={think ? -8 + wave(f, 70, 3) : 6 + wave(f, 60, 2)}
          wingL={wingL}
          wingR={wingR}
          feet="tuck"
          blink={blinkAt(f, 97, 40)}
          scarfAngle={8 + wave(f, 45, 4)}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- S2.2: the angel's good news (sp01 5.1-5.3)
const B22_LEN = s23.startFrame + XF - s22.startFrame;
// B5Angel: the angel fades in at the right over 5.1's first half; from 5.1 +ANGEL_FROM the fade lands near the
// Short's "angel". At speed throughout; stays inside 5.1-5.3 (5.4's card of the manger comes later).
const ANGEL_FROM = 10;
const ANGEL_SRC = sp01Src("5.1", ANGEL_FROM, B22_LEN, "5.1", "5.3");
const ANGEL_W = wordAt(s22, "angel") - s22.startFrame;
const DONT_W = wordAt(s22, "Don") - s22.startFrame;
const Angel: React.FC = () => {
  const g = useCurrentFrame();
  // the shepherds by the fire (elder ~660, young ~1040) -> the angel (frame x ~1540) on "angel" -> back to the
  // shepherds as they calm down on "Don't be afraid"
  const fx = keys(g, [0, ANGEL_W - 20, ANGEL_W + 30, DONT_W + 40, DONT_W + 110, B22_LEN], [850, 850, 1540, 1540, 900, 905]);
  return <ReframedSp01 abs={ANGEL_SRC + g} fx={fx} />;
};

// ---------------------------------------------------------------- S2.3: the baby in the manger (sp01 3.2, slowed)
const B23_LEN = s24.startFrame + XF - s23.startFrame;
const B32 = segById("3.2");
const BABY_FROM = 18; // 3.2 opens on the end of the dissolve from the inn street
const BABY_RATE = (B32.durationFrames - BABY_FROM - 2) / B23_LEN;
const BABY_SRC = sp01Src("3.2", BABY_FROM, Math.floor(B23_LEN * BABY_RATE) + 1);
const Baby: React.FC = () => {
  const g = useCurrentFrame();
  // Mary kneeling (frame x ~600-810) and the manger (~800-1120) as beat 3's camera pushes in toward the baby;
  // Joseph stays just right of the window
  return <ReframedSp01 abs={BABY_SRC + Math.floor(g * BABY_RATE)} fx={keys(g, [0, B23_LEN], [860, 900])} />;
};

// ---------------------------------------------------------------- S2.4: so happy (sp01 6.1-6.2)
const B24_LEN = s25.startFrame + XF - s24.startFrame;
const HAPPY_FROM = segById("6.2").startFrame - 40 - segById("6.1").startFrame;
const HAPPY_SRC = sp01Src("6.1", HAPPY_FROM, B24_LEN, "6.1", "6.2");
const Happy: React.FC = () => {
  const g = useCurrentFrame();
  // the elder and the young shepherd, hands lifted, under the host (Pip on his rock and the boy stay left of the window)
  return <ReframedSp01 abs={HAPPY_SRC + g} fx={keys(g, [0, B24_LEN], [820, 830])} />;
};

// ---------------------------------------------------------------- S2.5 + card: Pip's realisation, the brand card
const Finale: React.FC = () => {
  const g = useCurrentFrame();
  const abs = s25.startFrame + g;
  const c = card.startFrame - s25.startFrame;
  const mouth = planMouth(s25, abs);
  const good = wordAt(s25, "Good") - s25.startFrame; // "Good news for everyone!"
  const wonder = wordAt(s25, "wonder") - s25.startFrame; // "No wonder they were so happy!"
  const wingL = keys(g, [good - 4, good + 6, wonder - 6, wonder + 4, c - 4, c + 6], [40, 110, 110, 125, 125, 66]);
  const wingR = g < c ? keys(g, [good - 4, good + 6, wonder - 6, wonder + 4], [40, 110, 110, 125]) : 60 + Math.max(0, wave(g - c, 16, 60));
  const expr: React.ComponentProps<typeof Pip>["expr"] = g < wonder - 4 ? "amazed" : "happy";
  const lift = ramp(g, c - 6, c + 24); // Pip settles lower as the lettering drops in
  return (
    <AbsoluteFill>
      <CoverWorld f={g + 120} span={P.durationFrames - s25.startFrame + 120} />
      <AbsoluteFill>
        <Pip
          x={300}
          y={1120 + 110 * lift + wave(g, 64, 10)}
          scale={1.35 - 0.1 * lift}
          view="front"
          expr={expr}
          mouth={mouth}
          headTilt={g >= wonder ? wave(g - wonder, 30, 6) : undefined}
          wingL={wingL}
          wingR={wingR}
          feet="tuck"
          blink={blinkAt(g, 88, 30)}
          scarfAngle={8 + wave(g, 45, 4)}
        />
      </AbsoluteFill>
      {g >= c - 2 ? (
        <AbsoluteFill style={{ transform: `translateY(${dropY(g, c + 4, -900)}px)` }}>
          <Overlay src={BRAND} />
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
      src="short/sp01-short2-hook.png"
      style={{ transform: `translateY(${-lift * 760}px) rotate(${-lift * 3}deg)`, opacity: 1 - ramp(f, end + 8, end + 22) }}
    />
  );
};

// ---------------------------------------------------------------- the composition
const blocks: { from: number; to: number; el: React.ReactNode; name: string }[] = [
  { from: s21.startFrame, to: s22.startFrame + XF, el: <Ask />, name: "S2.1 ask" },
  { from: s22.startFrame, to: s23.startFrame + XF, el: <Angel />, name: "S2.2 the angel" },
  { from: s23.startFrame, to: s24.startFrame + XF, el: <Baby />, name: "S2.3 the baby" },
  { from: s24.startFrame, to: s25.startFrame + XF, el: <Happy />, name: "S2.4 so happy" },
  { from: s25.startFrame, to: P.durationFrames, el: <Finale />, name: "S2.5 + card" },
];

export const Sp01Short2: React.FC<ShortProps> = ({ muteVo = false }) => (
  <AbsoluteFill style={{ background: "#1B2346" }}>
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
