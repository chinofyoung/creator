import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { ShouldersUpPerson } from "../../kit/ShouldersUpPerson";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, dropY, flap, keys, lerp, lin, popScale, qbez, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, FPS, mouthAt, segById } from "../timeline";
import { Bloom, clampCam, Tree, TreeKind, Vignette } from "./common";

// Beat 12, recap and memory verse (12.1-12.3), Ep01's recap page: a bright meadow, the sun small in the sky.
// 12.1 Pip asks us "Can you remember the one rule God gave in the garden?", then waits for the kids to answer (the
//      3 s pause: thinking, still gently moving).
// 12.2 "Eat from every tree,": little garden trees grow up along the meadow one by one; "except one!": the tree of
//      knowledge pops up in the middle and gives a gentle little shake. "God came looking for them": a soft warm
//      light passes over; "and made them clothes": a round paper badge with Adam and Eve in their tunics pops up
//      (ShouldersUpPerson, clipped at the collarbone, and the badge circle crops above the cut).
// 12.3 the trees and badge go, and the Genesis 3:9 memory-verse card drops in before "Yahweh"; a soft pulse on
//      "Genesis 3:9". Pip watches from the corner.

const B = (id: string) => segById(id).startFrame - segById("12.1").startFrame;
const END = beatSpan("12").duration;

const PIP_ASK: [number, number] = [960, 990];
const PIP_CORNER: [number, number] = [1690, 1004];

/** the recap trees: [kind, x, base y, scale, grow at (12.2-relative)] ("every" @22 "tree" @34; "except one" @55-74) */
const TREES: [TreeKind, number, number, number, number][] = [
  ["fruit-tree-a", 180, 985, 0.66, 20],
  ["fruit-tree-b", 440, 975, 0.62, 27],
  ["tree-life", 1130, 985, 0.66, 34],
  ["fruit-tree-c", 1420, 990, 0.6, 40],
];
const KNOW: [number, number, number, number] = [780, 990, 0.7, 62];

/** The round paper badge with Adam and Eve's heads in their tunics (Ep01's PeopleBadge, larger). Centre at 0, 0. */
const ClothesBadge: React.FC<{ x: number; y: number; s: number; f: number }> = ({ x, y, s, f }) => {
  if (s <= 0.01) return null;
  const R = 110;
  // ShouldersUpPerson scale 0.42: the collarbone cut is 36 * 1.5 * 0.42 ~= 22.7 px below the neck base. With the
  // neck base at y +96 the cut sits at ~ +119 (from the centre), below the circle's bottom (+110): the circle crops
  // above the cut, so only the tunic neckline shows.
  const PS = 0.42;
  const NECK_Y = 96;
  return (
    <div
      style={{
        position: "absolute",
        left: x - R,
        top: y - R,
        width: 2 * R,
        height: 2 * R,
        transformOrigin: `${R}px ${R}px`,
        transform: `scale(${s}) rotate(${-4 + wave(f, 90, 2)}deg)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -10,
          top: -10,
          width: 2 * R + 20,
          height: 2 * R + 20,
          borderRadius: "50%",
          background: "#F7ECD6",
          boxShadow: "-3px 6px 10px rgba(58,36,24,0.38)",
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
        }}
      >
        <ShouldersUpPerson who="adam" x={R - 40} y={R + NECK_Y} scale={PS} view="3q" expr="smile" clothes />
        <ShouldersUpPerson who="eve" x={R + 44} y={R + NECK_Y + 2} scale={PS} view="3q" expr="smile" flipX clothes />
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", boxShadow: "inset 0 0 0 7px #7FA05A" }} />
      </div>
    </div>
  );
};

export const B12Recap: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b2 = B("12.2");
  const b3 = B("12.3");

  // ---- 12.3: everything sweeps down and away at the start (staggered)
  const away = (i: number) => ramp(f, b3 + i * 3, b3 + 28 + i * 3, (x) => x * x);

  const trees = TREES.map(([kind, x, y, s, at], i) => {
    const g = b2 + at;
    if (f < g) return null;
    const a = away(i);
    if (a >= 1) return null;
    const trunk = ramp(f, g, g + 12, (t) => 1 - Math.pow(1 - t, 2));
    return <Tree key={i} kind={kind} x={x} y={y + a * 700} scale={s} f={f} trunk={trunk} canopy={popScale(f, g + 8)} phase={i} />;
  });
  // the tree of knowledge: pops up on "except one", a gentle little "not this one" shake (@74-100)
  let know: React.ReactNode = null;
  {
    const [x, y, s, at] = KNOW;
    const g = b2 + at;
    const a = away(4);
    if (f >= g && a < 1) {
      const shake = f >= b2 + 76 && f < b2 + 104 ? wave(f - b2 - 76, 14, 4) * (1 - lin(f, b2 + 76, b2 + 104)) : 0;
      know = (
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, transformOrigin: `${x}px ${y}px`, transform: `rotate(${shake}deg)` }}>
          <Tree kind="tree-knowledge" x={x} y={y + a * 700} scale={s} f={f} trunk={ramp(f, g, g + 12)} canopy={popScale(f, g + 8)} branch phase={5} />
        </div>
      );
    }
  }

  // ---- "God came looking for them" (@178-216): a soft warm light passes over (God only as light)
  const sweep = lin(f, b2 + 170, b2 + 250);
  // ---- "and made them clothes" (@235-247): the badge
  const badgeAt = b2 + 236;
  const badgeS = popScale(f, badgeAt) * (1 - away(5));
  const badgeY = 420 + away(5) * -700;

  // ---- the memory-verse card drops in during "Here is our memory verse" (lands before "Yahweh" @70)
  const verseAt = b3 + 34;
  const verseY = 470 + dropY(f, verseAt, -760);
  const versePulse = 1 + 0.035 * Math.sin(Math.PI * ramp(f, b3 + 226, b3 + 262, (x) => x));
  const verseS = 0.92 * versePulse;

  // ---- Pip: asks in the middle (12.1), thinks while the kids answer, then flutters to the corner on "Eat"
  const hop = ramp(f, b2 - 2, b2 + 26, (x) => 1 - Math.pow(1 - x, 2));
  const [px, py] = hop <= 0 ? PIP_ASK : hop >= 1 ? PIP_CORNER : qbez(hop, PIP_ASK, [1400, 640], PIP_CORNER);
  const pScale = lerp(1.6, 1.0, hop);
  const voEnd = (segById("12.1").voStartFrame ?? 0) - segById("12.1").startFrame + Math.ceil((segById("12.1").voDurationSec ?? 0) * FPS);
  let expr: React.ComponentProps<typeof Pip>["expr"] = "curious";
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  let headTilt: number | undefined = 8 + wave(f, 60, 3);
  if (f >= voEnd && f < b2) {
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
  if (f >= b2) {
    expr = "happy";
    headTilt = f < b3 ? wave(f - b2, 40, 6) : wave(f, 70, 3);
  }

  // ---- camera: in on Pip as he asks; out for the trees; settle for the verse
  const zoom = keys(f, [0, b2 - 20, b2 + 30, b3, b3 + 40, END], [1.0, 1.08, 1.0, 1.03, 1.0, 1.04]);
  const cy = keys(f, [0, b2 - 20, b2 + 30, b3, b3 + 40, END], [560, 600, 540, 530, 540, 530]);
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
        {trees}
        {know}
        <WorldPiece name="light/light-sweep" x={-800 + sweep * 3500} y={540} opacity={0.3 * Math.sin(Math.PI * sweep)} />
        <ClothesBadge x={960} y={badgeY} s={1.25 * badgeS} f={f} />
        {f >= verseAt ? (
          <WorldPiece name="ui/verse-card-ep02" x={960} y={verseY} scale={verseS} rotate={(1 - ramp(f, verseAt, verseAt + 26)) * -3} />
        ) : null}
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
