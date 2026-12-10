import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { ShouldersUpPerson } from "../../kit/ShouldersUpPerson";
import { WorldPiece } from "../../kit/WorldPiece";
import { Frame } from "../../kit/transform";
import { blinkAt, dropY, flap, keys, lerp, popScale, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, FPS, mouthAt, segById } from "../timeline";
import { Bloom, clampCam, Vignette } from "./common";

// Beat 11, recap and memory verse (11.1-11.3). A bright meadow page (the title card's), the sun small in the sky.
// 11.1 Pip asks us "Can you remember what God made on day one?", then waits for the kids to answer (a thinking
// pause, still gently moving). 11.2 (one 19 s line) the seven day cards drop into a fan one by one, each on its
// words ("Light!", "day two", ... "day seven"), and the card being named lifts up while the camera drifts along
// the fan, so the picture keeps changing. Card 6 shows only the lion, so a small round paper badge with Adam and
// Eve's heads (ShouldersUpPerson, clipped at the collarbone, and the badge circle crops above the cut) pops onto
// it on "people". 11.3 the cards sweep away and the Genesis 1:1 memory-verse card drops in; a soft pulse on
// "Genesis 1:1". Pip watches from the corner.

const B = (id: string) => segById(id).startFrame - segById("11.1").startFrame;
const END = beatSpan("11").duration;

const PIP_ASK: [number, number] = [960, 990];
const PIP_CORNER: [number, number] = [1690, 1004];
const CARD_S = 0.8;
/** fan slot for card i (0..6): x, y, rotation */
const slot = (i: number): [number, number, number] => {
  const d = i - 3;
  return [960 + d * 222, 450 + d * d * 11, d * 4];
};

/** The round paper badge with Adam and Eve's heads, in card-local px (centre). */
const PeopleBadge: React.FC<{ s: number; f: number }> = ({ s, f }) => {
  if (s <= 0.01) return null;
  const R = 58;
  // ShouldersUpPerson scale 0.22: the collarbone cut is 36 * 1.5 * 0.22 ~= 12 px below the neck base. With the
  // neck base at y +50 the cut sits at ~ +62, below the circle's bottom (+58), so the circle crops above the cut.
  const PS = 0.22;
  const NECK_Y = 50;
  return (
    <div
      style={{
        position: "absolute",
        left: -104 - R,
        top: 150 - R,
        width: 2 * R,
        height: 2 * R,
        transformOrigin: `${R}px ${R}px`,
        transform: `scale(${s}) rotate(${-6 + wave(f, 90, 2)}deg)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -6,
          top: -6,
          width: 2 * R + 12,
          height: 2 * R + 12,
          borderRadius: "50%",
          background: "#F7ECD6",
          boxShadow: "-3px 5px 8px rgba(58,36,24,0.38)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 2 * R,
          height: 2 * R,
          borderRadius: "50%",
          overflow: "hidden",
          clipPath: `circle(${R}px at ${R}px ${R}px)`,
          background: "radial-gradient(circle at 50% 30%, #FFE9C2 0%, #F6C9A0 55%, #E9A98F 100%)",
          boxShadow: "inset 0 0 0 5px #D8664A",
        }}
      >
        <ShouldersUpPerson who="adam" x={R - 21} y={R + NECK_Y} scale={PS} view="3q" expr="smile" />
        <ShouldersUpPerson who="eve" x={R + 23} y={R + NECK_Y + 1} scale={PS} view="3q" expr="smile" flipX />
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", boxShadow: "inset 0 0 0 5px #D8664A" }} />
      </div>
    </div>
  );
};

export const B11Recap: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b112 = B("11.2");
  const b113 = B("11.3");

  // card cue frames in 11.2: "Light!" @0, "day two" @41, "Day three" @110, "Day four" @202, "Day five" @324,
  // "Day six" @408, "day seven" @492
  const CUES = [0, 41, 110, 202, 324, 408, 492].map((w) => b112 + w);
  const peopleAt = b112 + 463; // "people"
  let active = -1;
  for (let i = 0; i < 7; i++) if (f >= CUES[i] - 4) active = i;
  if (f >= b113) active = -1;

  // ---- cards sweep away at the start of 11.3 (the rustle), staggered
  const away = (i: number) => ramp(f, b113 + i * 3, b113 + 26 + i * 3, (x) => x * x);

  const cards = CUES.map((at, i) => {
    if (f < at - 6) return null;
    const [sx, sy, sr] = slot(i);
    const lift = sp(f, at + 2, 12, 120) - (active === i ? 0 : sp(f, CUES[i + 1] ?? b113, 12, 120));
    const a = away(i);
    if (a >= 1) return null;
    const y = sy + dropY(f, at - 6, -620) - 34 * lift + a * 900;
    const s = CARD_S * (1 + 0.18 * lift);
    const rot = sr * (1 - lift) + wave(f, 120, 1.2, i);
    return (
      <Frame key={i} x={sx} y={y} rotate={rot} scale={s}>
        <WorldPiece name={`ui/daycard-${i + 1}`} />
        {i === 5 ? <PeopleBadge s={popScale(f, peopleAt)} f={f} /> : null}
      </Frame>
    );
  });
  // draw the lifted card on top
  const order = [0, 1, 2, 3, 4, 5, 6].filter((i) => i !== active).concat(active >= 0 ? [active] : []);

  // ---- the memory-verse card drops in during "Here is our memory verse" (lands before "In the beginning" @65)
  const verseAt = b113 + 36;
  const verseY = 470 + dropY(f, verseAt, -760);
  const versePulse = 1 + 0.035 * Math.sin(Math.PI * ramp(f, b113 + 192, b113 + 222, (x) => x));
  const verseS = 0.92 * versePulse;

  // ---- Pip: asks in the middle (11.1), thinks while the kids answer, then flutters to the corner on "Light!"
  const hop = ramp(f, b112 - 2, b112 + 26, (x) => 1 - Math.pow(1 - x, 2));
  const [px, py] = hop <= 0 ? PIP_ASK : hop >= 1 ? PIP_CORNER : qbez(hop, PIP_ASK, [1400, 640], PIP_CORNER);
  const pScale = lerp(1.6, 1.0, hop);
  const voEnd = (segById("11.1").voStartFrame ?? 0) - segById("11.1").startFrame + Math.ceil((segById("11.1").voDurationSec ?? 0) * FPS);
  let expr: React.ComponentProps<typeof Pip>["expr"] = "curious";
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  let headTilt: number | undefined = 8 + wave(f, 60, 3);
  if (f >= voEnd && f < b112) {
    // the pause for the kids: thinking, a wing to his chin, looking up, a little sway
    expr = "thinking";
    wingR = keys(f, [voEnd, voEnd + 12], [12, 110]);
    headTilt = -6 + wave(f, 70, 4);
  }
  const flying = hop > 0 && hop < 1;
  if (flying) {
    wingL = flap(f, 8, 20, 130);
    wingR = flap(f, 8, 20, 130, 0.6);
  }
  if (f >= b112) {
    expr = "happy";
    headTilt = f < b113 ? wave(f - b112, 40, 6) : wave(f, 70, 3); // happy nods along with the cards
  }

  // ---- camera: in on Pip as he asks; a slow push while the cards fan out (the named card lifts); settle for the verse
  const zoom = keys(f, [0, b112 - 20, b112 + 30, b113, b113 + 40, END], [1.0, 1.08, 1.0, 1.03, 1.0, 1.04]);
  const cy = keys(f, [0, b112 - 20, b112 + 30, b113, b113 + 40, END], [560, 600, 540, 530, 540, 530]);
  const cam = clampCam(zoom, 960, cy);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <WorldPiece name="sky/day" />
        <Bloom x={1700} y={180} r={300} opacity={0.7} inner="255,242,206" outer="255,212,140" />
        <WorldPiece name="sun/rays" x={1700} y={180} scale={0.55} rotate={wave(f, 240, 3)} />
        <WorldPiece name="sun/petals" x={1700} y={180} scale={0.55} rotate={f * 0.06} />
        <WorldPiece name="sun/disc" x={1700} y={180} scale={0.55} />
        <WorldPiece name="sky/cloud-a" x={wave(f, 900, 60)} y={-60 + wave(f, 140, 3)} />
        <WorldPiece name="sky/cloud-d" x={-260 + wave(f, 1100, 50, 1)} y={40} />
        <WorldPiece name="land/meadow" />
        {order.map((i) => cards[i])}
        {f >= verseAt ? <WorldPiece name="ui/verse-card" x={960} y={verseY} scale={verseS} rotate={(1 - ramp(f, verseAt, verseAt + 26)) * -3} /> : null}
        <WorldPiece name="land/contact-shadow" x={px} y={py + 4} scale={0.8 * pScale} opacity={flying ? 0 : 0.55} />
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
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
