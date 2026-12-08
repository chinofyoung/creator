import React from "react";
import { ink } from "../palette";
import { fmt, Limb, Plate, Pt } from "./shared";

/**
 * Drawing helpers shared by the Ep 2 human figures (Gentleman, Lady, Gendarme).
 * Built on top of shared.tsx; nothing here is used by the Ep 1 figures.
 */

export const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
export const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const angleOf = (a: Pt, b: Pt) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;

export type HandShape = "fist" | "point" | "open" | "up" | "cup" | "grip";

/** A hand in hand-local units (+x = along the forearm), drawn at `at`, rotated `deg`. */
export const Hand: React.FC<{ at: Pt; deg: number; shape: HandShape; w: number; off: number; r?: number; color?: string }> = ({
  at,
  deg,
  shape,
  w,
  off,
  r = 12.5,
  color = ink.skin,
}) => {
  const finger = (a: number, len: number, fw = 7.5) => {
    const rad = (a * Math.PI) / 180;
    const s = r * 0.55;
    return (
      <Limb
        key={a}
        d={`M${fmt(Math.cos(rad) * s)},${fmt(Math.sin(rad) * s)} L${fmt(Math.cos(rad) * (s + len))},${fmt(Math.sin(rad) * (s + len))}`}
        width={fw}
        color={color}
        w={w * 0.8}
        off={off * 0.3}
      />
    );
  };
  return (
    <g transform={`translate(${fmt(at[0])},${fmt(at[1])}) rotate(${fmt(deg)})`}>
      {shape === "open" && [-46, -18, 10, 38].map((a) => finger(a, 13))}
      {shape === "open" && finger(96, 9)}
      {shape === "point" && finger(0, 17)}
      {shape === "up" && finger(0, 19, 8)}
      <circle cx={0} cy={0} r={r} fill={color} stroke={ink.outline} strokeWidth={w} />
      {shape === "cup" && (
        <path d={`M${r * 0.2},${-r * 0.8} Q${r * 1.1},0 ${r * 0.2},${r * 0.8}`} stroke={ink.outline} strokeWidth={w * 0.6} fill="none" strokeLinecap="round" />
      )}
      {(shape === "grip" || shape === "fist") && (
        <path d={`M${r * 0.3},${-r * 0.6} L${r * 0.3},${r * 0.6}`} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinecap="round" opacity={0.7} />
      )}
    </g>
  );
};

export type ArmSpec = { elbow: Pt; hand: Pt; shape?: HandShape; handDeg?: number };

/** Sleeve (shoulder → elbow → wrist), a shirt cuff, then the hand. */
export const Arm: React.FC<{
  sh: Pt;
  a: ArmSpec;
  width: number;
  color: string;
  w: number;
  off: number;
  ht?: string;
  cuff?: string | null;
  /** Forearm in a second colour (e.g. bare skin below a short sleeve). */
  forearm?: string;
  handR?: number;
}> = ({ sh, a, width, color, w, off, ht, cuff = ink.paper, forearm, handR }) => {
  const wrist = lerp(a.elbow, a.hand, 0.72);
  const cuffEnd = lerp(a.elbow, a.hand, 0.84);
  const deg = a.handDeg ?? angleOf(a.elbow, a.hand);
  return (
    <g>
      {forearm ? (
        <>
          <Limb d={`M${fmt(a.elbow[0])},${fmt(a.elbow[1])} L${fmt(cuffEnd[0])},${fmt(cuffEnd[1])}`} width={width * 0.62} color={forearm} w={w} off={off} />
          <Limb d={`M${fmt(sh[0])},${fmt(sh[1])} L${fmt(a.elbow[0])},${fmt(a.elbow[1])}`} width={width} color={color} w={w} off={off} ht={ht} htOpacity={0.4} />
        </>
      ) : (
        <>
          <Limb
            d={`M${fmt(sh[0])},${fmt(sh[1])} L${fmt(a.elbow[0])},${fmt(a.elbow[1])} L${fmt(wrist[0])},${fmt(wrist[1])}`}
            width={width}
            color={color}
            w={w}
            off={off}
            ht={ht}
            htOpacity={0.4}
          />
          {cuff && (
            <Limb d={`M${fmt(wrist[0])},${fmt(wrist[1])} L${fmt(cuffEnd[0])},${fmt(cuffEnd[1])}`} width={width * 0.78} color={cuff} w={w * 0.8} off={off * 0.5} />
          )}
        </>
      )}
      <Hand at={a.hand} deg={deg} shape={a.shape ?? "fist"} w={w} off={off} r={handR} />
    </g>
  );
};

export type LegSpec = { hip: Pt; knee: Pt; foot: Pt; toe?: 1 | -1 };
export type ShoeKind = "spat" | "oxford" | "tbar" | "boot";

/** A shoe on the ground point `f`, toe pointing `t` (+1 right, -1 left). */
export const Shoe: React.FC<{ f: Pt; t: number; kind: ShoeKind; w: number; off: number; small?: boolean }> = ({ f, t, kind, w, off, small }) => {
  const [fx, fy] = f;
  const k = small ? 0.72 : 1;
  const L = 24 * k;
  const B = 13 * k;
  const H = (kind === "boot" ? 20 : 15) * k;
  const shoe = `M${fx - t * B},${fy - H} L${fx + t * 8 * k},${fy - H} Q${fx + t * (L - 2)},${fy - H * 0.6} ${fx + t * L},${fy - 4} L${fx + t * L},${fy} L${fx - t * B},${fy} Z`;
  return (
    <g>
      <Plate d={shoe} fill={ink.outline} w={w * 0.8} off={0} />
      {kind === "spat" && (
        <Plate d={`M${fx - t * (B + 1)},${fy - H - 2} L${fx + t * 9},${fy - H - 2} L${fx + t * 13},${fy - 7} L${fx - t * (B + 1)},${fy - 6} Z`} fill={ink.paper} w={w * 0.6} off={off * 0.4} />
      )}
      {kind === "tbar" && <path d={`M${fx - t * 4},${fy - H} L${fx + t * 2},${fy - 4}`} stroke={ink.skin} strokeWidth={3} />}
      {kind !== "tbar" && <path d={`M${fx + t * 6},${fy - H + 3} Q${fx + t * 16},${fy - 9} ${fx + t * 20},${fy - 5}`} stroke={ink.paper} strokeWidth={2.2} fill="none" opacity={0.45} />}
    </g>
  );
};

/** Offset a polyline sideways by d (for trouser stripes / creases). */
export const offsetLine = (p: Pt[], d: number) => {
  const out: Pt[] = [];
  for (let i = 0; i < p.length; i++) {
    const a = p[Math.max(0, i - 1)];
    const b = p[Math.min(p.length - 1, i + 1)];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    out.push([p[i][0] - (dy / len) * d, p[i][1] + (dx / len) * d]);
  }
  return out.map(([x, y], i) => `${i ? "L" : "M"}${fmt(x)},${fmt(y)}`).join(" ");
};

/** Trouser leg from hip to ankle with a shoe; `stripes` draws pinstripes down the leg. */
export const Leg: React.FC<{
  l: LegSpec;
  width: number;
  color: string;
  w: number;
  off: number;
  shoe: ShoeKind;
  ht?: string;
  stripes?: boolean;
  smallShoe?: boolean;
}> = ({ l, width, color, w, off, shoe, ht, stripes, smallShoe }) => {
  const t = l.toe ?? (l.hip[0] < 0 ? -1 : 1);
  const ankle: Pt = [l.foot[0] - t * 2, l.foot[1] - 12];
  const line: Pt[] = [l.hip, l.knee, ankle];
  const d = line.map(([x, y], i) => `${i ? "L" : "M"}${fmt(x)},${fmt(y)}`).join(" ");
  return (
    <g>
      <Limb d={d} width={width} color={color} w={w} off={off} ht={ht} htOpacity={0.35} />
      {stripes && (
        <g transform={`translate(${off * 0.6},${off * 0.4})`} stroke={ink.paper} strokeWidth={1.6} fill="none" opacity={0.5}>
          {[-width * 0.3, 0, width * 0.3].map((o) => (
            <path key={o} d={offsetLine(line, o)} />
          ))}
        </g>
      )}
      <Shoe f={l.foot} t={t} kind={shoe} w={w} off={off} small={smallShoe} />
    </g>
  );
};

/** Little curved motion strokes, e.g. behind a runner or around a waving hand. */
export const Motion: React.FC<{ d: string; w: number }> = ({ d, w }) => (
  <path d={d} stroke={ink.outline} strokeWidth={w * 0.7} fill="none" strokeLinecap="round" />
);

/** A four-point sparkle (wink glint). */
export const Sparkle: React.FC<{ x: number; y: number; r: number; w: number }> = ({ x, y, r, w }) => (
  <path
    d={`M${x},${y - r} Q${x + r * 0.18},${y - r * 0.18} ${x + r},${y} Q${x + r * 0.18},${y + r * 0.18} ${x},${y + r} Q${x - r * 0.18},${y + r * 0.18} ${x - r},${y} Q${x - r * 0.18},${y - r * 0.18} ${x},${y - r}Z`}
    fill={ink.mustard}
    stroke={ink.outline}
    strokeWidth={w * 0.5}
    strokeLinejoin="round"
  />
);

/** Inked line helper for faces. */
export const useLn = (w: number) =>
  React.useCallback(
    (d: string, ww = 1, color: string = ink.outline) => (
      <path d={d} stroke={color} strokeWidth={w * ww} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    ),
    [w],
  );
