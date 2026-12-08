import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Soldier } from "../../../kit/figures/Soldier";
import { LewisGun } from "../../../kit/figures/LewisGun";
import { Plate } from "../../../kit/figures/shared";
import { BeatProps, segLocal } from "../timeline";
import { enter, Layer, PushIn, raysDeg, SkyDefs } from "./parts/Backdrop";

/** Wooden ammo crate, ground centre at (x, y), about 200 x 150 px at scale 1. */
const AmmoCrate: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => {
  const w = 6 / scale;
  const off = 3 / scale;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <path d="M-104,-6 L110,-6 L120,8 L-114,8Z" fill={ink.outline} opacity={0.3} />
      {/* lid */}
      <Plate d="M-106,-158 L106,-158 L106,-128 L-106,-128Z" fill={ink.khaki} ht="ht-navy" htOpacity={0.5} w={w} off={off} />
      {/* box */}
      <Plate d="M-98,-128 L98,-128 L98,0 L-98,0Z" fill={ink.mustard} ht="ht-brick" htOpacity={0.35} w={w} off={off} />
      <path d="M-98,-86 L98,-86 M-98,-44 L98,-44" stroke={ink.outline} strokeWidth={w * 0.5} opacity={0.5} />
      {/* rope handles */}
      <path d="M-98,-96 q-20,10 0,22 M98,-96 q20,10 0,22" stroke={ink.outline} strokeWidth={w} fill="none" strokeLinecap="round" />
      {/* stencil */}
      <rect x={-84} y={-116} width={168} height={92} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.7} />
      <text x={0} y={-56} textAnchor="middle" fontFamily={titleFont} fontSize={60} fill={ink.brick} textLength={148} lengthAdjust="spacingAndGlyphs">
        10,000
      </text>
      <text x={0} y={-32} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={19} letterSpacing={4} fill={ink.outline}>
        ROUNDS
      </text>
    </g>
  );
};

/** Springy pop-in: scale with overshoot, plus a starburst flash. */
const Pop: React.FC<{ f: number; at: number; x: number; y: number; flashDy?: number; children: React.ReactNode }> = ({ f, at, x, y, flashDy = 80, children }) => {
  if (f < at) return null;
  const p = enter(f, at, 9, 220);
  const s = interpolate(p, [0, 1], [0.2, 1]);
  const t = f - at;
  const flash = interpolate(t, [0, 3, 10], [0, 1, 0], { extrapolateRight: "clamp" });
  const pts: string[] = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = i % 2 ? 50 : 105;
    pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
  }
  return (
    <g>
      {flash > 0.01 && (
        <g transform={`translate(${x},${y - flashDy}) scale(${0.7 + flash * 0.7})`} opacity={flash}>
          <path d={`M${pts.join(" L")}Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
        </g>
      )}
      <g transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}>{children}</g>
    </g>
  );
};

const SHELF_Y = 1225;

/**
 * Beat 4: the Major salutes in front of a sunburst; the army's whole contribution pops
 * in poster-style, one item per word: soldier, soldier, gun, gun, a crate of 10,000.
 */
export const Beat04Army: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const pMajor = enter(f, 2, 12, 120);
  const majorY = interpolate(pMajor, [0, 1], [1400, 905]);
  const soldiersAt = segLocal(4, 2); // "two soldiers."
  const gunsAt = segLocal(4, 3); // "Two machine guns."
  const crateAt = segLocal(4, 4) + 8; // "And ten thousand bullets."
  const pShelf = enter(f, soldiersAt - 10, 14, 140);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 700]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={475} cy={600} rays={28} color={ink.brick} altColor={ink.paper} rotateDeg={raysDeg(f)} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-brick)" opacity={0.25} />
          {/* stage the Major stands on */}
          <path d="M0,885 L1080,885 L1080,1920 L0,1920Z" fill={ink.khaki} />
          <path d="M0,885 L1080,885 L1080,1920 L0,1920Z" fill="url(#ht-navy)" opacity={0.55} />
          <path d="M0,885 L1080,885" stroke={ink.outline} strokeWidth={7} />
          <Soldier x={475} y={majorY} scale={1.5} facing="right" pose="salute" expression="proud" hat="peaked" />
          {/* the display shelf the reinforcements pop onto */}
          <g transform={`translate(0,${interpolate(pShelf, [0, 1], [500, 0])})`}>
            <path d={`M40,${SHELF_Y} L880,${SHELF_Y} L900,${SHELF_Y + 44} L20,${SHELF_Y + 44}Z`} fill={ink.outline} transform="translate(8,8)" />
            <path d={`M40,${SHELF_Y} L880,${SHELF_Y} L900,${SHELF_Y + 44} L20,${SHELF_Y + 44}Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
          </g>
          <Pop f={f} at={soldiersAt} x={120} y={SHELF_Y} flashDy={130}>
            <Soldier x={120} y={SHELF_Y} scale={0.74} facing="right" pose="stand" expression="neutral" hat="slouch" />
          </Pop>
          <Pop f={f} at={soldiersAt + 10} x={265} y={SHELF_Y} flashDy={130}>
            <Soldier x={265} y={SHELF_Y} scale={0.74} facing="left" pose="stand" expression="neutral" hat="slouch" />
          </Pop>
          <Pop f={f} at={gunsAt} x={430} y={SHELF_Y}>
            <LewisGun x={420} y={SHELF_Y} scale={0.56} angleDeg={30} />
          </Pop>
          <Pop f={f} at={gunsAt + 12} x={600} y={SHELF_Y}>
            <LewisGun x={590} y={SHELF_Y} scale={0.56} angleDeg={30} />
          </Pop>
          <Pop f={f} at={crateAt} x={800} y={SHELF_Y} flashDy={85}>
            <AmmoCrate x={800} y={SHELF_Y} scale={0.9} />
          </Pop>
        </Layer>
      </PushIn>
    </Paper>
  );
};
