import React from "react";
import { ink } from "../../kit/palette";
import { ell, fmt, Limb, Plate, Pt } from "../../kit/figures/shared";
import { Hand } from "../../kit/figures/human";
import { mixPt } from "../../kit/figures/medieval";
import { dirOf, Facing } from "../../kit/figures/pigwar";
import { clamp01, useInk } from "./lfShared";

/**
 * LF02: the creatures The Sun "saw" on the Moon in August 1835, drawn as the paper's own engraving-poster fantasy:
 * whimsical and dignified, never horror. All face +x by default and mirror with `facing`.
 * - ManBat (Vespertilio-homo): ≈ 4 ft, short copper hair, bat-membrane wings, a gentle open face.
 * - MoonBison: brown (khaki overprinted brick), with the fleshy "veil" across the forehead the article described.
 * - MoonUnicorn: the blue (navy2) goat with a single horn and a goat's beard.
 * - BipedBeaver: walks upright, carries its young in its arms.
 */

/** Copper hair: brick plate with a mustard halftone over it. */
const COPPER = { c: ink.brick, ht: "ht-mustard", op: 0.3 };

// ===================================================================================== ManBat

export type ManBatPose = "stand" | "wings" | "talk" | "eat";
export type ManBatProps = {
  /** Foot centre. Scale 1 ≈ 300 px to the crown (draw at ≈ 0.7 × a human's scale for the true "four feet"). */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /** "stand" (wings folded like a cloak); "wings" (spread, arms out); "talk" (one hand gesturing, mouth open); "eat" (fruit to the mouth). */
  pose?: ManBatPose;
  /** 0 = folded down the back to the calves, 1 = fully spread. Default 1 for "wings", else 0. Animate it to unfold. */
  wing?: number;
  /** 0..1 loop: an idle wing breath, the talking hand's bob, the chew. */
  phase?: number;
  /** Solid silhouette (outline ink only, for the cold-open shape against the Moon). Default false. */
  silhouette?: boolean;
};

// right-wing control points (figure-local, x > 0): root, elbow, wrist, three finger tips, body attachment
const WING_CLOSED: Pt[] = [[16, -196], [40, -206], [48, -214], [62, -150], [60, -90], [46, -40], [24, -56]];
const WING_OPEN: Pt[] = [[16, -196], [82, -252], [150, -306], [262, -280], [258, -186], [196, -114], [30, -118]];

const wingD = (p: Pt[]) => {
  const [r, e, wr, f1, f2, f3, a] = p;
  // scallops: each trailing edge bows toward the root
  const sc = (u: Pt, v: Pt, k = 0.22): string => {
    const m = mixPt(u, v, 0.5);
    const c = mixPt(m, r, k);
    return `Q${fmt(c[0])},${fmt(c[1])} ${fmt(v[0])},${fmt(v[1])}`;
  };
  return `M${fmt(r[0])},${fmt(r[1])} L${fmt(e[0])},${fmt(e[1])} L${fmt(wr[0])},${fmt(wr[1])} ${sc(wr, f1, 0.12)} ${sc(f1, f2)} ${sc(f2, f3)} ${sc(f3, a, 0.18)} Z`;
};

const Wing: React.FC<{ t: number; side: 1 | -1; w: number; off: number; lod: boolean; sil: boolean }> = ({ t, side, w, off, lod, sil }) => {
  const p = WING_CLOSED.map((c, i) => {
    const q = mixPt(c, WING_OPEN[i], t);
    return [q[0] * side, q[1]] as Pt;
  });
  const fill = sil ? ink.outline : ink.khaki;
  return (
    <g>
      <Plate d={wingD(p)} fill={fill} w={w} off={sil ? 0 : off} ht={sil ? undefined : "ht-navy"} htOpacity={0.45} />
      {/* arm bone and finger bones, mustard-lit */}
      {!sil && t > 0.15 && (
        <g stroke={ink.outline} strokeWidth={w * (lod ? 0.9 : 1.2)} strokeLinecap="round" fill="none">
          <path d={`M${fmt(p[0][0])},${fmt(p[0][1])} L${fmt(p[1][0])},${fmt(p[1][1])} L${fmt(p[2][0])},${fmt(p[2][1])}`} />
          {[3, 4, 5].map((i) => (
            <path key={i} d={`M${fmt(p[2][0])},${fmt(p[2][1])} L${fmt(p[i][0])},${fmt(p[i][1])}`} />
          ))}
        </g>
      )}
      {!sil && !lod && t > 0.15 && (
        <g stroke={ink.mustard} strokeWidth={w * 0.45} strokeLinecap="round" fill="none" opacity={0.9}>
          {[3, 4, 5].map((i) => (
            <path key={i} d={`M${fmt(p[2][0])},${fmt(p[2][1])} L${fmt(p[i][0])},${fmt(p[i][1])}`} />
          ))}
        </g>
      )}
      {/* the little wrist thumb-claw */}
      {t > 0.3 && <circle cx={fmt(p[2][0])} cy={fmt(p[2][1])} r={w * 1.1} fill={sil ? ink.outline : ink.mustard} stroke={ink.outline} strokeWidth={w * 0.5} />}
    </g>
  );
};

/** A furry blob: an ellipse whose rim alternates in and out in `n` soft tufts. */
const fuzz = (cx: number, cy: number, rx: number, ry: number, n: number, amp: number, rot = 0) => {
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2 + rot;
    const a1 = ((i + 0.5) / n) * Math.PI * 2 + rot;
    const a2 = ((i + 1) / n) * Math.PI * 2 + rot;
    const p0 = [cx + Math.cos(a0) * rx, cy + Math.sin(a0) * ry];
    const c = [cx + Math.cos(a1) * (rx + amp), cy + Math.sin(a1) * (ry + amp)];
    const p2 = [cx + Math.cos(a2) * rx, cy + Math.sin(a2) * ry];
    if (i === 0) out.push(`M${fmt(p0[0])},${fmt(p0[1])}`);
    out.push(`Q${fmt(c[0])},${fmt(c[1])} ${fmt(p2[0])},${fmt(p2[1])}`);
  }
  return out.join(" ") + "Z";
};

/** Vespertilio-homo, "the man-bat": a small, gentle, upright figure in short copper hair with bat wings. */
export const ManBat: React.FC<ManBatProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", wing, phase = 0, silhouette = false }) => {
  const { w, off, lod } = useInk(scale, 0.3);
  const k = ink.outline;
  const sil = silhouette;
  const a = phase * Math.PI * 2;
  const base = wing ?? (pose === "wings" ? 1 : 0);
  const wt = clamp01(base + Math.sin(a) * 0.04 * base);
  const hair = sil ? k : COPPER.c;
  const hairHt = sil ? undefined : COPPER.ht;
  const face = sil ? k : ink.skin;
  const SH_L: Pt = [-22, -196];
  const SH_R: Pt = [22, -196];
  type ArmS = { e: Pt; h: Pt; deg: number; shape: "open" | "grip" | "fist" };
  let armR: ArmS = { e: [32, -154], h: [28, -116], deg: 90, shape: "fist" };
  let armL: ArmS = { e: [-32, -154], h: [-28, -116], deg: 90, shape: "fist" };
  let mouth: "smile" | "open" | "chew" = "smile";
  let tilt = 0;
  let fruit: Pt | null = null;
  if (pose === "wings") {
    armR = { e: [58, -214], h: [92, -236], deg: -20, shape: "open" };
    armL = { e: [-58, -214], h: [-92, -236], deg: 200, shape: "open" };
    tilt = -4;
  } else if (pose === "talk") {
    const bob = Math.sin(a) * 8;
    armR = { e: [54, -176], h: [82, fmt(-210 + bob)], deg: -50, shape: "open" };
    mouth = Math.sin(a * 2) > -0.2 ? "open" : "smile";
    tilt = 6;
  } else if (pose === "eat") {
    armR = { e: [42, -164], h: [20, -212], deg: -120, shape: "grip" };
    fruit = [16, -222];
    mouth = Math.sin(a * 2) > 0 ? "chew" : "open";
    tilt = 4;
  }
  const leg = (sx: number) => (
    <g>
      <Plate d={`M${sx * 2},-126 L${sx * 30},-120 Q${sx * 34},-80 ${sx * 22},-52 L${sx * 19},-12 L${sx * 9},-12 L${sx * 8},-54 Q${sx * 2},-84 ${sx * 2},-126Z`} fill={hair} w={w} off={sil ? 0 : off} ht={hairHt} htOpacity={COPPER.op} />
      <Plate d={`M${sx * 14 - 13},0 L${sx * 14 + 20},0 Q${sx * 14 + 22},-10 ${sx * 14 + 8},-14 L${sx * 14 - 11},-14Z`} fill={sil ? k : ink.skin} w={w * 0.7} off={0} />
    </g>
  );
  const arm = (sh: Pt, ar: ArmS) => (
    <g>
      <Limb d={`M${sh[0]},${sh[1]} L${ar.e[0]},${ar.e[1]} L${ar.h[0]},${ar.h[1]}`} width={16} color={hair} w={w} off={sil ? 0 : off} ht={hairHt} htOpacity={COPPER.op} />
      <Hand at={ar.h} deg={ar.deg} shape={ar.shape} w={w} off={off} r={9} color={face} />
    </g>
  );
  const torso = fuzz(0, -154, 30, 52, 14, 4.5, 0.2);
  const mane = fuzz(0, 0, 31, 32, 16, 5);
  return (
    <g transform={`translate(${x},${y}) scale(${fmt(scale * dirOf(facing))},${fmt(scale)})`}>
      {/* wings, behind everything */}
      <Wing t={wt} side={-1} w={w} off={off} lod={lod} sil={sil} />
      <Wing t={wt} side={1} w={w} off={off} lod={lod} sil={sil} />
      {leg(-1)}
      {leg(1)}
      {arm(SH_L, armL)}
      {/* body: short copper hair all over, a paler chest */}
      <Plate d={torso} fill={hair} w={w} off={sil ? 0 : off} ht={hairHt} htOpacity={COPPER.op} />
      {!sil && <path d="M-16,-190 Q0,-176 16,-190 Q20,-150 0,-122 Q-20,-150 -16,-190Z" fill={ink.mustard} opacity={0.45} />}
      {!sil && !lod && <path d="M-12,-170 l3,7 M8,-160 l3,7 M-4,-140 l3,7 M14,-136 l3,7 M-18,-120 l3,7" stroke={k} strokeWidth={w * 0.35} opacity={0.45} strokeLinecap="round" />}
      {/* head */}
      <g transform={`translate(0,-236) rotate(${tilt})`}>
        {/* copper hair all round the face, rising to a soft crest */}
        <Plate d={mane} fill={hair} w={w} off={sil ? 0 : off} ht={hairHt} htOpacity={COPPER.op} />
        <Plate d="M-14,-28 Q-6,-50 4,-36 Q10,-54 18,-30Z" fill={hair} w={w * 0.7} off={0} ht={hairHt} htOpacity={COPPER.op} />
        {/* the face: open, mild, intelligent */}
        <Plate d="M-20,-6 Q-20,-22 0,-22 Q20,-22 20,-6 Q21,14 0,23 Q-21,14 -20,-6Z" fill={face} w={w * 0.7} off={sil ? 0 : off * 0.5} />
        {!sil && (
          <g>
            <circle cx={-8} cy={-4} r={lod ? 3.2 : 3.8} fill={k} />
            <circle cx={9} cy={-4} r={lod ? 3.2 : 3.8} fill={k} />
            {!lod && (
              <g>
                <circle cx={-7} cy={-5.4} r={1.2} fill={ink.paper} />
                <circle cx={10} cy={-5.4} r={1.2} fill={ink.paper} />
                <path d="M-14,-13 Q-8,-16 -2,-13 M4,-13 Q10,-16 15,-13" stroke={k} strokeWidth={w * 0.4} fill="none" strokeLinecap="round" />
                <path d="M-1,3 Q1,7 4,4" stroke={k} strokeWidth={w * 0.4} fill="none" strokeLinecap="round" />
              </g>
            )}
            {mouth === "smile" && <path d="M-5,12 Q1,16 7,12" stroke={k} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />}
            {mouth === "open" && <path d={ell(1, 13, 3.6, 3.6)} fill={k} />}
            {mouth === "chew" && <path d="M-5,13 Q1,10 7,13" stroke={k} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />}
          </g>
        )}
      </g>
      {fruit && (
        <g transform={`translate(${fruit[0]},${fruit[1]})`}>
          <Plate d={ell(0, 0, 11, 10)} fill={ink.mustard} w={w * 0.6} off={0} ht="ht-brick" htOpacity={0.3} />
          <path d="M0,-10 q2,-6 7,-7" stroke={k} strokeWidth={w * 0.4} fill="none" />
        </g>
      )}
      {arm(SH_R, armR)}
    </g>
  );
};

// ===================================================================================== MoonBison

export type MoonBisonProps = {
  /** Ground point under the middle. Scale 1 ≈ 340 px nose to tail, ≈ 210 px tall at the hump. */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /** 0 head up, 1 head down grazing. Default 0.6. */
  graze?: number;
  /** 0..1 loop: tail swish, chew, leg shift. */
  phase?: number;
};

/** The brown, bison-like quadruped of day two, with the fleshy veil across its brow "to protect its eyes". */
export const MoonBison: React.FC<MoonBisonProps> = ({ x, y, scale = 1, facing = "right", graze = 0.6, phase = 0 }) => {
  const { w, off, lod } = useInk(scale, 0.3);
  const k = ink.outline;
  const a = phase * Math.PI * 2;
  const g = clamp01(graze);
  const legs: [number, number][] = [[-110, -1], [-80, 1], [70, -1], [100, 1]];
  return (
    <g transform={`translate(${x},${y}) scale(${fmt(scale * dirOf(facing))},${fmt(scale)})`}>
      {/* tail */}
      <g transform={`rotate(${fmt(Math.sin(a) * 10)} -150 -130)`}>
        <Limb d="M-150,-130 Q-170,-100 -164,-66" width={7} color={ink.khaki} w={w * 0.6} off={0} />
        <Plate d={ell(-164, -62, 8, 12)} fill={k} w={w * 0.4} off={0} />
      </g>
      {legs.map(([lx, s], i) => (
        <g key={i}>
          <Limb d={`M${lx},-100 L${lx + s * 3 + Math.sin(a + i) * 2},-46 L${lx + 2},-10`} width={22} color={ink.khaki} w={w} off={off} ht="ht-brick" htOpacity={0.5} />
          <Plate d={`M${lx - 12},0 L${lx + 14},0 L${lx + 12},-12 L${lx - 10},-12Z`} fill={k} w={w * 0.5} off={0} />
        </g>
      ))}
      {/* body: low rump rising to a great shaggy hump */}
      <Plate d="M-150,-140 Q-150,-170 -100,-170 Q-20,-176 40,-206 Q96,-226 122,-180 Q140,-140 120,-96 Q20,-80 -100,-90 Q-150,-96 -150,-140Z" fill={ink.khaki} w={w} off={off} ht="ht-brick" htOpacity={0.5} />
      {/* the shaggy shoulder coat, darker */}
      <Plate d="M30,-204 Q96,-230 124,-180 Q142,-140 122,-92 Q96,-84 70,-92 Q40,-130 50,-170Z" fill={ink.brick} w={w * 0.8} off={off * 0.5} ht="ht-navy" htOpacity={0.45} />
      {!lod && <path d="M60,-180 q10,8 4,18 M84,-160 q10,8 4,18 M70,-130 q10,8 4,18 M100,-130 q8,8 2,18" stroke={k} strokeWidth={w * 0.4} fill="none" opacity={0.6} />}
      {/* head (rotates down to graze about the neck) */}
      <g transform={`rotate(${fmt(g * 32 + Math.sin(a * 2) * g * 2)} 120 -150) translate(120,-150) scale(1.3) translate(-120,150)`}>
        <Plate d="M110,-176 Q150,-190 178,-164 Q196,-140 190,-118 Q176,-104 156,-110 Q124,-118 110,-140Z" fill={ink.khaki} w={w} off={off} ht="ht-brick" htOpacity={0.55} />
        {/* horns */}
        <Plate d="M140,-180 Q132,-208 150,-218 Q146,-200 154,-182Z" fill={ink.paper} w={w * 0.6} off={0} />
        {/* the fleshy veil across the forehead, ear to ear */}
        <Plate d="M134,-170 Q164,-182 190,-152 Q184,-140 176,-146 Q158,-160 138,-152Z" fill={ink.brick} w={w * 0.7} off={off * 0.4} ht="ht-mustard" htOpacity={0.4} />
        {!lod && <circle cx={172} cy={-140} r={3.4} fill={k} />}
        <path d={ell(186, -122, 3, 2.4)} fill={k} />
        {/* beard */}
        <Plate d="M150,-110 Q158,-92 168,-106Z" fill={ink.brick} w={w * 0.5} off={0} />
      </g>
    </g>
  );
};

// ===================================================================================== MoonUnicorn

export type MoonUnicornProps = {
  /** Ground point under the middle. Scale 1 ≈ 260 px long, ≈ 260 px tall to the horn tip. */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /** 0 grazing-alert profile → 1 head turned to look back over its shoulder at us. */
  headTurn?: number;
  /** 0 head up (alert), 1 head down grazing. Default 0. */
  graze?: number;
  /** 0..1 loop: tail flick, ear twitch. */
  phase?: number;
};

/** The "bluish lead-coloured" goat with a single forward-leaning horn and a goat's beard: a unicorn. */
export const MoonUnicorn: React.FC<MoonUnicornProps> = ({ x, y, scale = 1, facing = "right", headTurn = 0, graze = 0, phase = 0 }) => {
  const { w, off, lod } = useInk(scale, 0.3);
  const k = ink.outline;
  const a = phase * Math.PI * 2;
  const t = clamp01(headTurn);
  const flip = Math.cos(t * Math.PI); // 1 → -1 through the turn
  const legs: [number, number][] = [[-58, 0], [-40, 1], [44, 0], [62, 1]];
  const BODY = "M-84,-138 Q-90,-170 -50,-172 L48,-174 Q88,-174 92,-140 Q90,-110 62,-102 Q0,-94 -60,-102 Q-86,-110 -84,-138Z";
  return (
    <g transform={`translate(${x},${y}) scale(${fmt(scale * dirOf(facing))},${fmt(scale)})`}>
      {/* short goat tail, flicking */}
      <path d={`M-84,-160 Q-98,${fmt(-176 + Math.sin(a * 2) * 5)} -94,-186`} stroke={k} strokeWidth={w * 2.4} strokeLinecap="round" fill="none" />
      {legs.map(([lx, s], i) => (
        <g key={i}>
          <Limb d={`M${lx},-110 L${lx + (s ? 4 : -2)},-58 L${lx + 2},-12`} width={14} color={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
          <Plate d={`M${lx - 7},0 L${lx + 10},0 L${lx + 8},-12 L${lx - 6},-12Z`} fill={k} w={w * 0.4} off={0} />
        </g>
      ))}
      <Plate d={BODY} fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
      {/* moonlight along the back */}
      {!lod && <path d="M-70,-166 Q0,-176 80,-168" stroke={ink.paper} strokeWidth={w * 0.7} fill="none" opacity={0.6} strokeLinecap="round" />}
      {/* neck rotates down to graze; the head alone flips about the poll to look back over the shoulder */}
      <g transform={`rotate(${fmt(clamp01(graze) * 50)} 76 -150)`}>
        <Plate d="M54,-164 Q66,-214 98,-224 L114,-204 Q94,-186 92,-140Z" fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
        <g transform={`translate(102,-222) scale(${fmt(flip)},1) translate(-102,222)`}>
          <Plate d="M92,-236 Q124,-244 142,-216 Q148,-202 136,-196 Q116,-194 100,-202 Q88,-216 92,-236Z" fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
          {/* beard */}
          <Plate d="M120,-198 Q120,-172 130,-166 Q138,-184 134,-198Z" fill={ink.paper} w={w * 0.6} off={0} />
          {/* ear */}
          <Plate d={`M98,-230 L${fmt(74 + Math.sin(a * 3) * 2)},-228 L96,-218Z`} fill={ink.navy2} w={w * 0.6} off={0} />
          {/* the single horn, leaning slightly forward of upright */}
          <Plate d="M104,-236 L128,-308 L116,-234Z" fill={ink.mustard} w={w * 0.8} off={off * 0.4} />
          {!lod && <path d="M109,-248 L119,-252 M112,-266 L122,-269 M116,-284 L125,-286" stroke={k} strokeWidth={w * 0.35} />}
          <circle cx={116} cy={-222} r={lod ? 3 : 4.4} fill={ink.paper} stroke={k} strokeWidth={w * 0.3} />
          {!lod && <circle cx={117} cy={-222} r={2.2} fill={k} />}
        </g>
      </g>
    </g>
  );
};

// ===================================================================================== BipedBeaver

export type BipedBeaverProps = {
  /** Foot centre. Scale 1 ≈ 230 px tall. */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /** "walk": upright stroll, arms swinging; "carry": a baby beaver held in its arms. */
  pose?: "walk" | "carry";
  /** 0..1 walk loop. */
  phase?: number;
};

/** The beaver of day three, which walks on two legs, carries its young and lives in a hut with a smoking chimney. */
export const BipedBeaver: React.FC<BipedBeaverProps> = ({ x, y, scale = 1, facing = "right", pose = "walk", phase = 0 }) => {
  const { w, off, lod } = useInk(scale, 0.3);
  const k = ink.outline;
  const a = phase * Math.PI * 2;
  const step = (o: number): Pt => [Math.sin(a + o) * 18, Math.cos(a + o) > 0 ? -Math.cos(a + o) * 8 : 0];
  const fB = step(Math.PI);
  const fF = step(0);
  const bob = -Math.abs(Math.sin(a)) * 4;
  const fur = ink.khaki;
  const furHt = "ht-brick";
  const foot = (f: Pt, hx: number) => (
    <g>
      <Limb d={`M${hx},-60 L${fmt(hx + f[0] * 0.6)},-30 L${fmt(f[0])},${fmt(f[1] - 8)}`} width={18} color={fur} w={w} off={off} ht={furHt} htOpacity={0.45} />
      <Plate d={`M${fmt(f[0] - 10)},${fmt(f[1])} L${fmt(f[0] + 22)},${fmt(f[1])} Q${fmt(f[0] + 22)},${fmt(f[1] - 10)} ${fmt(f[0] + 8)},${fmt(f[1] - 12)} L${fmt(f[0] - 8)},${fmt(f[1] - 10)}Z`} fill={ink.outline} w={w * 0.5} off={0} />
    </g>
  );
  const carry = pose === "carry";
  const handB: Pt = carry ? [30, -120] : [fmt(-26 + Math.sin(a) * 10), -100];
  const handF: Pt = carry ? [44, -112] : [fmt(30 - Math.sin(a) * 10), -100];
  return (
    <g transform={`translate(${x},${fmt(y + bob * scale)}) scale(${fmt(scale * dirOf(facing))},${fmt(scale)})`}>
      {/* the flat paddle tail, behind */}
      <g transform="rotate(-18 -30 -50)">
        <Plate d="M-30,-56 Q-60,-70 -96,-56 Q-110,-40 -96,-24 Q-60,-14 -30,-36Z" fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
        {!lod && <path d="M-50,-60 L-58,-20 M-70,-62 L-78,-20 M-90,-54 L-96,-28 M-40,-50 L-100,-46 M-40,-36 L-98,-32" stroke={ink.paper} strokeWidth={w * 0.3} opacity={0.5} />}
      </g>
      {foot(fB, -10)}
      <Limb d={`M-20,-150 L${handB[0] - 20},${handB[1] + 10} L${handB[0]},${handB[1]}`} width={13} color={fur} w={w} off={off} ht={furHt} htOpacity={0.45} />
      {foot(fF, 10)}
      {/* body: a round, upright pear */}
      <Plate d="M-30,-168 Q-46,-120 -38,-70 Q-20,-44 0,-44 Q24,-44 40,-70 Q48,-120 32,-168 Q0,-180 -30,-168Z" fill={fur} w={w} off={off} ht={furHt} htOpacity={0.45} />
      <Plate d="M-14,-150 Q-22,-110 -16,-72 Q0,-58 18,-72 Q26,-110 18,-150 Q2,-158 -14,-150Z" fill={ink.paper} w={w * 0.5} off={0} ht="ht-khaki" htOpacity={0.4} />
      {/* head */}
      <g transform="translate(6,-188)">
        <Plate d={ell(-22, -26, 7, 7)} fill={fur} w={w * 0.6} off={0} />
        <Plate d={ell(22, -26, 7, 7)} fill={fur} w={w * 0.6} off={0} />
        <Plate d="M-30,0 Q-32,-34 0,-36 Q32,-34 30,0 Q36,22 18,30 Q0,36 -18,30 Q-34,22 -30,0Z" fill={fur} w={w} off={off} ht={furHt} htOpacity={0.45} />
        <Plate d="M2,4 Q22,0 34,12 Q34,26 18,28 Q4,26 2,4Z" fill={ink.paper} w={w * 0.5} off={0} ht="ht-khaki" htOpacity={0.3} />
        <path d={ell(30, 10, 5, 4)} fill={k} />
        {!lod && <path d="M20,27 L20,38 L28,38 L28,27" fill={ink.paper} stroke={k} strokeWidth={w * 0.4} />}
        <circle cx={14} cy={-10} r={lod ? 3 : 4.2} fill={k} />
        {!lod && <circle cx={15} cy={-11} r={1.3} fill={ink.paper} />}
        {!lod && <path d="M26,14 l14,-4 M26,18 l14,2" stroke={k} strokeWidth={w * 0.25} />}
      </g>
      {carry && (
        <g transform="translate(36,-132)">
          <Plate d="M-20,6 Q-24,-18 0,-20 Q24,-20 24,0 Q22,16 0,18 Q-18,18 -20,6Z" fill={fur} w={w * 0.8} off={off * 0.5} ht={furHt} htOpacity={0.45} />
          <Plate d={ell(16, -18, 12, 11)} fill={fur} w={w * 0.7} off={0} ht={furHt} htOpacity={0.45} />
          {!lod && <circle cx={20} cy={-21} r={2.4} fill={k} />}
          <path d={ell(27, -15, 3, 2.4)} fill={k} />
        </g>
      )}
      <Limb d={`M24,-150 L${handF[0] + (carry ? -6 : 10)},${handF[1] + 10} L${handF[0]},${handF[1]}`} width={13} color={fur} w={w} off={off} ht={furHt} htOpacity={0.45} />
      <circle cx={handF[0]} cy={handF[1]} r={7} fill={ink.outline} />
    </g>
  );
};
