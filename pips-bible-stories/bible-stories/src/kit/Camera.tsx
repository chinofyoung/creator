import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { mul, scaling, useXform, XformContext } from "./transform";

export const MAX_ZOOM = 1.6;

export type CameraProps = {
  /** 1 = the whole stage; capped at 1.6 so pieces (stored at 2x) stay crisp */
  zoom: number;
  /** stage point shown at the centre of the frame */
  x: number;
  y: number;
  children?: React.ReactNode;
};

/** Scene transform: the stage is the composition size; (x, y) is the look-at point. */
export const Camera: React.FC<CameraProps> = ({ zoom, x, y, children }) => {
  const { width, height } = useVideoConfig();
  const parent = useXform();
  if (!(zoom > 0) || zoom > MAX_ZOOM + 1e-9) {
    throw new Error(`Camera zoom ${zoom} out of range (0, ${MAX_ZOOM}]`);
  }
  const tx = width / 2 - x * zoom;
  const ty = height / 2 - y * zoom;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <XformContext.Provider value={mul(parent, scaling(zoom, zoom))}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width,
            height,
            transformOrigin: "0 0",
            transform: `translate(${tx}px, ${ty}px) scale(${zoom})`,
          }}
        >
          {children}
        </div>
      </XformContext.Provider>
    </AbsoluteFill>
  );
};
