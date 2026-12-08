import React from "react";
import { AbsoluteFill } from "remotion";
import { displayFont } from "../../theme";
import { Drop, gec, IconSpec, INK, Pill, Rays, Sparkle, TopicIcon, TopicKind, Wordmark } from "./GecParts";
import { GecMark } from "./GecProfile";

export const GYT = { w: 2560, h: 1440 };
export const GFB = { w: 1640, h: 924 };

const KINDS: TopicKind[] = ["atom", "globe", "book", "bulb", "paw", "rocket", "palette", "coin", "note", "leafy"];

// Tiny deterministic PRNG so the scatter is stable between renders.
const rng = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

type Rect = { x: number; y: number; w: number; h: number };

/**
 * Jittered-grid scatter of topic icons (with drops/sparkles mixed in),
 * skipping any cell whose centre falls inside one of the `avoid` rects.
 */
const scatter = (W: number, H: number, cell: number, avoid: Rect[], seed: number, size: [number, number]) => {
  const r = rng(seed);
  const items: (IconSpec | { kind: "drop" | "sparkle"; x: number; y: number; size: number; rotate?: number })[] = [];
  const cols = Math.ceil(W / cell) + 1;
  const rows = Math.ceil(H / cell) + 1;
  let k = Math.floor(r() * KINDS.length);
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = i * cell + (j % 2 ? cell / 2 : 0) + (r() - 0.5) * cell * 0.35 - cell * 0.25;
      const y = j * cell + (r() - 0.5) * cell * 0.35;
      if (avoid.some((a) => x > a.x && x < a.x + a.w && y > a.y && y < a.y + a.h)) continue;
      const roll = r();
      if (roll < 0.16) items.push({ kind: "drop", x, y, size: 0.9 + r() * 0.4 });
      else if (roll < 0.28) items.push({ kind: "sparkle", x, y, size: 0.7 + r() * 0.4 });
      else {
        items.push({ kind: KINDS[k % KINDS.length], x, y, size: size[0] + r() * (size[1] - size[0]), rotate: (r() - 0.5) * 40 });
        k += 3; // step through kinds so neighbours differ
      }
    }
  }
  return items;
};

const Scatter: React.FC<{ items: ReturnType<typeof scatter> }> = ({ items }) => (
  <>
    {items.map((it, i) =>
      it.kind === "drop" ? (
        <Drop key={i} x={it.x} y={it.y} s={it.size} fill={gec.white} />
      ) : it.kind === "sparkle" ? (
        <Sparkle key={i} x={it.x} y={it.y} s={it.size} fill={gec.white} />
      ) : (
        <TopicIcon key={i} {...(it as IconSpec)} />
      ),
    )}
  </>
);

/** Small tilted coral tag ("New every week"). (x, y) = top-left. */
const Tag: React.FC<{ x: number; y: number; s?: number; children: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: "rotate(-4deg)",
      transformOrigin: "0 50%",
      fontFamily: displayFont,
      fontWeight: 800,
      fontSize: 34 * s,
      lineHeight: 1,
      letterSpacing: 1.5 * s,
      color: gec.white,
      background: gec.coral,
      border: `${5 * s}px solid ${INK}`,
      borderRadius: 14 * s,
      padding: `${11 * s}px ${20 * s}px ${6 * s}px`,
      boxShadow: `0 ${6 * s}px 0 rgba(13,42,68,0.25)`,
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </div>
);

const Background: React.FC<{ W: number; H: number; cx: number; cy: number; items: ReturnType<typeof scatter>; id: string }> = ({ W, H, cx, cy, items, id }) => (
  <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
    <defs>
      <radialGradient id={id} cx={cx / W} cy={cy / H} r="0.75" gradientUnits="objectBoundingBox">
        <stop offset="0" stopColor={gec.sunLight} />
        <stop offset="0.55" stopColor={gec.sun} />
        <stop offset="1" stopColor={gec.sunDeep} />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
    <Rays cx={cx} cy={cy} r={Math.max(W, H) * 1.2} n={28} opacity={0.2} />
    <Scatter items={items} />
  </svg>
);

const TaglineText: React.FC = () => (
  <>
    Science, history, animals, how things work… <span style={{ color: gec.coralDeep }}>we’ve got it covered.</span>
  </>
);

// ---------------------------------------------------------------------------
// YouTube banner 2560 x 1440 — logo + text inside the centred 1546 x 423.
// ---------------------------------------------------------------------------
const YT_SAFE = { x: 507, y: 508, w: 1546, h: 423 };
const ytItems = scatter(GYT.w, GYT.h, 250, [{ x: YT_SAFE.x - 120, y: YT_SAFE.y - 110, w: YT_SAFE.w + 240, h: YT_SAFE.h + 200 }], 7, [1.0, 1.35]);

export const GecYoutubeBanner: React.FC = () => (
  <AbsoluteFill>
    <Background W={GYT.w} H={GYT.h} cx={1280} cy={720} items={ytItems} id="gecYtBg" />
    {/* soft panel behind the logo so the scatter never fights the text */}
    <svg width={GYT.w} height={GYT.h} style={{ position: "absolute", left: 0, top: 0 }}>
      <GecMark cx={765} cy={700} s={0.67} />
    </svg>
    <Wordmark cx={1004} top={552} s={0.93} align="left" />
    <Pill cx={1008} top={836} s={0.74} align="left">
      <TaglineText />
    </Pill>
    <Tag x={1690} y={556} s={1}>NEW EVERY WEEK</Tag>
  </AbsoluteFill>
);

// ---------------------------------------------------------------------------
// Facebook cover 1640 x 924 — key content in the centre 624 px band, mark on
// the right so the bottom-left (profile photo) stays clear.
// ---------------------------------------------------------------------------
const fbItems = scatter(GFB.w, GFB.h, 190, [{ x: 150, y: 150, w: 1340, h: 600 }], 11, [0.8, 1.05]);

export const GecFacebookCover: React.FC = () => (
  <AbsoluteFill>
    <Background W={GFB.w} H={GFB.h} cx={820} cy={462} items={fbItems} id="gecFbBg" />
    <svg width={GFB.w} height={GFB.h} style={{ position: "absolute", left: 0, top: 0 }}>
      <GecMark cx={1222} cy={452} s={0.62} />
    </svg>
    <Wordmark cx={248} top={262} s={0.76} align="left" />
    <Pill cx={252} top={498} s={0.62} align="left">
      <TaglineText />
    </Pill>
    <Tag x={792} y={268} s={0.78}>NEW EVERY WEEK</Tag>
  </AbsoluteFill>
);
