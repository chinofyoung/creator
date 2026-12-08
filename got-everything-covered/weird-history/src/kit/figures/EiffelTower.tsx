import React from "react";
import { ink } from "../palette";
import { bodyFont } from "../fonts";
import { fmt, offFor, strokeFor, useFigureId, useScreenScale } from "./shared";

export type EiffelTowerProps = {
  /** Base centre (ground point between the four feet), in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 1050 px tall (flag included) and 490 px wide at the feet. */
  scale?: number;
  /** 0..1: brick halftone rust patches, streaks and falling flakes. */
  rust?: number;
  /** 0..1 loop phase for the falling rust flakes. Animate as (frame / 45) % 1. */
  flakePhase?: number;
  /** Hangs a small plate with this text under the big arch (e.g. "NOT FOR SALE"). */
  sign?: string;
  /** Body ink. Default khaki (the tower's iron brown); mustard for a sunset glow. */
  color?: string;
};

type P = [number, number];

/** x on a quadratic Bezier edge p0 → c → p2 at height y (edges are monotonic in y). */
const qx = (p0: P, c: P, p2: P, y: number) => {
  let lo = 0;
  let hi = 1;
  const yAt = (t: number) => (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p2[1];
  const up = p2[1] < p0[1];
  for (let i = 0; i < 30; i++) {
    const m = (lo + hi) / 2;
    if (up ? yAt(m) > y : yAt(m) < y) lo = m;
    else hi = m;
  }
  const t = (lo + hi) / 2;
  return (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p2[0];
};

// ---- geometry (tower-local, base centre at 0,0, drawn symmetric) ---------------------
// Outer edges of the middle legs and the upper shaft (used to place the bracing rungs).
const MID_O: [P, P, P] = [[-114, -222], [-82, -300], [-70, -392]];
const TOP_O: [P, P, P] = [[-62, -414], [-28, -650], [-18, -900]];

// Base: four splayed legs (seen as two) joined by the great arch.
const ARCH = "M-96,-60 C-96,-128 -52,-150 0,-150 C52,-150 96,-128 96,-60";
const BASE_PATH = `M-238,0 Q-156,-84 -116,-196 L116,-196 Q156,-84 238,0 L142,0 Q104,-24 96,-60 C96,-128 52,-150 0,-150 C-52,-150 -96,-128 -96,-60 Q-104,-24 -142,0 Z`;
// Middle: legs converging, with a pointed opening between them.
const MID_PATH = `M-114,-222 Q-82,-300 -70,-392 L70,-392 Q82,-300 114,-222 Z M-58,-222 Q-30,-232 -34,-340 Q-6,-356 0,-372 Q6,-356 34,-340 Q30,-232 58,-222 Z`;
// Upper shaft, with the gap between the legs closing about a third of the way up.
const TOP_PATH = `M-62,-414 Q-28,-650 -18,-900 L18,-900 Q28,-650 62,-414 Z M-30,-414 Q-12,-470 0,-580 Q12,-470 30,-414 Z`;
const PLAT1 = "M-140,-194 L140,-194 L134,-224 L-134,-224 Z";
const PLAT2 = "M-82,-390 L82,-390 L76,-416 L-76,-416 Z";
const PLAT3 = "M-30,-896 L30,-896 L28,-916 L-28,-916 Z";
const CABIN = "M-17,-914 L17,-914 L15,-950 L-15,-950 Z";
const LANTERN = "M-12,-948 Q-12,-972 0,-984 Q12,-972 12,-948 Z";

// Deterministic rust patches [x, y, rx, ry] in reveal order, and flake seeds.
const PATCHES: [number, number, number, number][] = [
  [-150, -70, 34, 26],
  [90, -260, 26, 34],
  [24, -520, 18, 40],
  [170, -40, 30, 22],
  [-84, -300, 22, 30],
  [-30, -700, 14, 36],
  [-120, -170, 30, 20],
  [120, -150, 26, 22],
  [-44, -460, 20, 30],
  [8, -820, 12, 30],
  [-196, -18, 26, 16],
  [60, -360, 22, 22],
];
const FLAKES: [number, number, number][] = [
  [-170, -120, 0.0],
  [150, -260, 0.37],
  [-90, -380, 0.71],
  [110, -60, 0.18],
  [-40, -620, 0.52],
  [60, -480, 0.86],
  [-200, -40, 0.64],
  [200, -170, 0.09],
  [-120, -250, 0.29],
  [30, -760, 0.44],
];

/** The Eiffel Tower in poster style: four splayed legs, the great arch, three platforms, lattice, flag. */
export const EiffelTower: React.FC<EiffelTowerProps> = ({ x, y, scale = 1, rust = 0, flakePhase = 0, sign, color = ink.khaki }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const tiny = screen < 0.2;
  const id = useFigureId("eiffel");
  const r = Math.max(0, Math.min(1, rust));

  // Lattice: X bracing whose cell never shrinks below ~11 px on screen.
  const s = Math.max(26, 11 / screen);
  const lw = Math.max(1.1, 1.6 * Math.sqrt(screen)) / Math.abs(scale);
  const lattice: string[] = [];
  for (let k = -1100; k < 1400; k += s) {
    lattice.push(`M${fmt(k - 300)},0 L${fmt(k + 800)},-1100`);
    lattice.push(`M${fmt(-k + 300)},0 L${fmt(-k - 800)},-1100`);
  }
  // Horizontal bracing levels on the shaft and the legs.
  const rungs: string[] = [];
  for (const yy of tiny ? [-560, -730] : lod ? [-500, -620, -740, -840] : [-470, -540, -610, -680, -750, -820, -870]) {
    const xx = Math.abs(qx(TOP_O[0], TOP_O[1], TOP_O[2], yy));
    rungs.push(`M${fmt(-xx)},${yy} L${fmt(xx)},${yy}`);
  }
  for (const yy of lod ? [-300] : [-270, -330]) {
    const xx = Math.abs(qx(MID_O[0], MID_O[1], MID_O[2], yy));
    rungs.push(`M${fmt(-xx)},${yy} L${fmt(xx)},${yy}`);
  }

  const body = [BASE_PATH, MID_PATH, TOP_PATH];
  const plate = (d: string, fill: string, ww = w, o = off) => (
    <g>
      <path d={d} fill={fill} fillRule="evenodd" transform={`translate(${o},${o * 0.7})`} />
      <path d={d} fill="none" stroke={ink.outline} strokeWidth={ww} strokeLinejoin="round" />
    </g>
  );

  // Platform frieze: little arches under the first platform.
  const frieze: string[] = [];
  if (!tiny) {
    const n = lod ? 7 : 11;
    for (let i = 0; i < n; i++) {
      const x0 = -130 + (260 / n) * i;
      const x1 = x0 + 260 / n;
      frieze.push(`M${fmt(x0)},-196 Q${fmt((x0 + x1) / 2)},-212 ${fmt(x1)},-196`);
    }
  }

  const nPatch = Math.round(r * PATCHES.length);
  const nFlake = Math.round(r * FLAKES.length);
  const signW = sign ? sign.length * 19 + 44 : 0;

  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <defs>
        <clipPath id={`${id}-body`}>
          {body.map((d, i) => (
            <path key={i} d={d} clipRule="evenodd" />
          ))}
        </clipPath>
      </defs>

      {/* flagpole and tricolour (behind the lantern) */}
      <path d="M0,-980 L0,-1052" stroke={ink.outline} strokeWidth={Math.max(w * 0.8, 6)} strokeLinecap="round" />
      <g>
        <path d="M2,-1050 Q20,-1056 40,-1048 L40,-1022 Q20,-1030 2,-1024 Z" fill={ink.paper} />
        <path d="M2,-1050 Q8,-1052 14,-1051 L14,-1026 Q8,-1026 2,-1024 Z" fill={ink.navy} />
        <path d="M28,-1050 Q34,-1049 40,-1048 L40,-1022 Q34,-1024 28,-1026 Z" fill={ink.brick} />
        <path d="M2,-1050 Q20,-1056 40,-1048 L40,-1022 Q20,-1030 2,-1024 Z" fill="none" stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
      </g>

      {/* body plates */}
      {body.map((d, i) => (
        <path key={i} d={d} fill={color} fillRule="evenodd" transform={`translate(${off},${off * 0.7})`} />
      ))}
      <g clipPath={`url(#${id}-body)`}>
        {/* shade the right-hand faces */}
        <rect x={6} y={-1000} width={300} height={1000} fill="url(#ht-navy)" opacity={0.55} />
        <g stroke={ink.outline} strokeWidth={lw} opacity={tiny ? 0.55 : 0.8}>
          {lattice.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <g stroke={ink.outline} strokeWidth={lw * 1.6}>
          {rungs.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        {/* rust */}
        {PATCHES.slice(0, nPatch).map(([px, py, rx, ry], i) => (
          <g key={i}>
            <ellipse cx={px} cy={py} rx={rx * 1.35} ry={ry * 1.3} fill="url(#ht-brick)" />
            <path
              d={`M${px - rx * 0.8},${py} Q${px - rx * 0.6},${py - ry * 0.9} ${px},${py - ry * 0.7} Q${px + rx * 0.9},${py - ry * 0.8} ${px + rx * 0.7},${py + ry * 0.1} Q${px + rx * 0.6},${py + ry * 0.9} ${px - rx * 0.1},${py + ry * 0.7} Q${px - rx},${py + ry * 0.6} ${px - rx * 0.8},${py}Z`}
              fill={ink.brick}
            />
          </g>
        ))}
        {r > 0.3 &&
          [-150, -70, 50, 130].map((sx, i) => (
            <path key={i} d={`M${sx},-196 l${i % 2 ? 3 : -3},${50 + i * 14}`} stroke={ink.brick} strokeWidth={12} strokeLinecap="round" opacity={Math.min(1, (r - 0.3) * 2)} />
          ))}
      </g>
      {body.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" fillRule="evenodd" />
      ))}

      {/* the great ornamental arch girder */}
      {plate(`${ARCH} L112,-60 C112,-140 60,-166 0,-166 C-60,-166 -112,-140 -112,-60 Z`, color, w * 0.8, off * 0.6)}

      {/* masonry piers */}
      {plate("M-250,2 L-130,2 L-134,-16 L-246,-16 Z", ink.paper, w * 0.8, off * 0.5)}
      {plate("M250,2 L130,2 L134,-16 L246,-16 Z", ink.paper, w * 0.8, off * 0.5)}

      {/* platforms */}
      {plate(PLAT1, ink.mustard)}
      <g stroke={ink.outline} strokeWidth={lw * 1.3} fill="none">
        {frieze.map((d, i) => (
          <path key={i} d={d} transform="translate(0,-14)" />
        ))}
      </g>
      {!lod && <path d="M-134,-224 L134,-224" stroke={ink.outline} strokeWidth={w * 0.5} />}
      {plate(PLAT2, ink.mustard)}
      {plate(PLAT3, ink.mustard, w * 0.9, off * 0.6)}
      {plate(CABIN, color, w * 0.9, off * 0.6)}
      {plate(LANTERN, ink.mustard, w * 0.8, off * 0.5)}

      {/* falling rust flakes */}
      {FLAKES.slice(0, nFlake).map(([fx, fy, ph], i) => {
        const t = (((flakePhase + ph) % 1) + 1) % 1;
        const yy = fy + t * Math.min(220, -fy - 14);
        const xx = fx + Math.sin((t + ph) * Math.PI * 2) * 14;
        const a = (t * 360 + i * 47) % 360;
        return (
          <path
            key={i}
            d="M-9,-5 L7,-8 L10,4 L-6,7 Z"
            transform={`translate(${fmt(xx)},${fmt(yy)}) rotate(${fmt(a)}) scale(${lod ? 2.2 : 1.5})`}
            fill={ink.brick}
            stroke={ink.outline}
            strokeWidth={w * 0.45}
            opacity={1 - t * 0.6}
          />
        );
      })}

      {/* a small hanging sign */}
      {sign && (
        <g>
          <path d={`M${-signW / 2 + 18},-104 L-30,-150 M${signW / 2 - 18},-104 L30,-150`} stroke={ink.outline} strokeWidth={w * 0.5} />
          <g transform="rotate(-3 0 -80)">
            <path d={`M${-signW / 2},-106 L${signW / 2},-106 L${signW / 2},-56 L${-signW / 2},-56 Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.8} strokeLinejoin="round" />
            <path d={`M${-signW / 2 + 7},-99 L${signW / 2 - 7},-99 L${signW / 2 - 7},-63 L${-signW / 2 + 7},-63 Z`} fill="none" stroke={ink.brick} strokeWidth={3} />
            <text x={0} y={-68} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={34} letterSpacing={1} fill={ink.brick}>
              {sign}
            </text>
          </g>
        </g>
      )}
    </g>
  );
};
