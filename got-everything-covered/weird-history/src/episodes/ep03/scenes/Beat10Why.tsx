import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Doctor } from "../../../kit/figures/Doctor";
import { BeatProps, segLocal, sfxLocalAll } from "../timeline";
import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Desk, LibraryWall, QuestionCard } from "./parts/Library";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const FOOT_Y = 1340;
const DESK = { x0: 300, x1: 650, y: 1130 };

type Pose = "stand" | "readScroll" | "point" | "scratchHead";

/**
 * Beat 10: "What caused it? Historians still argue." Two scholars at a desk of open books: a big
 * question mark hangs over them, they argue (pointing in turn), then three cards flip up one by
 * one on the whooshes – FAMINE?, FEAR?, MASS HYSTERIA? (the question marks are the point) – and
 * both end up scratching their heads.
 */
export const Beat10Why: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const [c1 = 80, c2 = 126, c3 = 172] = sfxLocalAll(10, "whoosh");
  const argueAt = segLocal(10, 1); // "Historians still argue."
  const qIn = enter(f, 3, 9, 200);
  const qOut = interpolate(f, [c1 - 6, c1], [1, 0], clamp);
  const q = qIn * qOut;
  // argue: they point at each other in turn, every 11 frames, until the first card
  const turn = Math.floor((f - argueAt) / 11) % 2;
  const arguing = f >= argueAt && f < c1;
  const poseA: Pose = arguing ? (turn === 0 ? "point" : "stand") : f < argueAt ? "readScroll" : "scratchHead";
  const poseB: Pose = arguing ? (turn === 0 ? "stand" : "point") : "scratchHead";
  const bob = (at: number) => (f >= at && f < at + 8 ? -Math.sin(((f - at) / 8) * Math.PI) * 14 : 0);
  const shake = jolt(f, c3, 8, 8);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <LibraryWall />
          <g transform={`translate(0,${bob(c1) + bob(c3)})`}>
            <Doctor x={235} y={FOOT_Y} scale={1.45} pose={poseA} spectacles facing="right" />
          </g>
          <g transform={`translate(0,${bob(c2)})`}>
            <Doctor x={715} y={FOOT_Y} scale={1.45} pose={poseB} tint="navy2" facing="left" />
          </g>
          <Desk x0={DESK.x0} x1={DESK.x1} y={DESK.y} floor={FOOT_Y + 10} f={f} />
          {q > 0.01 && (
            <g transform={`translate(475,520) scale(${q}) rotate(${Math.sin(f / 7) * 5})`}>
              <text x={12} y={150} textAnchor="middle" fontFamily={titleFont} fontSize={420} fill={ink.outline}>
                ?
              </text>
              <text x={0} y={138} textAnchor="middle" fontFamily={titleFont} fontSize={420} fill={ink.brick} stroke={ink.outline} strokeWidth={8}>
                ?
              </text>
            </g>
          )}
        </Layer>
      </PushIn>
      <AbsoluteFill>
        <QuestionCard text="FAMINE?" x={300} y={290} w={420} f={f} at={c1} rot={-4} fg={ink.navy} />
        <QuestionCard text="FEAR?" x={680} y={470} w={340} f={f} at={c2} rot={3} fg={ink.brick} />
        <QuestionCard text="MASS HYSTERIA?" x={475} y={660} w={760} f={f} at={c3} rot={-2} bg={ink.brick} fg={ink.paper} fontSize={104} />
      </AbsoluteFill>
    </Paper>
  );
};
