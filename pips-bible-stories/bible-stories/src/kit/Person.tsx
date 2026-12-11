import React from "react";
import { Piece } from "./Piece";
import { hasPiece, pieceAt, UNIT } from "./pieces";
import { Frame } from "./transform";

// Full clothed figures for sp01 "The Very First Christmas" (Mary, Joseph, three shepherds) and Ep03 "Noah Builds a Boat"
// (Noah's family of eight), cut-paper puppets.
// Pieces are "cast/..." (D/pieces/figures.py + episodes/sp01.py LOOKS), Noah-sheet construction.
// A NEW component: ShouldersUpPerson (Adam / Eve) is untouched.
//
// Person frame: origin = the ground point between the feet, +y down, piece units (1 unit = UNIT px at scale 1).
// An adult stands ~290 units (~435 px at scale 1); the boy uses the same rig at scale ~0.78.
// Rig numbers mirror RIG in D/pieces/figures.py.

export type CastWho =
  | "mary"
  | "joseph"
  | "shepherd-elder"
  | "shepherd-young"
  | "shepherd-boy"
  // Ep03 "Noah Builds a Boat": Noah's family, pieces "family/..." (D/pieces/episodes/ep03.py LOOKS)
  | "noah"
  | "noah-wife"
  | "shem"
  | "ham"
  | "japheth"
  | "shem-wife"
  | "ham-wife"
  | "japheth-wife";

/** piece group per person: sp01's cast are "cast/...", Ep03's family are "family/..." (exported as their own group so
 *  sp01's PNGs are never re-rendered). */
const FAMILY: ReadonlySet<CastWho> = new Set<CastWho>(["noah", "noah-wife", "shem", "ham", "japheth", "shem-wife", "ham-wife", "japheth-wife"]);
export const castGroup = (who: CastWho): string => (FAMILY.has(who) ? "family" : "cast");

/** a prop held in the first "grip" hand, drawn between hand-grip-back and hand-grip (e.g. "family/hammer"; pivot = grip
 *  point, drawn upright). tilt = its world angle in deg (0 = upright, + = clockwise), whatever the arm angles. */
export type CastHeld = { name: string; tilt?: number };
export type CastView = "front" | "3q";
export type CastExpr = "calm" | "happy" | "awe" | "startled" | "tender" | "talk" | "peaceful" | "sleepy";
export type CastHand = "open" | "rest" | "grip" | "point" | "wave";
/** shoulder: deg, 0 = hanging down, + swings toward viewer-left; elbow: deg relative to the upper arm;
 *  wrist: deg relative to the forearm (default 0). */
export type CastArm = { shoulder: number; elbow: number; hand: CastHand; wrist?: number };

export type PersonProps = {
  who: CastWho;
  /** ground point between the feet (kneeling: the knees' ground line), px in the parent */
  x: number;
  y: number;
  scale?: number;
  view: CastView;
  expr: CastExpr;
  pose?: "stand" | "kneel";
  /** viewer-left arm (the near arm in 3q); omitted = relaxed default */
  armL?: CastArm;
  /** viewer-right arm (the far arm in 3q, drawn behind the body and shaded); omitted = relaxed default */
  armR?: CastArm;
  /** head rotation about the neck, deg; default = the expression's tilt */
  headTilt?: number;
  flipX?: boolean;
  blink?: boolean;
  /** a crook held in a "grip" hand (the first arm with hand "grip"); it stays upright whatever the arm angles */
  crook?: "crook" | "crook-small";
  /** Ep03: another held prop (a hammer) in the first "grip" hand; ignored when crook is given */
  held?: CastHeld;
  opacity?: number;
};

export const CAST_HEAD_PIVOT: [number, number] = [0, -186];
export const CAST_LU = 36;
export const CAST_LF = 36;
export const CAST_GRIP_Y = 17.5;
export const CAST_KNEEL_DY = 68;
export const CAST_SHOULDERS: Record<CastView, { L: [number, number]; R: [number, number] }> = {
  front: { L: [-38, -158], R: [38, -158] },
  "3q": { L: [-31, -158], R: [44, -160] },
};

type ExprRig = {
  eyes: "bead" | "wide" | "happy" | "closed" | "half";
  browDy: number;
  /** inner-end lift, deg (+ = inner end up) */
  browIn: number;
  mouth: "soft" | "smile" | "o" | "talk";
  blush: number;
  tilt: number;
};

export const CAST_EXPR: Record<CastExpr, ExprRig> = {
  calm: { eyes: "bead", browDy: 0, browIn: 4, mouth: "soft", blush: 0.5, tilt: 0 },
  happy: { eyes: "happy", browDy: -3, browIn: -2, mouth: "smile", blush: 0.7, tilt: -3 },
  /** wonder at the baby / the angels: wide eyes, brows up, small "o" */
  awe: { eyes: "wide", browDy: -7, browIn: 4, mouth: "o", blush: 0.6, tilt: 0 },
  /** the first moment the light comes (5.1): brows high, eyes wide; ease to "calm" on "Do not be afraid" */
  startled: { eyes: "wide", browDy: -10, browIn: 8, mouth: "o", blush: 0.4, tilt: -3 },
  /** Mary with the baby: soft half-lidded eyes, small smile, head bowed toward the manger */
  tender: { eyes: "half", browDy: 0, browIn: 6, mouth: "soft", blush: 0.7, tilt: 6 },
  talk: { eyes: "bead", browDy: -2, browIn: 2, mouth: "talk", blush: 0.55, tilt: 0 },
  peaceful: { eyes: "closed", browDy: 1, browIn: 2, mouth: "smile", blush: 0.6, tilt: 4 },
  sleepy: { eyes: "closed", browDy: 2, browIn: 0, mouth: "soft", blush: 0.5, tilt: 6 },
};

const REST_L: CastArm = { shoulder: 7, elbow: -9, hand: "rest" };
const REST_R: CastArm = { shoulder: -7, elbow: 9, hand: "rest" };
// kneeling: hands folded in the lap (the hanging default would reach into the ground)
const LAP_L: CastArm = { shoulder: -12, elbow: -70, hand: "rest" };
const LAP_R: CastArm = { shoulder: 12, elbow: 70, hand: "rest" };

export const Person: React.FC<PersonProps> = ({
  who,
  x,
  y,
  scale = 1,
  view,
  expr,
  pose = "stand",
  armL,
  armR,
  headTilt,
  flipX = false,
  blink = false,
  crook,
  held,
  opacity,
}) => {
  const E = CAST_EXPR[expr];
  const tilt = headTilt ?? E.tilt;
  const grp = castGroup(who);
  const pre = `${grp}/${who}-${view}`;
  const H = CAST_HEAD_PIVOT;
  const dy = pose === "kneel" ? CAST_KNEEL_DY : 0;
  const aL = armL ?? (pose === "kneel" ? LAP_L : REST_L);
  const aR = armR ?? (pose === "kneel" ? LAP_R : REST_R);
  const prop = crook ? null : held;
  const gripSide: "L" | "R" | null = crook || prop ? (aL.hand === "grip" ? "L" : aR.hand === "grip" ? "R" : null) : null;

  const head = (part: string, extra: Partial<React.ComponentProps<typeof Piece>> = {}, ddy = 0) => {
    const n = `${pre}-${part}`;
    if (!hasPiece(n)) return null;
    const [ax, ay] = pieceAt(n);
    return <Piece key={n} name={n} x={(ax - H[0]) * UNIT} y={(ay - H[1] + ddy) * UNIT} {...extra} />;
  };

  const arm = (side: "L" | "R", a: CastArm) => {
    const [sx, sy] = CAST_SHOULDERS[view][side];
    const wrist = a.wrist ?? 0;
    const total = a.shoulder + a.elbow + wrist;
    const back = `${grp}/${who}-hand-${a.hand}-back-${side}`;
    return (
      <Frame key={`arm-${side}`} x={sx * UNIT} y={(sy + dy) * UNIT} rotate={a.shoulder}>
        <Piece name={`${grp}/${who}-upper`} x={0} y={0} />
        <Frame x={0} y={CAST_LU * UNIT} rotate={a.elbow}>
          <Frame x={0} y={CAST_LF * UNIT} rotate={wrist}>
            {hasPiece(back) ? <Piece name={back} x={0} y={0} /> : null}
            {crook && gripSide === side ? (
              <Frame x={0} y={CAST_GRIP_Y * UNIT} rotate={-total}>
                <Piece name={`cast/${crook}`} x={0} y={0} />
              </Frame>
            ) : null}
            {prop && gripSide === side ? (
              <Frame x={0} y={CAST_GRIP_Y * UNIT} rotate={(prop.tilt ?? 0) - total}>
                <Piece name={prop.name} x={0} y={0} />
              </Frame>
            ) : null}
            <Piece name={`${grp}/${who}-hand-${a.hand}-${side}`} x={0} y={0} />
          </Frame>
          <Piece name={`${grp}/${who}-forearm`} x={0} y={0} />
        </Frame>
      </Frame>
    );
  };

  const eyes = blink ? "closed" : E.eyes;
  const headFrame = (children: React.ReactNode) => (
    <Frame x={H[0] * UNIT} y={(H[1] + dy) * UNIT} rotate={tilt}>
      {children}
    </Frame>
  );

  return (
    <Frame x={x} y={y} scale={scale} flipX={flipX} opacity={opacity}>
      {headFrame(head("back"))}
      {view === "3q" ? (
        <div style={{ position: "absolute", left: 0, top: 0, filter: "brightness(0.85)" }}>{arm("R", aR)}</div>
      ) : null}
      {pose === "stand" ? <Piece name={`${pre}-feet`} x={0} y={0} /> : null}
      <Piece name={`${grp}/${who}-neck`} x={0} y={(-178 + dy) * UNIT} />
      <Piece name={`${pre}-body${pose === "kneel" ? "-kneel" : ""}`} x={0} y={0} />
      {arm("L", aL)}
      {view === "front" ? arm("R", aR) : null}
      {headFrame(
        <>
          {head("head")}
          {head("blush", { opacity: E.blush })}
          {head(`eyes-${eyes}`)}
          {head("brow-L", { rotate: -E.browIn }, E.browDy)}
          {head("brow-R", { rotate: E.browIn }, E.browDy)}
          {head("beard")}
          {head("nose")}
          {head(`mouth-${E.mouth}`)}
          {head("hair")}
          {head("covering")}
        </>,
      )}
    </Frame>
  );
};
