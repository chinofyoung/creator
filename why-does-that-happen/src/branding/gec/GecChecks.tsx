import React from "react";
import { AbsoluteFill } from "remotion";
import { bodyFont } from "../../theme";
import { GecFacebookCover, GecYoutubeBanner, GFB, GYT } from "./GecCovers";
import { GecProfileArt, ProfileBg } from "./GecProfile";

// Review-only images (not for upload).

const Circle: React.FC<{ x: number; y: number; d: number; bg: ProfileBg }> = ({ x, y, d, bg }) => (
  <div style={{ position: "absolute", left: x, top: y, width: d, height: d, borderRadius: "50%", overflow: "hidden" }}>
    <GecProfileArt size={d} bg={bg} />
  </div>
);

const Label: React.FC<{ x: number; y: number; children: React.ReactNode; color?: string }> = ({ x, y, children, color = "#333" }) => (
  <div style={{ position: "absolute", left: x, top: y, fontFamily: bodyFont, fontWeight: 700, fontSize: 22, color }}>{children}</div>
);

/** Circle crop at full size plus 98 / 48 / 32 px, on light and dark UI. */
export const GecProfileCheck: React.FC<{ bg?: ProfileBg }> = ({ bg = "sun" }) => (
  <AbsoluteFill style={{ background: "#f2f2f2" }}>
    <Circle x={20} y={20} d={760} bg={bg} />
    {/* light UI */}
    <Circle x={820} y={40} d={98} bg={bg} />
    <Circle x={940} y={65} d={48} bg={bg} />
    <Circle x={1010} y={73} d={32} bg={bg} />
    <Label x={820} y={150}>98 / 48 / 32 px (light)</Label>
    {/* dark UI */}
    <div style={{ position: "absolute", left: 800, top: 200, width: 400, height: 200, background: "#0f0f0f" }} />
    <Circle x={820} y={240} d={98} bg={bg} />
    <Circle x={940} y={265} d={48} bg={bg} />
    <Circle x={1010} y={273} d={32} bg={bg} />
    <Label x={820} y={350} color="#ddd">98 / 48 / 32 px (dark)</Label>
    {/* square with the circle outline, to show what gets cropped */}
    <div style={{ position: "absolute", left: 820, top: 430, width: 340, height: 340 }}>
      <GecProfileArt size={340} bg={bg} />
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "4px dashed #d10f3f" }} />
    </div>
  </AbsoluteFill>
);

type Box = { x: number; y: number; w: number; h: number };
const centred = (W: number, H: number, w: number, h: number): Box => ({ x: (W - w) / 2, y: (H - h) / 2, w, h });

const Frame: React.FC<{ box: Box; color: string; label: string; bottom?: boolean; dash?: boolean; right?: boolean }> = ({ box, color, label, bottom, dash, right }) => (
  <>
    <div style={{ position: "absolute", left: box.x, top: box.y, width: box.w, height: box.h, border: `6px ${dash ? "dashed" : "solid"} ${color}`, boxSizing: "border-box" }} />
    <div
      style={{
        position: "absolute",
        left: right ? box.x + box.w - 12 : box.x + 12,
        transform: right ? "translateX(-100%)" : undefined,
        top: bottom ? box.y + box.h - 50 : box.y + 10,
        fontFamily: bodyFont,
        fontWeight: 700,
        fontSize: 26,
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

const Outside: React.FC<{ W: number; H: number; box: Box; alpha: number }> = ({ W, H, box, alpha }) => (
  <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
    <path fillRule="evenodd" fill={`rgba(0,0,0,${alpha})`} d={`M0 0 H${W} V${H} H0 Z M${box.x} ${box.y} h${box.w} v${box.h} h${-box.w} Z`} />
  </svg>
);

export const GecYoutubeCheck: React.FC = () => {
  const safe = centred(GYT.w, GYT.h, 1546, 423);
  const desk = centred(GYT.w, GYT.h, 2560, 423);
  const tab = centred(GYT.w, GYT.h, 1855, 423);
  return (
    <AbsoluteFill>
      <GecYoutubeBanner />
      <Outside W={GYT.w} H={GYT.h} box={desk} alpha={0.35} />
      <Frame box={{ x: 0, y: 0, w: GYT.w, h: GYT.h }} color="#7a3cff" label="TV: full 2560 x 1440" />
      <Frame box={desk} color="#0b7a3e" label="Desktop: 2560 x 423" />
      <Frame box={tab} color="#d97a00" label="Tablet: 1855 x 423" bottom dash />
      <Frame box={safe} color="#d10f3f" label="Safe (all devices): 1546 x 423" bottom right />
    </AbsoluteFill>
  );
};

export const GecFacebookCheck: React.FC = () => {
  const desk = centred(GFB.w, GFB.h, 1640, 624);
  const mob = centred(GFB.w, GFB.h, 1230, 692);
  return (
    <AbsoluteFill>
      <GecFacebookCover />
      <Outside W={GFB.w} H={GFB.h} box={desk} alpha={0.3} />
      <Frame box={desk} color="#0b7a3e" label="Desktop ~1640 x 624" />
      <Frame box={mob} color="#d97a00" label="Mobile ~1230 x 692" dash bottom right />
      {/* desktop profile photo overlap (approx.) */}
      <div style={{ position: "absolute", left: 60, top: 600, width: 300, height: 300, borderRadius: "50%", background: "rgba(30,30,30,0.5)", border: "6px solid #fff" }} />
      <div style={{ position: "absolute", left: 90, top: 700, width: 240, textAlign: "center", fontFamily: bodyFont, fontWeight: 700, fontSize: 24, color: "#fff" }}>
        Profile photo overlap (desktop, approx.)
      </div>
    </AbsoluteFill>
  );
};
