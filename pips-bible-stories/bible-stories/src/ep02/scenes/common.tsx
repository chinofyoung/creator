import React, { createContext, useContext } from "react";
import { AbsoluteFill } from "remotion";
import { Piece } from "../../kit/Piece";
import { collarboneY, ShouldersUpPerson, ShouldersUpPersonProps } from "../../kit/ShouldersUpPerson";
import { UNIT } from "../../kit/pieces";
import { WorldPiece } from "../../kit/WorldPiece";
import { Frame } from "../../kit/transform";
import { popScale, ramp, wave } from "../../episode/anim";

// Shared bits for the Ep02 scenes. The generic stage helpers live in src/episode/stage.tsx (re-exported here so
// the scenes import from "./common"); the garden world, the tree rigs, the serpent rig, the modesty foliage and the
// person wrapper (with the review-only cut-line probe) are below.

export {
  Bloom,
  clampCam,
  H,
  LAND_BOUNDS,
  Layer,
  PaperTwig,
  PieceFilter,
  PopPiece,
  SKY_BOUNDS,
  Vignette,
  W,
} from "../../episode/stage";
export type { Bounds } from "../../episode/stage";

// ------------------------------------------------------------------ people (modesty probe)

/** Ep02Props.probe: review-only cut-line probe (see Person). */
export const ProbeContext = createContext(false);

/** Ep02 Shorts only (ShortPipAsks): caps the episode camera's zoom in the Adam-and-Eve two-shots (B8, B10 before
 * 10.4) so both heads fit the 608-px vertical crop, and (when set) holds the camera at stage x 960, so frame x =
 * stage x and the Short's window can be placed on the pair directly. The episode never sets it (Infinity = no cap). */
export const ShortZoomCap = createContext(Infinity);

/**
 * Adam / Eve: <ShouldersUpPerson> only (clipped at the collarbone in the component). With the review probe on, a
 * magenta bar is drawn on the person's cut line, in the person's own layer (so anything drawn later covers it).
 * A frame rendered with and without the probe that differs anywhere means a cut line shows (modesty failure).
 */
export const Person: React.FC<ShouldersUpPersonProps & { opacity?: number }> = ({ opacity, ...p }) => {
  const probe = useContext(ProbeContext);
  const s = p.scale ?? 1;
  const cut = collarboneY(p.who) * UNIT * s;
  // Probe on + fig leaves: draw the bar between the clipped body and the leaves (where ShouldersUpPerson itself draws
  // them), so the scan can verify that the leaves cover the cut. Deliverables (probe off) take the first branch.
  const leavesOverProbe = probe && !!p.figLeaves;
  const body = <ShouldersUpPerson {...p} figLeaves={leavesOverProbe ? false : p.figLeaves} />;
  return (
    <Frame opacity={opacity}>
      {body}
      {probe ? (
        <div
          style={{
            position: "absolute",
            left: p.x - 175 * s,
            top: p.y + cut - 6 * s,
            width: 350 * s,
            height: 6 * s,
            background: "#FF00FF",
          }}
        />
      ) : null}
      {leavesOverProbe ? (
        <Frame x={p.x} y={p.y} scale={s} flipX={p.flipX}>
          <Piece name="people/fig-leaves" x={0} y={0} />
        </Frame>
      ) : null}
    </Frame>
  );
};

// ------------------------------------------------------------------ garden rigs

export type TreeKind = "fruit-tree-a" | "fruit-tree-b" | "fruit-tree-c" | "tree-life" | "tree-knowledge";

/**
 * A garden tree rig (origin = trunk base). `trunk` 0..1 grows the trunk up from its base; `canopy` scales the canopy
 * (and the branch) about the top of the trunk (pop-ins pass a spring with a little overshoot). The canopy sways.
 * `branch` adds the tree-of-knowledge low branch; `children` (the serpent) are drawn after it, in the tree's frame.
 */
export const Tree: React.FC<{
  kind: TreeKind;
  x: number;
  y: number;
  scale?: number;
  f: number;
  trunk?: number;
  canopy?: number;
  branch?: boolean;
  phase?: number;
  children?: React.ReactNode;
}> = ({ kind, x, y, scale = 1, f, trunk = 1, canopy = 1, branch = false, phase = 0, children }) => {
  if (trunk <= 0.001) return null;
  return (
    <Frame x={x} y={y} scale={scale}>
      <WorldPiece name={`garden/${kind}-trunk`} scaleY={trunk} />
      {canopy > 0.01 ? (
        <WorldPiece name={`garden/${kind}-canopy`} scale={canopy} rotate={wave(f, 170 + phase * 13, 1.2, phase)} />
      ) : null}
      {branch && canopy > 0.01 ? <WorldPiece name="garden/tree-knowledge-branch" scale={canopy} rotate={wave(f, 190, 0.6, 1)} /> : null}
      {children}
    </Frame>
  );
};

/** The serpent's neck on the tree-of-knowledge branch, in the tree's own frame (task-2: tree origin + (230, -232)). */
export const SERPENT_NECK: [number, number] = [230, -232];

/** The serpent rig (origin = its neck; faces right). `body` = coil (on the branch) or slink (on the ground). */
export const Serpent: React.FC<{
  x: number;
  y: number;
  scale?: number;
  f: number;
  tilt?: number;
  flipX?: boolean;
  body?: "coil" | "slink";
  opacity?: number;
}> = ({ x, y, scale = 1, f, tilt = 0, flipX, body = "coil", opacity }) => (
  <Frame x={x} y={y} scale={scale} flipX={flipX} opacity={opacity}>
    <WorldPiece name={`serpent/${body}-body`} scaleY={1 + 0.012 * Math.sin(f / 16)} />
    <WorldPiece name="serpent/head" rotate={tilt + wave(f, 120, 1.5)} />
  </Frame>
);

// ------------------------------------------------------------------ the garden world

/** Garden staging (stage px): the two special trees in the middle, the river from (960, 690). */
export const LIFE_TREE: [number, number] = [690, 800];
export const KNOW_TREE: [number, number] = [1250, 800];
export const MID_TREE_S = 0.95;

/** sky, clouds, mountains and far hills (the back layers of every garden shot) */
export const GardenSky: React.FC<{ f: number }> = ({ f }) => (
  <>
    <WorldPiece name="sky/day" />
    <WorldPiece name="sky/cloud-a" x={wave(f, 1300, 30)} y={wave(f, 260, 3)} />
    <WorldPiece name="sky/cloud-b" x={wave(f, 1500, 26, 1)} />
    <WorldPiece name="land/mountains" />
    <WorldPiece name="land/hills-far" />
  </>
);

/**
 * The river parting into four (garden/river-four), revealed from the horizon down: `flow` 0..1 (1 = whole river).
 * A soft clip that grows downward from y 640 to the bottom of the stage.
 */
export const River: React.FC<{ f: number; flow?: number }> = ({ f, flow = 1 }) => {
  if (flow <= 0.001) return null;
  const bottom = 640 + flow * 560;
  return (
    <div
      style={{
        position: "absolute",
        left: -200,
        top: -200,
        width: 2320,
        height: 1500,
        WebkitMaskImage: `linear-gradient(180deg, black 0px, black ${bottom + 200 - 40}px, transparent ${bottom + 200}px)`,
        maskImage: `linear-gradient(180deg, black 0px, black ${bottom + 200 - 40}px, transparent ${bottom + 200}px)`,
      }}
    >
      <div style={{ position: "absolute", left: 200, top: 200 }}>
        <WorldPiece name="garden/river-four" x={wave(f, 500, 3)} />
      </div>
    </div>
  );
};

type Placed = [TreeKind, number, number, number];
/** the far garden trees (behind the middle two) */
export const BACK_TREES: Placed[] = [
  ["fruit-tree-c", 330, 720, 0.55],
  ["fruit-tree-b", 1700, 708, 0.45],
  ["fruit-tree-a", 1840, 740, 0.6],
];
/** the near garden trees (in front of the middle two, at the frame edges) */
export const FRONT_TREES: Placed[] = [
  ["fruit-tree-a", 90, 1030, 0.8],
  ["fruit-tree-b", 1900, 930, 0.8],
];

/** garden flowers and bushes on the ground, [piece, x, y, scale] */
export const GARDEN_PLANTS: [string, number, number, number][] = [
  ["plants/bush-b", 420, 1010, 0.9],
  ["plants/bush-a", 1560, 1020, 1.1],
  ["plants/flower-white", 560, 960, 1],
  ["plants/flower-pink", 610, 990, 1],
  ["plants/flower-yellow", 1420, 960, 1],
  ["plants/flower-white", 1350, 1000, 1],
  ["plants/flower-coral", 230, 930, 0.9],
  ["plants/flower-pink", 1740, 960, 0.9],
];

/**
 * The whole garden at rest (GardenBackdrop of the Ep02 design sheet, with motion). `growAt(key)` lets 2.1 plant it:
 * the frame an element starts to grow (trunk up, then the canopy pops), or undefined = already grown. Keys: back
 * trees "b0".."b2", the middle trees "life" / "know", near trees "f0" / "f1", plants "p0".. . `flow` reveals the river;
 * `knowledgeExtra` is drawn in the tree of knowledge's frame (the serpent); `children` after the middle trees and
 * before the near trees / plants (people, Pip); `front` after everything.
 */
export const Garden: React.FC<{
  f: number;
  flow?: number;
  growAt?: (key: string) => number | undefined;
  knowledgeExtra?: React.ReactNode;
  children?: React.ReactNode;
  front?: React.ReactNode;
  sky?: boolean;
}> = ({ f, flow = 1, growAt, knowledgeExtra, children, front, sky = true }) => {
  const g = (key: string): { trunk: number; canopy: number; pop: number } => {
    const at = growAt?.(key);
    if (at === undefined) return { trunk: 1, canopy: 1, pop: 1 };
    return { trunk: ramp(f, at, at + 16, (t) => 1 - Math.pow(1 - t, 2)), canopy: popScale(f, at + 10), pop: popScale(f, at) };
  };
  return (
    <>
      {sky ? <GardenSky f={f} /> : null}
      <WorldPiece name="garden/ground" />
      <River f={f} flow={flow} />
      {BACK_TREES.map(([k, x, y, s], i) => {
        const t = g(`b${i}`);
        return <Tree key={`b${i}`} kind={k} x={x} y={y} scale={s} f={f} trunk={t.trunk} canopy={t.canopy} phase={i + 3} />;
      })}
      <Tree kind="tree-life" x={LIFE_TREE[0]} y={LIFE_TREE[1]} scale={MID_TREE_S} f={f} {...pick(g("life"))} phase={1} />
      <Tree kind="tree-knowledge" x={KNOW_TREE[0]} y={KNOW_TREE[1]} scale={MID_TREE_S} f={f} {...pick(g("know"))} branch phase={2}>
        {knowledgeExtra}
      </Tree>
      {children}
      {FRONT_TREES.map(([k, x, y, s], i) => {
        const t = g(`f${i}`);
        return <Tree key={`f${i}`} kind={k} x={x} y={y} scale={s} f={f} trunk={t.trunk} canopy={t.canopy} phase={i + 6} />;
      })}
      {GARDEN_PLANTS.map(([n, x, y, s], i) => {
        const k = g(`p${i}`).pop;
        if (k <= 0.01) return null;
        const flower = n.includes("flower");
        return (
          <WorldPiece
            key={`p${i}`}
            name={n}
            x={x}
            y={y + (flower ? 30 * s : 0)}
            scale={s * k}
            rotate={flower ? wave(f, 90 + i * 7, 3, i) : wave(f, 160 + i * 9, 0.8, i)}
          />
        );
      })}
      {front}
    </>
  );
};

const pick = (t: { trunk: number; canopy: number }) => ({ trunk: t.trunk, canopy: t.canopy });

/**
 * Modesty foliage: soft bushes in a row along the bottom of a people shot, in FRONT of every person's collarbone cut
 * (the approved Ep01 key-shot layer). `y` lifts or lowers the whole row; `sway` adds a gentle movement.
 */
export const FrontFoliage: React.FC<{ f: number; dy?: number; spots?: [number, number, number, boolean, "a" | "b"][] }> = ({
  f,
  dy = 0,
  spots,
}) => {
  const list: [number, number, number, boolean, "a" | "b"][] = spots ?? [
    [690, 1108, 1.75, false, "a"],
    [1290, 1112, 1.75, true, "a"],
    [990, 1084, 1.7, true, "b"],
    [300, 1150, 1.45, false, "b"],
    [1660, 1150, 1.45, true, "b"],
    [1000, 1200, 1.5, false, "b"],
  ];
  return (
    <>
      {list.map(([x, y, s, flip, k], i) => (
        <Piece key={i} name={`people-props/bush-${k}`} x={x} y={y + dy} scale={s} flipX={flip} rotate={wave(f, 140 + i * 13, 0.8, i)} />
      ))}
    </>
  );
};

/** Daisies dotted along the top of the foliage (the Ep01 key shot). [x, y (head), scale, colour] */
export const Daisies: React.FC<{ f: number; list: [number, number, number, "white" | "pink"][] }> = ({ f, list }) => (
  <>
    {list.map(([x, y, s, c], i) => (
      <WorldPiece key={i} name={`plants/flower-${c}`} x={x} y={y + 30 * s} scale={s} rotate={wave(f, 90 + i * 9, 3, i)} />
    ))}
  </>
);

/** A screen-fixed soft dusk tint (5.1 "deep sleep"): lavender multiply + a little blue; e = 0..1. */
export const Dusk: React.FC<{ e: number }> = ({ e }) =>
  e > 0.001 ? (
    <AbsoluteFill style={{ background: "#5A4C8E", mixBlendMode: "multiply", opacity: 0.45 * e, pointerEvents: "none" }} />
  ) : null;

/**
 * A screen-fixed soft focus on one spot (3.2 the one tree): the rest of the frame dims gently toward the edges.
 * Not light: a darkening around the spot, so nothing glows on the tree. (cx, cy) in screen px, k = 0..1.
 */
export const FocusDim: React.FC<{ cx: number; cy: number; rx: number; ry: number; k: number }> = ({ cx, cy, rx, ry, k }) =>
  k > 0.001 ? (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        background: `radial-gradient(ellipse ${rx}px ${ry}px at ${cx}px ${cy}px, rgba(40,30,60,0) 0%, rgba(40,30,60,0) 30%, rgba(40,30,60,0.4) 100%)`,
        opacity: k,
      }}
    />
  ) : null;

/** A person's collarbone cut line, stage px below the base of the neck at scale 1 (Adam and Eve share it). */
export const CUT_PX = collarboneY("adam") * UNIT;

/** SVG path of a soft paper strip W wide: a gently scalloped top edge whose VALLEYS lie on y = a (bumps rise to
 *  y = 0..a above them), rounded ends of radius r, solid down to y = a + depth. */
const scallopPath = (W: number, a: number, depth: number, bw: number, r: number, seed: number) => {
  const n = Math.max(2, Math.round((W - 2 * r) / bw));
  const step = (W - 2 * r) / n;
  let d = `M0 ${a + depth} L0 ${a + r} Q0 ${a} ${r} ${a}`;
  for (let i = 0; i < n; i++) {
    const x0 = r + i * step;
    const h = a * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.7 + seed)));
    d += ` Q${x0 + step / 2} ${a - 2 * h} ${x0 + step} ${a}`;
  }
  return `${d} Q${W} ${a} ${W} ${a + r} L${W} ${a + depth} Z`;
};

/**
 * Modesty backing band: a soft, continuous paper strip (foliage green by default, or earth) drawn in FRONT of a
 * person and BEHIND the jagged leaf-tip row. Its top edge (the scallop valleys) sits at `top` (stage px), so with
 * `top` just above the cut line nothing between the leaf tips can ever show the cut, while the neck and the
 * rounded tops of the shoulders stay clear above it. `half` = half width, `depth` = how far down it reaches, `round`
 * = radius of the rounded ends (stage px at s = 1). Keep the people's shoulders (about +-175 px x s) well inside the
 * flat part: the ends drop below `top`.
 */
export const CoverBand: React.FC<{
  x: number;
  top: number;
  half: number;
  depth: number;
  s?: number;
  fill?: string;
  fill2?: string;
  hi?: string;
  bump?: number;
  amp?: number;
  seed?: number;
  round?: number;
}> = ({ x, top, half, depth, s = 1, fill = "#5A9748", fill2 = "#447F36", hi = "#6AA552", bump = 58, amp = 9, seed = 0, round = 80 }) => {
  const a = amp * s;
  const W = 2 * half;
  const r = Math.min(round * s, half * 0.45);
  const id = `cb${Math.round(x)}_${Math.round(top)}_${seed}`;
  const inset = 46 * s;
  return (
    <svg
      style={{
        position: "absolute",
        left: x - half,
        top: top - a,
        overflow: "visible",
        filter: `drop-shadow(0px ${4 * s}px ${5 * s}px rgba(30,45,20,0.28))`,
      }}
      width={W}
      height={a + depth}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={fill} />
          <stop offset={Math.min(1, (160 * s) / (a + depth))} stopColor={fill2} />
          <stop offset="1" stopColor={fill2} />
        </linearGradient>
      </defs>
      <path d={scallopPath(W, a, depth, bump * s, r, seed)} fill={`url(#${id})`} />
      {/* a second, lighter scallop row a little lower: layered paper leaves, not a flat stripe */}
      <path
        transform={`translate(${inset} ${22 * s})`}
        d={scallopPath(W - 2 * inset, a, depth, bump * 0.8 * s, r * 0.8, seed + 2)}
        fill={hi}
        opacity={0.55}
      />
    </svg>
  );
};

/**
 * Modesty foliage for ONE person at (x, y) (base of the neck) and scale s, drawn in FRONT of the person:
 * - a CoverBand whose top sits 9 px (x s) above the collarbone cut, so the cut can never show between leaves;
 * - the Ep01 key-shot bushes (bush-a near the centre, bush-b to each side) set LOW, their leaf tips rising round the
 *   shoulders, so the neck and both rounded shoulder tops read clearly (shoulders fix, see task-4-report.md).
 * `lift` (stage px at s = 1) moves the whole row, band included: + raises it, - lowers it. lift 0 is the tuned
 * shoulders-up framing. `band={false}` drops the backing band (old look; only where something else covers the cut).
 * Checked with the probe.
 */
export const Hedge: React.FC<{
  x: number;
  y: number;
  s?: number;
  f: number;
  phase?: number;
  flip?: boolean;
  lift?: number;
  band?: boolean;
}> = ({ x, y: y0, lift = 0, s = 1, f, phase = 0, flip = false, band = true }) => {
  const m = flip ? -1 : 1;
  const y = y0 - lift * s;
  const c = y + CUT_PX * s; // the cut line (moves with lift)
  const sw = (i: number) => wave(f, 140 + i * 13, 0.8, i + phase);
  return (
    <>
      {band ? <CoverBand x={x} top={c - 9 * s} half={300 * s} depth={700 * s} s={s} seed={phase} /> : null}
      <Piece name="people-props/bush-b" x={x - m * 270 * s} y={c + 251 * s} scale={1.35 * s} flipX={flip} rotate={sw(0)} />
      <Piece name="people-props/bush-b" x={x + m * 250 * s} y={c + 268 * s} scale={1.5 * s} flipX={!flip} rotate={sw(1)} />
      <Piece name="people-props/bush-a" x={x - m * 30 * s} y={c + 312 * s} scale={1.3 * s} flipX={flip} rotate={sw(2)} />
    </>
  );
};
