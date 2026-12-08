import React, { useId } from "react";
import { useCurrentFrame } from "remotion";
import { BLUSH, OUTLINE } from "./cast";

// ---------------------------------------------------------------------------
// Biscuit: Jess's orange tabby cat. Round, chunky, half-lidded scheming eyes,
// an expressive tail and one front paw that reaches out to tap / push things.
// Non-speaking (meows are SFX; `meow` opens the mouth).
//
// Local px at scale 1, Biscuit faces +x:
//   sit / loaf / pounce: origin = bottom centre (on the surface he sits on).
//     sit ≈ 260 wide x 300 tall.
//   held: origin = centre of his body (for carrying, e.g. Character chestProp).
// <Biscuit/> is absolutely positioned (world px); <BiscuitGlyph/> is a <g> for
// drawing inside another SVG (rig px).
// ---------------------------------------------------------------------------

export type BiscuitPose = "sit" | "loaf" | "pounce" | "held";
export type BiscuitExpression = "scheme" | "innocent" | "narrow" | "huge" | "smug" | "content" | "alert";

export type BiscuitProps = {
  pose?: BiscuitPose;
  expression?: BiscuitExpression;
  /** Gaze offset (-1..1 each axis); +x = the way he faces, +y = down. */
  look?: { x: number; y: number };
  /** Near front paw (sit / pounce): reach 0..1 forward, lift 0..1 up. */
  paw?: { reach?: number; lift?: number };
  /** 0..1 fast tail swish on top of the slow idle sway. */
  tailSwish?: number;
  /** 0..1 mouth open (meow). */
  meow?: number;
  /** Purr: content little vibration. */
  purr?: boolean;
  /** 0..1 butt wiggle (pounce). */
  wiggle?: number;
  /** Head tilt (deg, + = chin toward facing side / down). */
  headTilt?: number;
  /** Auto blink (default true). */
  blink?: boolean;
  /** Manual eyelid override 0..1 (1 = shut), e.g. a slow blink. */
  lidOverride?: number;
  animOffset?: number;
  shadow?: boolean;
};

export const BISCUIT_COLORS = {
  fur: "#f7a144",
  furLight: "#ffc27a",
  stripe: "#d86f1c",
  cream: "#fff1d6",
  creamShade: "#f4dab0",
  iris: "#b9d94e",
  irisDeep: "#86ad2a",
  nose: "#ff8f86",
  innerEar: "#ffb3a6",
};

const C = BISCUIT_COLORS;
const INK = OUTLINE;
const OW = 6;
const FW = 5;
const rad = (d: number) => (d * Math.PI) / 180;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// ---------------------------------------------------------------------------
// Expression table
// ---------------------------------------------------------------------------
type Face = {
  lid: number; // upper lid 0 open .. 1 shut
  tilt: number; // + lowers the inner (front) corner: grumpy / scheming
  pupil: number; // 0 slit .. 1 huge round
  eyeScale: number;
  sparkle: boolean;
  closed?: boolean; // content ^ ^ eyes
  mouth: "smirk" | "w" | "flat" | "o";
  blush: number;
  chin: number; // head tilt (deg)
};
const FACES: Record<BiscuitExpression, Face> = {
  scheme: { lid: 0.5, tilt: 9, pupil: 0.28, eyeScale: 1, sparkle: false, mouth: "smirk", blush: 0, chin: 3 },
  innocent: { lid: 0, pupil: 0.82, tilt: -4, eyeScale: 1.1, sparkle: true, mouth: "w", blush: 0.45, chin: -6 },
  narrow: { lid: 0.7, tilt: 16, pupil: 0.12, eyeScale: 1, sparkle: false, mouth: "flat", blush: 0, chin: 6 },
  huge: { lid: 0, tilt: 0, pupil: 1, eyeScale: 1.2, sparkle: true, mouth: "o", blush: 0.2, chin: 0 },
  smug: { lid: 0.56, tilt: -5, pupil: 0.35, eyeScale: 1, sparkle: false, mouth: "smirk", blush: 0.35, chin: -9 },
  content: { lid: 1, tilt: 0, pupil: 0.4, eyeScale: 1, sparkle: false, closed: true, mouth: "w", blush: 0.5, chin: -6 },
  alert: { lid: 0.04, tilt: 0, pupil: 0.55, eyeScale: 1.05, sparkle: true, mouth: "w", blush: 0, chin: 0 },
};

// ---------------------------------------------------------------------------
// Eye
// ---------------------------------------------------------------------------
const Eye: React.FC<{ cx: number; cy: number; rx: number; ry: number; face: Face; lid: number; look: { x: number; y: number }; front: boolean; clip: string }> = ({
  cx, cy, rx, ry, face, lid, look, front, clip,
}) => {
  if (face.closed || lid >= 0.97) {
    // closed: content "^" arcs (or a calm closed line when blinking)
    const d = face.closed
      ? `M ${cx - rx} ${cy + 3} Q ${cx} ${cy - ry * 0.9} ${cx + rx} ${cy + 3}`
      : `M ${cx - rx} ${cy} Q ${cx} ${cy + ry * 0.45} ${cx + rx} ${cy}`;
    return <path d={d} fill="none" stroke={INK} strokeWidth={FW + 1} strokeLinecap="round" />;
  }
  const prx = lerp(2.4, rx * 0.74, face.pupil);
  const pry = lerp(ry * 0.78, ry * 0.8, face.pupil);
  const px = cx + look.x * rx * 0.32;
  const py = cy + look.y * ry * 0.25;
  // lid line: a straight edge across the top `lid` of the eye, tilted (inner/front corner lower when tilt > 0)
  const lidY = cy - ry + 2 * ry * lid;
  const t = Math.tan(rad(face.tilt)) * rx * (front ? -1 : 1);
  const yL = lidY - t; // left end
  const yR = lidY + t; // right end
  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} />
        </clipPath>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={C.iris} />
      <g clipPath={`url(#${clip})`}>
        <ellipse cx={cx} cy={cy + ry * 0.55} rx={rx} ry={ry * 0.6} fill={C.irisDeep} opacity={0.35} />
        <ellipse cx={px} cy={py} rx={prx} ry={pry} fill={INK} />
        {face.sparkle && <circle cx={px + prx * 0.35} cy={py - pry * 0.42} r={Math.max(3, rx * 0.24)} fill="#fff" />}
        {face.sparkle && <circle cx={px - prx * 0.35} cy={py + pry * 0.35} r={Math.max(1.6, rx * 0.1)} fill="#fff" />}
        {!face.sparkle && <circle cx={px + prx * 0.4 + 2} cy={py - pry * 0.45} r={3.2} fill="#fff" />}
        {lid > 0.01 && (
          <path d={`M ${cx - rx - 4} ${cy - ry - 30} L ${cx + rx + 4} ${cy - ry - 30} L ${cx + rx + 4} ${yR} L ${cx - rx - 4} ${yL} Z`} fill={C.fur} />
        )}
      </g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth={FW} />
      {lid > 0.01 && (
        <path d={`M ${cx - rx - 2} ${yL + (yL - yR) * 0.04} L ${cx + rx + 2} ${yR}`} stroke={INK} strokeWidth={FW + 1} strokeLinecap="round" />
      )}
    </g>
  );
};

// ---------------------------------------------------------------------------
// Head (local: centre 0,0; faces +x)
// ---------------------------------------------------------------------------
const Head: React.FC<{ face: Face; lid: number; look: { x: number; y: number }; meow: number; uid: string; earTwitch: number }> = ({ face, lid, look, meow, uid, earTwitch }) => {
  const es = face.eyeScale;
  return (
    <g>
      {/* ears */}
      <g transform={`rotate(${-earTwitch * 6} -40 -50)`}>
        <path d="M -70 -24 L -66 -112 L -10 -64 Z" fill={C.fur} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
        <path d="M -60 -40 L -60 -92 L -26 -62 Z" fill={C.innerEar} />
      </g>
      <g transform={`rotate(${earTwitch * 8} 40 -60)`}>
        <path d="M 6 -70 L 56 -116 L 72 -34 Z" fill={C.fur} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
        <path d="M 20 -68 L 52 -98 L 60 -50 Z" fill={C.innerEar} />
        <path d="M 54 -104 L 60 -120 M 60 -100 L 70 -112" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      </g>
      {/* head shape with cheek fluff */}
      <path
        d="M -86 4 C -92 -50 -50 -78 4 -78 C 62 -78 96 -48 92 2 C 104 12 100 26 88 30 C 96 40 84 54 70 52 C 40 72 -30 74 -64 54 C -82 56 -96 42 -86 32 C -100 26 -98 10 -86 4 Z"
        fill={C.fur} stroke={INK} strokeWidth={OW} strokeLinejoin="round"
      />
      {/* forehead "M" stripes + cheek stripes */}
      <g stroke={C.stripe} strokeWidth={9} strokeLinecap="round" fill="none">
        <path d="M -14 -76 L -10 -50" />
        <path d="M 10 -78 L 10 -48" />
        <path d="M 32 -76 L 28 -52" />
        <path d="M -88 -6 Q -74 -4 -62 2" />
        <path d="M -90 14 Q -76 14 -64 18" />
        <path d="M 94 6 Q 84 8 76 12" />
      </g>
      {/* muzzle */}
      <ellipse cx={34} cy={30} rx={40} ry={26} fill={C.cream} />
      <ellipse cx={-30} cy={40} rx={20} ry={12} fill={C.cream} opacity={0.8} />
      {/* blush */}
      {face.blush > 0 && (
        <>
          <ellipse cx={-50} cy={22} rx={16} ry={9} fill={BLUSH} opacity={face.blush} />
          <ellipse cx={76} cy={20} rx={13} ry={8} fill={BLUSH} opacity={face.blush} />
        </>
      )}
      {/* eyes: far (screen-left) smaller for the 3/4 read */}
      <Eye cx={-18} cy={-12} rx={17 * es} ry={21 * es} face={face} lid={lid} look={look} front={false} clip={`${uid}-el`} />
      <Eye cx={44} cy={-12} rx={20 * es} ry={23 * es} face={face} lid={lid} look={look} front clip={`${uid}-er`} />
      {/* nose + mouth */}
      <path d="M 30 14 L 46 14 L 38 24 Z" fill={C.nose} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {meow > 0.05 ? (
        <g>
          <path d={`M 22 32 Q 38 ${30 + 28 * meow} 54 32 Q 38 ${26} 22 32 Z`} fill="#7a2b2b" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          <path d={`M 30 ${32 + 14 * meow} Q 38 ${30 + 10 * meow} 46 ${32 + 14 * meow}`} fill="none" stroke="#ff8f86" strokeWidth={6} strokeLinecap="round" />
        </g>
      ) : face.mouth === "w" ? (
        <path d="M 38 24 L 38 30 M 24 30 Q 31 38 38 30 Q 45 38 52 30" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      ) : face.mouth === "smirk" ? (
        <path d="M 38 24 L 38 30 M 26 33 Q 32 36 38 30 Q 48 34 58 24" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      ) : face.mouth === "o" ? (
        <g>
          <path d="M 38 24 L 38 28" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
          <ellipse cx={38} cy={36} rx={7} ry={8} fill="#7a2b2b" stroke={INK} strokeWidth={4} />
        </g>
      ) : (
        <path d="M 38 24 L 38 30 M 26 33 L 52 31" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      )}
      {/* whiskers */}
      <g stroke={INK} strokeWidth={3} strokeLinecap="round" opacity={0.85}>
        <path d="M 74 26 L 124 16" />
        <path d="M 74 34 L 126 36" />
        <path d="M -6 30 L -50 24" />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------
// Tail: a chain of segments (heading in deg, 0 = +x, 90 = down) drawn as a thick stroke.
// ---------------------------------------------------------------------------
const tailPath = (x0: number, y0: number, heading0: number, curl: number, segLen: number, n: number, wave: (i: number) => number) => {
  const pts = [{ x: x0, y: y0 }];
  let h = heading0;
  for (let i = 0; i < n; i++) {
    h += curl + wave(i);
    const p = pts[pts.length - 1];
    pts.push({ x: p.x + Math.cos(rad(h)) * segLen, y: p.y + Math.sin(rad(h)) * segLen });
  }
  // smooth path through the points (quadratic midpoints)
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i].x + pts[i + 1].x) / 2;
    const my = (pts[i].y + pts[i + 1].y) / 2;
    d += ` Q ${pts[i].x} ${pts[i].y} ${mx} ${my}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last.x} ${last.y}`;
  return { d, tip: last };
};

const Tail: React.FC<{ d: string; tip: { x: number; y: number }; w?: number }> = ({ d, tip, w = 30 }) => (
  <g>
    <path d={d} fill="none" stroke={INK} strokeWidth={w + OW * 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={C.fur} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={C.stripe} strokeWidth={w} strokeDasharray="12 22" strokeDashoffset={-8} />
    <circle cx={tip.x} cy={tip.y} r={w / 2} fill={C.stripe} />
  </g>
);

// ---------------------------------------------------------------------------
// Legs
// ---------------------------------------------------------------------------
/** A straight stubby leg from (x, y) pivot, length L, rotated `a` deg (0 = down, - = forward/+x). */
const Leg: React.FC<{ x: number; y: number; L: number; a: number; w?: number; shade?: boolean }> = ({ x, y, L, a, w = 36, shade }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <rect x={-w / 2} y={-10} width={w} height={L + 10} rx={w / 2} fill={shade ? C.stripe : C.fur} stroke={INK} strokeWidth={OW} />
    <ellipse cx={4} cy={L - 2} rx={w / 2 + 6} ry={14} fill={C.cream} stroke={INK} strokeWidth={OW} />
    <path d={`M ${-2} ${L - 10} L ${-2} ${L + 4} M ${10} ${L - 10} L ${10} ${L + 4}`} stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
  </g>
);

/** Near front paw geometry for sit / pounce (local px at scale 1), so props can be placed at the paw. */
export const biscuitPaw = (pose: BiscuitPose, reach = 0, lift = 0) => {
  if (pose === "pounce") {
    const sh = { x: 70, y: -70 };
    const a = -38 - reach * 50 - lift * 22;
    const L = 76 * (1 + 0.25 * reach);
    return { sh, a, L, tip: { x: sh.x - Math.sin(rad(a)) * L, y: sh.y + Math.cos(rad(a)) * L } };
  }
  const sh = { x: 64, y: -112 };
  const a = -reach * 78 - lift * 26;
  const L = 108 * (1 + 0.3 * reach);
  return { sh, a, L, tip: { x: sh.x - Math.sin(rad(a)) * L, y: sh.y + Math.cos(rad(a)) * L } };
};

// ---------------------------------------------------------------------------
// The cat
// ---------------------------------------------------------------------------
export const BiscuitGlyph: React.FC<BiscuitProps & { scale?: number; facing?: "left" | "right" }> = ({
  pose = "sit",
  expression = "scheme",
  look = { x: 0, y: 0 },
  paw,
  tailSwish = 0,
  meow = 0,
  purr = false,
  wiggle = 0,
  headTilt = 0,
  blink = true,
  lidOverride,
  animOffset = 0,
  shadow = true,
  scale = 1,
  facing = "right",
}) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const f = frame + animOffset;
  const face = FACES[expression];
  // blink every ~4 s
  const bt = ((f % 121) + 121) % 121;
  const bl = blink && !face.closed ? (bt < 6 ? [0.5, 1, 1, 1, 0.6, 0.2][bt] : 0) : 0;
  const lid = lidOverride !== undefined ? Math.max(face.lid, lidOverride) : Math.max(face.lid, bl);
  const breath = Math.sin((f / 30) * ((2 * Math.PI) / 3.2));
  const vib = purr ? Math.sin(f * 2.7) * 1.4 : 0;
  const earTwitch = ((f + 37) % 150) < 6 ? Math.sin(((f + 37) % 150) * 1.0) : 0;
  const reach = clamp01(paw?.reach ?? 0);
  const lift = clamp01(paw?.lift ?? 0);
  // tail motion: slow idle sway + swish wave
  const tailWave = (k: number) => (i: number) => Math.sin(f * 0.07 + i * 0.4) * 2.2 * k + Math.sin(f * 0.42 - i * 0.7) * 9 * tailSwish;

  const head = (hx: number, hy: number, rot: number) => (
    <g transform={`translate(${hx} ${hy + breath * 1.2}) rotate(${rot + face.chin + headTilt})`}>
      <Head face={face} lid={lid} look={look} meow={meow} uid={uid} earTwitch={earTwitch} />
    </g>
  );

  let body: React.ReactNode = null;
  if (pose === "sit") {
    const p = biscuitPaw("sit", reach, lift);
    const tail = tailPath(-86, -30, 192, 15, 24, 8, tailWave(1));
    body = (
      <g>
        <Tail d={tail.d} tip={tail.tip} />
        {/* far front leg */}
        <Leg x={30} y={-96} L={92} a={0} w={32} shade />
        {/* body: round and chunky */}
        <g transform={`translate(0 ${breath * 1.5})`}>
          <path d="M -104 -4 C -130 -70 -92 -178 -6 -186 C 66 -192 98 -140 88 -82 C 84 -40 96 -16 86 -4 Z" fill={C.fur} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
          <path d="M 40 -150 C 74 -150 86 -110 80 -70 C 76 -40 60 -30 44 -40 C 30 -70 26 -120 40 -150 Z" fill={C.cream} />
          <g stroke={C.stripe} strokeWidth={10} strokeLinecap="round" fill="none">
            <path d="M -40 -178 Q -66 -160 -74 -128" />
            <path d="M -8 -184 Q -32 -164 -40 -138" />
            <path d="M -84 -142 Q -102 -120 -104 -92" />
          </g>
          {/* haunch */}
          <path d="M -108 -6 C -116 -60 -84 -100 -40 -96 C 4 -92 18 -40 6 -6 Z" fill={C.fur} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
          <g stroke={C.stripe} strokeWidth={9} strokeLinecap="round" fill="none">
            <path d="M -60 -90 Q -48 -70 -50 -50" />
            <path d="M -30 -92 Q -18 -74 -20 -56" />
          </g>
          <ellipse cx={-20} cy={-6} rx={40} ry={13} fill={C.cream} stroke={INK} strokeWidth={OW} />
        </g>
        {/* near front leg (the tapping paw) */}
        <Leg x={p.sh.x} y={p.sh.y} L={p.L} a={p.a} />
        {head(30, -206, 0)}
      </g>
    );
  } else if (pose === "loaf") {
    const tail = tailPath(-128, -60, 80, -18, 24, 7, tailWave(0.5));
    body = (
      <g>
        <g transform={`translate(0 ${breath * 1.5})`}>
          <path d="M -140 -4 C -150 -80 -80 -128 0 -126 C 90 -124 140 -80 132 -4 Z" fill={C.fur} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
          <g stroke={C.stripe} strokeWidth={10} strokeLinecap="round" fill="none">
            <path d="M -60 -118 Q -80 -96 -84 -70" />
            <path d="M -20 -124 Q -40 -100 -44 -74" />
            <path d="M -100 -96 Q -118 -74 -120 -50" />
          </g>
          <ellipse cx={92} cy={-6} rx={30} ry={11} fill={C.cream} stroke={INK} strokeWidth={OW} />
          <ellipse cx={50} cy={-4} rx={28} ry={10} fill={C.cream} stroke={INK} strokeWidth={OW} />
        </g>
        <Tail d={tail.d} tip={tail.tip} w={28} />
        {head(78, -130, 0)}
      </g>
    );
  } else if (pose === "pounce") {
    const p = biscuitPaw("pounce", reach, lift);
    const wig = Math.sin(f * 0.9) * wiggle;
    const tail = tailPath(-140, -84, 222, 7, 20, 7, (i) => Math.sin(f * 0.6 - i * 0.8) * (4 + 8 * tailSwish));
    body = (
      <g>
        <Tail d={tail.d} tip={tail.tip} />
        <Leg x={40} y={-54} L={66} a={-30} w={32} shade />
        <g transform={`translate(${wig * 8} 0) rotate(${7 + wig * 3} 80 -10)`}>
          <ellipse cx={-90} cy={-14} rx={36} ry={12} fill={C.cream} stroke={INK} strokeWidth={OW} />
          <path d="M -150 -30 C -170 -100 -90 -128 -10 -110 C 60 -96 104 -70 96 -30 C 90 -10 40 -6 -10 -8 C -70 -10 -130 -4 -150 -30 Z" fill={C.fur} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
          <g stroke={C.stripe} strokeWidth={10} strokeLinecap="round" fill="none">
            <path d="M -90 -118 Q -100 -94 -96 -70" />
            <path d="M -50 -116 Q -62 -92 -58 -70" />
            <path d="M -10 -110 Q -22 -88 -18 -66" />
          </g>
          <path d="M -156 -34 C -170 -80 -130 -110 -96 -96 C -66 -82 -70 -34 -90 -22 C -110 -14 -146 -16 -156 -34 Z" fill={C.fur} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
        </g>
        <Leg x={p.sh.x} y={p.sh.y} L={p.L} a={p.a} />
        {head(108, -104, 6)}
      </g>
    );
  } else {
    // held: origin = body centre, body horizontal, legs and tail dangling
    const tail = tailPath(-104, 16, 112, -6, 22, 7, tailWave(1.4));
    body = (
      <g>
        <Tail d={tail.d} tip={tail.tip} w={28} />
        {/* back legs dangling */}
        <Leg x={-58} y={26} L={54} a={6} w={32} shade />
        <g transform={`translate(0 ${breath * 1.2})`}>
          <path d="M -124 6 C -130 -46 -70 -64 0 -62 C 76 -60 124 -40 120 6 C 116 46 60 60 0 58 C -70 56 -120 46 -124 6 Z" fill={C.fur} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
          <path d="M -70 34 C -30 52 40 54 84 34 C 70 52 20 60 -10 58 C -40 56 -62 48 -70 34 Z" fill={C.cream} />
          <g stroke={C.stripe} strokeWidth={10} strokeLinecap="round" fill="none">
            <path d="M -60 -58 Q -70 -34 -66 -12" />
            <path d="M -20 -62 Q -30 -38 -26 -16" />
            <path d="M 20 -60 Q 10 -38 14 -18" />
            <path d="M -100 -40 Q -108 -20 -104 0" />
          </g>
        </g>
        <Leg x={-30} y={30} L={50} a={-4} w={32} />
        {/* front paws draped forward */}
        <Leg x={70} y={22} L={46} a={-10} w={32} shade />
        <Leg x={92} y={24} L={48} a={-14} w={32} />
        {head(112, -50, -4)}
      </g>
    );
  }

  return (
    <g transform={`translate(${vib} 0) scale(${scale * (facing === "left" ? -1 : 1)} ${scale})`}>
      {shadow && pose !== "held" && <ellipse cx={-6} cy={2} rx={pose === "sit" ? 120 : 150} ry={14} fill="rgba(13, 42, 68, 0.16)" />}
      {body}
    </g>
  );
};

/** Absolutely positioned Biscuit (world px). x, y = origin (see header). */
export const Biscuit: React.FC<BiscuitProps & { x: number; y: number; scale?: number; facing?: "left" | "right" }> = ({ x, y, ...rest }) => (
  <svg width={1} height={1} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
    <BiscuitGlyph {...rest} />
  </svg>
);
