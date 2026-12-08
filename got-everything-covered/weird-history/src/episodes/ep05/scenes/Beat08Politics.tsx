import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { ItalianSoldier } from "../../../kit/figures/ItalianSoldier";
import { Ghirlandina, TwoTowers } from "../../../kit/figures/ItalianCities";
import { Emperor, Pope } from "../../../kit/figures/PopeEmperor";
import { BeatProps, ramp, segLocal, smooth } from "../timeline";
import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Divider, GlareBeams } from "./parts/Rivals";
import { Chessboard } from "./parts/Stage";

const MID = 540;
const BOARD_Y0 = 1050;
const BOARD_Y1 = 1560;
const P_S = 1.24;
const POPE_X = 810;
const EMP_X = 265;
const HEAD_DY = -452; // PopeEmperor head centre, figure-local

/** A chess piece dropped onto the board from above: y offset and a squash on landing. */
const drop = (f: number, at: number) => {
  const t = f - at;
  if (t < 0) return { dy: -1400, sq: 1, on: false };
  const fall = Math.min(1, t / 9);
  const dy = -1400 * (1 - fall * fall);
  const land = t - 9;
  const sq = land >= 0 && land < 10 ? 1 - 0.08 * Math.sin((land / 10) * Math.PI) : 1;
  return { dy, sq, on: true };
};

/**
 * Beat 8: "Historians say the war was really about popes, emperors and power." The two little
 * cities are pieces on a chessboard — the Ghirlandina and a Modena pawn on the left, the Two Towers
 * and a Bologna pawn on the right. On "popes" a giant Pope slams down behind Bologna; on "emperors"
 * a giant Emperor behind Modena. On "power" they glare, lightning crackles between them and the
 * little pieces jump.
 */
export const Beat08Politics: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const emperors = segLocal(8, 1); // "emperors and power."
  const popeAt = emperors - 40; // lands on "…about popes,"
  const power = emperors + 26;
  const pope = drop(f, popeAt);
  const emp = drop(f, emperors - 4);
  const shake: [number, number] = (() => {
    const a = jolt(f, popeAt + 9, 16, 12);
    const b = jolt(f, emperors + 5, 16, 12);
    const c = jolt(f, power, 10, 16);
    return [a[0] + b[0] + c[0], a[1] + b[1] + c[1]];
  })();
  const boardIn = enter(f, 0, 14, 120);
  const by = interpolate(boardIn, [0, 1], [600, 0]);
  const hopPiece = (at: number) => (f >= at && f < at + 12 ? Math.sin(((f - at) / 12) * Math.PI) * 40 : 0);
  const pieceHop = hopPiece(popeAt + 9) + hopPiece(emperors + 5) + hopPiece(power);
  const glare = ramp(f, power, power + 8);
  const lean = smooth(ramp(f, power - 4, power + 8)) * 18;
  const headY = BOARD_Y0 + 40 + HEAD_DY * P_S;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[MID, 900]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <defs>
            <clipPath id="ep05-b8-left">
              <path d={`M-10,0 L${MID + 30},0 L${MID - 20},640 L${MID + 30},1180 L${MID - 30},1920 L-10,1920Z`} />
            </clipPath>
          </defs>
          {/* Bologna's side (right): paper and brick. Modena's side (left): navy and mustard. */}
          <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} />
          <circle cx={820} cy={720} r={460} fill="url(#ht-brick)" opacity={0.45} />
          <g clipPath="url(#ep05-b8-left)">
            <rect x={-10} y={0} width={MID + 60} height={1920} fill={ink.navy} />
            <circle cx={250} cy={720} r={460} fill="url(#ht-mustard)" opacity={0.5} />
          </g>
          <Divider mid={MID} />
          {/* the board, with the two big pieces standing on its far edge */}
          <g transform={`translate(0,${by})`}>
            <Chessboard y0={BOARD_Y0} y1={BOARD_Y1} x0={150} x1={930} spread={260} />
            {emp.on && (
              <g transform={`translate(${EMP_X + lean},${BOARD_Y0 + 40 + emp.dy}) scale(${2 - emp.sq},${emp.sq}) translate(${-EMP_X},${-(BOARD_Y0 + 40)})`}>
                <Emperor x={EMP_X} y={BOARD_Y0 + 40} scale={P_S} facing="right" mood={f >= power ? "glare" : "smug"} />
              </g>
            )}
            {pope.on && (
              <g transform={`translate(${POPE_X - lean},${BOARD_Y0 + 40 + pope.dy}) scale(${2 - pope.sq},${pope.sq}) translate(${-POPE_X},${-(BOARD_Y0 + 40)})`}>
                <Pope x={POPE_X} y={BOARD_Y0 + 40} scale={P_S} facing="left" mood={f >= power ? "glare" : "smug"} />
              </g>
            )}
            {/* the little cities and their pawns, hopping each time a big piece lands */}
            <g transform={`translate(0,${-pieceHop})`}>
              <Ghirlandina x={345} y={1310} scale={0.34} />
              <TwoTowers x={730} y={1310} scale={0.35} facing="left" />
            </g>
            <g transform={`translate(0,${-pieceHop * 0.7})`}>
              <ItalianSoldier x={195} y={1340} scale={0.52} city="modena" pose="stand" facing="right" expression="nervous" variant={1} />
              <ItalianSoldier x={885} y={1340} scale={0.52} city="bologna" pose="stand" facing="left" expression="nervous" variant={2} />
            </g>
          </g>
          <GlareBeams x0={EMP_X + lean + 70} x1={POPE_X - lean - 70} y={headY} t={glare} f={f} />
        </Layer>
      </PushIn>
    </Paper>
  );
};
