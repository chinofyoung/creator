import React from "react";
import type { CastArm, CastExpr } from "../../kit/Person";
import { Folk, Lamb } from "./common";

// The shepherds' field staging shared by beats 4, 5 and 6 (Task 4). Left to right: Pip's rock (rock-b, 170), the
// boy's lamb (300), the boy (430), the elder with his crook (610, in front of rock-a), the campfire (820), the young
// shepherd (1010); sheep and the fold wall on the right, under where the angel stands (x ~1460). The glory light's hub
// is above the shepherds (x 760), so the angel is apart from it and Pip (left) is beside, never in, the light.

export const PIP_ROCK: [number, number] = [170, 948];
export const ANGEL: [number, number] = [1480, 715];
export const ANGEL_S = 0.64;
export const HUB_X = 760;

export type ShepherdPose = {
  expr: CastExpr;
  /** elder's free (far) arm */
  elderArm?: CastArm;
  elderDy?: number;
  elderKneel?: boolean;
  boyKneel?: boolean;
  boyArm?: CastArm;
  boyExpr?: CastExpr;
  /** the young shepherd faces the fire (false) or the angel (true) */
  youngToAngel?: boolean;
  youngArmL?: CastArm;
  youngArmR?: CastArm;
  youngExpr?: CastExpr;
  dy?: number;
};

export const Shepherds: React.FC<{ f: number; p: ShepherdPose }> = ({ f, p }) => {
  const dy = p.dy ?? 0;
  return (
    <>
      <Lamb x={300} y={1018} s={0.5} f={f} flipX={!p.boyKneel} head={p.boyKneel ? -6 : 0} />
      {p.boyKneel ? (
        <Folk f={f} phase={3} who="shepherd-boy" x={420} y={1010 + dy} scale={0.58} view="3q" flipX pose="kneel" expr={p.boyExpr ?? p.expr} armL={p.boyArm} />
      ) : (
        <Folk f={f} phase={3} who="shepherd-boy" x={430} y={1012 + dy} scale={0.58} view="3q" expr={p.boyExpr ?? p.expr} armL={p.boyArm} />
      )}
      <Folk
        f={f}
        who="shepherd-elder"
        x={610}
        y={965 + dy + (p.elderDy ?? 0)}
        scale={0.72}
        view="3q"
        expr={p.expr}
        pose={p.elderKneel ? "kneel" : "stand"}
        armL={{ shoulder: -30, elbow: -60, hand: "grip" }}
        armR={p.elderArm}
        crook="crook"
      />
      <Folk
        f={f}
        phase={1.5}
        who="shepherd-young"
        x={1010}
        y={990 + dy}
        scale={0.72}
        view="3q"
        flipX={!p.youngToAngel}
        expr={p.youngExpr ?? p.expr}
        armL={p.youngArmL}
        armR={p.youngArmR}
      />
    </>
  );
};
