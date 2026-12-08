import React from "react";
import { AbsoluteFill } from "remotion";
import { HalftoneDefs } from "../../kit/Halftone";
import { Sunburst } from "../../kit/Sunburst";
import { ink } from "../../kit/palette";
import { ExtrudedText, Ribbon, antonLen } from "../kit/Extruded";
import { ManBat } from "../figures/MoonCreatures";
import { Moon } from "../figures/MoonPlaces";
import { SunPage } from "../figures/NewsProps";

export const LF02_THUMB_W = 1280;
export const LF02_THUMB_H = 720;

/**
 * LF02 YouTube thumbnail (1280×720): a man-bat with wings spread before the Moon on a navy sunburst, beside a
 * tilted page of The Sun ("GREAT ASTRONOMICAL DISCOVERIES"), and "NEW YORK / BELIEVED THIS" in extruded Anton
 * (≤ 4 words a line, readable at 320 px).
 */
export const LF02Thumb: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: ink.paper }}>
    <svg width={LF02_THUMB_W} height={LF02_THUMB_H} viewBox={`0 0 ${LF02_THUMB_W} ${LF02_THUMB_H}`} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <filter id="lf02-thumb-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={7} />
          <feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0 0.1  0 0 0 -1.6 1.0" />
        </filter>
      </defs>
      <HalftoneDefs />
      <rect width={LF02_THUMB_W} height={LF02_THUMB_H} fill={ink.navy} />
      <Sunburst cx={960} cy={330} rays={32} color={ink.navy} altColor={ink.navy2} rotateDeg={0} />
      <Moon x={960} y={320} r={270} glow={0.8} />

      {/* the page of The Sun */}
      <SunPage x={300} y={560} scale={0.6} rot={-8} day={1} />

      {/* the man-bat, wings spread */}
      <ManBat x={925} y={720} scale={1.4} pose="wings" wing={1} facing="left" />

      {/* headline */}
      <g transform="rotate(-3 420 150)">
        <ExtrudedText text="NEW YORK" x={330} y={150} size={140} len={antonLen("NEW YORK", 140, 560)} depth={0.8} />
        <ExtrudedText text="BELIEVED THIS" x={420} y={296} size={128} len={antonLen("BELIEVED THIS", 128, 760)} depth={0.8} />
      </g>
      <g transform="rotate(2 980 668)">
        <Ribbon text="THE GREAT MOON HOAX" cx={980} cy={668} w={480} h={72} size={44} />
      </g>

      <rect width={LF02_THUMB_W} height={LF02_THUMB_H} filter="url(#lf02-thumb-grain)" opacity={0.22} />
      <rect x={10} y={10} width={LF02_THUMB_W - 20} height={LF02_THUMB_H - 20} fill="none" stroke={ink.paper} strokeWidth={20} />
      <rect x={20} y={20} width={LF02_THUMB_W - 40} height={LF02_THUMB_H - 40} fill="none" stroke={ink.outline} strokeWidth={4} />
    </svg>
  </AbsoluteFill>
);
