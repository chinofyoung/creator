import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Pip } from "../kit/Pip";
import { blinkAt, dropY, keys, ramp, wave } from "../episode/anim";
import {
  BRAND,
  CoverWorld,
  ep04Src,
  FadeIn,
  Overlay,
  PlanAudio,
  planMouth,
  planSeg,
  ReframedEp04,
  SHORT2,
  ShortProps,
  wordAt,
} from "./shortKit";
import { segById } from "./timeline";

// Ep04Short2: Short 2 "Pip Asks: Was Noah Scared?" (1080x1920 @ 30 fps), planned in shorts-timeline.json "S2".
// The honest answer (spec): the Bible doesn't tell us how Noah felt; but Yahweh shut him in (Gen 7:16), the ship
// floated (7:18) and God remembered Noah and the animals (8:1). God only as light; gentle rain only; nothing in the
// water but the ark.
//   S2.1  Pip asks, puzzled, a wing to his chin, in the Short 1 cover world (the ark afloat on a calm sea, the dove
//         with her leaf), under the hook lettering (frame 0 = cover, with {"cover": true} or without)
//   S2.2  "That's a great question, Pip! The Bible doesn't tell us how Noah felt.": Ep04 5.2-5.3 at speed (in the
//         lamplit hold Noah turns to Pip on his beam with a quiet smile; no claim about his feelings)
//   S2.3  "But it tells us that when everyone was inside, Yahweh shut him in.": Ep04 2.1 (the ramp lifts, the light
//         from above comes down and the door swings shut BY ITSELF), slowed until the Short's "shut", then at speed so
//         the door lands with the word; the window holds the door, Pip (on the roof's right end) stays out of it
//   S2.4  "Then the ship floated on the surface of the waters,": Ep04 3.6 (the ark alone on the wide calm sea, gentle
//         rain), then "and God remembered Noah and all the animals.": Ep04 6.1 (the warm light from above comes down
//         on the ark from the Short's "God"; Pip is inside, not in the shot)
//   S2.5  "God kept Noah's family safe. And God takes care of you, too.": Ep04 4.3 (the cosy hold, the family smiles
//         on "dry and safe"; the lamp and Pip on his beam are both outside the window)
//   S2.6  Pip's happy realisation in the cover world (x 300), then the "Pip's Bible Stories" card
// Re-framing only crops the episode frame (fx = episode frame x).

const P = SHORT2;
const XF = P.crossfadeFrames;
const S = (id: string) => planSeg(P, id);
const s21 = S("S2.1");
const s22 = S("S2.2");
const s23 = S("S2.3");
const s24 = S("S2.4");
const s25 = S("S2.5");
const s26 = S("S2.6");
const card = S("CARD");
const voEnd = (s: typeof s21) => (s.voStartFrame as number) + Math.ceil((s.voDurationSec as number) * P.fps);
export const SHORT2_FRAMES = P.durationFrames;

// ---------------------------------------------------------------- S2.1: the question (Pip in the cover world)
const ASK_LEN = s22.startFrame + XF - s21.startFrame;
const W_HMM = wordAt(s21, "Hmm") - s21.startFrame;
const W_WAS = wordAt(s21, "was") - s21.startFrame;
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  // frame 0 (the cover): curious, beak shut (the VO starts at 15); "Hmm...": a wing to his chin, head tilted
  // (thinking); "was Noah scared in the big storm?": curious, wings out
  const think = f >= W_HMM - 6 && f < W_WAS - 4;
  const expr: React.ComponentProps<typeof Pip>["expr"] = think ? "thinking" : "curious";
  const wingR = f < W_WAS - 4 ? keys(f, [W_HMM - 6, W_HMM + 4], [60, 110]) : keys(f, [W_WAS - 4, W_WAS + 8], [110, 96]) + wave(f, 22, 6);
  const wingL = f < W_WAS - 4 ? 40 + wave(f, 50, 3) : keys(f, [W_WAS - 4, W_WAS + 8], [40, 96]) + wave(f, 22, 6, 0.5);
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

// ---------------------------------------------------------------- S2.2: "The Bible doesn't tell us..." (5.2-5.3)
const B22_LEN = s23.startFrame + XF - s22.startFrame;
// B5WasNoahScared: Noah turns to Pip with a quiet smile in 5.2; the camera eases back in 5.3. At speed from 5.2's
// start; stays inside 5.2-5.3 (beat 6 is a new shot).
const TELL_SRC = ep04Src("5.2", 0, B22_LEN, "5.2", "5.3");
const Tell: React.FC = () => {
  const g = useCurrentFrame();
  // Pip on his beam (frame x ~465) and Noah (frame x ~780): both whole; Noah's wife stays right of the window
  return <ReframedEp04 abs={TELL_SRC + g} fx={keys(g, [0, B22_LEN], [610, 600])} />;
};

// ---------------------------------------------------------------- S2.3: "Yahweh shut him in." (2.1)
const B23_LEN = s24.startFrame + XF - s23.startFrame;
const SHUT_SHORT = wordAt(s23, "shut") - s23.startFrame;
// B2DoorShut: 2.1 Everyone@0 inside@35 Then@62 Yahweh@79 shut@98 in@115, door thud @126. Slowed from 2.1's start to
// the Short's "shut", then at speed, so the door swings shut on the word and lands on the thud; stays inside 2.1.
const SHUT_EP = 98;
const DOOR_SRC = ep04Src("2.1", 0, SHUT_EP + (B23_LEN - SHUT_SHORT) + 1);
const Door: React.FC = () => {
  const g = useCurrentFrame();
  const rel = Math.floor(keys(g, [0, SHUT_SHORT, B23_LEN], [0, SHUT_EP, SHUT_EP + B23_LEN - SHUT_SHORT]));
  // the door (frame x ~990 -> ~885 under the beat's camera); Pip sits on the roof's right end (frame x ~1460-1490),
  // outside the window (right edge <= ~1290), so he is never in the crop that holds the light from above.
  return <ReframedEp04 abs={DOOR_SRC + rel} fx={keys(rel, [0, 170], [985, 905])} />;
};

// ---------------------------------------------------------------- S2.4: floated (3.6), then God remembered (6.1)
const B24_LEN = s25.startFrame + XF - s24.startFrame;
const AND_SHORT = wordAt(s24, "and") - s24.startFrame; // "...the waters, and God remembered..."
const FLOAT_LEN = AND_SHORT - 4;
// 3.6: the small ark alone on the wide calm sea in gentle rain (frame x ~900-920); at speed.
const FLOAT_SRC = ep04Src("3.6", 10, FLOAT_LEN + XF);
const Float: React.FC = () => {
  const g = useCurrentFrame();
  return <ReframedEp04 abs={FLOAT_SRC + g} fx={910} />;
};
const REM_LEN = B24_LEN - FLOAT_LEN;
// B6GodRemembered Outside: the light from above starts at 6.1 +8 and is full by +60; from 6.1's start it comes in on
// the Short's "God". At speed; stays inside 6.1 (6.2 cuts inside).
const REM_SRC = ep04Src("6.1", 0, REM_LEN);
const Remember: React.FC = () => {
  const g = useCurrentFrame();
  // the ark (stage x ~980) under the pool of light; Pip is inside the ark, not in this shot
  return <ReframedEp04 abs={REM_SRC + g} fx={keys(g, [0, REM_LEN], [960, 975])} />;
};

// ---------------------------------------------------------------- S2.5: "God kept Noah's family safe." (4.3)
const B25_LEN = s26.startFrame + XF - s25.startFrame;
// B4SafeInside: 4.3 opens on a 50% cream dissolve into the hold; from +16 the family smiles on "dry and safe". At
// speed; stays inside 4.3.
const SAFE_SRC = ep04Src("4.3", 16, B25_LEN);
const Safe: React.FC = () => {
  const g = useCurrentFrame();
  // Noah, his wife, Shem and his wife (frame x ~500-1000, drifting left to ~330-830 under the beat's camera: the window
  // follows them); Pip on his beam (x ~320 -> ~150) and the lamp (x ~1640) stay out
  return <ReframedEp04 abs={SAFE_SRC + g} fx={keys(g, [0, B25_LEN], [740, 580])} />;
};

// ---------------------------------------------------------------- S2.6 + card: Pip's realisation, the brand card
const Finale: React.FC = () => {
  const g = useCurrentFrame();
  const abs = s26.startFrame + g;
  const c = card.startFrame - s26.startFrame;
  const mouth = planMouth(s26, abs);
  const remembered = wordAt(s26, "remembered") - s26.startFrame; // "God remembered Noah..."
  const me = wordAt(s26, "remembers") - s26.startFrame; // "...and God remembers me!"
  const wingL = keys(g, [remembered - 4, remembered + 6, me - 6, me + 4, c - 4, c + 6], [40, 100, 100, 125, 125, 66]);
  const wingR = g < c ? keys(g, [remembered - 4, remembered + 6, me - 6, me + 4], [40, 100, 100, 125]) : 60 + Math.max(0, wave(g - c, 16, 60));
  const expr: React.ComponentProps<typeof Pip>["expr"] = g < me - 4 ? "amazed" : "happy";
  const lift = ramp(g, c - 6, c + 24); // Pip settles lower as the lettering drops in
  return (
    <AbsoluteFill>
      <CoverWorld f={g} span={P.durationFrames - s26.startFrame} />
      <AbsoluteFill>
        <Pip
          x={300}
          y={1120 + 110 * lift + wave(g, 64, 10)}
          scale={1.35 - 0.1 * lift}
          view="front"
          expr={expr}
          mouth={mouth}
          headTilt={g >= me ? wave(g - me, 30, 6) : undefined}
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
      src="short/ep04-short2-hook.png"
      style={{ transform: `translateY(${-lift * 760}px) rotate(${-lift * 3}deg)`, opacity: 1 - ramp(f, end + 8, end + 22) }}
    />
  );
};

// ---------------------------------------------------------------- the composition
const F = s24.startFrame + FLOAT_LEN; // the sea -> light crossfade
const blocks: { from: number; to: number; el: React.ReactNode; name: string }[] = [
  { from: s21.startFrame, to: s22.startFrame + XF, el: <Ask />, name: "S2.1 ask" },
  { from: s22.startFrame, to: s23.startFrame + XF, el: <Tell />, name: "S2.2 the Bible doesn't tell us" },
  { from: s23.startFrame, to: s24.startFrame + XF, el: <Door />, name: "S2.3 Yahweh shut him in" },
  { from: s24.startFrame, to: F + XF, el: <Float />, name: "S2.4 the ship floated" },
  { from: F, to: s25.startFrame + XF, el: <Remember />, name: "S2.4 God remembered Noah" },
  { from: s25.startFrame, to: s26.startFrame + XF, el: <Safe />, name: "S2.5 God kept them safe" },
  { from: s26.startFrame, to: P.durationFrames, el: <Finale />, name: "S2.6 + card" },
];

export const Ep04Short2: React.FC<ShortProps> = ({ muteVo = false }) => (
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
