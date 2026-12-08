import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, MANILA } from "../../kit/inks";
import { Grain } from "../../kit/desk";
import { HalftoneScreen } from "../../kit/paper";
import { Stamp as KitStamp } from "../../kit/marks";
import { AftStairs, Canopy } from "../figures/aircraft";
import { D0, D2 } from "../figures/common";
import { StencilLines } from "./parts/places3";

export const DBC_THUMB_W = 1280;
export const DBC_THUMB_H = 720;

/**
 * LF01 YouTube thumbnail (1280 x 720): the 727's aft stair hanging open in the rain over the dark forest
 * (duotone print), an empty parachute canopy as a dark silhouette in the night sky (no figure: it does not
 * depict the survival theory), "WHERE DID / HE GO?" in the stencil face (4 words or fewer a line), and a red
 * UNSOLVED stamp. Built to read at 320 px wide.
 */
export const DBCThumb: React.FC = () => (
  <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
    {/* the print: tail and open stair on the right, sky and forest filling the frame */}
    <AbsoluteFill>
      <AftStairs open={1} wind={0.9} drift={0.35} w={DBC_THUMB_W} h={DBC_THUMB_H} x={1380} y={171} scale={2.0} />
      <HalftoneScreen w={DBC_THUMB_W} h={DBC_THUMB_H} />
    </AbsoluteFill>
    {/* the empty canopy, a silhouette against the cloud */}
    <svg width={DBC_THUMB_W} height={DBC_THUMB_H} style={{ position: "absolute", left: 0, top: 0 }}>
      <g transform="translate(1180,455) rotate(-10)">
        <Canopy r={66} inflate={1} fill={D0} seam={D2} />
      </g>
    </svg>
    {/* darken the left third under the title */}
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,12,15,0.88) 0%, rgba(10,12,15,0.6) 38%, rgba(10,12,15,0) 62%)" }} />
    <AbsoluteFill style={{ background: "rgba(214,190,140,0.10)", mixBlendMode: "multiply" }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 820px 520px at 55% 48%, rgba(0,0,0,0) 55%, rgba(6,7,9,0.75) 100%)" }} />
    <StencilLines lines={["WHERE DID", "HE GO?"]} x={56} y={70} size={176} color={MANILA} lh={0.92} />
    <div style={{ position: "absolute", inset: 0, isolation: "isolate" }}>
      <KitStamp text="UNSOLVED" x={380} y={565} rot={-8} size={112} progress={1} />
    </div>
    <Grain seed={4} opacity={0.18} w={DBC_THUMB_W} h={DBC_THUMB_H} />
  </AbsoluteFill>
);
