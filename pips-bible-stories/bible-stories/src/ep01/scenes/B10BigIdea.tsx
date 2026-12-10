import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, lerp, popScale, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { Bloom, clampCam, PieceFilter, Vignette } from "./common";

// Beat 10, the big idea (10.1-10.3). A quiet, warm page: the dawn sky, the faceless sun, the meadow, and Pip close
// to us. 10.1 "God made everything, and it was very good" - Pip looks round at it all, happy. "And that includes
// you" - a warm glow of light reaches out to the viewer; Pip looks at us. 10.2 "...Including me?" - Pip looks at
// himself, a wing on his chest. 10.3 "Including you, Pip." - Pip smiles and hugs himself, and a small paper heart
// rises gently from him. The message is "you matter to God" (for every child, Pip included), not "Pip is special".

const B = (id: string) => segById(id).startFrame - segById("10.1").startFrame;
const END = beatSpan("10").duration;

const SPOT: [number, number] = [960, 960]; // Pip's ground point
const PIP_S = 1.9;

/** A small paper heart, drawn live with the locked #piece paper filter (scoped id). Origin = its centre. */
const PaperHeart: React.FC<{ x: number; y: number; s: number; id: string; rotate?: number }> = ({ x, y, s, id, rotate = 0 }) => {
  if (s <= 0.001) return null;
  const fid = `heart-${id}`;
  return (
    <svg
      width={160}
      height={150}
      viewBox="-80 -75 160 150"
      style={{
        position: "absolute",
        left: x - 80,
        top: y - 75,
        overflow: "visible",
        transformOrigin: "80px 75px",
        transform: `rotate(${rotate}deg) scale(${s})`,
      }}
    >
      <defs>
        <PieceFilter id={fid} />
      </defs>
      <g filter={`url(#${fid})`}>
        <path d="M0,52 C-22,34 -58,12 -58,-16 C-58,-40 -38,-54 -20,-52 C-8,-51 -2,-44 0,-36 C2,-44 8,-51 20,-52 C38,-54 58,-40 58,-16 C58,12 22,34 0,52 Z" fill="#E36E7E" />
        <path d="M0,36 C-16,22 -42,6 -42,-14 C-42,-30 -30,-39 -18,-38 C-8,-37 -3,-31 0,-25 C3,-31 8,-37 18,-38 C30,-39 42,-30 42,-14 C42,6 16,22 0,36 Z" fill="#F08F9C" />
        <ellipse cx={-26} cy={-26} rx={9} ry={6} transform="rotate(-30 -26 -26)" fill="#FBD3D8" />
      </g>
    </svg>
  );
};

export const B10BigIdea: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b102 = B("10.2");
  const b103 = B("10.3");

  // ---- Pip: looks round at everything (10.1 @0-98), at us on "that includes you" (@125-158)
  let expr: React.ComponentProps<typeof Pip>["expr"] = "happy";
  let headTilt: number | undefined = wave(f, 70, 8);
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  if (f < 40) expr = "amazed";
  if (f >= 120 && f < b102) {
    expr = "neutral"; // looking straight at us, listening
    headTilt = keys(f, [120, 132], [wave(120, 70, 8), 0]);
  }
  // 10.2 "...Including me?" - looks at himself, a wing on his chest
  if (f >= b102 - 6 && f < b103 + 10) {
    expr = "curious";
    headTilt = 12;
    wingL = keys(f, [b102 - 6, b102 + 6], [12, -38]);
  }
  // 10.3 "Including you, Pip." - a happy self-hug
  if (f >= b103 + 10) {
    expr = "happy";
    headTilt = -6 + wave(f, 60, 3);
    const hug = ramp(f, b103 + 10, b103 + 22);
    wingL = lerp(-38, -30, hug);
    wingR = lerp(12, -30, hug);
  }

  // ---- the warm glow toward the viewer on "And that includes you" (10.1 @125-158), staying soft after
  const glow = keys(f, [Math.min(118, b103 - 2), Math.min(160, b103 - 1), b103, Math.max(END, b103 + 1)], [0, 1, 0.7, 0.8]);

  // ---- the heart rises from Pip on "Including you, Pip" (10.3 @24 "you")
  const hAt = b103 + 22;
  const hs = popScale(f, hAt) * (1 + 0.05 * Math.sin((f - hAt) / 6));
  const rise = ramp(f, hAt + 6, END - 6);
  const hx = lerp(SPOT[0], SPOT[0] + 230, rise);
  const hy = lerp(SPOT[1] - 190, SPOT[1] - 560, rise) + wave(f, 50, 4);

  const cam = clampCam(keys(f, [0, END], [1.0, 1.14]), 960, keys(f, [0, END], [540, 620]));

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <WorldPiece name="sky/dawn" />
        <Bloom x={1480} y={270} r={460} opacity={0.8} inner="255,242,206" outer="255,212,140" />
        <WorldPiece name="sun/rays" x={1480} y={270} scale={0.7} rotate={wave(f, 240, 3)} />
        <WorldPiece name="sun/petals" x={1480} y={270} scale={0.7} rotate={f * 0.06} />
        <WorldPiece name="sun/disc" x={1480} y={270} scale={0.7} />
        <WorldPiece name="sky/cloud-a" x={lerp(-40, 30, f / END)} y={-40} />
        <WorldPiece name="sky/cloud-d" x={lerp(-260, -200, f / END)} y={30} />
        <WorldPiece name="land/meadow" />
        <WorldPiece name="land/contact-shadow" x={SPOT[0]} y={SPOT[1] + 4} scale={1.1} opacity={0.55} />
        <Pip
          x={SPOT[0]}
          y={SPOT[1] + wave(f, 70, 2)}
          scale={PIP_S}
          view="front"
          expr={expr}
          mouth={mouth}
          headTilt={headTilt}
          wingL={wingL}
          wingR={wingR}
          blink={blinkAt(f, 90, 30)}
          scarfAngle={8 + wave(f, 45, 4)}
        />
        <PaperHeart x={hx} y={hy} s={0.9 * hs} id="bigidea" rotate={wave(f, 80, 6)} />
      </Camera>
      {/* warm light toward the viewer (God is only light): a soft screen-fixed glow */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <Bloom x={960} y={620} r={1100} squashY={0.7} opacity={0.32 * glow} inner="255,236,200" outer="255,214,160" />
      </AbsoluteFill>
      <Vignette />
    </AbsoluteFill>
  );
};
