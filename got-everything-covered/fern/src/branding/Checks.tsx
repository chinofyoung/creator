import React from "react";
import { AbsoluteFill } from "remotion";
import { bodyFont, colors } from "../theme";
import { centred, FacebookCover, FB, ProfileArt, YouTubeBanner, YT } from "./Scenes";

// Review-only images: the same art with translucent overlays marking crops.

type Box = { x: number; y: number; w: number; h: number };

const Frame: React.FC<{ box: Box; color: string; label: string; labelPos?: "top" | "bottom"; dash?: boolean; fill?: number; labelRight?: boolean }> = ({
  box,
  color,
  label,
  labelPos = "top",
  dash,
  fill = 0,
  labelRight,
}) => (
  <>
    <div
      style={{
        position: "absolute",
        left: box.x,
        top: box.y,
        width: box.w,
        height: box.h,
        border: `6px ${dash ? "dashed" : "solid"} ${color}`,
        background: fill ? hexA(color, fill) : undefined,
        boxSizing: "border-box",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: labelRight ? box.x + box.w - 12 : box.x + 12,
        transform: labelRight ? "translateX(-100%)" : undefined,
        top: labelPos === "top" ? box.y + 10 : box.y + box.h - 52,
        fontFamily: bodyFont,
        fontWeight: 700,
        fontSize: 28,
        color: "#fff",
        background: color,
        padding: "4px 12px",
        borderRadius: 6,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </div>
  </>
);

const hexA = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

/** Darken everything outside `box`. */
const Outside: React.FC<{ W: number; H: number; box: Box; alpha: number }> = ({ W, H, box, alpha }) => (
  <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
    <path
      fillRule="evenodd"
      fill={`rgba(0,0,0,${alpha})`}
      d={`M0 0 H${W} V${H} H0 Z M${box.x} ${box.y} h${box.w} v${box.h} h${-box.w} Z`}
    />
  </svg>
);

export const YouTubeCheck: React.FC = () => {
  const safe = centred(YT.w, YT.h, YT.safe.w, YT.safe.h);
  const desk = centred(YT.w, YT.h, YT.desktop.w, YT.desktop.h);
  const tab = centred(YT.w, YT.h, YT.tablet.w, YT.tablet.h);
  return (
    <AbsoluteFill>
      <YouTubeBanner />
      <Outside W={YT.w} H={YT.h} box={desk} alpha={0.35} />
      <Frame box={{ x: 0, y: 0, w: YT.w, h: YT.h }} color="#7a3cff" label="TV: full 2560 x 1440" />
      <Frame box={desk} color="#0b7a3e" label="Desktop: 2560 x 423" />
      <Frame box={tab} color="#d97a00" label="Tablet: 1855 x 423" labelPos="bottom" dash />
      <Frame box={safe} color="#d10f3f" label="All devices / mobile safe: 1546 x 423" fill={0.06} labelPos="bottom" />
    </AbsoluteFill>
  );
};

export const FacebookCheck: React.FC = () => {
  const desk = centred(FB.w, FB.h, FB.desktop.w, FB.desktop.h);
  const mob = centred(FB.w, FB.h, FB.mobile.w, FB.mobile.h);
  const safe = centred(FB.w, FB.h, FB.safe.w, FB.safe.h);
  // Desktop profile picture overlap (approx.): bottom-left of the visible band.
  const pfp: Box = { x: 40, y: 560, w: 380, h: FB.h - 560 };
  const quarter: Box = { x: 0, y: FB.h / 2, w: FB.w / 2, h: FB.h / 2 };
  return (
    <AbsoluteFill>
      <FacebookCover />
      <Frame box={quarter} color="#555555" label="Keep clear: lower-left quarter" labelPos="bottom" dash fill={0.12} />
      <Frame box={desk} color="#0b7a3e" label="Desktop ~1640 x 624" />
      <Frame box={mob} color="#d97a00" label="Mobile ~1230 x 692" dash />
      <Frame box={safe} color="#d10f3f" label="Safe: 1230 x 460" labelPos="bottom" fill={0.05} labelRight />
      <div
        style={{
          position: "absolute",
          left: pfp.x + 40,
          top: pfp.y - 40,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "rgba(30,30,30,0.45)",
          border: "6px solid #fff",
        }}
      />
      <div style={{ position: "absolute", left: pfp.x + 70, top: pfp.y + 90, fontFamily: bodyFont, fontWeight: 700, fontSize: 26, color: "#fff", width: 240, textAlign: "center" }}>
        Profile picture overlap (desktop, approx.)
      </div>
    </AbsoluteFill>
  );
};

/** Profile at 64 px inside a circle mask, on a neutral card for review. */
export const ProfileCheck64: React.FC = () => (
  <AbsoluteFill style={{ background: colors.white }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 64, height: 64, borderRadius: "50%", overflow: "hidden" }}>
      <ProfileArt size={64} />
    </div>
  </AbsoluteFill>
);

/** Full-size circle preview of the profile (for my own review). */
export const ProfileCircle: React.FC = () => (
  <AbsoluteFill style={{ background: "#eeeeee" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 800, height: 800, borderRadius: "50%", overflow: "hidden" }}>
      <ProfileArt size={800} />
    </div>
  </AbsoluteFill>
);
