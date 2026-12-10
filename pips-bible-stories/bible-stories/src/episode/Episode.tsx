import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { PlaceholderScene } from "./PlaceholderScene";
import type { SceneComponent } from "./sceneTypes";
import type { Segment } from "./timeline";

// The landscape episode picture: one <Sequence> per timeline segment; the beat's scene component
// (the episode's scenes/registry.ts) draws it with the segment-relative frame. A beat with no entry falls back to
// PlaceholderScene (prints the segment id).

/** Beat -> scene component, as in src/<ep>/scenes/registry.ts. */
export type SceneRegistry = Partial<Record<string, SceneComponent>>;

const SegmentView: React.FC<{ seg: Segment; Scene: SceneComponent }> = ({ seg, Scene }) => {
  const frame = useCurrentFrame();
  return <Scene seg={seg} frame={frame} />;
};

/** Every segment's scene, each in its own <Sequence from={seg.startFrame}>. */
export const EpisodeScenes: React.FC<{ segments: Segment[]; scenes: SceneRegistry }> = ({ segments, scenes }) => (
  <>
    {segments.map((seg) => (
      <Sequence key={seg.id} from={seg.startFrame} durationInFrames={seg.durationFrames} name={seg.id} premountFor={30}>
        <SegmentView seg={seg} Scene={scenes[seg.beat] ?? PlaceholderScene} />
      </Sequence>
    ))}
  </>
);

/** The title-safe box (x 96-1824, y 54-1026) for review stills. */
export const TitleSafe: React.FC = () => (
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
