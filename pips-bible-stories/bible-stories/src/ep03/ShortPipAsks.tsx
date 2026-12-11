import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Pip } from "../kit/Pip";
import { blinkAt, dropY, keys, ramp, wave } from "../episode/anim";
import {
  BRAND,
  CoverWorld,
  ep03Src,
  FadeIn,
  Overlay,
  PlanAudio,
  planMouth,
  planSeg,
  ReframedEp03,
  SHORT2,
  ShortProps,
  wordAt,
} from "./shortKit";
import { ShortZoomCap } from "./scenes/common";
import { segById } from "./timeline";

// Ep03Short2: Short 2 "Pip Asks: Where Was the Water?" (1080x1920 @ 30 fps), planned in shorts-timeline.json "S2".
// Answer from Gen 6:14, 6:17-18, 6:22: God told Noah, Noah could not see any water yet, he trusted God and obeyed.
// God only as light; no water, rain or clouds anywhere.
//   S2.1  Pip asks, puzzled (Ep03 beat 11.1's thinking Pip, slowed; the finished ark small on the dry field behind),
//         under the hook lettering (frame 0 = cover, with {"cover": true} or without: the hook is on from frame 0)
//   S2.2  "...God told Noah that He would bring a flood of waters on the earth.": Ep03 3.1-3.2 (the warm light from
//         above comes down on Noah on the Short's "God"; the flood is only said, never shown)
//   S2.3  "So God said, 'Make a ship of gopher wood.'": Ep03 4.1 (the wood pops up on "gopher"), then "And God
//         promised to keep Noah's family safe inside.": Ep03 3.3 (the family pops in on "family", the soft glow
//         settles on them on "safe"; the beat's camera capped at zoom 1 so the whole family fits the window)
//   S2.4  "Noah could not see any water yet. But he trusted God...": Ep03 8.2-8.3 (Noah looks up at the clear sky;
//         the light from above comes on "trusted"), the window following Noah
//   S2.5  Pip's happy realisation in the Short 1 cover world (x 300), then the "Pip's Bible Stories" card
// Re-framing only crops the episode frame (fx = episode frame x); Pip is kept out of every crop that holds the light
// from above (3.x: Pip stands right of Noah's light; 8.3: Pip is on the stump far left).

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

// ---------------------------------------------------------------- S2.1: the question (Ep03 11.1, thinking)
const ASK_LEN = s22.startFrame + XF - s21.startFrame;
// B11BigIdea: 11.1 @108-169 Pip thinks, a wing to his chin ("seemed strange"); played at ASK_RATE so the whole ask
// stays in it (11.2's glow starts after it).
const ASK_FROM = 108;
const ASK_RATE = 0.29;
const ASK_SRC = ep03Src("11.1", ASK_FROM, Math.floor(ASK_LEN * ASK_RATE) + 1);
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ReframedEp03
      abs={ASK_SRC + Math.floor(f * ASK_RATE)}
      fx={keys(f, [0, ASK_LEN], [860, 840])}
      mouth={planMouth(s21, s21.startFrame + f)}
    />
  );
};

// ---------------------------------------------------------------- S2.2: "God told Noah..." (Ep03 3.1-3.2)
const B22_LEN = s23.startFrame + XF - s22.startFrame;
const GOD_SHORT = wordAt(s22, "God") - s22.startFrame;
// B3GodSpeaks: the light comes down on "God" (beat 3 @32). The Short's "God" comes later, so the shot runs slowed
// until then and at speed after; it stays inside 3.1-3.2 (the family pops in on 3.3).
const GOD_EP = 32;
const SPEAK_SPAN = GOD_EP + (B22_LEN - GOD_SHORT) + 1;
const SPEAK_SRC = ep03Src("3.1", 0, SPEAK_SPAN, "3.1", "3.2");
const Speak: React.FC = () => {
  const g = useCurrentFrame();
  const rel = Math.floor(keys(g, [0, GOD_SHORT, B22_LEN], [0, GOD_EP, GOD_EP + B22_LEN - GOD_SHORT]));
  // Noah stands under the light at stage x 860 (frame x ~840 -> ~890 under the beat's push-in); Pip (stage x 1235)
  // stays right of the window's edge.
  return <ReframedEp03 abs={SPEAK_SRC + rel} fx={keys(g, [0, B22_LEN], [850, 885])} />;
};

// ---------------------------------------------------------------- S2.3: the gopher wood (4.1), then "safe" (3.3)
const B23_LEN = s24.startFrame + XF - s23.startFrame;
const AND_SHORT = wordAt(s23, "And") - s23.startFrame;
const WOOD_LEN = AND_SHORT - 16; // the wood shot ends just after "wood", before "And God promised"
// B4MakeAShip: the logs pop on "gopher" (4.1 @70-72); the Short's "gopher" lands 1 frame earlier, so 4.1 +1 at speed.
const GOPHER_SHORT = wordAt(s23, "gopher") - s23.startFrame;
const WOOD_SRC = ep03Src("4.1", 72 - GOPHER_SHORT, WOOD_LEN + XF);
const Wood: React.FC = () => {
  const g = useCurrentFrame();
  // the light (stage 760), the planks and saw, and Noah (stage 930); Pip only flies in on 4.2, off to the right
  return <ReframedEp03 abs={WOOD_SRC + g} fx={keys(g, [0, WOOD_LEN + XF], [860, 920])} />;
};
const SAFE_LEN = B23_LEN - WOOD_LEN;
const SAFE_SHORT = wordAt(s23, "safe") - s23.startFrame - WOOD_LEN;
// B3GodSpeaks: the glow settles on the family on "safe" (beat 3 @339); runs at speed to it, then slowed so it ends
// inside 3.3 (beat 4 is a new shot).
const SAFE_EP = segById("3.1").startFrame + 339;
const B3_LAST = segById("3.3").startFrame + segById("3.3").durationFrames - 1;
const SAFE_FROM = ep03Src("3.3", SAFE_EP - SAFE_SHORT - segById("3.3").startFrame, B3_LAST - (SAFE_EP - SAFE_SHORT) + 1);
const Safe: React.FC = () => {
  const h = useCurrentFrame();
  const abs = Math.floor(keys(h, [0, SAFE_SHORT, SAFE_LEN - 1], [SAFE_FROM, SAFE_EP, B3_LAST]));
  // the family by the house (stage x 1390-1790) is wider than the window at the beat's zoom (~1.1), which cut a face
  // at an edge, so the scene camera is capped at zoom 1 and held at stage x 960 (ShortZoomCap: frame x = stage x, as
  // Ep02's two-shots) and the window sits on the family; Pip (stage x 1235, ~60 px wide) stays left of its edge.
  return (
    <ShortZoomCap.Provider value={1}>
      <ReframedEp03 abs={abs} fx={1600} />
    </ShortZoomCap.Provider>
  );
};

// ---------------------------------------------------------------- S2.4: Noah trusted God (Ep03 8.2-8.3)
const B24_LEN = s25.startFrame + XF - s24.startFrame;
const TRUSTED_SHORT = wordAt(s24, "trusted") - s24.startFrame;
// B8DryLand: "trusted" @ 8.3 +94 (the light comes in 8.3 +80..+115). At speed up to "trusted", then slowed so the
// shot ends inside 8.3 (in 8.4 the camera swings to Pip).
const B8 = segById("8.1").startFrame;
const B83 = segById("8.3").startFrame - B8;
const TRUST_EP = B83 + 94;
const B83_LAST = segById("8.4").startFrame - 1 - B8;
const TRUST_FROM = TRUST_EP - TRUSTED_SHORT; // beat-8-relative
const TRUST_SRC = ep03Src("8.2", B8 + TRUST_FROM - segById("8.2").startFrame, B83_LAST - TRUST_FROM + 1, "8.2", "8.3");
// Noah (stage x 1010) in frame x under B8DryLand's camera (zoom / cx keys copied from it): the window follows him,
// so Pip (stage x 600, on the stump) stays out of the crop that holds the light from above.
const B8_B2 = segById("8.2").startFrame - B8;
const B8_B4 = segById("8.4").startFrame - B8;
const noahFrameX = (r: number) => {
  const t = [0, 70, 150, B8_B2 + 20, B8_B2 + 90, B83 + 40, B8_B4];
  const zoom = keys(r, t, [1.06, 1.03, 1.0, 1.0, 1.1, 1.16, 1.14]);
  const cx = keys(r, t, [900, 860, 960, 960, 1080, 1000, 860]);
  return 960 + (1010 - cx) * zoom;
};
const Trust: React.FC = () => {
  const g = useCurrentFrame();
  const r = keys(g, [0, TRUSTED_SHORT, B24_LEN - 1], [TRUST_FROM, TRUST_EP, B83_LAST]);
  return <ReframedEp03 abs={TRUST_SRC + Math.floor(r - TRUST_FROM)} fx={noahFrameX(r) + 20} />;
};

// ---------------------------------------------------------------- S2.5 + card: Pip's realisation, the brand card
const Finale: React.FC = () => {
  const g = useCurrentFrame();
  const abs = s25.startFrame + g;
  const c = card.startFrame - s25.startFrame;
  const mouth = planMouth(s25, abs);
  const trusted = wordAt(s25, "trusted") - s25.startFrame; // "Noah trusted God..."
  const strange = wordAt(s25, "strange") - s25.startFrame; // "...even when it seemed strange!"
  const wingL = keys(g, [trusted - 4, trusted + 6, strange - 6, strange + 4, c - 4, c + 6], [40, 100, 100, 125, 125, 66]);
  const wingR = g < c ? keys(g, [trusted - 4, trusted + 6, strange - 6, strange + 4], [40, 100, 100, 125]) : 60 + Math.max(0, wave(g - c, 16, 60));
  const expr: React.ComponentProps<typeof Pip>["expr"] = g < strange - 4 ? "amazed" : "happy";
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
          headTilt={g >= strange ? wave(g - strange, 30, 6) : undefined}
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
      src="short/ep03-short2-hook.png"
      style={{ transform: `translateY(${-lift * 760}px) rotate(${-lift * 3}deg)`, opacity: 1 - ramp(f, end + 8, end + 22) }}
    />
  );
};

// ---------------------------------------------------------------- the composition
const W = s23.startFrame + WOOD_LEN; // the wood -> family crossfade
const blocks: { from: number; to: number; el: React.ReactNode; name: string }[] = [
  { from: s21.startFrame, to: s22.startFrame + XF, el: <Ask />, name: "S2.1 ask" },
  { from: s22.startFrame, to: s23.startFrame + XF, el: <Speak />, name: "S2.2 God told Noah" },
  { from: s23.startFrame, to: W + XF, el: <Wood />, name: "S2.3 gopher wood" },
  { from: W, to: s24.startFrame + XF, el: <Safe />, name: "S2.3 family safe" },
  { from: s24.startFrame, to: s25.startFrame + XF, el: <Trust />, name: "S2.4 Noah trusted God" },
  { from: s25.startFrame, to: P.durationFrames, el: <Finale />, name: "S2.5 + card" },
];

export const Ep03Short2: React.FC<ShortProps> = ({ muteVo = false }) => (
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
