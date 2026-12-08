import React from "react";
import { AbsoluteFill } from "remotion";
import { Fern } from "../characters/Fern";
import { colors, displayFont } from "../theme";
import { DoodleLayer, DoodleSpec } from "./Doodles";
import { CastBehindCounter, QuestionBadge, Sky, Tagline, TitleLockup } from "./parts";

// ---------------------------------------------------------------------------
// Geometry (exported so the check overlays use the same numbers)
// ---------------------------------------------------------------------------
export const YT = {
  w: 2560,
  h: 1440,
  // visible on every device (centred)
  safe: { w: 1546, h: 423 },
  // desktop band (full width)
  desktop: { w: 2560, h: 423 },
  // tablet (centred)
  tablet: { w: 1855, h: 423 },
};

export const FB = {
  w: 1640,
  h: 924,
  desktop: { w: 1640, h: 624 },
  mobile: { w: 1230, h: 692 },
  safe: { w: 1230, h: 460 },
};

export const centred = (W: number, H: number, w: number, h: number) => ({
  x: (W - w) / 2,
  y: (H - h) / 2,
  w,
  h,
});

// ---------------------------------------------------------------------------
// Profile picture (designed at 800 px; `size` rescales the whole design)
// ---------------------------------------------------------------------------
const PROFILE_BASE = 800;

const Sunburst: React.FC<{ cx: number; cy: number; r: number; n: number }> = ({ cx, cy, r, n }) => {
  const rays = Array.from({ length: n }).map((_, i) => {
    const a0 = (i / n) * Math.PI * 2;
    const a1 = a0 + Math.PI / n;
    return `M ${cx} ${cy} L ${cx + Math.cos(a0) * r} ${cy + Math.sin(a0) * r} L ${cx + Math.cos(a1) * r} ${cy + Math.sin(a1) * r} Z`;
  });
  return <path d={rays.join(" ")} fill={colors.white} opacity={0.16} />;
};

export const ProfileArt: React.FC<{ size: number }> = ({ size }) => {
  const S = PROFILE_BASE;
  return (
    <AbsoluteFill style={{ background: colors.sky }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: S, height: S, transform: `scale(${size / S})`, transformOrigin: "0 0" }}>
        <svg width={S} height={S} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <radialGradient id="pfBg" cx="0.5" cy="0.45" r="0.6">
              <stop offset="0" stopColor={colors.skyLight} />
              <stop offset="1" stopColor={colors.sky} />
            </radialGradient>
          </defs>
          <rect width={S} height={S} fill="url(#pfBg)" />
          <Sunburst cx={400} cy={420} r={620} n={18} />
          {/* sunshine disc behind Fern */}
          <circle cx={400} cy={360} r={280} fill={colors.sun} stroke={colors.ink} strokeWidth={10} />
          <circle cx={400} cy={360} r={248} fill={colors.sunLight} opacity={0.55} />
        </svg>
        <Fern x={400} y={668} scale={2.0} expression="sleepy" pose="idle" autoYawn={false} shadow={false} />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// YouTube banner 2560 x 1440
// ---------------------------------------------------------------------------
const ytDoodles: DoodleSpec[] = [
  // top band (cropped on desktop/mobile, visible on TV)
  { kind: "atom", x: 300, y: 200, size: 1.5, rotate: -12 },
  { kind: "bulb", x: 760, y: 330, size: 1.3, rotate: -10 },
  { kind: "question", x: 1080, y: 170, size: 1.2, rotate: -14, color: colors.white },
  { kind: "popcorn", x: 1460, y: 300, size: 1.2, rotate: 8 },
  { kind: "drop", x: 1800, y: 160, size: 1.1, rotate: 10 },
  { kind: "question", x: 2390, y: 380, size: 1.4, rotate: 12, color: colors.sun },
  { kind: "magnet", x: 120, y: 470, size: 1.0, rotate: -24 },
  { kind: "sparkle", x: 560, y: 140, size: 0.9, color: colors.sunLight },
  { kind: "sparkle", x: 1290, y: 420, size: 0.7 },
  { kind: "sparkle", x: 2050, y: 330, size: 0.9, color: colors.sunLight },
  // side bands inside the desktop strip (cropped on mobile)
  { kind: "bulb", x: 250, y: 640, size: 1.25, rotate: 12 },
  { kind: "question", x: 420, y: 790, size: 1.1, rotate: -10, color: colors.coral },
  { kind: "atom", x: 2330, y: 640, size: 1.25, rotate: 18 },
  { kind: "question", x: 2160, y: 560, size: 0.9, rotate: 10, color: colors.white },
  { kind: "sparkle", x: 120, y: 760, size: 0.8, color: colors.sunLight },
  { kind: "sparkle", x: 2470, y: 800, size: 0.8 },
];

// counter-top props, left and right of the safe area
const ytCounterProps: DoodleSpec[] = [
  { kind: "apple", x: 170, y: 846, size: 1.1 },
  { kind: "onion", x: 330, y: 838, size: 1.05, rotate: 6 },
  { kind: "popcorn", x: 2230, y: 838, size: 1.1 },
  { kind: "apple", x: 2400, y: 846, size: 1.0, rotate: 10 },
];

const YT_COUNTER = 900;
const YT_FERN_X = 1685;

export const YouTubeBanner: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: displayFont }}>
    <Sky
      width={YT.w}
      height={YT.h}
      sun={{ x: 2250, y: 170, r: 110 }}
      clouds={[
        [140, 300, 1.2],
        [620, 560, 0.8],
        [1150, 300, 1.0],
        [1950, 450, 0.9],
        [2280, 600, 0.75],
        [1600, 120, 0.8],
      ]}
    />
    <DoodleLayer width={YT.w} height={YT.h} items={ytDoodles} />
    <CastBehindCounter width={YT.w} height={YT.h} cx={YT_FERN_X} counterTop={YT_COUNTER} k={0.95} spread={252} />
    <DoodleLayer width={YT.w} height={YT.h} items={ytCounterProps} />
    <QuestionBadge x={1318} y={590} r={56} rotate={-8} />
    <TitleLockup cx={880} top={556} scale={1.0} />
    <Tagline cx={880} top={790} scale={0.98} />
    {/* lower background: counter props deeper down are just texture */}
  </AbsoluteFill>
);

// ---------------------------------------------------------------------------
// Facebook cover 1640 x 924
// ---------------------------------------------------------------------------
const fbDoodles: DoodleSpec[] = [
  { kind: "atom", x: 120, y: 120, size: 1.1, rotate: -12 },
  { kind: "bulb", x: 1520, y: 300, size: 1.0, rotate: 12 },
  { kind: "question", x: 600, y: 120, size: 0.9, rotate: -12, color: colors.white },
  { kind: "popcorn", x: 1000, y: 110, size: 0.85, rotate: 8 },
  { kind: "question", x: 1560, y: 120, size: 0.9, rotate: 12, color: colors.sun },
  { kind: "drop", x: 120, y: 360, size: 0.85, rotate: -8 },
  { kind: "sparkle", x: 340, y: 90, size: 0.7, color: colors.sunLight },
  { kind: "sparkle", x: 1300, y: 90, size: 0.7 },
  { kind: "magnet", x: 1560, y: 520, size: 0.8, rotate: 20 },
];

const fbCounterProps: DoodleSpec[] = [
  { kind: "apple", x: 330, y: 627, size: 0.85 },
  { kind: "onion", x: 460, y: 620, size: 0.8, rotate: 6 },
  { kind: "popcorn", x: 1540, y: 620, size: 0.8 },
];

const FB_COUNTER = 670;
const FB_FERN_X = 1130;

export const FacebookCover: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: displayFont }}>
    <Sky
      width={FB.w}
      height={FB.h}
      sun={{ x: 1400, y: 150, r: 80 }}
      clouds={[
        [180, 230, 0.8],
        [760, 200, 0.6],
        [1440, 420, 0.6],
      ]}
    />
    <DoodleLayer width={FB.w} height={FB.h} items={fbDoodles} />
    <CastBehindCounter width={FB.w} height={FB.h} cx={FB_FERN_X} counterTop={FB_COUNTER} k={0.78} spread={245} />
    <DoodleLayer width={FB.w} height={FB.h} items={fbCounterProps} />
    <QuestionBadge x={850} y={330} r={44} rotate={-10} />
    <TitleLockup cx={520} top={240} scale={0.82} />
    <Tagline cx={520} top={402} scale={0.74} />
  </AbsoluteFill>
);
