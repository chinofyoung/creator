import React from "react";
import { AbsoluteFill } from "remotion";
import { HalftoneDefs } from "../../kit/Halftone";
import { Sunburst } from "../../kit/Sunburst";
import { ink } from "../../kit/palette";
import { titleFont } from "../../kit/fonts";
import { ExtrudedText, Ribbon, antonLen } from "../kit/Extruded";
import { MacGregor } from "../figures/MacGregor";
import { Banknote } from "../figures/Poyais";

export const THUMB_W = 1280;
export const THUMB_H = 720;

/**
 * LF01 YouTube thumbnail (1280×720): MacGregor in cazique regalia on a navy sunburst, the Poyais
 * banknote stamped "FAKE", and "HE INVENTED / A COUNTRY" in extruded Anton (readable at 320 px).
 */
export const LF01Thumb: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: ink.paper }}>
    <svg width={THUMB_W} height={THUMB_H} viewBox={`0 0 ${THUMB_W} ${THUMB_H}`} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <filter id="thumb-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={4} />
          <feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0 0.1  0 0 0 -1.6 1.0" />
        </filter>
      </defs>
      <HalftoneDefs />
      <Sunburst cx={990} cy={330} rays={32} color={ink.navy} altColor={ink.navy2} rotateDeg={0} />
      <circle cx={990} cy={330} r={290} fill={ink.mustard} stroke={ink.outline} strokeWidth={6} />
      <circle cx={990} cy={330} r={290} fill="url(#ht-brick)" opacity={0.35} />
      <rect x={0} y={590} width={THUMB_W} height={130} fill="url(#ht-navy)" opacity={0.85} />

      {/* the Cazique of Poyais */}
      <MacGregor x={1000} y={835} scale={1.62} facing="left" outfit="cazique" pose="gesture" expression="smug" />

      {/* the banknote, stamped */}
      <Banknote x={330} y={555} scale={0.92} rot={-7} />
      <g transform="translate(330 560) rotate(-14)">
        <rect x={-190} y={-74} width={380} height={148} rx={10} fill={ink.paper} opacity={0.85} />
        <rect x={-190} y={-74} width={380} height={148} rx={10} fill="none" stroke={ink.brick} strokeWidth={13} />
        <rect x={-172} y={-56} width={344} height={112} rx={5} fill="none" stroke={ink.brick} strokeWidth={4} />
        <text x={0} y={46} textAnchor="middle" fontFamily={titleFont} fontSize={124} letterSpacing={10} fill={ink.brick}>
          FAKE
        </text>
      </g>

      {/* headline */}
      <g transform="rotate(-2 400 200)">
        <ExtrudedText text="HE INVENTED" x={420} y={196} size={146} len={antonLen("HE INVENTED", 146, 700)} depth={0.8} />
        <ExtrudedText text="A COUNTRY" x={420} y={354} size={146} len={antonLen("A COUNTRY", 146, 700)} depth={0.8} />
      </g>
      <g transform="rotate(3 1010 655)">
        <Ribbon text="THE POYAIS SCAM" cx={1010} cy={655} w={440} h={80} size={50} />
      </g>

      <rect width={THUMB_W} height={THUMB_H} filter="url(#thumb-grain)" opacity={0.22} />
      <rect x={10} y={10} width={THUMB_W - 20} height={THUMB_H - 20} fill="none" stroke={ink.paper} strokeWidth={20} />
      <rect x={20} y={20} width={THUMB_W - 40} height={THUMB_H - 40} fill="none" stroke={ink.outline} strokeWidth={4} />
    </svg>
  </AbsoluteFill>
);
