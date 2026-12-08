import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";

const anton = loadAnton().fontFamily;
const oswald = loadOswald().fontFamily;

// ---- the five inks -------------------------------------------------------
const PAPER = "#f2e6c8";
const BRICK = "#b73a2b";
const NAVY = "#1d2c4d";
const NAVY2 = "#2b4073";
const MUSTARD = "#e5a52e";
const KHAKI = "#9a8f56";
const INK = "#19151a";
const SKIN = "#efc59a";

const W = 1080;
const H = 1920;
const HORIZON = 940;

// ---- helpers ---------------------------------------------------------------
const rngFactory = (seed: number) => {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const ell = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${2 * rx},0 a${rx},${ry} 0 1,0 ${-2 * rx},0Z`;

/** Flat colour plate printed slightly out of register with its ink outline. */
const P: React.FC<{
  d: string;
  fill: string;
  w: number;
  off?: number;
  sk?: string;
}> = ({ d, fill, w, off, sk = INK }) => {
  const o = off ?? w * 0.55;
  return (
    <g>
      <path d={d} fill={fill} transform={`translate(${o},${o * 0.7})`} />
      <path d={d} fill="none" stroke={sk} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
};

// ---- EMU -------------------------------------------------------------------
type Pose = 0 | 1 | 2;
const LEGS: Record<Pose, { a: number[][]; b: number[][] }> = {
  0: { a: [[12, -72], [30, -42], [50, -4]], b: [[-8, -72], [-24, -42], [-48, -16]] },
  1: { a: [[12, -72], [-8, -40], [-30, -4]], b: [[-8, -72], [26, -52], [56, -30]] },
  2: { a: [[12, -72], [42, -40], [74, -6]], b: [[-8, -72], [-34, -52], [-72, -30]] },
};

const Emu: React.FC<{ x: number; y: number; s: number; dir?: 1 | -1; pose: Pose; smug?: boolean }> = ({
  x,
  y,
  s,
  dir = 1,
  pose,
  smug,
}) => {
  const w = Math.max(2.4, 5.6 * Math.sqrt(s)) / s;
  const lg = LEGS[pose];
  const leg = (pts: number[][], key: string) => {
    const d = `M${pts[0][0]},${pts[0][1]} L${pts[1][0]},${pts[1][1]} L${pts[2][0]},${pts[2][1]}`;
    const [fx, fy] = pts[2];
    return (
      <g key={key}>
        <path d={d} stroke={INK} strokeWidth={w * 2 + 8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} stroke={PAPER} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d={`M${fx - 4},${fy} L${fx + 24},${fy + 3} M${fx - 2},${fy - 4} L${fx + 22},${fy - 8} M${fx - 2},${fy + 4} L${fx + 14},${fy + 10}`}
          stroke={INK}
          strokeWidth={w * 1.5}
          strokeLinecap="round"
        />
      </g>
    );
  };
  const tail =
    "M-40,-140 Q-88,-158 -100,-124 Q-112,-108 -92,-100 Q-104,-86 -82,-80 Q-86,-66 -52,-74 Z";
  const neck = smug
    ? "M38,-135 C70,-168 56,-212 28,-226"
    : "M38,-135 C62,-160 52,-190 66,-218";
  const headX = smug ? 22 : 70;
  const headY = smug ? -230 : -224;
  const hd = smug ? -1 : 1;
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
      {leg(lg.b, "b")}
      <P d={tail} fill={KHAKI} w={w} />
      <path d="M-60,-118 Q-80,-120 -88,-108 M-58,-104 Q-76,-100 -84,-90" stroke={INK} strokeWidth={w} fill="none" strokeLinecap="round" />
      <g transform="rotate(-6 0 -105)">
        <P d={ell(0, -105, 62, 42)} fill={KHAKI} w={w} />
        <path d="M-52,-98 Q0,-58 58,-102 Q30,-72 -10,-66 Q-40,-68 -52,-98Z" fill="url(#dotInk)" opacity={0.85} />
        <path
          d="M-30,-130 q8,-8 16,0 M-4,-138 q8,-8 16,0 M20,-128 q8,-8 16,0 M-44,-112 q6,-7 13,0 M10,-112 q8,-8 16,0 M-18,-114 q8,-8 16,0"
          stroke={INK}
          strokeWidth={w * 0.8}
          fill="none"
          strokeLinecap="round"
          opacity={0.75}
        />
      </g>
      {leg(lg.a, "a")}
      <path d={neck} stroke={INK} strokeWidth={w * 2 + 16} fill="none" strokeLinecap="round" />
      <path d={neck} stroke={NAVY2} strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d={neck} stroke="url(#dotPaper)" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6} />
      <g transform={`translate(${headX},${headY}) scale(${hd},1)`}>
        <P d="M10,-4 L48,4 L12,12Z" fill={MUSTARD} w={w} />
        <P d={ell(0, 0, 21, 15)} fill={NAVY2} w={w} />
        <circle cx={5} cy={-3} r={7.5} fill={PAPER} stroke={INK} strokeWidth={w * 0.7} />
        <circle cx={7.5} cy={-3} r={3.2} fill={INK} />
        {smug ? (
          <>
            <path d="M-3,-11 L14,-11 L14,-3 L-3,-3Z" fill={NAVY2} stroke={INK} strokeWidth={w * 0.7} />
            <path d="M-6,-12 L17,-10" stroke={INK} strokeWidth={w * 1.2} strokeLinecap="round" />
            <path d="M12,9 Q24,13 34,5" stroke={INK} strokeWidth={w * 0.9} fill="none" strokeLinecap="round" />
          </>
        ) : (
          <path d="M-1,-13 Q6,-17 13,-11" stroke={INK} strokeWidth={w} fill="none" strokeLinecap="round" />
        )}
      </g>
    </g>
  );
};

const Dust: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => {
  const bits = [
    [0, 0, 1],
    [-0.9, 0.1, 0.8],
    [0.8, 0.05, 0.75],
    [-0.3, -0.55, 0.8],
    [0.35, -0.45, 0.7],
    [-1.6, 0.25, 0.55],
  ];
  const sw = Math.max(2.2, r * 0.07);
  return (
    <g transform={`translate(${x},${y})`}>
      {bits.map(([dx, dy, k], i) => (
        <circle key={`s${i}`} cx={dx * r} cy={dy * r} r={k * r} fill={INK} stroke={INK} strokeWidth={sw * 2} />
      ))}
      {bits.map(([dx, dy, k], i) => (
        <circle key={`f${i}`} cx={dx * r} cy={dy * r} r={k * r} fill={PAPER} />
      ))}
      {bits.slice(0, 3).map(([dx, dy, k], i) => (
        <circle key={`h${i}`} cx={dx * r + r * 0.12} cy={dy * r + r * 0.28} r={k * r * 0.7} fill="url(#dotBrick)" />
      ))}
    </g>
  );
};

// ---- SOLDIER -----------------------------------------------------------------
type Mode = "gun" | "scream" | "cheeks";
const Soldier: React.FC<{ x: number; y: number; s: number; mode: Mode; legs?: boolean; flip?: boolean }> = ({
  x,
  y,
  s,
  mode,
  legs,
  flip,
}) => {
  const w = 6 / s;
  const arm = (hand: [number, number], mid: [number, number], side: 1 | -1, key: string) => {
    const sh: [number, number] = [side * 38, 58];
    const d = `M${sh[0]},${sh[1]} Q${mid[0]},${mid[1]} ${hand[0]},${hand[1]}`;
    return (
      <g key={key}>
        <path d={d} stroke={INK} strokeWidth={w * 2 + 26} fill="none" strokeLinecap="round" />
        <path d={d} stroke={KHAKI} strokeWidth={26} fill="none" strokeLinecap="round" />
        <circle cx={hand[0]} cy={hand[1]} r={14} fill={SKIN} stroke={INK} strokeWidth={w} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      {legs && (
        <g>
          <P d="M-38,150 L-4,150 L-34,250 L-66,250Z" fill={KHAKI} w={w} />
          <P d="M4,150 L38,150 L74,236 L44,248Z" fill={KHAKI} w={w} />
          <P d="M-72,246 L-30,248 L-30,274 L-80,274 Q-82,254 -72,246Z" fill={INK} w={w} />
          <P d="M44,244 L88,232 L96,258 L50,268Z" fill={INK} w={w} />
        </g>
      )}
      {/* torso */}
      <P d="M-42,38 L42,38 Q58,60 52,152 L-52,152 Q-58,60 -42,38Z" fill={KHAKI} w={w} />
      <path d="M-52,128 L52,128" stroke={INK} strokeWidth={w * 1.4} />
      <rect x={-9} y={122} width={18} height={14} fill={MUSTARD} stroke={INK} strokeWidth={w * 0.8} />
      <path d="M-34,70 L-8,70 L-8,92 L-34,92Z M8,70 L34,70 L34,92 L8,92Z" fill="none" stroke={INK} strokeWidth={w * 0.8} />
      <path d="M-20,38 L0,64 L20,38" fill={PAPER} stroke={INK} strokeWidth={w} strokeLinejoin="round" />
      <path d="M-50,60 Q-30,150 -52,152 L-20,152Z" fill="url(#dotInk)" opacity={0.7} />
      {/* arms */}
      {mode === "gun" && (
        <>
          {arm([-96, 74], [-60, 90], -1, "l")}
          {arm([-96, 100], [-50, 120], 1, "r")}
        </>
      )}
      {mode === "scream" && (
        <>
          {arm([-78, -52], [-92, 20], -1, "l")}
          {arm([78, -52], [92, 20], 1, "r")}
        </>
      )}
      {mode === "cheeks" && (
        <>
          {arm([-40, 26], [-70, 60], -1, "l")}
          {arm([40, 26], [70, 60], 1, "r")}
        </>
      )}
      {/* head */}
      <P d={ell(-35, 4, 7, 10)} fill={SKIN} w={w} />
      <P d={ell(35, 4, 7, 10)} fill={SKIN} w={w} />
      <P d={ell(0, 2, 36, 38)} fill={SKIN} w={w} />
      <circle cx={-21} cy={16} r={7} fill="url(#dotBrick)" />
      <circle cx={21} cy={16} r={7} fill="url(#dotBrick)" />
      <circle cx={-13} cy={-4} r={11} fill={PAPER} stroke={INK} strokeWidth={w * 0.8} />
      <circle cx={13} cy={-4} r={11} fill={PAPER} stroke={INK} strokeWidth={w * 0.8} />
      <circle cx={-16} cy={-4} r={3.6} fill={INK} />
      <circle cx={10} cy={-4} r={3.6} fill={INK} />
      <path d="M-26,-20 Q-14,-30 -3,-19 M3,-19 Q14,-30 26,-20" stroke={INK} strokeWidth={w * 1.1} fill="none" strokeLinecap="round" />
      <path d="M-3,2 Q0,10 4,3" stroke={INK} strokeWidth={w * 0.7} fill="none" strokeLinecap="round" />
      <path d={ell(0, 25, 10, 12)} fill={INK} />
      <path d="M-6,31 Q0,24 6,31 Q0,36 -6,31Z" fill={BRICK} />
      {/* sweat */}
      <path d="M52,-8 Q58,-24 64,-8 Q58,0 52,-8Z M-56,6 Q-50,-10 -44,6 Q-50,14 -56,6Z" fill={NAVY2} stroke={INK} strokeWidth={w * 0.7} />
      {/* slouch hat, left brim pinned to the crown */}
      <P d="M-40,-18 Q-46,-74 0,-76 Q46,-74 40,-18 Q0,-30 -40,-18Z" fill={KHAKI} w={w} />
      <path d="M-38,-30 Q0,-42 38,-30" stroke={INK} strokeWidth={w * 1.6} fill="none" />
      <path d="M12,-72 Q40,-66 38,-26 Q20,-34 12,-30Z" fill="url(#dotInk)" opacity={0.7} />
      <P d="M-64,-50 Q-50,-14 -12,-14 L70,-12 Q92,-8 66,0 Q10,6 -36,-6 Q-62,-14 -64,-50Z" fill={KHAKI} w={w} />
      <path d="M-62,-48 L-38,-30" stroke={INK} strokeWidth={w} />
      <circle cx={-48} cy={-30} r={7} fill={MUSTARD} stroke={INK} strokeWidth={w * 0.8} />
    </g>
  );
};

// ---- TRUCK -------------------------------------------------------------------
// Drawn facing right with the bed at the left, then mirrored so it flees left
// while its gunner fires back (the gun points right in the final frame).
const Truck: React.FC = () => {
  const w = 7;
  const planks = [];
  for (let i = 0; i < 6; i++) planks.push(`M60,${1156 + i * 17} L352,${1156 + i * 17}`);
  const wheel = (cx: number, key: string) => (
    <g key={key}>
      <circle cx={cx} cy={1352} r={92} fill={INK} />
      <circle cx={cx} cy={1352} r={92} fill="url(#dotPaper)" opacity={0.18} />
      <circle cx={cx} cy={1352} r={50} fill={PAPER} stroke={INK} strokeWidth={w} />
      <circle cx={cx} cy={1352} r={16} fill={MUSTARD} stroke={INK} strokeWidth={w * 0.8} />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <path
            key={i}
            d={`M${cx + Math.cos(a) * 18},${1352 + Math.sin(a) * 18} L${cx + Math.cos(a) * 48},${1352 + Math.sin(a) * 48}`}
            stroke={INK}
            strokeWidth={w * 0.7}
          />
        );
      })}
    </g>
  );
  return (
    <g transform="translate(400,1442) scale(1.12) translate(-400,-1442) translate(812,0) scale(-1,1)">
      {/* ground shadow */}
      <path d="M20,1436 L700,1436 L760,1470 L-20,1470Z" fill={INK} opacity={0.35} />
      <path d="M40,1442 L690,1442" stroke={INK} strokeWidth={5} />
      {/* bed */}
      <P d="M60,1130 L352,1130 L352,1262 L60,1262Z" fill={MUSTARD} w={w} />
      <path d={planks.join(" ")} stroke={INK} strokeWidth={4} />
      <path d="M60,1130 L352,1130 L352,1176 L60,1176Z" fill="url(#dotBrick)" opacity={0.5} />
      <P d="M52,1118 L360,1118 L360,1140 L52,1140Z" fill={BRICK} w={w} />
      {/* chassis */}
      <P d="M40,1262 L640,1262 L640,1306 L40,1306Z" fill={NAVY2} w={w} />
      {/* cab */}
      <P
        d="M350,1262 L350,1044 Q350,1018 378,1018 L482,1018 L522,1128 L632,1138 Q660,1144 660,1176 L660,1262Z"
        fill={BRICK}
        w={w}
      />
      <path d="M362,1130 L362,1262 M362,1190 L520,1190" stroke={INK} strokeWidth={4} fill="none" />
      <path d="M370,1052 L476,1052 L506,1126 L370,1126Z" fill={PAPER} />
      <path d="M370,1052 L476,1052 L506,1126 L370,1126Z" fill="url(#dotNavy)" opacity={0.55} />
      {/* driver, panicking out of the window */}
      <Soldier x={430} y={1092} s={1.0} mode="cheeks" flip />
      <P d="M366,1124 L512,1124 L512,1146 L366,1146Z" fill={BRICK} w={w} />
      <path d="M370,1052 L476,1052 L506,1126 L370,1126Z" fill="none" stroke={INK} strokeWidth={w} strokeLinejoin="round" />
      <path d="M488,1020 L520,1020" stroke={INK} strokeWidth={4} />
      {/* hood details */}
      <path d="M530,1146 L530,1250 M560,1146 L560,1250 M590,1146 L590,1250" stroke={INK} strokeWidth={4} />
      <P d="M656,1160 L690,1160 L690,1262 L656,1262Z" fill={PAPER} w={w} />
      <path d="M666,1170 L666,1252 M676,1170 L676,1252" stroke={INK} strokeWidth={3} />
      <P d={ell(674, 1148, 26, 22)} fill={MUSTARD} w={w} />
      <path d="M708,1136 L736,1120 M712,1150 L744,1148 M708,1164 L736,1178" stroke={MUSTARD} strokeWidth={6} strokeLinecap="round" />
      <P d="M650,1292 L704,1292 L704,1314 L650,1314Z" fill={NAVY2} w={w} />
      {/* fenders */}
      <P d="M72,1352 Q72,1240 168,1240 Q262,1240 262,1352 L240,1352 Q240,1272 168,1272 Q94,1272 94,1352Z" fill={BRICK} w={w} />
      <P d="M382,1352 Q382,1240 478,1240 Q572,1240 572,1352 L550,1352 Q550,1272 478,1272 Q404,1272 404,1352Z" fill={BRICK} w={w} />
      {wheel(168, "w1")}
      {wheel(478, "w2")}
      {/* Lewis gun on tripod, barrel aims back (left here, right after mirror) */}
      <g>
        <path d="M205,1118 L170,1070 M205,1118 L248,1062 M205,1118 L218,1066" stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <path d="M205,1118 L170,1070 M205,1118 L248,1062 M205,1118 L218,1066" stroke={NAVY2} strokeWidth={4} strokeLinecap="round" />
        <P d="M66,1034 L222,1032 L222,1058 L66,1060Z" fill={NAVY2} w={w} />
        <path d="M82,1040 L206,1040 M82,1052 L206,1052" stroke={PAPER} strokeWidth={3} strokeDasharray="8 8" />
        <P d="M200,1020 L260,1020 L270,1066 L194,1066Z" fill={BRICK} w={w} />
        <P d={ell(222, 1004, 36, 14)} fill={KHAKI} w={w} />
        <path d="M44,1043 L68,1043" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      </g>
      {/* gunner behind the gun */}
      <Soldier x={298} y={1062} s={1.15} mode="gun" flip />
      <path d="M58,1130 L352,1130" stroke={INK} strokeWidth={w} />
    </g>
  );
};

// ---- LOUD MUZZLE FLASH (comic, no victims) ------------------------------------
const Pop: React.FC<{ x: number; y: number; r: number; rot?: number }> = ({ x, y, r, rot = 0 }) => {
  const pts: string[] = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    const rr = i % 2 ? r * 0.55 : r;
    pts.push(`${Math.cos(a) * rr},${Math.sin(a) * rr}`);
  }
  const d = `M${pts.join(" L")}Z`;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`}>
      <P d={d} fill={MUSTARD} w={6} />
      <path d={`M${pts.filter((_, i) => i % 2 === 1).map((p) => p.split(",").map((n) => Number(n) * 0.5).join(",")).join(" L")}Z`} fill={PAPER} />
    </g>
  );
};

// ---- SCENE LAYERS ------------------------------------------------------------
const Sky: React.FC = () => {
  const rays = [];
  const cx = 330;
  const cy = 1180;
  const n = 26;
  for (let i = 0; i < n; i++) {
    const a0 = -Math.PI + (i / n) * Math.PI * 1.3 - 0.1;
    const a1 = a0 + (Math.PI * 1.3) / n / 2;
    const R = 2600;
    rays.push(
      <path
        key={i}
        d={`M${cx},${cy} L${cx + Math.cos(a0) * R},${cy + Math.sin(a0) * R} L${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}Z`}
        fill={NAVY2}
      />,
    );
  }
  const bands = [0, 1, 2, 3, 4, 5].map((i) => (
    <rect key={i} x={0} y={500 + i * 74} width={W} height={76} fill={`url(#sky${i})`} />
  ));
  return (
    <g>
      <rect x={0} y={0} width={W} height={HORIZON + 20} fill={NAVY} />
      {rays}
      {bands}
      <rect x={0} y={500 + 6 * 74} width={W} height={HORIZON - 944 + 60} fill={PAPER} opacity={0.0} />
      {/* sun */}
      <circle cx={790} cy={HORIZON - 40} r={235} fill={BRICK} transform="translate(8,6)" />
      <circle cx={790} cy={HORIZON - 40} r={235} fill="none" stroke={INK} strokeWidth={7} />
      <circle cx={790} cy={HORIZON - 40} r={150} fill={MUSTARD} />
      <circle cx={790} cy={HORIZON - 40} r={235} fill="url(#dotInk)" opacity={0.35} />
      <circle cx={790} cy={HORIZON - 40} r={150} fill="none" stroke={INK} strokeWidth={5} />
      {/* distant ridge */}
      <path
        d={`M0,${HORIZON - 40} L120,${HORIZON - 78} L260,${HORIZON - 44} L420,${HORIZON - 90} L560,${HORIZON - 50} L700,${HORIZON - 64} L880,${HORIZON - 40} L1080,${HORIZON - 70} L1080,${HORIZON + 10} L0,${HORIZON + 10}Z`}
        fill={KHAKI}
        stroke={INK}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      <path
        d={`M0,${HORIZON - 40} L120,${HORIZON - 78} L260,${HORIZON - 44} L420,${HORIZON - 90} L560,${HORIZON - 50} L700,${HORIZON - 64} L880,${HORIZON - 40} L1080,${HORIZON - 70} L1080,${HORIZON + 10} L0,${HORIZON + 10}Z`}
        fill="url(#dotInk)"
        opacity={0.55}
      />
    </g>
  );
};

const Field: React.FC = () => {
  const rnd = rngFactory(77);
  const furrows = [];
  const vx = 380;
  for (let i = -14; i <= 22; i++) {
    furrows.push(
      <path
        key={i}
        d={`M${vx + i * 6},${HORIZON} L${vx + i * 190},${H}`}
        stroke={BRICK}
        strokeWidth={3 + Math.abs(i) * 0.05}
        opacity={0.55}
      />,
    );
  }
  const stalks = [];
  for (let i = 0; i < 520; i++) {
    const t = Math.pow(rnd(), 1.7);
    const y = HORIZON + 8 + t * (H - HORIZON);
    const x = rnd() * W;
    const sc = 0.25 + t * 1.6;
    const h = 26 * sc;
    const lean = (rnd() - 0.5) * 10 * sc;
    stalks.push(
      <g key={i} transform={`translate(${x},${y})`}>
        <path d={`M0,0 Q${lean * 0.4},${-h * 0.6} ${lean},${-h}`} stroke={i % 3 ? KHAKI : BRICK} strokeWidth={Math.max(2, 3.2 * sc)} fill="none" strokeLinecap="round" />
        <path d={`M${lean},${-h} l${-3 * sc},${-7 * sc} M${lean},${-h} l${3 * sc},${-8 * sc} M${lean},${-h * 0.8} l${-4 * sc},${-5 * sc}`} stroke={INK} strokeWidth={Math.max(1.6, 2.4 * sc)} strokeLinecap="round" />
      </g>,
    );
  }
  return (
    <g>
      <rect x={0} y={HORIZON} width={W} height={H - HORIZON} fill={MUSTARD} />
      <rect x={0} y={HORIZON} width={W} height={70} fill="url(#dotBrick)" opacity={0.7} />
      {furrows}
      <rect x={0} y={1480} width={W} height={H - 1480} fill="url(#dotBrick)" opacity={0.85} />
      <rect x={0} y={1700} width={W} height={H - 1700} fill="url(#dotNavy)" opacity={0.55} />
      {stalks}
      <path d={`M0,${HORIZON} L${W},${HORIZON}`} stroke={INK} strokeWidth={6} />
    </g>
  );
};

// ---- EMU HERD ------------------------------------------------------------------
type EmuSpec = { x: number; y: number; s: number; dir: 1 | -1; pose: Pose; smug?: boolean };
const sAt = (y: number) => 0.2 + Math.pow(Math.max(0, y - HORIZON) / (1800 - HORIZON), 1.35) * 1.5;

const buildHerd = (): EmuSpec[] => {
  const rnd = rngFactory(1932);
  const list: EmuSpec[] = [];
  const A = { x: 130, y: 975 };
  const B = { x: 1040, y: 1800 };
  let guard = 0;
  while (list.length < 52 && guard++ < 4000) {
    const t = rnd();
    const spread = (150 + t * 170) * (rnd() - 0.5) * 2;
    const x = A.x + (B.x - A.x) * t - spread * 0.69;
    const y = A.y + (B.y - A.y) * t + spread * 0.73;
    if (y < HORIZON + 8 || y > 1850 || x < -40 || x > 1120) continue;
    if (x < 780 && y > 1230 && y < 1520) continue; // keep the truck's face clear
    const s = sAt(y);
    if (list.some((e) => Math.hypot(e.x - x, (e.y - y) * 1.5) < 150 * (e.s + s) * 0.55)) continue;
    list.push({ x, y, s, dir: rnd() < 0.9 ? 1 : -1, pose: Math.floor(rnd() * 3) as Pose });
  }
  // horizon dots of birds
  for (let i = 0; i < 12; i++) {
    const y = HORIZON + 14 + rnd() * 50;
    list.push({ x: 20 + i * 90 + rnd() * 50, y, s: sAt(y), dir: 1, pose: Math.floor(rnd() * 3) as Pose });
  }
  // hero emus
  list.push({ x: 1000, y: 1430, s: 1.0, dir: 1, pose: 2, smug: true });
  list.push({ x: 700, y: 1590, s: 1.3, dir: 1, pose: 1, smug: true });
  list.push({ x: 880, y: 1760, s: 1.75, dir: 1, pose: 2 });
  list.push({ x: 380, y: 1640, s: 1.5, dir: 1, pose: 0 });
  list.push({ x: 180, y: 1790, s: 1.7, dir: 1, pose: 1, smug: true });
  return list.sort((a, b) => a.y - b.y);
};

const Herd: React.FC<{ behind: boolean }> = ({ behind }) => {
  const herd = React.useMemo(buildHerd, []).filter((e) => (e.y < 1440) === behind);
  return (
    <g>
      {herd.map((e, i) => (
        <g key={i}>
          {e.s > 0.3 && <Dust x={e.x - e.dir * 70 * e.s} y={e.y - 8 * e.s} r={26 * e.s} />}
          {e.s > 0.4 && (
            <path
              d={`M${e.x - e.dir * 120 * e.s},${e.y - 150 * e.s} l${-e.dir * 70 * e.s},0 M${e.x - e.dir * 110 * e.s},${e.y - 120 * e.s} l${-e.dir * 90 * e.s},0 M${e.x - e.dir * 100 * e.s},${e.y - 90 * e.s} l${-e.dir * 60 * e.s},0`}
              stroke={INK}
              strokeWidth={Math.max(2, 4 * e.s)}
              strokeLinecap="round"
              opacity={0.8}
            />
          )}
          <Emu {...e} />
        </g>
      ))}
    </g>
  );
};

// ---- TYPE ------------------------------------------------------------------------
const Type: React.FC = () => (
  <g>
    {/* date stamp */}
    <g transform="translate(70,176) rotate(-3)">
      <rect x={0} y={0} width={600} height={74} fill={PAPER} transform="translate(5,4)" />
      <rect x={0} y={0} width={600} height={74} fill="none" stroke={BRICK} strokeWidth={6} />
      <rect x={9} y={9} width={582} height={56} fill="none" stroke={BRICK} strokeWidth={2.5} />
      <text
        x={300}
        y={52}
        textAnchor="middle"
        fontFamily={oswald}
        fontWeight={700}
        fontSize={38}
        fill={BRICK}
        textLength={540}
        lengthAdjust="spacing"
      >
        1932 · WESTERN AUSTRALIA
      </text>
    </g>
    {/* ribbon */}
    <g transform="translate(0,0) rotate(-2.2 510 380)">
      <path d="M44,318 L976,300 L958,376 L976,452 L44,470 L62,394Z" fill={INK} transform="translate(8,9)" />
      <path d="M44,318 L976,300 L958,376 L976,452 L44,470 L62,394Z" fill={BRICK} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M96,330 L930,316 M96,442 L930,456" stroke={PAPER} strokeWidth={3} opacity={0.8} />
      <text
        x={510}
        y={420}
        textAnchor="middle"
        fontFamily={anton}
        fontSize={82}
        fill={PAPER}
        textLength={800}
        lengthAdjust="spacingAndGlyphs"
        stroke={INK}
        strokeWidth={0}
      >
        THE ARMY LOST A WAR...
      </text>
    </g>
    {/* hero line */}
    <g transform="rotate(-2.2 510 640)">
      <text x={510} y={716} textAnchor="middle" fontFamily={anton} fontSize={320} fill={BRICK} textLength={880} lengthAdjust="spacingAndGlyphs" transform="translate(14,15)" stroke={BRICK} strokeWidth={10}>
        TO BIRDS
      </text>
      <text x={510} y={716} textAnchor="middle" fontFamily={anton} fontSize={320} fill={INK} textLength={880} lengthAdjust="spacingAndGlyphs" transform="translate(7,8)" stroke={INK} strokeWidth={22} strokeLinejoin="round">
        TO BIRDS
      </text>
      <text x={510} y={716} textAnchor="middle" fontFamily={anton} fontSize={320} fill={MUSTARD} textLength={880} lengthAdjust="spacingAndGlyphs" stroke={INK} strokeWidth={8} strokeLinejoin="round" paintOrder="stroke">
        TO BIRDS
      </text>
    </g>
  </g>
);

// ---- DEFS ------------------------------------------------------------------------
const Defs: React.FC = () => {
  const skyPatterns = [1.2, 2.2, 3.2, 4.4, 5.8, 7.2].map((r, i) => (
    <pattern key={i} id={`sky${i}`} width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <circle cx={8} cy={8} r={r} fill={PAPER} />
    </pattern>
  ));
  const dots = (id: string, color: string, sp: number, r: number) => (
    <pattern id={id} width={sp} height={sp} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <circle cx={sp / 2} cy={sp / 2} r={r} fill={color} />
    </pattern>
  );
  return (
    <defs>
      {skyPatterns}
      {dots("dotInk", INK, 9, 2.6)}
      {dots("dotBrick", BRICK, 12, 3.4)}
      {dots("dotNavy", NAVY, 10, 3)}
      {dots("dotPaper", PAPER, 8, 2.2)}
      <filter id="grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={4} result="n" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0 0.1  0 0 0 -1.6 1.0" />
      </filter>
    </defs>
  );
};

const StylePoster: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PAPER }}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <Sky />
      <Field />
      <Herd behind />
      <Truck />
      <Dust x={800} y={1432} r={60} />
      <Dust x={880} y={1450} r={44} />
      <Herd behind={false} />
      <Type />
      <rect width={W} height={H} filter="url(#grain)" opacity={0.28} />
      <rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke={PAPER} strokeWidth={28} />
      <rect x={28} y={28} width={W - 56} height={H - 56} fill="none" stroke={INK} strokeWidth={5} />
    </svg>
  </AbsoluteFill>
);

export default StylePoster;
