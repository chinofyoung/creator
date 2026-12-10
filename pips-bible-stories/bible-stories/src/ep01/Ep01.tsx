import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Ep01Audio } from "./Audio";
import type { SceneComponent } from "./sceneTypes";
import { PlaceholderScene } from "./scenes/PlaceholderScene";
import { SCENES } from "./scenes/registry";
import { Segment, SEGMENTS } from "./timeline";

// Ep01 "In the Beginning". One <Sequence> per timeline segment; the beat's scene component
// (scenes/registry.ts) draws it with the segment-relative frame.

export type Ep01Props = {
  /** drop the VO (Task 9 mix check renders music + SFX alone) */
  muteVo?: boolean;
  /** draw the title-safe box (x 96-1824, y 54-1026) for review stills */
  guides?: boolean;
};

const SegmentView: React.FC<{ seg: Segment; Scene: SceneComponent }> = ({ seg, Scene }) => {
  const frame = useCurrentFrame();
  return <Scene seg={seg} frame={frame} />;
};

const TitleSafe: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div
      style={{
        position: "absolute",
        left: 96,
        top: 54,
        width: 1824 - 96,
        height: 1026 - 54,
        border: "2px dashed rgba(255, 80, 200, 0.75)",
        boxSizing: "border-box",
      }}
    />
  </AbsoluteFill>
);

export const Ep01: React.FC<Ep01Props> = ({ muteVo = false, guides = false }) => (
  <AbsoluteFill style={{ background: "#1E2547" }}>
    {SEGMENTS.map((seg) => (
      <Sequence key={seg.id} from={seg.startFrame} durationInFrames={seg.durationFrames} name={seg.id} premountFor={30}>
        <SegmentView seg={seg} Scene={SCENES[seg.beat] ?? PlaceholderScene} />
      </Sequence>
    ))}
    <Ep01Audio muteVo={muteVo} />
    {guides ? <TitleSafe /> : null}
  </AbsoluteFill>
);
