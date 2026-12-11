import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Pip } from "../kit/Pip";
import { WorldPiece } from "../kit/WorldPiece";
import { blinkAt, clamp01, dropY, flap, keys, lerp, lin, popScale, qbez, ramp, wave } from "../episode/anim";
import { Animal } from "./scenes/common";
import { ArkRig } from "./scenes/lateKit";
import { BRAND, FILL, Overlay, PlanAudio, planMouth, planSeg, SHORT3, ShortProps, SW } from "./shortKit";

// Ep04Short3: Short 3 "Memory Verse: Genesis 8:1" (1080x1920 @ 30 fps), planned in shorts-timeline.json "S3". Same
// design as Ep01-sp01's Short 3 (src/sp01/ShortMemoryVerse.tsx: the 7-line card), with Ep04's verse and world.
// Genesis 8:1, first clause (WEB, verbatim; the WEB's ";" closed with a period, as the episode's verse card) on a
// paper card, the one place in Ep04 where words are shown as they are spoken.
//   S3.1  the narrator reads it (Ep04 12.3's VO, reused): the card's faint words light up one by one, word-timed
//         from the alignment; the "Genesis 8:1" pill pulses on the reference. Frame 0 (hook lettering on) = cover.
//   S3.2  Pip: "Now you try! Say it with me!" (the words are wiped off the card, with a soft paper rustle)
//   S3.3  the verse again, slower: each word appears on the card as it is spoken, then the reference
//   S3.4  Pip: "You did it! Great job!"   CARD  the "Pip's Bible Stories" lettering drops in above the card
// The world is the dry ground after the flood by day, built from the episode's pieces: the ark resting with its door
// open and ramp down, an olive tree, a pair of lambs, new sprouts; a clear sky (no sun, no rain, no water, no light
// source: nothing to halo Pip, who stands on dry ground).

const P = SHORT3;
const S = (id: string) => planSeg(P, id);
const s31 = S("S3.1");
const s32 = S("S3.2");
const s33 = S("S3.3");
const s34 = S("S3.4");
const card = S("CARD");
export const SHORT3_FRAMES = P.durationFrames;

/** Genesis 8:1 (first clause), WEB, as shown on the card (7 lines). Word i matches verseWords[i] of S3.1 and S3.3. */
const VERSE_LINES = [
  ["God", "remembered"],
  ["Noah,", "all"],
  ["the", "animals,"],
  ["and", "all", "the"],
  ["livestock", "that"],
  ["were", "with", "him"],
  ["in", "the", "ship."],
];
const VERSE = VERSE_LINES.flat();
const read = (s: typeof s31) => {
  const idx = s.verseWords as number[];
  const ws = s.words ?? [];
  return { t: idx.map((i) => ws[i].startFrame), e: idx.map((i) => ws[i].endFrame), ref: s.refFrame as number };
};
const R1 = read(s31);
const R2 = read(s33);
const WIPE = s32.startFrame + 4; // the first read's words are wiped (paper-rustle at S3.2's start)

const FONT = "'Arial Rounded MT Bold','SF Pro Rounded',ui-rounded,'Nunito','Varela Round',system-ui,sans-serif";
const INK = "#1F3F52";

// ---------------------------------------------------------------- the world: the dry ground after the flood, vertical
const DryGround: React.FC<{ f: number }> = ({ f }) => {
  const fx = keys(f, [0, P.durationFrames], [940, 990]);
  const k = lerp(1.0, 1.04, clamp01(f / P.durationFrames));
  return (
    <AbsoluteFill style={{ overflow: "hidden", transformOrigin: "540px 1400px", transform: `scale(${k})` }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1920,
          height: 1080,
          transformOrigin: "0 0",
          transform: `translate(${SW / 2 - fx * FILL}px, 0px) scale(${FILL})`,
        }}
      >
        <WorldPiece name="sky/day" />
        <WorldPiece name="weather/cloud-a" x={760 + wave(f, 600, 20)} y={170} scale={0.42} />
        <WorldPiece name="weather/cloud-c" x={1230 + wave(f, 640, 20, 1)} y={120} scale={0.38} />
        <WorldPiece name="dryland/hills-far" />
        <WorldPiece name="dryground/olive-tree" x={720} y={805} scale={0.62} rotate={wave(f, 160, 1)} />
        <WorldPiece name="dryground/ground" />
        <WorldPiece name="ark/shadow" x={1170} y={800} scale={0.34} />
        <ArkRig x={1170} y={800} scale={0.34} doorOpen ramp roofLift={1} window="open" />
        <Animal kind="lamb" x={800} y={965} s={0.5} f={f} />
        <Animal kind="lamb" x={870} y={980} s={0.46} flipX f={f + 37} />
        <WorldPiece name="dryground/sprouts" x={1010} y={1010} scale={0.9} rotate={wave(f, 90, 2)} />
        <WorldPiece name="dryground/sprouts" x={1250} y={1040} scale={0.8} rotate={wave(f, 96, 2, 1)} flipX />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the verse card
const PaperGrain: React.FC = () => (
  <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, borderRadius: 36, mixBlendMode: "multiply", opacity: 0.22 }}>
    <filter id="vgrain3">
      <feTurbulence type="fractalNoise" baseFrequency="0.9 0.35" numOctaves={3} seed={17} />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#vgrain3)" />
  </svg>
);

type WordLook = { opacity: number; scale: number; hi: number };

/** How word i looks at frame f: faint -> lit on the first read; wiped; pops in on the second read. */
function wordLook(i: number, f: number, cover: boolean): WordLook {
  const cur = (R: typeof R1) => {
    const a = R.t[i] - 2;
    const b = i < VERSE.length - 1 ? R.t[i + 1] - 2 : R.e[i] + 10;
    return f >= a && f < b ? ramp(f, a, a + 4) * (1 - ramp(f, b - 3, b + 3)) : 0;
  };
  if (cover) return { opacity: 1, scale: 1, hi: 0 };
  if (f < WIPE) {
    const lit = ramp(f, R1.t[i] - 3, R1.t[i] + 3);
    return { opacity: 0.3 + 0.7 * lit, scale: 1 + 0.05 * cur(R1), hi: cur(R1) };
  }
  if (f < R2.t[0] - 4) return { opacity: 1 - ramp(f, WIPE, WIPE + 14), scale: 1, hi: 0 };
  const p = popScale(f, R2.t[i] - 3);
  return { opacity: clamp01(p * 1.4), scale: p * (1 + 0.05 * cur(R2)), hi: cur(R2) };
}

const VerseCard: React.FC<{ f: number; cover: boolean }> = ({ f, cover }) => {
  let i = 0;
  const refOn = (R: typeof R1) => Math.sin(Math.PI * lin(f, R.ref - 2, R.ref + 26));
  const pulse = cover ? 0 : Math.max(f < WIPE ? refOn(R1) : 0, f >= WIPE ? refOn(R2) : 0);
  return (
    <div
      style={{
        position: "relative",
        width: 940,
        padding: "54px 40px 46px",
        boxSizing: "border-box",
        borderRadius: 44,
        background: "#6FA9C2",
        boxShadow: "-4px 14px 22px rgba(24,52,66,0.4)",
      }}
    >
      <div style={{ position: "absolute", inset: 16, borderRadius: 34, background: "#FAF0DA", overflow: "hidden" }}>
        <PaperGrain />
      </div>
      <div style={{ position: "relative", fontFamily: FONT, fontWeight: 700, fontSize: 72, lineHeight: "82px", color: INK, textAlign: "center" }}>
        {VERSE_LINES.map((line, li) => (
          <div key={li} style={{ whiteSpace: "nowrap" }}>
            {line.map((w) => {
              const k = i++;
              const L = wordLook(k, f, cover);
              return (
                <span
                  key={k}
                  style={{
                    display: "inline-block",
                    margin: "0 9px",
                    padding: "0 10px",
                    borderRadius: 22,
                    opacity: L.opacity,
                    transform: `scale(${L.scale})`,
                    background: `rgba(246,200,96,${(0.85 * L.hi).toFixed(3)})`,
                    textShadow: "0 2px 0 rgba(255,255,255,0.35)",
                  }}
                >
                  {w}
                </span>
              );
            })}
          </div>
        ))}
        <div style={{ marginTop: 26 }}>
          <span
            style={{
              display: "inline-block",
              padding: "6px 40px 10px",
              borderRadius: 50,
              background: "#EFBE5C",
              fontSize: 64,
              lineHeight: "80px",
              transform: `scale(${1 + 0.1 * pulse})`,
              boxShadow: `0 0 ${Math.round(30 * pulse)}px rgba(255,214,120,${(0.9 * pulse).toFixed(2)}), -2px 5px 8px rgba(58,36,24,0.25)`,
            }}
          >
            Genesis 8:1
          </span>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- the composition
export const Ep04Short3: React.FC<ShortProps> = ({ muteVo = false, cover = false }) => {
  const f = useCurrentFrame();
  const t0 = R1.t[0];
  const c = card.startFrame;

  // hook lettering: on at frame 0 (the cover), lifts away just before the verse begins
  const lift = ramp(f, t0 - 30, t0 - 6);
  // the card: under the hook (cover), up to centre for the reads, then down and smaller under the brand lettering
  const up = ramp(f, t0 - 28, t0 - 2);
  const down = ramp(f, c - 4, c + 22);
  const cardY = lerp(lerp(925, 770, up), 1085, down); // card centre (it is ~800 px tall at scale 1: 7 lines)
  const cardS = lerp(lerp(0.58, 1.0, up), 0.6, down); // the cover card clears the hook and Pip
  const cardRot = wave(f, 150, 0.6);

  // Pip below the card; nods with the words; speaks S3.2 / S3.4; moves to the corner and waves on the card
  const mouth = planMouth(s32, f) || planMouth(s34, f);
  const inRead = (f >= t0 && f < WIPE) || (f >= R2.t[0] && f < (s33.voStartFrame as number) + Math.ceil((s33.voDurationSec as number) * P.fps));
  let expr: React.ComponentProps<typeof Pip>["expr"] = "happy";
  let wingL = 30 + wave(f, 50, 4);
  let wingR = 30 + wave(f, 50, 4, 1);
  let headTilt: number | undefined = inRead ? wave(f, 26, 6) : wave(f, 70, 3);
  if (f >= s32.startFrame && f < s33.startFrame) {
    expr = f < s32.startFrame + 30 ? "amazed" : "happy";
    wingL = keys(f, [s32.startFrame, s32.startFrame + 10, s33.startFrame - 6, s33.startFrame + 6], [30, 125, 125, 40]);
    wingR = wingL;
    headTilt = 8;
  }
  if (f >= s34.startFrame) {
    wingL = 95 + wave(f, 14, 30);
    wingR = 95 + wave(f, 14, 30, 0.5);
    headTilt = wave(f, 30, 6);
  }
  const hop = ramp(f, c - 2, c + 26, (x) => 1 - Math.pow(1 - x, 2));
  const [px, py] = hop <= 0 ? [540, 1480] : hop >= 1 ? [880, 1490] : qbez(hop, [540, 1480], [760, 1300], [880, 1490]);
  const flying = hop > 0 && hop < 1;
  if (flying) {
    wingL = flap(f, 8, 20, 130);
    wingR = flap(f, 8, 20, 130, 0.6);
  } else if (hop >= 1) {
    wingL = 30 + wave(f, 50, 4);
    wingR = 60 + Math.max(0, wave(f - c, 16, 60)); // waves goodbye
  }
  const pScale = lerp(1.1, 0.9, hop);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <DryGround f={f} />
      <AbsoluteFill>
        <WorldPiece name="land/contact-shadow" x={px} y={py + 4} scale={0.8 * pScale} opacity={flying ? 0 : 0.5} />
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 540 - 470,
          top: cardY,
          width: 940,
          transformOrigin: "50% 50%",
          transform: `translateY(-50%) scale(${cardS}) rotate(${cardRot}deg)`,
        }}
      >
        <VerseCard f={f} cover={cover} />
      </div>
      <AbsoluteFill>
        <Pip
          x={px}
          y={py + (flying ? 0 : wave(f, 70, 2))}
          scale={pScale}
          view="front"
          expr={expr}
          mouth={mouth}
          headTilt={headTilt}
          wingL={wingL}
          wingR={wingR}
          feet={flying ? "tuck" : "stand"}
          blink={blinkAt(f, 94, 20)}
          scarfAngle={8 + wave(f, 45, 4)}
        />
      </AbsoluteFill>
      {f < t0 ? (
        <Overlay
          src="short/ep04-short3-hook.png"
          style={{ transform: `translateY(${-lift * 760}px) rotate(${-lift * 3}deg)`, opacity: 1 - ramp(f, t0 - 18, t0 - 4) }}
        />
      ) : null}
      {f >= c - 2 ? (
        <AbsoluteFill style={{ transform: `translateY(${dropY(f, c + 4, -900)}px)` }}>
          <Overlay src={BRAND} />
        </AbsoluteFill>
      ) : null}
      <Sequence from={0} layout="none" name="audio">
        <PlanAudio plan={P} muteVo={muteVo} />
      </Sequence>
    </AbsoluteFill>
  );
};
