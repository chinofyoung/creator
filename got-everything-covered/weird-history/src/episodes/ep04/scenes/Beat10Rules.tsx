import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Stamp } from "../../../kit/Stamp";
import { bodyFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Gentleman } from "../../../kit/figures/Gentleman";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { DraftingTable, OfficeWall, PanelLabel, SHEET, SIG, Signature, sigPoint, SturdyTank, WritingHand } from "./parts/Drafting";

const FLOOR = 1300;
const ENGINEER = { x: 250, y: 1490, s: 1.9 };

/**
 * Beat 10: "The case helped change the rules. Now engineers must sign off that structures are safe."
 * Wide: an engineer (Ep 2's dealer Gentleman, brick jacket and spectacles) at a drafting table,
 * pen in hand. On "Now engineers must sign off…" cut close on the plan sheet: his hand signs the
 * approval panel, the "CERTIFIED ENGINEER" stamp lands on its sfx, then a new, sturdy tank
 * (squat, thick-walled, heavily ringed and riveted) is drawn onto the sheet.
 */
export const Beat10Rules: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const cut = segLocal(10, 1) - 3; // "Now engineers must sign off…"
  const stampAt = sfxLocal(10, "stamp", 130);
  return f < cut ? <Wide f={f} cut={cut} /> : <CloseUp f={f} cut={cut} stampAt={stampAt} d={d} />;
};

const Wide: React.FC<{ f: number; cut: number }> = ({ f, cut }) => {
  // the pen nib, at the end of the pointing finger (dealer point pose: hand at SF + [94, 2])
  const hx = ENGINEER.x + 139 * ENGINEER.s;
  const hy = ENGINEER.y - 200 * ENGINEER.s;
  return (
    <Paper>
      <PushIn frame={f} duration={cut * 2} origin={[560, 1100]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <OfficeWall floor={FLOOR} />
          <DraftingTable x0={470} x1={950} top={620} bottom={1160} y={1490} />
          <Gentleman x={ENGINEER.x} y={ENGINEER.y} scale={ENGINEER.s} variant="dealer" tint="brick" pose="point" expression="neutral" />
          {/* pen in his hand */}
          <path d={`M${hx - 6},${hy + 8} L${hx + 58},${hy - 24}`} stroke={ink.outline} strokeWidth={16} strokeLinecap="round" />
          <path d={`M${hx - 6},${hy + 8} L${hx + 58},${hy - 24}`} stroke={ink.navy} strokeWidth={8} strokeLinecap="round" />
        </Layer>
      </PushIn>
    </Paper>
  );
};

const CloseUp: React.FC<{ f: number; cut: number; stampAt: number; d: number }> = ({ f, cut, stampAt, d }) => {
  const signStart = cut + 10;
  const signEnd = stampAt - 12;
  const sign = ramp(f, signStart, signEnd);
  const [nx, ny] = sigPoint(Math.min(1, sign));
  // the hand comes in from the lower right, signs, and withdraws before the stamp
  const handIn = smooth(ramp(f, cut, signStart));
  const handOut = smooth(ramp(f, signEnd + 2, stampAt - 2));
  const away = (1 - handIn) + handOut;
  const hand: [number, number] = [nx + 520 * away, ny + 640 * away];
  const draw = ramp(f, stampAt + 6, d - 6);
  const shake = jolt(f, stampAt, 8, 10);
  const { x0, x1, top, fieldBottom, bottom } = SHEET;
  return (
    <Paper>
      <Layer style={{ transform: `translate(${shake[0]}px, ${shake[1]}px)` }}>
        <HalftoneDefs />
        <SkyDefs />
        {/* the board around the sheet */}
        <rect x={0} y={0} width={1080} height={1920} fill={ink.khaki} />
        <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-khaki)" opacity={0.6} />
        <rect x={x0 + 14} y={top + 16} width={x1 - x0} height={bottom - top} fill={ink.outline} />
        {/* drawing field */}
        <rect x={x0} y={top} width={x1 - x0} height={fieldBottom - top} fill={ink.navy2} stroke={ink.outline} strokeWidth={7} />
        <g stroke={ink.paper} strokeWidth={1.5} opacity={0.18}>
          {Array.from({ length: Math.floor((x1 - x0) / 40) }).map((_, i) => (
            <path key={`v${i}`} d={`M${x0 + 40 * (i + 1)},${top} L${x0 + 40 * (i + 1)},${fieldBottom}`} />
          ))}
          {Array.from({ length: Math.floor((fieldBottom - top) / 40) }).map((_, i) => (
            <path key={`h${i}`} d={`M${x0},${top + 40 * (i + 1)} L${x1},${top + 40 * (i + 1)}`} />
          ))}
        </g>
        <text x={(x0 + x1) / 2} y={top + 66} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={40} letterSpacing={6} fill={ink.paper} opacity={0.9}>
          STORAGE TANK · STRUCTURAL PLAN
        </text>
        {/* faint construction guides waiting for the drawing */}
        <g stroke={ink.paper} strokeWidth={3} strokeDasharray="14 12" opacity={0.28} fill="none">
          <path d={`M${(x0 + x1) / 2},${top + 110} L${(x0 + x1) / 2},${fieldBottom - 30}`} />
          <path d={`M${x0 + 60},${fieldBottom - 70} L${x1 - 60},${fieldBottom - 70}`} />
          <path d={`M${(x0 + x1) / 2 - 300},${fieldBottom - 70} L${(x0 + x1) / 2 - 300},${fieldBottom - 420} M${(x0 + x1) / 2 + 300},${fieldBottom - 70} L${(x0 + x1) / 2 + 300},${fieldBottom - 420}`} />
        </g>
        <SturdyTank cx={(x0 + x1) / 2} base={fieldBottom - 70} p={draw} />
        {/* approval panel */}
        <rect x={x0} y={fieldBottom} width={x1 - x0} height={bottom - fieldBottom} fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
        <rect x={x0 + 18} y={fieldBottom + 18} width={x1 - x0 - 36} height={bottom - fieldBottom - 36} fill="none" stroke={ink.navy} strokeWidth={3} />
        <PanelLabel x={x0 + 50} y={SIG.y - 2} text="SIGNED" size={30} />
        <path d={`M${SIG.x0},${SIG.y} L${SIG.x1 + 60},${SIG.y}`} stroke={ink.navy} strokeWidth={4} />
        <PanelLabel x={(SIG.x0 + SIG.x1 + 60) / 2} y={SIG.y + 44} text="ENGINEER OF RECORD" size={26} anchor="middle" />
        <Signature t={sign} />
        {away < 1.4 && <WritingHand x={hand[0]} y={hand[1]} />}
      </Layer>
      <Stamp text="CERTIFIED ENGINEER" color={ink.brick} x={(x0 + x1) / 2} y={fieldBottom + 140} rotateDeg={-5} enterFrame={stampAt} fontSize={50} />
    </Paper>
  );
};
