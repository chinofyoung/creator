import React from "react";
import { AbsoluteFill } from "remotion";
import type { SceneComponent } from "../sceneTypes";

/** Fallback for a beat with no registered scene: prints the segment id. */
export const PlaceholderScene: SceneComponent = ({ seg, frame }) => (
  <AbsoluteFill
    style={{
      background: "#2B3566",
      color: "#F6E7C8",
      fontFamily: "system-ui, sans-serif",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 96,
    }}
  >
    <div>{seg.id}</div>
    <div style={{ fontSize: 36, opacity: 0.7 }}>
      beat {seg.beat} · frame {frame}/{seg.durationFrames}
    </div>
  </AbsoluteFill>
);
