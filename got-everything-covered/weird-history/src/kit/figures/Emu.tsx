import React from "react";
import { ink } from "../palette";
import { ell, fmt, offFor, Plate, Pt, pts, rot, strokeFor, useFigureId, useScreenScale } from "./shared";

export type EmuPose = "run" | "stand" | "peck" | "lookBack" | "heroic";
export type EmuExpression = "neutral" | "smug" | "alert" | "chewing";

export type EmuProps = {
  /** Foot centre (ground point between the feet), in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = hero size, about 345 px tall and 230 px long. */
  scale?: number;
  facing?: "left" | "right";
  pose?: EmuPose;
  expression?: EmuExpression;
  /** 0..1 loop phase for the run cycle, bob and chewing. Animate as (frame / 12) % 1. */
  cycle?: number;
};

// Leg segment lengths (hip -> backward-bending joint -> foot).
const L1 = 110;
const L2 = 104;
/** The feather mop is drawn at this size relative to its path coordinates. */
const BODY_S = 0.9;
/** Head drawn slightly over life size so the face reads at phone size. */
const HEAD_S = 1.4;

/** Two-bone IK. The joint always bends backwards (towards -x), like an emu's ankle. */
const legJoint = (hip: Pt, foot: Pt): Pt => {
  const dx = foot[0] - hip[0];
  const dy = foot[1] - hip[1];
  let d = Math.max(Math.hypot(dx, dy), 1e-3);
  const max = L1 + L2 - 0.5;
  const ux = dx / d;
  const uy = dy / d;
  if (d > max) d = max;
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const px = hip[0] + ux * a;
  const py = hip[1] + uy * a;
  const c1: Pt = [px - uy * h, py + ux * h];
  const c2: Pt = [px + uy * h, py - ux * h];
  return c1[0] < c2[0] ? c1 : c2;
};

type Foot = { p: Pt; toe: number };

type PoseSpec = {
  hip: Pt;
  tilt: number; // body rotation about the hip, + = nose down
  near: Foot;
  far: Foot;
  head: Pt;
  headRot: number;
  headBack?: boolean; // head turned to look behind
  c1: Pt; // neck bezier controls, offsets from neck base / head
  c2: Pt;
  sway: number; // how far the feather fringe swings back
};

const runFoot = (p: number): Foot => {
  if (p < 0.55) {
    const u = p / 0.55;
    return { p: [74 - 156 * u, 0], toe: 0 };
  }
  const u = (p - 0.55) / 0.45;
  return { p: [-82 + 156 * (0.5 - 0.5 * Math.cos(Math.PI * u)), -70 * Math.sin(Math.PI * u)], toe: 55 * Math.sin(Math.PI * u) };
};

const poseSpec = (pose: EmuPose, cycle: number): PoseSpec => {
  const c = ((cycle % 1) + 1) % 1;
  switch (pose) {
    case "run": {
      const bob = -7 * Math.cos(4 * Math.PI * c);
      return {
        hip: [0, -180 + bob],
        tilt: 12,
        near: runFoot(c),
        far: runFoot((c + 0.5) % 1),
        head: [124, -330 + bob * 1.4],
        headRot: 4,
        c1: [10, -34],
        c2: [-26, 18],
        sway: 14 + 4 * Math.sin(2 * Math.PI * c),
      };
    }
    case "peck": {
      const dip = 6 * Math.sin(2 * Math.PI * c);
      return {
        hip: [-16, -150],
        tilt: 38,
        near: { p: [14, 0], toe: 0 },
        far: { p: [-40, 0], toe: 0 },
        head: [124, -64 + dip], // beak tip stays just above the ground
        headRot: 62,
        c1: [34, 4],
        c2: [-2, -56],
        sway: 2,
      };
    }
    case "lookBack":
      return {
        hip: [0, -188],
        tilt: -3,
        near: { p: [24, 0], toe: 0 },
        far: { p: [-26, 0], toe: 0 },
        head: [18, -372],
        headRot: -6,
        headBack: true,
        c1: [18, -50],
        c2: [34, 4],
        sway: 3,
      };
    case "heroic":
      return {
        hip: [0, -196],
        tilt: -14,
        near: { p: [52, 0], toe: -6 },
        far: { p: [-48, 0], toe: 0 },
        head: [76, -382],
        headRot: -14,
        c1: [2, -46],
        c2: [-6, 34],
        sway: 0,
      };
    case "stand":
    default:
      return {
        hip: [0, -188],
        tilt: -2,
        near: { p: [22, 0], toe: 0 },
        far: { p: [-28, 0], toe: 0 },
        head: [82, -366],
        headRot: 0,
        c1: [4, -40],
        c2: [-18, 28],
        sway: 3,
      };
  }
};

// ---- body: the shaggy, drooping feather mop (body-local, hip at origin) ---------
const bodyPath = (sway: number) => {
  // top dome, chest to rump
  let d = "M60,-34 C74,-62 66,-96 40,-108 C10,-124 -52,-122 -84,-94 C-108,-72 -114,-34 -104,-4";
  // hanging fringe of hair-like locks, rump to chest
  const n = 8;
  const x0 = -104;
  const x1 = 60;
  for (let i = 0; i < n; i++) {
    const a = x0 + ((x1 - x0) * i) / n;
    const b = x0 + ((x1 - x0) * (i + 1)) / n;
    const k = i / (n - 1); // 0 rump .. 1 chest
    const tipY = 40 - 26 * k + (i % 2 ? 4 : 0);
    const notchY = 8 - 14 * k;
    const tipX = (a + b) / 2 - 7 - sway * (1 - k * 0.5);
    d += ` Q${fmt(a + 2 - sway * 0.3)},${fmt(tipY * 0.7)} ${fmt(tipX)},${fmt(tipY)}`;
    d += ` Q${fmt(b - 6)},${fmt(tipY * 0.45)} ${fmt(b)},${fmt(i === n - 1 ? -34 : notchY)}`;
  }
  return d + "Z";
};

// Hair strands inside the mop, drooping down and back (the double plumes).
const STRANDS: [number, number, number][] = [
  [28, -98, 40],
  [-4, -110, 62],
  [-36, -108, 74],
  [-66, -94, 70],
  [-90, -70, 56],
  [36, -62, 34],
  [10, -74, 58],
  [-20, -70, 72],
  [-52, -58, 66],
];

// ---- head (head-local: eye area at origin, facing right) -----------------------
const HEAD =
  "M15,-10 C8,-19 -6,-21 -14,-16 L-12,-25 L-19,-17 L-24,-24 L-24,-12 C-27,-4 -24,8 -14,13 C-4,17 8,14 15,9Z";

const Head: React.FC<{ expression: EmuExpression; w: number; off: number; cycle: number; lod: boolean; stalk: boolean }> = ({
  expression,
  stalk,
  w,
  off,
  cycle,
  lod,
}) => {
  const chew = expression === "chewing" ? 0.5 + 0.5 * Math.sin(4 * Math.PI * cycle) : 0;
  const open = chew * 14;
  const eyeR = expression === "alert" ? 9 : 7.5;
  return (
    <g>
      {/* lower mandible (opens when chewing) */}
      <g transform={`rotate(${open} 12 2)`}>
        <Plate d="M10,1 L38,1 Q30,7 12,9Z" fill={ink.paper} ht="ht-navy" htOpacity={0.9} w={w * 1.2} off={off} />
      </g>
      {stalk && (
        // a short curved wheat wisp poking out of the side of the beak, bending away from the ground
        <g transform={`rotate(${open * 0.4} 12 2)`}>
          <path d="M24,3 Q34,-4 36,-20" stroke={ink.outline} strokeWidth={w * 1.2 + 4} fill="none" strokeLinecap="round" />
          <path d="M24,3 Q34,-4 36,-20" stroke={ink.mustard} strokeWidth={4} fill="none" strokeLinecap="round" />
          {[
            [36, -22, -10],
            [31, -16, -40],
            [39, -14, 30],
          ].map(([gx, gy, ga], i) => (
            <path
              key={i}
              d={ell(gx, gy, 3.2, 5.2)}
              transform={`rotate(${ga} ${gx} ${gy})`}
              fill={ink.mustard}
              stroke={ink.outline}
              strokeWidth={w * 1.1}
            />
          ))}
        </g>
      )}
      <Plate d={HEAD} fill={ink.khaki} ht="ht-navy" htOpacity={0.95} w={w * 1.6} off={off} />
      {/* bare bluish face skin around the eye */}
      <path d={ell(3, -1, 11, 9)} fill={ink.paper} />
      <path d={ell(3, -1, 11, 9)} fill="url(#ht-navy)" opacity={0.45} />
      {/* upper beak: short, broad, flat */}
      <Plate d="M11,-8 Q26,-8 40,-1 Q34,2 11,2Z" fill={ink.paper} ht="ht-navy" htOpacity={0.9} w={w * 1.2} off={off} />
      {!lod && <path d="M30,-4.5 L33,-4" stroke={ink.outline} strokeWidth={w * 0.5} strokeLinecap="round" />}
      {/* eye */}
      {expression === "chewing" ? (
        <path d="M-3,-1 Q4,-8 11,-1" stroke={ink.outline} strokeWidth={w * 0.9} fill="none" strokeLinecap="round" />
      ) : (
        <>
          <circle cx={4} cy={-2} r={eyeR} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.7} />
          <circle cx={6} cy={-2} r={expression === "alert" ? 2.6 : 3.4} fill={ink.outline} />
          {!lod && <circle cx={7.2} cy={-3.6} r={1.2} fill={ink.paper} />}
        </>
      )}
      {expression === "smug" && (
        <>
          {/* heavy half lid */}
          <path d={`M${4 - eyeR - 1},-2 A${eyeR + 1},${eyeR + 1} 0 0,1 ${4 + eyeR + 1},-2Z`} fill={ink.khaki} />
          <path d={`M${4 - eyeR - 1},-2 A${eyeR + 1},${eyeR + 1} 0 0,1 ${4 + eyeR + 1},-2Z`} fill="url(#ht-navy)" opacity={0.95} />
          <path d={`M${4 - eyeR - 2},-2 L${4 + eyeR + 2},-2`} stroke={ink.outline} strokeWidth={w * 0.9} strokeLinecap="round" />
          {/* smirk at the gape */}
          <path d="M12,3 Q17,5 21,0" stroke={ink.outline} strokeWidth={w * 0.6} fill="none" strokeLinecap="round" />
        </>
      )}
      {/* brow: the attitude */}
      {expression === "alert" && (
        <path d="M-6,-14 Q4,-22 15,-14" stroke={ink.outline} strokeWidth={w * 1.1} fill="none" strokeLinecap="round" />
      )}
      {expression === "neutral" && (
        <path d="M-6,-11 L15,-8" stroke={ink.outline} strokeWidth={w * 1.1} fill="none" strokeLinecap="round" />
      )}
      {expression === "smug" && (
        <path d="M-7,-8 Q3,-13 15,-7" stroke={ink.outline} strokeWidth={w * 1.1} fill="none" strokeLinecap="round" />
      )}
      {expression === "chewing" && (
        <path d="M-5,-12 Q4,-15 13,-11" stroke={ink.outline} strokeWidth={w * 0.9} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};

// ---- neck: thick at the body, tapering, dark feathers low, blue skin at the throat --
const bez = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
};

const neckGeometry = (b: Pt, c1: Pt, c2: Pt, h: Pt, wb: number, wh: number) => {
  const N = 18;
  const front: Pt[] = [];
  const back: Pt[] = [];
  const at = (t: number) => {
    const p = bez(b, c1, c2, h, t);
    const q = bez(b, c1, c2, h, Math.min(1, t + 0.01));
    const r = bez(b, c1, c2, h, Math.max(0, t - 0.01));
    let tx = q[0] - r[0];
    let ty = q[1] - r[1];
    const l = Math.hypot(tx, ty) || 1;
    tx /= l;
    ty /= l;
    // normal pointing "forward" (+x side when the neck rises)
    // Raw normal: the throat side (forward when rising, underneath when pecking).
    const nx = -ty;
    const ny = tx;
    const wd = (wb + (wh - wb) * Math.pow(t, 0.75)) / 2;
    return { p, nx, ny, wd };
  };
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const { p, nx, ny, wd } = at(t);
    // ragged feather tufts on the lower neck
    const jag = t < 0.5 && i % 2 === 1 ? 5 * (1 - t * 1.6) : 0;
    front.push([p[0] + nx * (wd + jag), p[1] + ny * (wd + jag)]);
    back.push([p[0] - nx * (wd + jag * 1.3), p[1] - ny * (wd + jag * 1.3)]);
  }
  const outline = `M${pts(front)} L${pts([...back].reverse())}Z`;
  // Dark feathered region: whole back edge up to t=.85, front edge up to t=.42, jagged boundary between.
  const fi = Math.round(0.42 * N);
  const bi = Math.round(0.85 * N);
  const boundary: Pt[] = [];
  const K = 6;
  for (let k = 0; k <= K; k++) {
    const s = k / K;
    const t = 0.42 + 0.43 * s;
    const { p, nx, ny, wd } = at(t);
    const side = 1 - 2 * s;
    const zig = k % 2 === 1 ? 10 : 0;
    const tx = -ny;
    const ty = nx; // tangent-ish (sign irrelevant for a zigzag)
    boundary.push([p[0] + nx * wd * side + tx * zig, p[1] + ny * wd * side + ty * zig]);
  }
  const dark = `M${pts(front.slice(0, fi + 1))} L${pts(boundary)} L${pts(back.slice(0, bi + 1).reverse())}Z`;
  return { outline, dark };
};

/** The emu: a rounded shaggy feather mop on two long, thick, backward-bending legs. */
export const Emu: React.FC<EmuProps> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  pose = "stand",
  expression = "neutral",
  cycle = 0,
}) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45; // drop fine texture when small
  const id = useFigureId("emu");
  const sp = poseSpec(pose, cycle);
  const dir = facing === "left" ? -1 : 1;

  const toBody = (p: Pt): Pt => {
    const r = rot(p, sp.tilt);
    return [r[0] + sp.hip[0], r[1] + sp.hip[1]];
  };
  const neckBase = toBody([40 * BODY_S, -84 * BODY_S]);
  const c1: Pt = [neckBase[0] + sp.c1[0], neckBase[1] + sp.c1[1]];
  const c2: Pt = [sp.head[0] + sp.c2[0], sp.head[1] + sp.c2[1]];
  const neck = neckGeometry(neckBase, c1, c2, sp.head, 58, 26);

  const leg = (f: Foot, far: boolean, key: string) => {
    const hip: Pt = [sp.hip[0] + (far ? -16 : 12), sp.hip[1] + 4];
    const foot: Pt = [f.p[0], f.p[1] - 5];
    const j = legJoint(hip, foot);
    const thigh = `M${fmt(hip[0])},${fmt(hip[1])} L${fmt(j[0])},${fmt(j[1])}`;
    // muscular drumstick at the top of the leg, tapering fast
    const drum = `M${fmt(hip[0])},${fmt(hip[1])} L${fmt(hip[0] + (j[0] - hip[0]) * 0.38)},${fmt(hip[1] + (j[1] - hip[1]) * 0.38)}`;
    const shank = `M${fmt(j[0])},${fmt(j[1])} L${fmt(foot[0])},${fmt(foot[1])}`;
    const toes = [
      [38, 2],
      [28, 9],
      [26, -6],
    ].map(([tx, ty]) => rot([tx, ty], f.toe));
    const toePath = toes.map(([tx, ty]) => `M${fmt(foot[0])},${fmt(foot[1])} l${fmt(tx)},${fmt(ty)}`).join(" ");
    const D = 28; // drumstick width
    const T = 14; // lower thigh width
    const S = 11; // shank width
    const layers = (stroke: string, add: number, op = 1) => (
      <g opacity={op}>
        <path d={drum} stroke={stroke} strokeWidth={D + add} strokeLinecap="round" />
        <path d={thigh} stroke={stroke} strokeWidth={T + add} strokeLinecap="round" />
        <path d={shank} stroke={stroke} strokeWidth={S + add} strokeLinecap="round" />
        <path d={toePath} stroke={stroke} strokeWidth={6 + add} strokeLinecap="round" />
        <circle cx={j[0]} cy={j[1]} r={(T + 4 + add) / 2} fill={stroke} />
      </g>
    );
    return (
      <g key={key}>
        {layers(ink.outline, 2 * w)}
        <g transform={`translate(${off * 0.6},${off * 0.4})`}>
          {/* bare grey leg: paper + navy halftone; the far leg sits in shadow */}
          {layers(ink.paper, 0)}
          {layers(ink.navy2, 0, 0.3)}
          {layers("url(#ht-navy)", 0, 0.7)}
          {far && layers(ink.navy, 0, 0.5)}
        </g>
        {!lod &&
          [0.3, 0.5, 0.7].map((t) => {
            const px = j[0] + (foot[0] - j[0]) * t;
            const py = j[1] + (foot[1] - j[1]) * t;
            return <path key={t} d={`M${fmt(px - 5)},${fmt(py)} L${fmt(px + 5)},${fmt(py + 1)}`} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinecap="round" />;
          })}
      </g>
    );
  };

  const body = bodyPath(sp.sway);

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <defs>
        <clipPath id={`${id}-body`}>
          <path d={body} />
        </clipPath>
      </defs>
      {leg(sp.far, true, "far")}
      {leg(sp.near, false, "near")}
      {/* neck behind the mop's front feathers */}
      <g>
        <g transform={`translate(${off},${off * 0.7})`}>
          <path d={neck.outline} fill={ink.paper} />
          <path d={neck.outline} fill="url(#ht-navy)" opacity={0.85} />
          <path d={neck.dark} fill={ink.khaki} />
          <path d={neck.dark} fill={ink.navy} opacity={0.35} />
          <path d={neck.dark} fill="url(#ht-navy)" opacity={0.95} />
        </g>
        <path d={neck.outline} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
      </g>
      <g transform={`translate(${sp.hip[0]},${sp.hip[1]}) rotate(${sp.tilt}) scale(${BODY_S})`}>
        <g transform={`translate(${off},${off * 0.7})`}>
          <path d={body} fill={ink.khaki} />
          <path d={body} fill="url(#ht-brick)" opacity={0.45} />
          <g clipPath={`url(#${id}-body)`}>
            <path d="M-130,-30 Q-20,-6 90,-44 L90,60 L-130,60Z" fill="url(#ht-navy)" opacity={0.9} />
          </g>
        </g>
        {!lod &&
          STRANDS.map(([sx, sy, len], i) => (
            <path
              key={i}
              d={`M${sx},${sy} c${-2},${fmt(len * 0.3)} ${fmt(-2 - sp.sway * 0.4)},${fmt(len * 0.65)} ${fmt(-11 - sp.sway * 0.6)},${len}`}
              stroke={ink.outline}
              strokeWidth={(w * 0.55) / BODY_S}
              fill="none"
              strokeLinecap="round"
              opacity={0.6}
            />
          ))}
        <path d={body} fill="none" stroke={ink.outline} strokeWidth={w / BODY_S} strokeLinejoin="round" />
      </g>
      <g
        transform={`translate(${fmt(sp.head[0])},${fmt(sp.head[1])}) rotate(${sp.headRot}) scale(${sp.headBack ? -HEAD_S : HEAD_S},${HEAD_S})`}
      >
        <Head
          expression={expression}
          w={(w * 0.55) / HEAD_S}
          off={off / HEAD_S}
          cycle={cycle}
          lod={lod}
          stalk={expression === "chewing" && pose === "peck"}
        />
      </g>
      {expression === "alert" && (
        <g transform={`translate(${fmt(sp.head[0])},${fmt(sp.head[1] - 50)})`}>
          <path d="M0,-6 L0,-26 M-18,0 L-30,-14 M18,0 L30,-14" stroke={ink.outline} strokeWidth={w * 0.9} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
