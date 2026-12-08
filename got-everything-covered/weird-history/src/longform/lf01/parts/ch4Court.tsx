import React from "react";
import { ink } from "../../../kit/palette";
import { MedExpression } from "../../../kit/figures/medieval";
import { Gendarme } from "../../../kit/figures/Gendarme";
import { Judge, JudgeBench } from "../../../kit/figures/Courtroom";
import { MacGregor, MacGregorExpression } from "../../figures/MacGregor";
import { Investor } from "../../figures/Regency";
import { DockRail, FleurWall } from "./ch4Paris";

/**
 * The Paris courtroom of 1826 (world 0..2400 × 1080), shared by 4.4 and 4.5: fleur-de-lis hangings (Restoration
 * France), the judge's bench at centre, MacGregor in the dock at the left, his French partner in a second dock at the
 * right, a gendarme beside each. Kit JudgeBench/Judge and Gendarme, drawn from the kit, not modified.
 */
export const COURT = {
  bench: { x: 1200, y: 800, s: 1.3 },
  mac: { x: 430, y: 930 },
  partner: { x: 1960, y: 930 },
};

export const CourtSet: React.FC<{ f: number; gavel: number; macEx?: MacGregorExpression; partnerEx?: MedExpression; macPose?: "stand" | "tiphat" }> = ({
  f,
  gavel,
  macEx = "smug",
  partnerEx = "neutral",
  macPose = "stand",
}) => {
  const { bench, mac, partner } = COURT;
  const sway = Math.sin(f / 40) * 2;
  return (
    <g>
      <FleurWall x0={-500} x1={2900} y0={-400} y1={700} />
      {/* tall windows with drawn curtains, light falling in */}
      {[240, 2160].map((wx) => (
        <g key={wx}>
          <rect x={wx - 120} y={20} width={240} height={420} fill={ink.mustard} stroke={ink.outline} strokeWidth={8} />
          <rect x={wx - 120} y={20} width={240} height={420} fill="url(#ht-khaki)" opacity={0.4} />
          <path d={`M${wx},20 L${wx},440 M${wx - 120},230 L${wx + 120},230`} stroke={ink.outline} strokeWidth={7} />
          <path d={`M${wx - 150},10 Q${wx - 100},220 ${wx - 140},460 L${wx - 170},460 L${wx - 170},10Z M${wx + 150},10 Q${wx + 100},220 ${wx + 140},460 L${wx + 170},460 L${wx + 170},10Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={6} />
        </g>
      ))}
      {/* panelled dado and the floor */}
      <rect x={-500} y={560} width={3400} height={150} fill={ink.brick} stroke={ink.outline} strokeWidth={8} />
      <rect x={-500} y={560} width={3400} height={150} fill="url(#ht-brick)" opacity={0.45} />
      {Array.from({ length: 22 }, (_, i) => (
        <rect key={i} x={-460 + i * 160} y={580} width={120} height={110} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.4} />
      ))}
      <rect x={-500} y={700} width={3400} height={600} fill={ink.navy} stroke={ink.outline} strokeWidth={8} />
      <rect x={-500} y={700} width={3400} height={600} fill="url(#ht-navy)" opacity={0.55} />
      {/* the bench and the judge */}
      <JudgeBench x={bench.x} y={bench.y} scale={bench.s} />
      <Judge x={bench.x} y={bench.y - 300 * bench.s} scale={bench.s} facing="left" gavel={gavel} />
      {/* MacGregor's dock, a gendarme at his side */}
      <Gendarme x={mac.x - 200} y={mac.y} scale={1.05} facing="right" />
      <g transform={`rotate(${sway * 0.3} ${mac.x} ${mac.y})`}>
        <MacGregor x={mac.x} y={mac.y} scale={1.25} outfit="civilian" facing="right" expression={macEx} pose={macPose} />
      </g>
      <DockRail x0={mac.x - 330} x1={mac.x + 200} y={mac.y - 140} h={300} />
      {/* the French partner's dock */}
      <Gendarme x={partner.x + 200} y={partner.y} scale={1.05} facing="left" />
      <Investor x={partner.x} y={partner.y} scale={1.25} french facing="left" tint="brick" spectacles expression={partnerEx} />
      <DockRail x0={partner.x - 200} x1={partner.x + 330} y={partner.y - 140} h={300} />
    </g>
  );
};
