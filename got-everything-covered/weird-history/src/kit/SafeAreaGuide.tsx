import React from "react";
import { getInputProps } from "remotion";

/** Red overlays on the Shorts UI zones: top 8%, bottom 22%, right 12%. Only when props.guides === true. */
export const SafeAreaGuide: React.FC = () => {
  if (getInputProps().guides !== true) return null;
  const c = "rgba(255,0,0,0.28)";
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 154, background: c }} />
      <div style={{ position: "absolute", left: 0, top: 1498, width: 1080, height: 422, background: c }} />
      <div style={{ position: "absolute", left: 950, top: 154, width: 130, height: 1344, background: c }} />
    </>
  );
};
