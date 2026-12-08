import React from "react";
import { ink } from "../palette";
import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
import { dirOf, Facing } from "./napoleonic";

/**
 * Ep 8: the pig. A black Berkshire, side view facing +x: an outline-ink body with the breed's paper "points"
 * (four white socks, a face blaze, a white tail tip), a pink snout (paper + brick at low opacity), upright ears
 * and a big curly tail. Scale 1 ≈ 230 px nose-to-tail, ≈ 150 px tall standing (ear tips). Reads down to 0.2.
 * The pig is never drawn hurt: no pose here falls, flinches or lies still.
 */

export type PigPose = "stand" | "munch" | "sit" | "smug";

export type PigProps = {
  /** Ground point under the pig's middle. */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /** "stand"; "munch" (head down chewing a potato, eyes shut in bliss); "sit" (on its haunches); "smug" (sitting, chin up, half-lidded). */
  pose?: PigPose;
  /** 0..1 loop: tail wiggle, ear flick, and for "munch" the chew and flying crumbs. Use (frame / 30) % 1. */
  phase?: number;
  /** A tiny laurel wreath on the head (the beat 11 portrait). */
  laurel?: boolean;
  /** Freeze the tail's wiggle (tail still curled, just not moving). Default false. */
  tailStill?: boolean;
};

/** Where the tail's root sits in pig-local units for each pose (handy for a "tail behind the leaves" shot). */
export const PIG_TAIL_ROOT: Record<PigPose, Pt> = {
  stand: [-84, -78],
  munch: [-84, -84],
  sit: [-66, -26],
  smug: [-66, -26],
};

const PINK = { base: ink.paper, tint: ink.brick, opacity: 0.42 };

/** Pink fill: paper with a low-opacity brick overprint. */
const Pink: React.FC<{ d: string; w: number; ww?: number }> = ({ d, w, ww = 0.8 }) => (
  <g>
    <path d={d} fill={PINK.base} />
    <path d={d} fill={PINK.tint} opacity={PINK.opacity} />
    <path d={d} fill="none" stroke={ink.outline} strokeWidth={w * ww} strokeLinejoin="round" />
  </g>
);

type Geo = {
  head: Pt;
  headDeg: number;
  /** body: centre, radii, rotation */
  body: [number, number, number, number, number];
  tail: Pt;
  /** leg tops → feet for: back-far, back-near, front-far, front-near */
  legs: [Pt, Pt][];
  sitting: boolean;
  earFlop: number;
};

const geo = (pose: PigPose, phase: number): Geo => {
  const a = phase * Math.PI * 2;
  if (pose === "sit" || pose === "smug") {
    const smug = pose === "smug";
    return {
      head: smug ? [44, -136] : [48, -130],
      headDeg: smug ? -14 : 0,
      body: [-12, -66, 56, 48, -38],
      tail: PIG_TAIL_ROOT[pose],
      legs: [
        [[26, -74], [36, 0]],
        [[40, -74], [52, 0]],
      ],
      sitting: true,
      earFlop: 0,
    };
  }
  const munch = pose === "munch";
  const chew = munch ? Math.sin(a * 2) * 3 : 0;
  return {
    head: munch ? [72, -46 + chew] : [70, -90],
    headDeg: munch ? 26 : 0,
    body: [-12, -72, 74, 46, munch ? 5 : 0],
    tail: PIG_TAIL_ROOT[pose],
    legs: [
      [[-56, -48], [-60, 0]],
      [[-40, -44], [-40, 0]],
      [[32, -46], [36, 0]],
      [[50, -44], [52, 0]],
    ],
    sitting: false,
    earFlop: munch ? 22 + Math.sin(a * 2) * 6 : Math.sin(a) * 4,
  };
};

export const Pig: React.FC<PigProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", phase = 0, laurel, tailStill }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.35;
  const dir = dirOf(facing);
  const k = ink.outline;
  const g = geo(pose, phase);
  const a = phase * Math.PI * 2;
  const munch = pose === "munch";
  const smug = pose === "smug";

  // ---- legs: black, a paper sock, a little split trotter
  const leg = (top: Pt, foot: Pt, far: boolean, i: number) => {
    const sx = foot[0] + (top[0] - foot[0]) * 0.22;
    return (
      <g key={i}>
        <Limb d={`M${fmt(top[0])},${fmt(top[1])} L${fmt(foot[0])},${fmt(foot[1] - 8)}`} width={22} color={k} w={w * 0.9} off={0} />
        {/* paper sock, then a little dark trotter with a split */}
        <path
          d={`M${fmt(sx - 11)},${fmt(foot[1] - 17)} L${fmt(sx + 11)},${fmt(foot[1] - 17)} L${fmt(foot[0] + 11)},${fmt(foot[1] - 6)} L${fmt(foot[0] - 11)},${fmt(foot[1] - 6)}Z`}
          fill={far ? ink.khaki : ink.paper}
          stroke={k}
          strokeWidth={w * 0.6}
          strokeLinejoin="round"
        />
        <path d={`M${fmt(foot[0] - 12)},${fmt(foot[1])} L${fmt(foot[0] - 11)},${fmt(foot[1] - 7)} L${fmt(foot[0] + 11)},${fmt(foot[1] - 7)} L${fmt(foot[0] + 12)},${fmt(foot[1])}Z`} fill={k} stroke={k} strokeWidth={w * 0.4} strokeLinejoin="round" />
        {!lod && <path d={`M${fmt(foot[0] + 2)},${fmt(foot[1] - 6)} L${fmt(foot[0] + 2)},${fmt(foot[1])}`} stroke={ink.paper} strokeWidth={w * 0.35} />}
        {/* a navy2 edge down the front of the near legs, so they read against the black body */}
        {!far && (
          <path d={`M${fmt(top[0] + 7)},${fmt(top[1] + 10)} L${fmt(sx + 7)},${fmt(foot[1] - 22)}`} stroke={ink.navy2} strokeWidth={Math.max(w * 0.7, 4)} strokeLinecap="round" />
        )}
      </g>
    );
  };

  // ---- the curly tail: a fat pig-tail loop with a paper tip. Stays readable at small scale (thicker at low LOD).
  const wig = tailStill ? 0 : Math.sin(a * 2) * 14;
  const tw = lod ? Math.max(w * 1.9, 9) : Math.max(w * 1.3, 7);
  const tailD = g.sitting
    ? "M0,0 C-14,4 -30,0 -30,-14 C-30,-28 -12,-30 -10,-18 C-8,-8 -20,-6 -22,-14"
    : "M0,0 C-12,-6 -30,-4 -32,-18 C-34,-32 -14,-36 -12,-24 C-10,-14 -22,-12 -24,-20";
  const tail = (
    <g transform={`translate(${fmt(g.tail[0])},${fmt(g.tail[1])}) rotate(${fmt(wig)})`}>
      <path d={tailD} fill="none" stroke={k} strokeWidth={tw + w * 1.2} strokeLinecap="round" />
      <path d={tailD} fill="none" stroke={k} strokeWidth={tw} strokeLinecap="round" />
      {/* the Berkshire's white tail tip */}
      <path d={g.sitting ? "M-14,-11 C-16,-6 -20,-8 -22,-14" : "M-15,-14 C-14,-12 -20,-12 -24,-20"} fill="none" stroke={ink.paper} strokeWidth={tw * 0.55} strokeLinecap="round" />
    </g>
  );

  // ---- body
  const [bx, by, brx, bry, bdeg] = g.body;
  const body = (
    <g transform={`rotate(${bdeg} ${bx} ${by})`}>
      <Plate d={ell(bx, by, brx, bry)} fill={k} w={w} off={0} />
      {/* a navy2 sheen along the back for roundness, and a soft belly line */}
      <path
        d={`M${fmt(bx - brx * 0.62)},${fmt(by - bry * 0.55)} Q${fmt(bx)},${fmt(by - bry * 1.02)} ${fmt(bx + brx * 0.55)},${fmt(by - bry * 0.62)}`}
        stroke={ink.navy2}
        strokeWidth={Math.max(w * 0.9, 5)}
        fill="none"
        strokeLinecap="round"
      />
      {!lod && (
        <path d={`M${fmt(bx - brx * 0.4)},${fmt(by - bry * 0.36)} Q${fmt(bx - brx * 0.05)},${fmt(by - bry * 0.62)} ${fmt(bx + brx * 0.25)},${fmt(by - bry * 0.46)}`} stroke={ink.paper} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" opacity={0.55} />
      )}
    </g>
  );

  // haunch for the sitting poses: a round thigh and a back foot tucked forward
  const haunch = g.sitting && (
    <g>
      <Plate d={ell(-34, -30, 34, 30)} fill={k} w={w} off={0} />
      {!lod && <path d="M-58,-44 Q-40,-62 -14,-50" stroke={ink.navy2} strokeWidth={Math.max(w * 1.1, 5)} fill="none" strokeLinecap="round" />}
      <Limb d="M-10,-10 L8,-8" width={18} color={ink.paper} w={w * 0.8} off={off * 0.3} />
      <path d="M8,0 L8,-16 L22,-14 L22,0Z" fill={k} />
    </g>
  );

  // ---- head (head-local: centre 0,0, facing +x)
  const ear = (base: Pt, deg: number, far: boolean) => (
    <g transform={`translate(${fmt(base[0])},${fmt(base[1])}) rotate(${fmt(deg)})`}>
      <path d="M-14,4 Q-10,-16 8,-30 Q18,-10 14,4Z" fill={far ? ink.navy : k} stroke={k} strokeWidth={w} strokeLinejoin="round" />
      {!far && <Pink d="M-7,0 Q-4,-12 7,-21 Q11,-8 8,0Z" w={w} ww={0.35} />}
    </g>
  );
  const eye = (() => {
    if (munch) return <path d="M-14,-8 Q-5,-17 4,-8" stroke={ink.paper} strokeWidth={Math.max(w * 0.8, 4)} fill="none" strokeLinecap="round" />;
    if (smug)
      return (
        <g>
          <path d="M-14,-8 A9,9 0 0,0 4,-8Z" fill={ink.paper} />
          <circle cx={-1} cy={-5} r={4.4} fill={k} />
          <path d="M-16,-9 L6,-9" stroke={ink.paper} strokeWidth={Math.max(w * 0.6, 3)} strokeLinecap="round" />
        </g>
      );
    return (
      <g>
        <circle cx={-4} cy={-8} r={lod ? 9 : 10} fill={ink.paper} stroke={k} strokeWidth={w * 0.4} />
        <circle cx={-1} cy={-7} r={lod ? 5.6 : 6.4} fill={k} />
        {!lod && <circle cx={1.5} cy={-10} r={2.4} fill={ink.paper} />}
      </g>
    );
  })();
  const head = (
    <g transform={`translate(${fmt(g.head[0])},${fmt(g.head[1])}) rotate(${fmt(g.headDeg)}) scale(1.15)`}>
      {ear([2, -34], 26 + g.earFlop, true)}
      <Plate d="M-40,0 Q-40,-36 -4,-38 Q24,-38 36,-18 L50,-12 L50,22 Q34,32 16,32 Q-12,38 -32,24 Q-42,14 -40,0Z" fill={k} w={w} off={0} />
      {/* the white blaze down the face to the snout */}
      <path d="M-2,-38 Q10,-41 18,-30 L36,-16 L49,-12 L47,4 L24,0 Q6,-12 -2,-38Z" fill={ink.paper} stroke={k} strokeWidth={w * 0.35} strokeLinejoin="round" />
      {/* snout: a pink disc, nostrils */}
      <Pink d={ell(52, 5, 13, 18)} w={w} ww={0.9} />
      <path d={ell(50, -1, 2.8, 4.6)} fill={k} />
      <path d={ell(55, 10, 2.8, 4.6)} fill={k} />
      {/* happy little mouth */}
      {smug ? (
        <path d="M16,22 Q26,27 36,18" stroke={ink.paper} strokeWidth={Math.max(w * 0.6, 3)} fill="none" strokeLinecap="round" />
      ) : (
        !munch && <path d="M18,20 Q28,30 38,22" stroke={ink.paper} strokeWidth={Math.max(w * 0.55, 3)} fill="none" strokeLinecap="round" />
      )}
      {/* a pink cheek on the blaze side */}
      {!lod && <circle cx={16} cy={12} r={6} fill={ink.brick} opacity={0.6} />}
      {eye}
      {ear([-20, -30], 14 + g.earFlop, false)}
      {laurel && (
        <g>
          {Array.from({ length: 8 }, (_, i) => {
            const t = i / 7;
            const ang = Math.PI * (1.0 + t * 0.78);
            const cx = Math.cos(ang) * 36 + 4;
            const cy = Math.sin(ang) * 30 - 6;
            const deg = (ang * 180) / Math.PI + 180 + (i % 2 ? -28 : 28);
            return (
              <g key={i} transform={`translate(${fmt(cx)},${fmt(cy)}) rotate(${fmt(deg)})`}>
                <path d="M0,0 Q8,-10 0,-22 Q-8,-10 0,0Z" fill={i % 2 ? ink.mustard : ink.khaki} stroke={k} strokeWidth={w * 0.4} strokeLinejoin="round" />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );

  // munch: a potato in the mouth and crumbs popping off
  const potato = munch && (
    <g transform={`translate(${fmt(g.head[0])},${fmt(g.head[1])}) rotate(${fmt(g.headDeg)}) scale(1.15)`}>
      <Plate d={ell(54, 28, 14, 10)} fill={ink.skin} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.6} />
    </g>
  );
  const crumbs =
    munch &&
    !lod &&
    [0, 0.33, 0.66].map((o, i) => {
      const t = (phase * 2 + o) % 1;
      const cx = g.head[0] + 50 + t * (30 + i * 12);
      const cy = g.head[1] + 10 - Math.sin(t * Math.PI) * (28 + i * 8);
      return <Plate key={i} d={ell(cx, cy, 5 - i, 4 - i * 0.5)} fill={ink.skin} w={w * 0.5} off={0} ht="ht-khaki" htOpacity={0.6} />;
    });

  const legs = g.legs;
  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <path d={ell(0, 0, g.sitting ? 70 : 96, 7)} fill={k} opacity={0.16} />
      {g.sitting ? (
        <>
          {tail}
          {body}
          {legs.map(([top, foot], i) => leg(top, foot, i === 0, i))}
          {haunch}
          {head}
        </>
      ) : (
        <>
          {leg(legs[0][0], legs[0][1], true, 0)}
          {leg(legs[2][0], legs[2][1], true, 2)}
          {tail}
          {body}
          {leg(legs[1][0], legs[1][1], false, 1)}
          {leg(legs[3][0], legs[3][1], false, 3)}
          {head}
          {potato}
          {crumbs}
        </>
      )}
    </g>
  );
};
