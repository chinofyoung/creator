import React from "react";
import { INK, MANILA, MANILA_SHADE, PHOTO, RED, rng } from "../../../kit/inks";
import { TITLE, TYPE } from "../../../kit/fonts";
import { clamp01 } from "../../../kit/anim";
import { Fibres } from "../../../kit/desk";
import { IndexCard } from "../../../kit/paper";
import { Typed } from "../../../kit/type";
import { Blur, CloudBank, D0, D1, D2, D3, D4, D5, D6, FigSvg, FH, FW, HalftoneBands, NightSky, useIds } from "../../figures/common";
import { LH, LW } from "../../kit/frame";

/**
 * Chapter 4 / 5 props for LF01 (episode-only): the red tick, the microscope view (diatoms, the tie weave
 * with its particles), the partial DNA gel, the suspects' card drawer and flip cards, fingerprint cards,
 * the height chart, the indictment page, the evidence box, and the desert print for McCoy's hijacking.
 * Paper props are desk px with (x, y) = top-left; scene figures fill an 1100 x 620 box like the others.
 */

type Pt = [number, number];

// ---- marks --------------------------------------------------------------------------------------

/** A red marker tick, drawn on with p 0..1. (x, y) = bottom of the tick's V, desk px. */
export const RedTick: React.FC<{ x: number; y: number; size?: number; p: number; width?: number }> = ({ x, y, size = 60, p, width = 9 }) => {
  if (p <= 0) return null;
  const d = `M${x - size * 0.55},${y - size * 0.45} L${x},${y} L${x + size * 0.9},${y - size * 1.15}`;
  return (
    <svg width={LW} height={LH} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none", mixBlendMode: "multiply" }}>
      <path d={d} pathLength={1} fill="none" stroke={RED} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${clamp01(p)} 2`} opacity={0.92} />
    </svg>
  );
};

/** A red marker cross (X), drawn stroke by stroke with p 0..1. (x, y) = centre. */
export const RedCross: React.FC<{ x: number; y: number; size?: number; p: number; width?: number }> = ({ x, y, size = 120, p, width = 10 }) => {
  if (p <= 0) return null;
  const s = size / 2;
  return (
    <svg width={LW} height={LH} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none", mixBlendMode: "multiply" }}>
      <path d={`M${x - s},${y - s * 0.9} L${x + s},${y + s * 0.9}`} pathLength={1} fill="none" stroke={RED} strokeWidth={width} strokeLinecap="round" strokeDasharray={`${clamp01(p * 2)} 2`} opacity={0.92} />
      <path d={`M${x + s * 0.95},${y - s} L${x - s * 0.9},${y + s * 0.95}`} pathLength={1} fill="none" stroke={RED} strokeWidth={width} strokeLinecap="round" strokeDasharray={`${clamp01(p * 2 - 1)} 2`} opacity={0.92} />
    </svg>
  );
};

// ---- the microscope view ------------------------------------------------------------------------

/** Lens of the microscope view (screen px). */
export const SCOPE = { cx: 960, cy: 540, r: 440 };

/** The three labelled particles in the tie-weave view (screen px), for markers and tags. */
export const SPECKS: { key: string; at: Pt }[] = [
  { key: "CERIUM", at: [760, 380] },
  { key: "STRONTIUM", at: [1180, 470] },
  { key: "PURE TITANIUM", at: [890, 760] },
];

/**
 * Full-frame microscope view: black field, one round lens. mode "diatoms" = algae shells (pennate and
 * centric) in grey water; mode "weave" = the tie's woven threads at huge magnification, with `lit` 0..1 of
 * its tiny particles lighting up; marks[i] 0..1 lights the three larger SPECKS (fixed, not drifting). focus 0..1 sharpens the image;
 * drift 0..1 slides the slide under the lens. Duotone, illustrative.
 */
export const ScopeView: React.FC<{ mode: "diatoms" | "weave"; lit?: number; marks?: number[]; focus?: number; drift?: number; open?: number }> = ({
  mode,
  lit = 0,
  marks = [0, 0, 0],
  focus = 1,
  drift = 0,
  open = 1,
}) => {
  const id = useIds("lfscope");
  const r = rng(mode === "diatoms" ? 1401 : 1402);
  const { cx, cy } = SCOPE;
  const R = SCOPE.r * (0.2 + 0.8 * clamp01(open));
  const dx = drift * 60;
  const blur = (1 - clamp01(focus)) * 8;
  const diatoms = Array.from({ length: 26 }).map(() => ({
    x: cx - 520 + r() * 1040,
    y: cy - 480 + r() * 960,
    a: r() * 180,
    kind: r() < 0.6 ? "pennate" : "centric",
    s: 0.6 + r() * 0.9,
  }));
  const specks = Array.from({ length: 140 }).map(() => ({ x: cx - 460 + r() * 920, y: cy - 460 + r() * 920, rr: 2 + r() * 4, t: r() * 0.9 }));
  return (
    <svg width={LW} height={LH} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <clipPath id={id("lens")}>
          <circle cx={cx} cy={cy} r={R} />
        </clipPath>
        <radialGradient id={id("field")} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor={mode === "diatoms" ? D4 : D3} />
          <stop offset="0.7" stopColor={D2} />
          <stop offset="1" stopColor={D1} />
        </radialGradient>
        <radialGradient id={id("rim")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.82" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.75} />
        </radialGradient>
        <filter id={id("glow")} x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation={5} />
        </filter>
        <filter id={id("soft")}>
          <feGaussianBlur stdDeviation={blur} />
        </filter>
        <pattern id={id("thread")} width={64} height={64} patternUnits="userSpaceOnUse" patternTransform={`rotate(32) translate(${dx},0)`}>
          <rect width={64} height={64} fill={D1} />
          <rect x={2} y={2} width={28} height={60} rx={12} fill={D2} />
          <rect x={34} y={2} width={28} height={60} rx={12} fill={D3} />
          <rect x={2} y={34} width={60} height={26} rx={12} fill={D2} opacity={0.75} />
          <path d="M6,8 L26,56 M12,6 L30,50 M40,8 L58,56 M44,6 L62,48" stroke={D4} strokeWidth={1.5} opacity={0.5} />
        </pattern>
      </defs>
      <rect width={LW} height={LH} fill="#07090b" />
      <g clipPath={`url(#${id("lens")})`}>
        <g filter={blur > 0.2 ? `url(#${id("soft")})` : undefined}>
          {mode === "diatoms" ? (
            <>
              <rect width={LW} height={LH} fill={`url(#${id("field")})`} />
              {diatoms.map((d, i) => (
                <g key={i} transform={`translate(${d.x + dx * (0.5 + (i % 3) * 0.3)},${d.y}) rotate(${d.a}) scale(${d.s})`} opacity={0.9}>
                  {d.kind === "pennate" ? (
                    <g>
                      <ellipse rx={70} ry={16} fill={D5} opacity={0.35} stroke={D6} strokeWidth={2.5} />
                      <line x1={-62} x2={62} y1={0} y2={0} stroke={D6} strokeWidth={1.5} />
                      {Array.from({ length: 13 }).map((_, k) => (
                        <line key={k} x1={-54 + k * 9} x2={-54 + k * 9} y1={-12} y2={12} stroke={D1} strokeWidth={1.4} opacity={0.6} />
                      ))}
                    </g>
                  ) : (
                    <g>
                      <circle r={34} fill={D5} opacity={0.3} stroke={D6} strokeWidth={2.5} />
                      <circle r={10} fill="none" stroke={D6} strokeWidth={1.5} />
                      {Array.from({ length: 16 }).map((_, k) => {
                        const a = (k / 16) * Math.PI * 2;
                        return <line key={k} x1={Math.cos(a) * 12} y1={Math.sin(a) * 12} x2={Math.cos(a) * 32} y2={Math.sin(a) * 32} stroke={D1} strokeWidth={1.3} opacity={0.6} />;
                      })}
                    </g>
                  )}
                </g>
              ))}
            </>
          ) : (
            <>
              <rect width={LW} height={LH} fill={`url(#${id("thread")})`} />
              {specks.map((s, i) => {
                const on = clamp01((lit - s.t) * 8);
                return on > 0 ? (
                  <g key={i} opacity={on}>
                    <circle cx={s.x + dx} cy={s.y} r={s.rr * 2.4} fill={D6} opacity={0.35} filter={`url(#${id("glow")})`} />
                    <circle cx={s.x + dx} cy={s.y} r={s.rr} fill={D6} />
                  </g>
                ) : null;
              })}
              {SPECKS.map((s, i) => {
                const on = clamp01((marks[i] ?? 0) * 3);
                return on > 0 ? (
                  <g key={s.key} opacity={on}>
                    <circle cx={s.at[0]} cy={s.at[1]} r={22} fill={D6} opacity={0.45} filter={`url(#${id("glow")})`} />
                    <circle cx={s.at[0]} cy={s.at[1]} r={9} fill={D6} />
                  </g>
                ) : null;
              })}
            </>
          )}
          <HalftoneBands id={id("ht")} x={0} y={0} w={LW} h={LH} bands={6} maxR={2.4} minR={0.6} color={D0} opacity={0.35} />
        </g>
        <circle cx={cx} cy={cy} r={R} fill={`url(#${id("rim")})`} />
      </g>
      <circle cx={cx} cy={cy} r={R + 3} fill="none" stroke="#1b2128" strokeWidth={10} />
    </svg>
  );
};

// ---- the partial DNA profile --------------------------------------------------------------------

/**
 * A DNA gel strip as a duotone figure: four lanes of bands, "TIE" lane with half its bands missing
 * (outlined only: a partial profile). show 0..1 runs the bands in from the top.
 */
export const DnaGel: React.FC<{ show?: number; drift?: number }> = ({ show = 1, drift = 0 }) => {
  const id = useIds("lfgel");
  const r = rng(1431);
  const lanes = [0, 1, 2, 3].map((l) => Array.from({ length: 9 }).map(() => ({ y: 70 + r() * 470, h: 6 + r() * 9, miss: l === 2 && r() < 0.5 })));
  const s = clamp01(show);
  return (
    <FigSvg>
      <defs>
        <Blur id={id("b")} sd={3} />
        <linearGradient id={id("bg")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D1} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
      </defs>
      <rect width={FW} height={FH} fill={`url(#${id("bg")})`} />
      <rect x={220 + drift * 20} y={40} width={660} height={550} rx={10} fill={D2} opacity={0.55} />
      {lanes.map((bands, l) => {
        const lx = 280 + l * 150 + drift * 20;
        return (
          <g key={l}>
            <rect x={lx - 8} y={52} width={96} height={14} fill={D0} />
            {bands.map((b, i) =>
              b.y < 70 + s * 480 ? (
                b.miss ? (
                  <rect key={i} x={lx} y={b.y} width={80} height={b.h} fill="none" stroke={D4} strokeWidth={1.5} strokeDasharray="4 5" opacity={0.6} />
                ) : (
                  <g key={i}>
                    <rect x={lx} y={b.y} width={80} height={b.h} fill={D6} opacity={0.4} filter={`url(#${id("b")})`} />
                    <rect x={lx + 2} y={b.y + 1} width={76} height={b.h - 2} fill={D6} opacity={0.85} />
                  </g>
                )
              ) : null,
            )}
          </g>
        );
      })}
      <HalftoneBands id={id("ht")} x={0} y={0} w={FW} h={FH} bands={6} maxR={2.4} minR={0.6} color={D0} opacity={0.35} />
    </FigSvg>
  );
};

// ---- the suspects' card drawer and flip cards ---------------------------------------------------

/**
 * A long card-file drawer seen from above and in front (desk px, top-left x, y; 760 x 420). riffle 0..1
 * runs a wave through the cards (each lifts and tips as it passes), like a thumb flicking through them.
 */
export const CardDrawer: React.FC<{ x: number; y: number; riffle?: number; label?: string }> = ({ x, y, riffle = 0, label = "NORJAK · SUSPECTS" }) => {
  const n = 34;
  const W = 760;
  const H = 420;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: W, height: H }}>
      {/* drawer box: back wall, sides */}
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, background: "#2b2620", boxShadow: "0 24px 40px rgba(0,0,0,0.65)", borderRadius: 6 }} />
      <div style={{ position: "absolute", left: 18, top: 14, width: W - 36, height: H - 120, background: "#15130f", borderRadius: 4 }} />
      {Array.from({ length: n }).map((_, i) => {
        const t = i / (n - 1);
        const wave = Math.exp(-Math.pow((t - (riffle * 1.4 - 0.2)) / 0.06, 2));
        const top = 30 + t * 250;
        const lift = wave * 46;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 40,
              top: top - lift,
              width: W - 80,
              height: 40 + lift * 0.6,
              background: i % 7 === 3 ? MANILA_SHADE : PHOTO,
              boxShadow: "0 -2px 3px rgba(0,0,0,0.45)",
              transform: `perspective(900px) rotateX(${40 - wave * 30}deg)`,
              transformOrigin: "50% 100%",
              opacity: 0.96,
            }}
          >
            {i % 7 === 3 ? <div style={{ position: "absolute", left: 30 + ((i * 97) % 420), top: -16, width: 90, height: 18, background: MANILA_SHADE }} /> : null}
          </div>
        );
      })}
      {/* front panel with label holder and pull */}
      <div style={{ position: "absolute", left: 0, top: H - 110, width: W, height: 110, background: "#3a3229", borderRadius: "0 0 6px 6px", boxShadow: "inset 0 3px 0 rgba(255,255,255,0.08)" }}>
        <div style={{ position: "absolute", left: W / 2 - 170, top: 18, width: 340, height: 46, background: PHOTO, border: "4px solid #8a7a5c" }}>
          <div style={{ fontFamily: TYPE, fontSize: 26, color: INK, textAlign: "center", lineHeight: "46px", letterSpacing: 1 }}>{label}</div>
        </div>
        <div style={{ position: "absolute", left: W / 2 - 60, top: 74, width: 120, height: 20, borderRadius: 10, background: "#8a7a5c" }} />
      </div>
    </div>
  );
};

/** Back of an index card (plain stock, faint ruling showing through). */
const CardBack: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ position: "absolute", inset: 0, background: "#e8e1cf", boxShadow: "0 10px 18px rgba(0,0,0,0.5), 0 1px 2px rgba(0,0,0,0.4)" }}>
    <Fibres w={w} h={h} strength={0.4} />
  </div>
);

/**
 * A suspect index card that is dealt face down and turns over (flip 0 -> 1). Face: the typed IndexCard
 * (title + lines, typed 0..1). Desk px, top-left (x, y). `deal` 0..1 slides it in from below. children are
 * drawn on the face (stamps placed in card px).
 */
export const FlipCard: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  rot?: number;
  flip?: number;
  deal?: number;
  title: string;
  lines: string[];
  typed?: number;
  size?: number;
  titleSize?: number;
  children?: React.ReactNode;
}> = ({ x, y, w = 560, h = 340, rot = 0, flip = 1, deal = 1, title, lines, typed = 1, size = 34, titleSize = 34, children }) => {
  if (deal <= 0) return null;
  const d = clamp01(deal);
  const ease = 1 - Math.pow(1 - d, 3);
  const f = clamp01(flip);
  const sx = Math.abs(Math.cos(f * Math.PI));
  const face = f >= 0.5;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        transform: `translate(${(1 - ease) * -120}px, ${(1 - ease) * 420}px) rotate(${rot + (1 - ease) * -14}deg) scaleX(${Math.max(0.02, sx)}) scale(${1 + Math.sin(f * Math.PI) * 0.06})`,
        opacity: Math.min(1, d * 3),
      }}
    >
      {face ? (
        <IndexCard x={0} y={0} w={w} h={h} title={title} lines={lines} size={size} titleSize={titleSize} typeProgress={typed} enter={1}>
          {children}
        </IndexCard>
      ) : (
        <CardBack w={w} h={h} />
      )}
    </div>
  );
};

// ---- fingerprints, height chart -----------------------------------------------------------------

/** One fingerprint (svg <g>, about 110 x 140, centred). */
const Print1: React.FC<{ seed: number }> = ({ seed }) => {
  const r = rng(1500 + seed);
  const k = 0.7 + r() * 0.5;
  return (
    <g opacity={0.82}>
      {Array.from({ length: 11 }).map((_, i) => {
        const rx = 8 + i * 4.6;
        const ry = 10 + i * 5.8;
        const gap = 0.3 + r() * 0.5;
        return (
          <path
            key={i}
            d={`M${-rx * Math.sin(gap)},${-ry * Math.cos(gap) * k} A${rx},${ry} 0 1,0 ${rx * Math.sin(gap + 0.3)},${-ry * Math.cos(gap + 0.3) * k}`}
            fill="none"
            stroke={INK}
            strokeWidth={2.2}
            strokeDasharray={i % 3 === 1 ? "18 4" : undefined}
          />
        );
      })}
    </g>
  );
};

/** A fingerprint card: title + n prints in labelled boxes. Desk px, top-left. */
export const FingerprintCard: React.FC<{ x: number; y: number; w?: number; h?: number; rot?: number; title: string; n?: number; seed?: number; children?: React.ReactNode }> = ({
  x,
  y,
  w = 520,
  h = 330,
  rot = 0,
  title,
  n = 3,
  seed = 1,
  children,
}) => {
  const bw = (w - 60 - (n - 1) * 16) / n;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: PHOTO, transform: `rotate(${rot}deg)`, boxShadow: "0 12px 22px rgba(0,0,0,0.55), 0 1px 2px rgba(0,0,0,0.4)" }}>
      <Fibres w={w} h={h} strength={0.35} />
      <div style={{ position: "absolute", left: 30, top: 22, fontFamily: TYPE, fontSize: 30, color: INK }}>{title}</div>
      <div style={{ position: "absolute", left: 30, top: 68, width: w - 60, height: 3, background: RED, opacity: 0.7 }} />
      <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: n }).map((_, i) => {
          const bx = 30 + i * (bw + 16);
          return (
            <g key={i}>
              <rect x={bx} y={90} width={bw} height={h - 120} fill="none" stroke={INK} strokeWidth={1.5} opacity={0.5} />
              <g transform={`translate(${bx + bw / 2},${90 + (h - 120) / 2}) scale(${Math.min(1.2, bw / 130)}) rotate(${(i - 1) * 6})`}>
                <Print1 seed={seed * 10 + i} />
              </g>
            </g>
          );
        })}
      </svg>
      {children}
    </div>
  );
};

/**
 * Height chart (desk px, top-left; 620 x 760): a ruled board 5 FT to 6 FT 6, a bar at the crew's
 * description (about 6 ft) and one at 5 ft 8 in, and the gap between them bracketed in red (gap 0..1).
 */
export const HeightChart: React.FC<{ x: number; y: number; rot?: number; bars?: number; gap?: number }> = ({ x, y, rot = 0, bars = 1, gap = 0 }) => {
  const W = 620;
  const H = 760;
  const top = 80;
  const bottom = H - 60;
  // inches 60 (5 ft) at the bottom .. 78 (6 ft 6) at the top
  const yIn = (inch: number) => bottom - ((inch - 60) / 18) * (bottom - top);
  const b = clamp01(bars);
  const g = clamp01(gap);
  const ya = yIn(72);
  const yb = yIn(68);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: W, height: H, background: PHOTO, transform: `rotate(${rot}deg)`, boxShadow: "0 12px 22px rgba(0,0,0,0.55), 0 1px 2px rgba(0,0,0,0.4)" }}>
      <Fibres w={W} h={H} strength={0.35} />
      <div style={{ position: "absolute", left: 30, top: 20, fontFamily: TYPE, fontSize: 30, color: INK }}>HEIGHT · COMPARISON</div>
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 19 }).map((_, i) => {
          const inch = 60 + i;
          const yy = yIn(inch);
          const foot = inch % 12 === 0;
          const half = inch % 6 === 0;
          return (
            <g key={i}>
              <line x1={30} x2={foot ? 110 : half ? 80 : 60} y1={yy} y2={yy} stroke={INK} strokeWidth={foot ? 3 : 1.5} opacity={0.75} />
              {half ? (
                <text x={118} y={yy + 9} fontFamily={TYPE} fontSize={24} fill={INK}>
                  {`${Math.floor(inch / 12)} FT${inch % 12 ? ` ${inch % 12}` : ""}`}
                </text>
              ) : null}
            </g>
          );
        })}
        {/* the two bars, rising */}
        <rect x={240} y={ya + (bottom - ya) * (1 - b)} width={120} height={(bottom - ya) * b} fill={D2} opacity={0.85} />
        <rect x={420} y={yb + (bottom - yb) * (1 - b)} width={120} height={(bottom - yb) * b} fill={D3} opacity={0.85} />
        <line x1={230} x2={370} y1={ya} y2={ya} stroke={INK} strokeWidth={3} opacity={b} />
        <line x1={410} x2={550} y1={yb} y2={yb} stroke={INK} strokeWidth={3} opacity={b} />
        {/* red bracket: the gap */}
        {g > 0 ? (
          <g opacity={0.92} style={{ mixBlendMode: "multiply" }}>
            <path d={`M380,${ya} L580,${ya}`} pathLength={1} stroke={RED} strokeWidth={6} strokeDasharray={`${clamp01(g * 2)} 2`} fill="none" strokeLinecap="round" />
            <path d={`M580,${ya} L580,${yb}`} pathLength={1} stroke={RED} strokeWidth={7} strokeDasharray={`${clamp01(g * 2 - 1)} 2`} fill="none" strokeLinecap="round" />
            {g >= 1 ? <path d={`M566,${ya + 14} L580,${ya} L594,${ya + 14} M566,${yb - 14} L580,${yb} L594,${yb - 14}`} stroke={RED} strokeWidth={6} fill="none" strokeLinecap="round" /> : null}
          </g>
        ) : null}
      </svg>
      <Typed lines={["CREW'S", "DESCRIPTION"]} x={234} y={bottom + 6} size={18} lh={1.1} progress={b >= 1 ? 1 : 0} caret={false} />
      <Typed lines={["CHRISTIANSEN"]} x={414} y={bottom + 6} size={18} lh={1.1} progress={b >= 1 ? 1 : 0} caret={false} />
      <div style={{ position: "absolute", left: 240, top: ya - 40, fontFamily: TYPE, fontSize: 22, color: INK, opacity: b }}>ABOUT 6 FT</div>
      <div style={{ position: "absolute", left: 420, top: yb - 40, fontFamily: TYPE, fontSize: 22, color: INK, opacity: b }}>5 FT 8</div>
    </div>
  );
};

// ---- documents ----------------------------------------------------------------------------------

/**
 * The 1976 indictment as an illustrative typed page (desk px, top-left; 860 x 1000). The caption lines
 * type on with `typed` 0..1 (title block is pre-printed).
 */
export const IndictmentPage: React.FC<{ x: number; y: number; rot?: number; lines: string[]; typed: number }> = ({ x, y, rot = 0, lines, typed }) => {
  const W = 860;
  const H = 1000;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: W, height: H, background: PHOTO, transform: `rotate(${rot}deg)`, boxShadow: "0 16px 28px rgba(0,0,0,0.6), 0 1px 2px rgba(0,0,0,0.4)" }}>
      <Fibres w={W} h={H} strength={0.35} />
      <div style={{ position: "absolute", left: 0, top: 60, width: W, textAlign: "center", fontFamily: TYPE, fontSize: 26, letterSpacing: 4, color: INK, opacity: 0.85 }}>UNITED STATES DISTRICT COURT</div>
      <div style={{ position: "absolute", left: 0, top: 104, width: W, textAlign: "center", fontFamily: TYPE, fontSize: 22, letterSpacing: 3, color: INK, opacity: 0.7 }}>GRAND JURY · 1976</div>
      <div style={{ position: "absolute", left: 70, top: 160, width: W - 140, height: 2, background: INK, opacity: 0.6 }} />
      <Typed lines={lines} x={70} y={200} size={44} lh={1.5} progress={typed} />
      <div style={{ position: "absolute", left: 0, top: 560, width: W, textAlign: "center", fontFamily: TYPE, fontSize: 56, letterSpacing: 14, color: INK }}>INDICTMENT</div>
      <div style={{ position: "absolute", left: 70, top: 660, width: W - 140 }}>
        {[86, 92, 70, 88, 60, 80, 45].map((pc, i) => (
          <div key={i} style={{ height: 10, width: `${pc}%`, background: INK, opacity: 0.18, marginBottom: 22 }} />
        ))}
      </div>
    </div>
  );
};

/**
 * Evidence box, front view (desk px, top-left; w x h body). `children` are drawn inside it (they sink
 * behind the front panel); lid 0..1 lowers the lid from above onto the box.
 */
export const EvidenceBox: React.FC<{ x: number; y: number; w?: number; h?: number; lid?: number; label?: string; children?: React.ReactNode }> = ({
  x,
  y,
  w = 760,
  h = 420,
  lid = 0,
  label = "NORJAK · EVIDENCE",
  children,
}) => {
  const l = clamp01(lid);
  const lidY = -520 + l * 520 - 40;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
      {/* back wall (inside of the box) */}
      <div style={{ position: "absolute", left: 10, top: -60, width: w - 20, height: h + 60, background: "#6b5b42", boxShadow: "inset 0 30px 40px rgba(0,0,0,0.55)" }} />
      <div style={{ position: "absolute", left: 0, top: -600, width: w, height: h + 600, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 600, width: w, height: h }}>{children}</div>
      </div>
      {/* front panel */}
      <div style={{ position: "absolute", left: 0, top: 40, width: w, height: h - 40, background: `linear-gradient(180deg, ${MANILA_SHADE} 0%, #a8946b 100%)`, boxShadow: "0 24px 36px rgba(0,0,0,0.6)" }}>
        <Fibres w={w} h={h - 40} strength={0.5} />
        <div style={{ position: "absolute", left: w / 2 - 200, top: 90, width: 400, height: 110, background: PHOTO, boxShadow: "0 2px 4px rgba(0,0,0,0.35)" }}>
          <div style={{ fontFamily: TYPE, fontSize: 34, color: INK, textAlign: "center", marginTop: 18 }}>{label}</div>
          <div style={{ fontFamily: TYPE, fontSize: 22, color: INK, textAlign: "center", marginTop: 6, opacity: 0.8 }}>FLIGHT 305 · 1971</div>
        </div>
      </div>
      {/* lid */}
      {l > 0 ? (
        <div style={{ position: "absolute", left: -14, top: lidY, width: w + 28, height: 90, background: `linear-gradient(180deg, ${MANILA} 0%, ${MANILA_SHADE} 100%)`, boxShadow: "0 20px 30px rgba(0,0,0,0.6)" }}>
          <Fibres w={w + 28} h={90} strength={0.5} />
        </div>
      ) : null}
    </div>
  );
};

// ---- 5.2 McCoy's hijacking: a jet over desert mountains ----------------------------------------

/** Dusk desert range (duotone, 1100 x 620): pale sky, three ridgelines. Draw a bg="none" 727 over it. */
export const DesertRange: React.FC<{ drift?: number }> = ({ drift = 0 }) => {
  const id = useIds("lfdesert");
  const ridge = (seed: number, base: number, amp: number) => {
    const r = rng(seed);
    let d = `M-20,${FH}`;
    for (let x = -20; x <= FW + 40; x += 40) d += ` L${x},${base - r() * amp}`;
    return d + ` L${FW + 40},${FH} Z`;
  };
  return (
    <FigSvg>
      <defs>
        <Blur id={id("b")} sd={14} />
      </defs>
      <NightSky id={id} top={D3} mid={D4} bottom={D5} />
      <CloudBank id={id("b")} seed={1611} y={120} dx={drift * 80} fill={D5} opacity={0.4} />
      <g transform={`translate(${-drift * 20},0)`}>
        <path d={ridge(1601, 430, 120)} fill={D3} />
      </g>
      <g transform={`translate(${-drift * 40},0)`}>
        <path d={ridge(1602, 500, 90)} fill={D2} />
      </g>
      <g transform={`translate(${-drift * 70},0)`}>
        <path d={ridge(1603, 580, 60)} fill={D1} />
      </g>
      <HalftoneBands id={id("ht")} x={0} y={0} w={FW} h={FH} bands={6} maxR={2.4} minR={0.6} color={D0} opacity={0.35} />
    </FigSvg>
  );
};

/** Stencil helper for the thumbnail: big Big Shoulders lines (HTML). */
export const StencilLines: React.FC<{ lines: string[]; x: number; y: number; size: number; color?: string; lh?: number; rot?: number }> = ({ lines, x, y, size, color = MANILA, lh = 0.9, rot = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg)`, transformOrigin: "left top" }}>
    {lines.map((l, i) => (
      <div key={i} style={{ fontFamily: TITLE, fontWeight: 800, fontSize: size, lineHeight: lh, color, whiteSpace: "nowrap", textShadow: "0 8px 28px rgba(0,0,0,0.85)" }}>
        {l}
      </div>
    ))}
  </div>
);

export { D0, D1, D2, D3, D4, D5, D6 };
