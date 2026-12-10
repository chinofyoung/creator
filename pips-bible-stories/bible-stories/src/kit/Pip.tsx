import React from "react";
import { Piece } from "./Piece";
import { pieceAt, UNIT } from "./pieces";
import { Expr, PIP_EXPR } from "./pipExpressions";
import { Frame } from "./transform";

// Pip the sparrow as a cut-paper puppet. Pieces are "pip/<view>-<part>" (D/pieces/pip.py);
// rig geometry mirrors VIEWS / pip() in D/generators/pip-gen.py, in sheet units
// (origin = ground point between the feet, Pip ~175 units tall). 1 unit = UNIT px at scale 1.

export type PipView = "front" | "3q" | "side" | "back";

export type PipProps = {
  /** ground point between the feet, px in the parent */
  x: number;
  y: number;
  /** 1 = ~260 px tall; pieces stay crisp to ~2 (~525 px) */
  scale?: number;
  view: PipView;
  expr: Expr;
  /** beak opening 0..1 while speaking; overrides the expression's resting beak */
  mouth?: number;
  /** wing lift in degrees, 0 = hanging down, + = tip swings out / up (pip-gen `wings`) */
  wingL?: number;
  /** wing lift; in the side view this is the far wing, only drawn when given */
  wingR?: number;
  /** head rotation about the neck (deg, + = clockwise); default = the expression's tilt */
  headTilt?: number;
  /** scarf end angle about the knot (deg); default per view */
  scarfAngle?: number;
  blink?: boolean;
  flipX?: boolean;
  /** tail angle (deg) about the rump; default per view */
  tailAngle?: number;
  /** pip-gen feet modes: "stand" (default), "perch" (toes hooked over a twig; ground point = twig top), "tuck" (in flight) */
  feet?: PipFeet;
};

export type PipFeet = "stand" | "perch" | "tuck";

export const PIP_NECK: [number, number] = [0, -84];

type WingSlot = { side: "L" | "R"; over: boolean };
type ViewRig = {
  fx: number;
  eyes: [number, number][]; // [x, k] near eye first
  ey: number;
  blush: number[];
  beak: "front" | "q34" | "side" | null;
  wings: WingSlot[];
  tail: "behind" | "over" | null;
  tailAngle: number;
  wing: { L: number; R: number };
  scarf: number;
};

export const PIP_VIEWS: Record<PipView, ViewRig> = {
  front: {
    fx: 0,
    eyes: [
      [-15, 1],
      [15, 1],
    ],
    ey: -111,
    blush: [-24, 24],
    beak: "front",
    wings: [
      { side: "L", over: true },
      { side: "R", over: true },
    ],
    tail: null,
    tailAngle: 0,
    wing: { L: 12, R: 12 },
    scarf: 8,
  },
  "3q": {
    fx: 13,
    eyes: [
      [1, 1],
      [28, 0.82],
    ],
    ey: -111,
    blush: [-8, 34],
    beak: "q34",
    wings: [
      { side: "R", over: false },
      { side: "L", over: true },
    ],
    tail: "behind",
    tailAngle: 64,
    wing: { L: 10, R: 14 },
    scarf: 10,
  },
  side: {
    fx: 26,
    eyes: [[34, 0.92]],
    ey: -111,
    blush: [34],
    beak: "side",
    wings: [{ side: "L", over: true }],
    tail: "behind",
    tailAngle: 112,
    wing: { L: 58, R: 0 },
    scarf: 28,
  },
  back: {
    fx: 0,
    eyes: [],
    ey: -111,
    blush: [],
    beak: null,
    wings: [
      { side: "L", over: true },
      { side: "R", over: true },
    ],
    tail: "over",
    tailAngle: 0,
    wing: { L: 10, R: 10 },
    scarf: -6,
  },
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const SIN14 = Math.sin((14 * Math.PI) / 180);
const COS14 = Math.cos((14 * Math.PI) / 180);

export const Pip: React.FC<PipProps> = ({
  x,
  y,
  scale = 1,
  view,
  expr,
  mouth,
  wingL,
  wingR,
  headTilt,
  scarfAngle,
  blink = false,
  flipX = false,
  tailAngle,
  feet = "stand",
}) => {
  const rig = PIP_VIEWS[view];
  const ex = PIP_EXPR[expr];
  const name = (part: string) => `pip/${view}-${part}`;

  /** a piece at its default anchor, relative to a frame origin (sheet units) */
  const at = (
    part: string,
    o: [number, number] = [0, 0],
    props: Partial<React.ComponentProps<typeof Piece>> = {},
    dx = 0,
    dy = 0,
  ) => {
    const n = name(part);
    const [ax, ay] = pieceAt(n);
    return <Piece key={`${n}-${dx}-${dy}`} name={n} x={(ax - o[0] + dx) * UNIT} y={(ay - o[1] + dy) * UNIT} {...props} />;
  };
  /** a piece whose pivot goes to an explicit point (sheet units, relative to frame origin o) */
  const put = (
    part: string,
    px: number,
    py: number,
    o: [number, number],
    props: Partial<React.ComponentProps<typeof Piece>> = {},
    key?: string,
  ) => {
    const n = name(part);
    return <Piece key={key ?? `${n}-${px}-${py}`} name={n} x={(px - o[0]) * UNIT} y={(py - o[1]) * UNIT} {...props} />;
  };

  const wingAngle = (side: "L" | "R") => {
    const v = side === "L" ? wingL : wingR;
    return v ?? rig.wing[side];
  };
  const wing = (slot: WingSlot) => {
    const ang = wingAngle(slot.side);
    const rot = slot.side === "L" ? ang : -ang;
    const far = !slot.over && Math.abs(ang) < 60;
    return at(far ? `wing-${slot.side}-far` : `wing-${slot.side}`, [0, 0], { rotate: rot });
  };
  const tail = () => at("tail", [0, 0], { rotate: tailAngle ?? rig.tailAngle });

  // ------------------------------------------------------------------ head (rotates about the neck)
  const N = PIP_NECK;
  const tilt = headTilt ?? ex.tilt;
  const o = clamp01(mouth ?? ex.beakBase);
  const head: React.ReactNode[] = [at("head", N)];
  if (view === "back") {
    head.push(at("cap", N), at("tuft", N));
  } else {
    head.push(at("face", N), at("cheek", N), at("cap", N), at("tuft", N));
    rig.blush.forEach((bx) => head.push(put("blush", bx, -93, N, { opacity: ex.blush })));
    // eyes
    const kNear = rig.eyes[0][1];
    rig.eyes.forEach(([exx, k], i) => {
      const kr = k / kNear;
      const key = `eye${i}`;
      if (blink) {
        head.push(put("eye-closed", exx, rig.ey, N, { scaleX: kr }, `${key}-c`));
        return;
      }
      const [lx, ly] = ex.look;
      const esc = ex.eyeScale;
      switch (ex.eyes) {
        case "open":
          head.push(put("eye-open", exx + lx, rig.ey + ly, N, { scale: esc, scaleX: kr }, key));
          break;
        case "half":
          head.push(put("eye-open", exx + lx, rig.ey + ly, N, { scale: esc, scaleX: kr }, key));
          head.push(put("eye-half", exx, rig.ey, N, { scale: esc, scaleX: kr }, `${key}-lid`));
          break;
        case "wide":
          head.push(put("eye-wide", exx, rig.ey, N, { scale: esc, scaleX: kr }, key));
          break;
        case "happy":
          head.push(put("eye-happy", exx, rig.ey, N, { scaleX: kr }, key));
          break;
        case "squeeze": {
          let kk = exx < rig.fx ? 1 : -1;
          if (view !== "front" && i === 1) kk = -1;
          head.push(put("eye-squeeze", exx, rig.ey, N, { flipX: kk < 0 }, key));
          break;
        }
      }
    });
    // brows: bys = ey - 16; left brow tilt is mirrored
    const bys = rig.ey - 16;
    const bl = ex.brows;
    const br = ex.browR ?? ex.brows;
    const brows: [number, number, number, number][] =
      rig.eyes.length === 2
        ? [
            [rig.eyes[0][0], rig.eyes[0][1], bl.dy, -bl.tilt],
            [rig.eyes[1][0], rig.eyes[1][1], br.dy, br.tilt],
          ]
        : [[rig.eyes[0][0], rig.eyes[0][1], br.dy, br.tilt]];
    brows.forEach(([bx, k, dy, rot], i) =>
      head.push(put("brow", bx, bys + dy, N, { rotate: rot, scaleX: k / kNear }, `brow${i}`)),
    );
    // beak: mouth interior, lower (hinge), upper, gape line
    if (rig.beak === "side") {
      if (o > 0.02) head.push(at("mouth", N, { scaleX: (20 + 2 * o) / 22, scaleY: (2 + 10 * o) / 12 }));
      head.push(at("beak-lower", N, { rotate: o * 24 }));
      head.push(at("beak-upper", N));
    } else {
      // front-mode beak; in 3/4 the whole beak sits in a frame rotated -14 deg
      const dir: [number, number] = rig.beak === "q34" ? [SIN14, COS14] : [0, 1];
      if (o > 0.02) {
        const d = 4 * o - 4;
        head.push(
          at("mouth", N, { scaleX: (8 + 1.5 * o) / 9.5, scaleY: (1.5 + 6 * o) / 7.5 }, dir[0] * d, dir[1] * d),
        );
      }
      head.push(at("beak-lower", N, {}, dir[0] * 10 * o, dir[1] * 10 * o));
      head.push(at("beak-upper", N));
    }
    if (ex.gape === "smile" || ex.gape === "frown") head.push(at(`gape-${ex.gape}`, N));
  }

  // ------------------------------------------------------------------ body, back to front (pip-gen pip())
  const parts: React.ReactNode[] = [];
  if (rig.tail === "behind") parts.push(tail());
  rig.wings.filter((w) => !w.over).forEach((w) => parts.push(wing(w)));
  if (view === "side" && wingR !== undefined) parts.push(at("wing-R", [0, 0], { rotate: -wingR }));
  parts.push(at(feet === "stand" ? "feet" : `feet-${feet}`), at("body"));
  if (view !== "back") parts.push(at("belly"));
  if (rig.tail === "over") parts.push(tail());
  parts.push(
    <Frame key="head" x={N[0] * UNIT} y={N[1] * UNIT} rotate={tilt}>
      {head}
    </Frame>,
  );
  parts.push(at("scarf"), at("scarf-end", [0, 0], { rotate: scarfAngle ?? rig.scarf }));
  if (view !== "back") parts.push(at("scarf-knot"));
  rig.wings.filter((w) => w.over).forEach((w) => parts.push(wing(w)));

  return (
    <Frame x={x} y={y} scale={scale} flipX={flipX}>
      {parts}
    </Frame>
  );
};
