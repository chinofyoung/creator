import React from "react";
import { rng } from "../../kit/inks";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, sceneSvg, useIds } from "../../kit/scenes/tones";

export { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, useIds };

// Shared plumbing for the LF01 (D.B. Cooper) figures and props.
//
// Every *scene* figure draws one duotone slate print into a 1100 x 620 viewBox (16:9-ish) that
// slices to fill its box: full-frame at 1920x1080 it shows almost all of it, inside a squarer
// EvidencePrint it keeps the centre band (about x 200..900). Keep the subject in that band.
// x / y / scale on a scene move its subject inside that 1100 x 620 space.

export const FW = 1100;
export const FH = 620;

/** Props every scene figure takes. w/h = box size in px (omit to fill 100% of the parent). drift 0..1 = slow motion. */
export type FigureScene = { w?: number; h?: number; drift?: number; x?: number; y?: number; scale?: number };

export type Pt = [number, number];

/** The 1100 x 620 sliced SVG every scene figure draws into. */
export const FigSvg: React.FC<{ w?: number; h?: number; children: React.ReactNode }> = ({ w, h, children }) => (
  <svg viewBox={`0 0 ${FW} ${FH}`} preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
    {children}
  </svg>
);

/** Dark room with one pool of light at (cx, cy) and the slate halftone screen over it. */
export const LampBg: React.FC<{ id: (n: string) => string; cx?: number; cy?: number; r?: number; hi?: string; lo?: string }> = ({
  id,
  cx = 0.5,
  cy = 0.4,
  r = 0.7,
  hi = D4,
  lo = D0,
}) => (
  <>
    <defs>
      <radialGradient id={id("lampbg")} cx={cx} cy={cy} r={r}>
        <stop offset="0" stopColor={hi} />
        <stop offset="0.55" stopColor={D2} />
        <stop offset="1" stopColor={lo} />
      </radialGradient>
    </defs>
    <rect width={FW} height={FH} fill={`url(#${id("lampbg")})`} />
    <HalftoneBands id={id("lampht")} x={0} y={0} w={FW} h={FH} bands={7} maxR={2.8} minR={0.6} color={D0} opacity={0.42} />
  </>
);

/** Night sky gradient with halftone, for the in-flight prints. */
export const NightSky: React.FC<{ id: (n: string) => string; top?: string; mid?: string; bottom?: string; h?: number }> = ({
  id,
  top = D0,
  mid = D2,
  bottom = D3,
  h = FH,
}) => (
  <>
    <defs>
      <linearGradient id={id("nsky")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={top} />
        <stop offset="0.6" stopColor={mid} />
        <stop offset="1" stopColor={bottom} />
      </linearGradient>
    </defs>
    <rect width={FW} height={h} fill={`url(#${id("nsky")})`} />
    <HalftoneBands id={id("nskyht")} x={0} y={0} w={FW} h={h} bands={7} maxR={3} minR={0.6} color={D0} opacity={0.45} />
  </>
);

/**
 * Rain streaks across the full 1100 x 620 box. drift 0..1 moves them down (wrapping), slant = dx per dy
 * (wind), len scales the streaks.
 */
export const RainW: React.FC<{ seed: number; n?: number; opacity?: number; slant?: number; drift?: number; len?: number; color?: string; width?: number }> = ({
  seed,
  n = 140,
  opacity = 0.34,
  slant = 0.3,
  drift = 0,
  len = 1,
  color = D5,
  width = 1.6,
}) => {
  const r = rng(seed);
  const span = FH + 160;
  const drops = Array.from({ length: n }).map(() => ({ x: r() * (FW + 400) - 100, y: r() * span, l: (30 + r() * 50) * len }));
  const fall = drift * span * 2;
  return (
    <g stroke={color} strokeWidth={width} opacity={opacity} strokeLinecap="round">
      {drops.map((d, i) => {
        const y = ((d.y + fall) % span) - 80;
        const x = d.x - (y + 80) * slant;
        return <line key={i} x1={x} y1={y} x2={x - d.l * slant} y2={y + d.l} />;
      })}
    </g>
  );
};

/** A soft cloud band: overlapping blurred ellipses along y, shifted by dx. */
export const CloudBank: React.FC<{ id: string; seed: number; y: number; dx?: number; fill?: string; opacity?: number; n?: number; ry?: number }> = ({
  id,
  seed,
  y,
  dx = 0,
  fill = D1,
  opacity = 0.9,
  n = 9,
  ry = 46,
}) => {
  const r = rng(seed);
  const puffs = Array.from({ length: n }).map((_, i) => ({ x: -80 + (i * (FW + 160)) / (n - 1) + r() * 60, rx: 110 + r() * 90, ry: ry * (0.7 + r() * 0.6), dy: r() * 30 - 15 }));
  return (
    <g filter={`url(#${id})`} fill={fill} opacity={opacity}>
      {puffs.map((p, i) => (
        <ellipse key={i} cx={p.x + dx} cy={y + p.dy} rx={p.rx} ry={p.ry} />
      ))}
    </g>
  );
};

// ---- the posable silhouette ---------------------------------------------------------------

/** Skeleton for one silhouette. Units: about 360 tall for a standing adult, feet at y = 0. */
export type Skeleton = {
  view: "front" | "side";
  head: Pt;
  neck: Pt;
  hip: Pt;
  /** [elbow, hand] for the far and near arm */
  armFar: [Pt, Pt];
  armNear: [Pt, Pt];
  /** [knee, foot] for the far and near leg */
  legFar: [Pt, Pt];
  legNear: [Pt, Pt];
  /** +1 faces right, -1 faces left (side view: where the toes and the chest point) */
  facing?: 1 | -1;
};

const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
const mul = (a: Pt, k: number): Pt => [a[0] * k, a[1] * k];
const norm = (a: Pt): Pt => {
  const l = Math.hypot(a[0], a[1]) || 1;
  return [a[0] / l, a[1] / l];
};
const P = (p: Pt) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;

/** Torso frame: unit down-vector d and its perpendicular n (pointing to the figure's front in side view). */
export const torsoFrame = (s: Skeleton) => {
  const d = norm(sub(s.hip, s.neck));
  const f = s.facing ?? 1;
  const n: Pt = [-d[1] * -f, d[0] * -f];
  return { d, n };
};

export type Dress = {
  /** "suit" (man) or "skirt" (1971 stewardess uniform) */
  kind?: "suit" | "skirt";
  coat?: boolean;
  hat?: "fedora" | "cap" | false;
  sunglasses?: boolean;
  tie?: boolean;
  /** parachute pack on the back */
  chute?: boolean;
  /** money bag tied at the waist */
  waistBag?: boolean;
  /** rain hood / poncho (search team) */
  poncho?: boolean;
  /** no shirt / tie / lapel cues (seen from behind, children, work clothes) */
  plain?: boolean;
};

/**
 * A faceless noir silhouette from a Skeleton: flat dark body, a cold rim light on the upper-left edge,
 * and only period cues (narrow tie and white shirt V, raincoat, fedora, stewardess flip and cap). Never a face.
 */
export const Silhouette: React.FC<{ s: Skeleton; dress?: Dress; fill?: string; rim?: string; shirt?: string; rimOffset?: number }> = ({
  s,
  dress = {},
  fill = D0,
  rim = D3,
  shirt = D5,
  rimOffset = 3,
}) => {
  const body = (c: string, withDetail: boolean) => <Body s={s} dress={dress} fill={c} shirt={shirt} detail={withDetail} />;
  return (
    <g>
      <g transform={`translate(${-rimOffset},${-rimOffset})`}>{body(rim, false)}</g>
      {body(fill, true)}
    </g>
  );
};

const Body: React.FC<{ s: Skeleton; dress: Dress; fill: string; shirt: string; detail: boolean }> = ({ s, dress, fill, shirt, detail }) => {
  const skirt = dress.kind === "skirt";
  const front = s.view === "front";
  const f = s.facing ?? 1;
  const { d, n } = torsoFrame(s);
  const sw = front ? (skirt ? 34 : 46) : skirt ? 19 : 25;
  const hw = front ? (skirt ? 28 : 34) : skirt ? 20 : 24;
  const sh = add(s.neck, mul(d, 10));
  const hemLen = skirt ? 6 : 16;
  const hem = add(s.hip, mul(d, hemLen));
  const legW = skirt ? [17, 13] : [30, 24];
  const armW = skirt ? [15, 12] : [22, 18];
  const hipL: Pt = front ? add(s.hip, [-hw * 0.45, 0]) : s.hip;
  const hipR: Pt = front ? add(s.hip, [hw * 0.45, 0]) : s.hip;
  const shL: Pt = front ? add(sh, mul(n, -sw * 0.82)) : add(sh, mul(n, -2));
  const shR: Pt = front ? add(sh, mul(n, sw * 0.82)) : add(sh, mul(n, 2));
  const limb = (a: Pt, b: Pt, c: Pt, w: [number, number] | number[]) => (
    <>
      <path d={`M${P(a)} L${P(b)}`} stroke={fill} strokeWidth={w[0]} strokeLinecap="round" fill="none" />
      <path d={`M${P(b)} L${P(c)}`} stroke={fill} strokeWidth={w[1]} strokeLinecap="round" fill="none" />
    </>
  );
  const shoe = (foot: Pt, knee: Pt) => {
    if (front) return <ellipse cx={foot[0]} cy={foot[1] - 3} rx={skirt ? 8 : 13} ry={skirt ? 5 : 7} fill={fill} />;
    const dir = f;
    const ang = (Math.atan2(foot[1] - knee[1], foot[0] - knee[0]) * 180) / Math.PI - 90;
    return (
      <g transform={`rotate(${ang * 0.35} ${foot[0]} ${foot[1]})`}>
        <path
          d={`M${foot[0] - 10 * dir},${foot[1] - 10} Q${foot[0] + 4 * dir},${foot[1] - 13} ${foot[0] + (skirt ? 16 : 24) * dir},${foot[1] - 4} L${foot[0] + (skirt ? 16 : 24) * dir},${foot[1] + 1} L${foot[0] - 12 * dir},${foot[1] + 1} Z`}
          fill={fill}
        />
      </g>
    );
  };
  // torso (jacket) as a rounded quad
  const a1 = add(sh, mul(n, sw));
  const a2 = add(hem, mul(n, hw));
  const a3 = add(hem, mul(n, -hw));
  const a4 = add(sh, mul(n, -sw));
  const torso = `M${P(add(s.neck, mul(n, sw * 0.5)))} Q${P(add(a1, mul(d, -6)))} ${P(a1)} L${P(a2)} L${P(a3)} L${P(a4)} Q${P(add(a4, mul(d, -6)))} ${P(add(s.neck, mul(n, -sw * 0.5)))} Z`;
  // stewardess skirt: A-line from the waist to just above the knee
  const kneeY = (s.legFar[0][1] + s.legNear[0][1]) / 2;
  const waist = add(s.hip, mul(d, -14));
  const skirtLen = Math.max(40, (kneeY - waist[1]) * 0.86);
  const skirtPath = (() => {
    if (!skirt) return "";
    const w0 = hw + 2;
    if (front) {
      const y1 = waist[1] + skirtLen;
      return `M${waist[0] - w0},${waist[1]} L${waist[0] + w0},${waist[1]} L${waist[0] + w0 + 16},${y1} L${waist[0] - w0 - 16},${y1} Z`;
    }
    // side: the skirt follows the thighs (towards the near knee)
    const k = s.legNear[0];
    const dirK = norm(sub(k, s.hip));
    const nk: Pt = [-dirK[1], dirK[0]];
    const len = Math.min(skirtLen, Math.hypot(k[0] - s.hip[0], k[1] - s.hip[1]) * 0.92 + 10);
    const e = add(s.hip, mul(dirK, len));
    return `M${P(add(waist, mul(n, w0)))} L${P(add(e, mul(nk, 26)))} L${P(add(e, mul(nk, -26)))} L${P(add(waist, mul(n, -w0)))} Z`;
  })();
  // raincoat: longer, wider, down to the knee
  const coatPath = (() => {
    if (!dress.coat) return "";
    const kneeMid: Pt = [(s.legFar[0][0] + s.legNear[0][0]) / 2, (s.legFar[0][1] + s.legNear[0][1]) / 2];
    const hipToKnee = Math.hypot(kneeMid[0] - s.hip[0], kneeMid[1] - s.hip[1]);
    const dk = norm(sub(kneeMid, s.hip));
    const bottom = add(s.hip, mul(dk, hipToKnee * 0.95 + 8));
    const nk: Pt = front ? [1, 0] : [-dk[1] * -f, dk[0] * -f];
    const cw = hw + (front ? 18 : 12);
    return `M${P(add(sh, mul(n, sw + 4)))} L${P(add(s.hip, mul(n, hw + 8)))} L${P(add(bottom, mul(nk, cw)))} L${P(add(bottom, mul(nk, -cw)))} L${P(add(s.hip, mul(n, -hw - 8)))} L${P(add(sh, mul(n, -sw - 4)))} Z`;
  })();
  const hr = skirt ? 19 : 21;
  const head = s.head;
  const headTilt = (Math.atan2(d[0], d[1]) * -180) / Math.PI;
  return (
    <g>
      {/* parachute pack behind the back */}
      {dress.chute ? (
        <g transform={`translate(${P(add(add(s.neck, mul(d, 30)), mul(n, front ? 0 : -(sw + 14))))}) rotate(${headTilt})`}>
          <rect x={-18} y={0} width={36} height={96} rx={10} fill={fill} />
        </g>
      ) : null}
      {/* far limbs */}
      {limb(front ? hipL : s.hip, s.legFar[0], s.legFar[1], legW)}
      {shoe(s.legFar[1], s.legFar[0])}
      {limb(front ? shL : sh, s.armFar[0], s.armFar[1], armW)}
      <circle cx={s.armFar[1][0]} cy={s.armFar[1][1]} r={skirt ? 6 : 8} fill={fill} />
      {/* near leg */}
      {limb(front ? hipR : s.hip, s.legNear[0], s.legNear[1], legW)}
      {shoe(s.legNear[1], s.legNear[0])}
      {coatPath ? <path d={coatPath} fill={fill} /> : null}
      {skirt ? <path d={skirtPath} fill={fill} /> : null}
      <path d={torso} fill={fill} />
      {/* neck and head */}
      <path d={`M${P(s.neck)} L${P(add(s.neck, mul(d, -16)))}`} stroke={fill} strokeWidth={skirt ? 13 : 17} strokeLinecap="round" />
      <ellipse cx={head[0]} cy={head[1]} rx={hr * (front ? 0.9 : 1)} ry={hr * 1.2} fill={fill} transform={`rotate(${headTilt} ${head[0]} ${head[1]})`} />
      {skirt ? (
        // 1971 flip hairdo and a small cap
        <g transform={`rotate(${headTilt} ${head[0]} ${head[1]})`}>
          <path
            d={`M${head[0] - hr * 1.15},${head[1] + hr * 0.9} Q${head[0] - hr * 1.3},${head[1] - hr * 1.3} ${head[0]},${head[1] - hr * 1.35} Q${head[0] + hr * 1.3},${head[1] - hr * 1.3} ${head[0] + hr * 1.15},${head[1] + hr * 0.9} Q${head[0] + hr * 1.6},${head[1] + hr * 1.1} ${head[0] + hr * 1.45},${head[1] + hr * 0.7} L${head[0] + hr * 0.7},${head[1] + hr * 0.4} L${head[0] - hr * 0.7},${head[1] + hr * 0.4} L${head[0] - hr * 1.45},${head[1] + hr * 0.7} Q${head[0] - hr * 1.6},${head[1] + hr * 1.1} ${head[0] - hr * 1.15},${head[1] + hr * 0.9} Z`}
            fill={fill}
          />
          {dress.hat === "cap" || dress.hat === undefined ? (
            <path d={`M${head[0] - hr * 0.7},${head[1] - hr * 1.2} L${head[0] - hr * 0.6},${head[1] - hr * 1.75} L${head[0] + hr * 0.6},${head[1] - hr * 1.75} L${head[0] + hr * 0.75},${head[1] - hr * 1.2} Z`} fill={fill} />
          ) : null}
        </g>
      ) : null}
      {dress.hat === "fedora" && !skirt ? (
        <g transform={`rotate(${headTilt} ${head[0]} ${head[1]})`}>
          <ellipse cx={head[0]} cy={head[1] - hr * 0.62} rx={hr * 1.8} ry={hr * 0.28} fill={fill} />
          <path d={`M${head[0] - hr * 1.0},${head[1] - hr * 0.6} Q${head[0] - hr * 1.05},${head[1] - hr * 1.6} ${head[0]},${head[1] - hr * 1.5} Q${head[0] + hr * 1.05},${head[1] - hr * 1.6} ${head[0] + hr * 1.0},${head[1] - hr * 0.6} Z`} fill={fill} />
        </g>
      ) : null}
      {dress.poncho ? (
        <path
          d={`M${P(add(head, [0, -hr * 1.3]))} Q${P(add(head, [hr * 1.5, -hr * 0.6]))} ${P(add(sh, mul(n, sw + 14)))} L${P(add(s.hip, mul(n, hw + 22)))} L${P(add(add(s.hip, mul(d, 40)), mul(n, hw + 26)))} L${P(add(add(s.hip, mul(d, 40)), mul(n, -hw - 26)))} L${P(add(s.hip, mul(n, -hw - 22)))} L${P(add(sh, mul(n, -sw - 14)))} Q${P(add(head, [-hr * 1.5, -hr * 0.6]))} ${P(add(head, [0, -hr * 1.3]))} Z`}
          fill={fill}
        />
      ) : null}
      {/* near arm over the torso */}
      {limb(front ? shR : sh, s.armNear[0], s.armNear[1], armW)}
      <circle cx={s.armNear[1][0]} cy={s.armNear[1][1]} r={skirt ? 6 : 8} fill={fill} />
      {dress.waistBag ? (
        <g transform={`translate(${P(add(s.hip, mul(n, front ? 0 : hw + 6)))})`}>
          <path d="M-4,-6 L4,-6 L6,4 Q26,12 26,44 Q24,66 0,68 Q-24,66 -24,44 Q-24,12 -6,4 Z" fill={fill} />
        </g>
      ) : null}
      {detail && !skirt && !dress.poncho && !dress.plain ? (
        // period cues: white shirt V and a narrow dark tie (front), a shirt sliver at the collar (side)
        front ? (
          <g>
            <path d={`M${s.neck[0] - 11},${s.neck[1] + 2} L${s.neck[0] + 11},${s.neck[1] + 2} L${s.neck[0]},${s.neck[1] + 44} Z`} fill={shirt} />
            {dress.tie !== false ? (
              <>
                <path d={`M${s.neck[0] - 3},${s.neck[1] + 4} L${s.neck[0] + 3},${s.neck[1] + 4} L${s.neck[0] + 4},${s.neck[1] + 82} L${s.neck[0]},${s.neck[1] + 88} L${s.neck[0] - 4},${s.neck[1] + 82} Z`} fill={fill} />
                <rect x={s.neck[0] - 7} y={s.neck[1] + 54} width={14} height={2.5} fill={D4} />
              </>
            ) : null}
            <path d={`M${s.neck[0] - 12},${s.neck[1] + 2} L${s.neck[0] - 2},${s.neck[1] + 70} M${s.neck[0] + 12},${s.neck[1] + 2} L${s.neck[0] + 2},${s.neck[1] + 70}`} stroke={D2} strokeWidth={2} />
          </g>
        ) : (
          <path d={`M${P(add(s.neck, mul(n, 7)))} L${P(add(add(s.neck, mul(n, 13)), mul(d, 4)))} L${P(add(add(s.neck, mul(n, 9)), mul(d, 24)))} Z`} fill={shirt} />
        )
      ) : null}
      {dress.sunglasses && detail ? (
        front ? (
          <g>
            <rect x={head[0] - hr * 0.78} y={head[1] - hr * 0.22} width={hr * 1.56} height={hr * 0.42} rx={hr * 0.16} fill={D1} />
            <rect x={head[0] - hr * 0.6} y={head[1] - hr * 0.14} width={hr * 0.35} height={hr * 0.09} fill={D4} opacity={0.8} />
          </g>
        ) : (
          <g transform={`rotate(${headTilt} ${head[0]} ${head[1]})`}>
            <rect x={head[0] + (f > 0 ? hr * 0.25 : -hr * 1.05)} y={head[1] - hr * 0.22} width={hr * 0.8} height={hr * 0.4} rx={hr * 0.1} fill={D1} />
            <rect x={head[0] + (f > 0 ? hr * 0.45 : -hr * 0.85)} y={head[1] - hr * 0.14} width={hr * 0.3} height={hr * 0.08} fill={D4} opacity={0.8} />
          </g>
        )
      ) : null}
    </g>
  );
};
