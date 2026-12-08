import React from "react";
import { AbsoluteFill } from "remotion";
import { gec, Rays, TopicIcon, Umbrella } from "./GecParts";

// Profile picture: the umbrella mark alone, designed at 800 px.
// Everything important sits inside a ~340 px radius so a circle crop is safe.

const BASE = 800;

export type ProfileBg = "sun" | "night" | "sky";

const BG: Record<ProfileBg, { inner: string; outer: string; rays: string; rayOpacity: number }> = {
  sun: { inner: gec.sunLight, outer: gec.sun, rays: "#ffffff", rayOpacity: 0.22 },
  night: { inner: "#24548a", outer: gec.night, rays: "#ffffff", rayOpacity: 0.06 },
  sky: { inner: gec.skyLight, outer: gec.sky, rays: "#ffffff", rayOpacity: 0.16 },
};

export const GecMark: React.FC<{ cx: number; cy: number; s: number }> = ({ cx, cy, s }) => (
  <Umbrella x={cx} y={cy} scale={s} rotate={-8} shaft={268}>
    <TopicIcon kind="atom" x={128} y={104} size={1.55} rotate={10} />
    <TopicIcon kind="globe" x={-124} y={112} size={1.6} rotate={-6} />
    <TopicIcon kind="book" x={4} y={186} size={1.6} rotate={4} />
  </Umbrella>
);

export const GecProfileArt: React.FC<{ size: number; bg?: ProfileBg }> = ({ size, bg = "sun" }) => {
  const c = BG[bg];
  return (
    <AbsoluteFill style={{ background: c.outer }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: BASE, height: BASE, transform: `scale(${size / BASE})`, transformOrigin: "0 0" }}>
        <svg width={BASE} height={BASE} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <radialGradient id={`gecPf-${bg}`} cx="0.5" cy="0.45" r="0.62">
              <stop offset="0" stopColor={c.inner} />
              <stop offset="1" stopColor={c.outer} />
            </radialGradient>
          </defs>
          <rect width={BASE} height={BASE} fill={`url(#gecPf-${bg})`} />
          <Rays cx={400} cy={400} r={700} n={20} opacity={c.rayOpacity} color={c.rays} />
          <GecMark cx={412} cy={372} s={1.05} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
