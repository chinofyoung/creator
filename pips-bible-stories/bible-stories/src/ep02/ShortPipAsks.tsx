import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Pip } from "../kit/Pip";
import { blinkAt, dropY, keys, ramp, wave } from "../episode/anim";
import {
  BRAND,
  CoverWorld,
  ep02Src,
  FadeIn,
  Overlay,
  PlanAudio,
  planMouth,
  planSeg,
  ReframedEp02,
  SHORT2,
  ShortProbe,
  ShortProps,
  wordAt,
} from "./shortKit";
import { ShortZoomCap } from "./scenes/common";
import { segById } from "./timeline";

// Ep02Short2: Short 2 "Pip Asks: Did God stop loving them?" (1080x1920 @ 30 fps), planned in shorts-timeline.json
// "S2". Answer from Gen 3:9 and 3:21: God came looking for them, and made clothes for them. God only as light.
//   S2.1  Pip asks, a little worried (Ep02 beat 11.1's worried look, slowed), under the hook lettering
//         (frame 0 = cover, with {"cover": true} or without: the hook is on from frame 0 either way)
//   S2.2  "When they hid, God called... 'Where are you?'": Ep02 beat 8 (the warm light moving through the trees),
//         timed so they duck behind the leaves on "hid"
//   S2.3  "...God made clothes for them.": Ep02 10.1-10.2, timed so the tunics appear on "clothes"
//   S2.4  "No, Pip. God did not stop loving them...": the same shot runs on (10.2-10.3, a little slowed): smiles,
//         tunics, the light from above
//   S2.5  Pip's happy reaction in the Short 1 cover world (x 300), then the "Pip's Bible Stories" card
// Re-framing only crops the episode frame (zoom 1; S2.2-S2.4 also cap the episode camera, see ShortZoomCap), so
// modesty holds as in the episode; Pip is kept out of the crops that hold the light from above.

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

// ---------------------------------------------------------------- S2.1: the question (Ep02 11.1, worried)
const ASK_LEN = s22.startFrame + XF - s21.startFrame;
// B11BigIdea: 11.1 @30-96 Pip is a little sad ("chose wrong"); played at ASK_RATE so the whole ask stays in it.
const ASK_RATE = 0.32;
const ASK_SRC = ep02Src("11.1", 30, Math.floor(ASK_LEN * ASK_RATE) + 1);
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ReframedEp02
      abs={ASK_SRC + Math.floor(f * ASK_RATE)}
      fx={keys(f, [0, ASK_LEN], [860, 840])}
      mouth={planMouth(s21, s21.startFrame + f)}
    />
  );
};

// ---------------------------------------------------------------- S2.2: "When they hid..." (Ep02 beat 8)
const B22_LEN = s23.startFrame + XF - s22.startFrame;
const HID_SHORT = wordAt(s22, "hid") - s22.startFrame;
// B8WhereAreYou: they duck on "hid" (8.2 @14). Stays inside 8.1-8.3 (Pip only enters in 8.4).
const HIDE_SRC = ep02Src("8.2", 14 - HID_SHORT, B22_LEN, "8.1", "8.3");
const Hide: React.FC = () => {
  const g = useCurrentFrame();
  return (
    <ShortZoomCap.Provider value={1}>
      <ReframedEp02 abs={HIDE_SRC + g} fx={keys(g, [0, B22_LEN], [930, 948])} />
    </ShortZoomCap.Provider>
  );
};

// ---------------------------------------------------------------- S2.3 + S2.4: the clothes (Ep02 10.1-10.3)
const B23_LEN = s24.startFrame + XF - s23.startFrame;
const CLOTHES_SHORT = wordAt(s23, "clothes") - s23.startFrame;
// B10GodStillCares: the tunics appear on "clothes" (10.2 @31)
const CLOTHES_SRC = ep02Src("10.2", 31 - CLOTHES_SHORT, B23_LEN, "10.1", "10.2");
const B24_LEN = s25.startFrame + XF - s24.startFrame;
// S2.4 picks up where S2.3's shot is at S2.4's start and runs on, slowed, to the end of 10.3 (never into 10.4)
const CARE_FROM = CLOTHES_SRC + (s24.startFrame - s23.startFrame);
const CARE_RATE = (segById("10.4").startFrame - 1 - CARE_FROM) / B24_LEN;
const CARE_SRC = ep02Src("10.2", CARE_FROM - segById("10.2").startFrame, Math.floor(B24_LEN * CARE_RATE) + 1, "10.2", "10.3");
// Adam and Eve's two-shot. The two-shots are wider than the 608-px window at the episode's zoom (~1.2), which cut a
// head at each edge, so S2.2-S2.4 cap the episode camera at zoom 1 and hold it at stage x 960 (ShortZoomCap: frame
// x = stage x) and centre the window on the pair (PAIR midpoint 985; B8's pair midpoint 940) with a slow drift.
// Pip, hovering high at the right in 10.x (stage x ~1490), stays out of the crop.
const PAIR_FX = 975;
const PAIR_FX_CLOSE = 990;
const PAIR_FX_END = 978;
const Clothes: React.FC = () => {
  const g = useCurrentFrame();
  return (
    <ShortZoomCap.Provider value={1}>
      <ReframedEp02 abs={CLOTHES_SRC + g} fx={keys(g, [0, B23_LEN], [PAIR_FX, PAIR_FX_CLOSE])} />
    </ShortZoomCap.Provider>
  );
};
const Care: React.FC = () => {
  const g = useCurrentFrame();
  return (
    <ShortZoomCap.Provider value={1}>
      <ReframedEp02 abs={CARE_SRC + Math.floor(g * CARE_RATE)} fx={keys(g, [0, B24_LEN], [PAIR_FX_CLOSE, PAIR_FX_END])} />
    </ShortZoomCap.Provider>
  );
};

// ---------------------------------------------------------------- S2.5 + card: Pip's reaction, the brand card
const Finale: React.FC = () => {
  const g = useCurrentFrame();
  const abs = s25.startFrame + g;
  const c = card.startFrame - s25.startFrame;
  const mouth = planMouth(s25, abs);
  const looking = wordAt(s25, "looking") - s25.startFrame; // "God came looking for them..."
  const loved = wordAt(s25, "loved") - s25.startFrame; // "...He still loved them!"
  const wingL = keys(g, [looking - 4, looking + 6, loved - 6, loved + 4, c - 4, c + 6], [40, 100, 100, 125, 125, 66]);
  const wingR = g < c ? keys(g, [looking - 4, looking + 6, loved - 6, loved + 4], [40, 100, 100, 125]) : 60 + Math.max(0, wave(g - c, 16, 60));
  const expr: React.ComponentProps<typeof Pip>["expr"] = g < loved - 4 ? "amazed" : "happy";
  const lift = ramp(g, c - 6, c + 24); // Pip settles lower as the lettering drops in
  return (
    <AbsoluteFill>
      <CoverWorld f={g} span={P.durationFrames - s25.startFrame} />
      <AbsoluteFill>
        <Pip
          x={300}
          y={1120 + 110 * lift + wave(g, 64, 10)}
          scale={1.35 - 0.1 * lift}
          view="front"
          expr={expr}
          mouth={mouth}
          headTilt={g >= loved ? wave(g - loved, 30, 6) : undefined}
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
      src="short/ep02-short2-hook.png"
      style={{ transform: `translateY(${-lift * 760}px) rotate(${-lift * 3}deg)`, opacity: 1 - ramp(f, end + 8, end + 22) }}
    />
  );
};

// ---------------------------------------------------------------- the composition
const blocks: { from: number; to: number; el: React.ReactNode; name: string }[] = [
  { from: s21.startFrame, to: s22.startFrame + XF, el: <Ask />, name: "S2.1 ask" },
  { from: s22.startFrame, to: s23.startFrame + XF, el: <Hide />, name: "S2.2 where are you" },
  { from: s23.startFrame, to: s24.startFrame + XF, el: <Clothes />, name: "S2.3 clothes" },
  { from: s24.startFrame, to: s25.startFrame + XF, el: <Care />, name: "S2.4 still loved" },
  { from: s25.startFrame, to: P.durationFrames, el: <Finale />, name: "S2.5 + card" },
];

export const Ep02Short2: React.FC<ShortProps> = ({ muteVo = false, probe = false }) => (
  <AbsoluteFill style={{ background: "#1B2552" }}>
    <ShortProbe on={probe}>
      {blocks.map((b, i) => (
        <Sequence key={b.name} from={b.from} durationInFrames={b.to - b.from} name={b.name}>
          {i === 0 ? b.el : <FadeIn xf={XF}>{b.el}</FadeIn>}
        </Sequence>
      ))}
    </ShortProbe>
    <Sequence from={0} durationInFrames={voEnd(s21) + 24} name="hook">
      <Hook />
    </Sequence>
    <PlanAudio plan={P} muteVo={muteVo} />
  </AbsoluteFill>
);
