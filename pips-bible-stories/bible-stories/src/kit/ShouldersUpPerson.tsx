import React from "react";
import { Piece } from "./Piece";
import { getPiece, isHidden, pieceAt, UNIT } from "./pieces";
import { Frame } from "./transform";

// Adam and Eve as cut-paper puppets, SHOULDERS UP ONLY (spec "Adam and Eve framing", option a).
// Pieces are "people/..." (D/pieces/people.py). There is no torso piece at all.
//
// MODESTY GUARANTEE: everything this component draws sits inside one clipping box (see
// <CollarboneClip> below) that lives in the person's own coordinate space, with its bottom edge
// on the collarbone line (people/<who>-shoulders "collarboneY" in pieces.json). Head tilt, arm
// poses, flipX and scale all happen inside or around that box, and the camera is outside it,
// so nothing below the collarbone can render in any frame, whatever the transforms.
// Foliage in front of the person only disguises the straight cut edge.
//
// Person frame: origin = base of the neck, +y down, piece units (1 unit = UNIT px at scale 1).
// Rig numbers mirror RIG in D/pieces/people.py (Noah-sheet construction, K = 2).

export type PersonWho = "adam" | "eve";
export type PersonView = "front" | "3q";
export type PersonExpr = "wonder" | "smile" | "calm" | "sleep" | "waking" | "worried" | "ashamed" | "sad";
export type ArmPose = { shoulder: number; elbow: number; hand: "open" | "reach" };

export type ShouldersUpPersonProps = {
  who: PersonWho;
  /** base of the neck, px in the parent */
  x: number;
  y: number;
  /** 1 = head ~240 px tall; pieces stay crisp to ~1.3 at camera zoom 1.6 */
  scale?: number;
  view: PersonView;
  expr: PersonExpr;
  /** head rotation about the neck, deg (+ = clockwise); default = the expression's tilt */
  headTilt?: number;
  /** viewer-left arm. shoulder: deg, 0 = hanging down, + swings toward viewer-left (Noah sheet);
   *  elbow: deg relative to the upper arm. Only the parts above the collarbone ever show, so
   *  use it for raised gestures near the face. null / omitted = no arm. */
  armL?: ArmPose | null;
  /** viewer-right arm, same convention */
  armR?: ArmPose | null;
  flipX?: boolean;
  blink?: boolean;
  /** Ep02, Gen 3:21: the clothes God made (people/<who>-tunic over the shoulder band, clipped at the collarbone
   *  like everything else; shows only as a neckline and shoulders). Only from 10.2 on. */
  clothes?: boolean;
  /** Ep02, Gen 3:7: the sewn fig-leaf coverings (people/fig-leaves), drawn in FRONT of the collarbone clip so they
   *  cover the cut line; they hang below it over the scene. Only in beats 7-9. */
  figLeaves?: boolean;
  /** TEST ONLY: draws a magenta block from 30 px above the collarbone to 600 px below it, inside the
   *  clip. Rendered, only a 30 px band may show; its lower edge is the cut line. */
  clipProbe?: boolean;
};

export const PERSON_HEAD_PIVOT: [number, number] = [0, -44];
export const PERSON_LU = 72;
export const PERSON_LF = 72;
export const PERSON_SHOULDERS: Record<PersonView, { L: [number, number]; R: [number, number] }> = {
  front: { L: [-88, 16], R: [88, 16] },
  "3q": { L: [-80, 16], R: [92, 14] },
};

type ExprRig = {
  eyes: "bead" | "wide" | "happy" | "closed" | "half";
  /** pupil offset, piece units */
  look: [number, number];
  /** brow lift (piece units, - = up) and inner-end lift (deg, + = inner end up) */
  browDy: number;
  browIn: number;
  mouth: "smile" | "o" | "soft" | "worry" | "sad";
  blush: number;
  tilt: number;
};

// Noah-sheet EXPR values (amazed -> wonder, happy -> smile, neutral -> calm), doubled to piece units
export const PERSON_EXPR: Record<PersonExpr, ExprRig> = {
  wonder: { eyes: "wide", look: [0, -1.2], browDy: -14, browIn: 4, mouth: "o", blush: 0.55, tilt: 0 },
  smile: { eyes: "happy", look: [0, 0], browDy: -6, browIn: -2, mouth: "smile", blush: 0.7, tilt: -4 },
  calm: { eyes: "bead", look: [0, 0], browDy: 0, browIn: 6, mouth: "soft", blush: 0.5, tilt: 0 },
  // Ep02 additions (Noah-sheet construction; gentle, never distressed)
  /** 5.1 deep sleep: eyes closed, soft mouth, head resting a little to one side */
  sleep: { eyes: "closed", look: [0, 0], browDy: 2, browIn: 0, mouth: "soft", blush: 0.55, tilt: 7 },
  /** 1.3 coming alive: drowsy half-open eyes (sleep -> waking -> wonder as he wakes) */
  waking: { eyes: "half", look: [0, 1.2], browDy: 1, browIn: 4, mouth: "soft", blush: 0.5, tilt: 3 },
  /** 6.x, 8.1 worried: brows up in the middle, a small wobbly mouth */
  worried: { eyes: "bead", look: [0, 1], browDy: -6, browIn: 14, mouth: "worry", blush: 0.4, tilt: 3 },
  /** 7.4, 8.2-8.6 ashamed: looking down and aside, head bowed a little */
  ashamed: { eyes: "bead", look: [-1.5, 3], browDy: -2, browIn: 12, mouth: "worry", blush: 0.65, tilt: 8 },
  /** 9.x sad: eyes down, a soft downturned mouth */
  sad: { eyes: "bead", look: [0, 2.5], browDy: -3, browIn: 12, mouth: "sad", blush: 0.45, tilt: 5 },
};

/** The collarbone line (piece units below the base of the neck) from pieces.json. Throws if missing. */
export function collarboneY(who: PersonWho): number {
  const p = getPiece(`people/${who}-shoulders`);
  const cy = isHidden(p) ? undefined : p.collarboneY;
  if (typeof cy !== "number" || !(cy > 0)) {
    throw new Error(`people/${who}-shoulders has no collarboneY in pieces.json`);
  }
  return cy;
}

const BIG = 4000; // px; the clip box reaches this far up / left / right of the neck

/**
 * The safety clip. A box in the person's own frame whose bottom edge is the collarbone line.
 * overflow:hidden clips every descendant, including rotated / scaled ones (all descendants are
 * absolutely positioned inside it, so it is their containing block); clip-path repeats the same
 * box as a second, independent guard.
 */
const CollarboneClip: React.FC<{ who: PersonWho; children: React.ReactNode }> = ({ who, children }) => {
  const cut = collarboneY(who) * UNIT;
  return (
    <div
      data-clip="collarbone"
      style={{
        position: "absolute",
        left: -BIG,
        top: -BIG,
        width: 2 * BIG,
        height: BIG + cut,
        overflow: "hidden",
        clipPath: "inset(0px 0px 0px 0px)",
      }}
    >
      <div style={{ position: "absolute", left: BIG, top: BIG, width: 0, height: 0 }}>{children}</div>
    </div>
  );
};

export const ShouldersUpPerson: React.FC<ShouldersUpPersonProps> = ({
  who,
  x,
  y,
  scale = 1,
  view,
  expr,
  headTilt,
  armL = null,
  armR = null,
  flipX = false,
  blink = false,
  clothes = false,
  figLeaves = false,
  clipProbe = false,
}) => {
  const E = PERSON_EXPR[expr];
  const tilt = headTilt ?? E.tilt;
  const pre = `people/${who}-${view}`;
  const H = PERSON_HEAD_PIVOT;

  // a head part, placed at its default-pose anchor relative to the neck pivot
  const head = (part: string, extra: Partial<React.ComponentProps<typeof Piece>> = {}, dx = 0, dy = 0) => {
    const n = `${pre}-${part}`;
    const [ax, ay] = pieceAt(n);
    return <Piece key={n} name={n} x={(ax - H[0] + dx) * UNIT} y={(ay - H[1] + dy) * UNIT} {...extra} />;
  };

  const eyeKind = blink ? "closed" : E.eyes;
  const look = blink || E.eyes === "happy" || E.eyes === "closed" ? [0, 0] : E.look;

  const arm = (side: "L" | "R", a: ArmPose | null) => {
    if (!a) return null;
    const [sx, sy] = PERSON_SHOULDERS[view][side];
    return (
      <Frame key={`arm-${side}`} x={sx * UNIT} y={sy * UNIT} rotate={a.shoulder}>
        <Piece name={`people/${who}-upper-${side}`} x={0} y={0} />
        <Frame x={0} y={PERSON_LU * UNIT} rotate={a.elbow}>
          <Piece name={`people/${who}-hand-${a.hand}-${side}`} x={0} y={PERSON_LF * UNIT} />
          <Piece name={`people/${who}-forearm-${side}`} x={0} y={0} />
        </Frame>
      </Frame>
    );
  };

  return (
    <Frame x={x} y={y} scale={scale} flipX={flipX}>
      <CollarboneClip who={who}>
        {/* hair behind the head (Eve's falls behind the neck and shoulders) */}
        <Frame x={H[0] * UNIT} y={H[1] * UNIT} rotate={tilt}>
          {head("hair-back")}
        </Frame>
        <Piece name={`people/${who}-neck`} x={0} y={0} />
        <Piece name={`people/${who}-shoulders`} x={0} y={0} />
        {clothes ? <Piece name={`people/${who}-tunic`} x={0} y={0} /> : null}
        <Frame x={H[0] * UNIT} y={H[1] * UNIT} rotate={tilt}>
          {head("head")}
          {head("blush", { opacity: E.blush })}
          {who === "adam" ? head("beard") : null}
          {head("nose")}
          {head(`eye-${eyeKind}-L`, {}, look[0], look[1])}
          {head(`eye-${eyeKind}-R`, {}, look[0], look[1])}
          {head("brow-L", { rotate: -E.browIn }, 0, E.browDy)}
          {head("brow-R", { rotate: E.browIn }, 0, E.browDy)}
          {head(`mouth-${E.mouth}`)}
          {head("hair")}
          {who === "eve" ? head("locks") : null}
          {who === "eve" ? head("flower") : null}
        </Frame>
        {arm("L", armL)}
        {arm("R", armR)}
        {clipProbe ? (
          <div
            data-probe="below-collarbone"
            style={{
              position: "absolute",
              left: -300,
              top: collarboneY(who) * UNIT - 30,
              width: 600,
              height: 630,
              background: "#FF00FF",
            }}
          />
        ) : null}
      </CollarboneClip>
      {/* in front of the clip: covers the straight cut edge (never reveals anything, nothing exists below it) */}
      {figLeaves ? <Piece name="people/fig-leaves" x={0} y={0} /> : null}
    </Frame>
  );
};
