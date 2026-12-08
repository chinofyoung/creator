import React from "react";
import { ink } from "../../../../kit/palette";
import { Onoda, Rifle } from "../../../../kit/figures/Onoda";
import { SwordShape } from "../../../../kit/figures/JungleProps";
import { offFor, strokeFor } from "../../../../kit/figures/shared";
import { Calm } from "./Calm";

/**
 * Sword centre, scale and tilt in figure units (facing right). It is held crosswise in front of his chest, across
 * both hands and parallel to the picture plane (the classic presenting hold), tipped a few degrees down at the
 * scabbard end, so it reads as an offering and never as something levelled forward.
 */
const SWORD_AT: [number, number] = [38, -198];
const SWORD_S = 0.48;
const SWORD_ROT = 7;

/**
 * Beat 11's hand-over figure (drawn in-scene, not the kit "handOver" lean): the older Onoda, upright, head
 * bowed a little, both hands forward at chest height (the kit "read" pose with its orders card hidden by
 * <Calm mode="present">), presenting his sheathed sword horizontally toward the frame edge. Calm face.
 * Foot centre (x, y), facing right.
 */
export const PresentingOnoda: React.FC<{ x: number; y: number; scale: number }> = ({ x, y, scale }) => {
  const w = strokeFor(scale, scale);
  const off = offFor(scale, scale);
  return (
    <g>
      <Calm mode="present">
        <Onoda x={x} y={y} scale={scale} facing="right" age={1} pose="read" rifle={false} />
      </Calm>
      <g transform={`translate(${x},${y}) scale(${scale})`}>
        <g transform={`translate(${SWORD_AT[0]},${SWORD_AT[1]}) rotate(${SWORD_ROT}) scale(${SWORD_S})`}>
          <SwordShape w={w / SWORD_S} off={off / SWORD_S} lod={false} />
        </g>
      </g>
    </g>
  );
};

/** His rifle, laid down flat on the ground along the line of his feet (he stands just in front of it). */
export const GroundRifle: React.FC<{ x: number; y: number; scale: number }> = ({ x, y, scale }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <ellipse cx={-10} cy={4} rx={130} ry={6} fill={ink.outline} opacity={0.25} />
    <Rifle butt={[112, -4]} muzzle={[-128, -2]} w={strokeFor(scale, scale)} off={offFor(scale, scale)} lod={false} />
  </g>
);
