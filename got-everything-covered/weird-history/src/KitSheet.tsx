import React from "react";
import { Paper } from "./kit/Paper";
import { HalftoneDefs } from "./kit/Halftone";
import { Sunburst } from "./kit/Sunburst";
import { TitleCard } from "./kit/TitleCard";
import { Stamp } from "./kit/Stamp";
import { SafeAreaGuide } from "./kit/SafeAreaGuide";
import { bodyFont, titleFont } from "./kit/fonts";
import { ink, OUTLINE_W } from "./kit/palette";

const swatches = Object.entries(ink) as [keyof typeof ink, string][];
const fills = ["ht-navy", "ht-brick", "ht-mustard", "ht-khaki"];

export const KitSheet: React.FC = () => (
  <Paper>
    <TitleCard ribbon="THE ARMY LOST A WAR..." big="TO BIRDS" enterFrame={-60} />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
      <HalftoneDefs />
      {/* ink swatches */}
      {swatches.map(([name, hex], i) => {
        const x = 70 + i * 143;
        return (
          <g key={name}>
            <rect x={x + 5} y={785} width={126} height={110} fill={ink.outline} />
            <rect x={x} y={780} width={126} height={110} fill={hex} stroke={ink.outline} strokeWidth={OUTLINE_W} />
            <text x={x + 63} y={925} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
              {name.toUpperCase()}
            </text>
            <text x={x + 63} y={954} textAnchor="middle" fontFamily={bodyFont} fontWeight={500} fontSize={24} fill={ink.outline}>
              {hex}
            </text>
          </g>
        );
      })}
      {/* halftone fills */}
      {fills.map((id, i) => {
        const x = 70 + i * 215;
        return (
          <g key={id}>
            <rect x={x} y={1000} width={190} height={120} fill={ink.paper} stroke={ink.outline} strokeWidth={OUTLINE_W} />
            <rect x={x} y={1000} width={190} height={120} fill={`url(#${id})`} />
            <text x={x + 95} y={1152} textAnchor="middle" fontFamily={bodyFont} fontWeight={500} fontSize={24} fill={ink.outline}>
              {id}
            </text>
          </g>
        );
      })}
      {/* sunburst */}
      <clipPath id="sb-clip">
        <rect x={70} y={1190} width={430} height={140} />
      </clipPath>
      <g clipPath="url(#sb-clip)">
        <Sunburst cx={285} cy={1260} rays={24} color={ink.navy} altColor={ink.paper} rotateDeg={0} />
      </g>
      <rect x={70} y={1190} width={430} height={140} fill="none" stroke={ink.outline} strokeWidth={OUTLINE_W} />
    </svg>
    <Stamp text="DENIED" color={ink.brick} x={730} y={1262} rotateDeg={-8} enterFrame={-60} />
    {/* fonts */}
    <div style={{ position: "absolute", left: 70, top: 1352, color: ink.outline }}>
      <div style={{ fontFamily: titleFont, fontSize: 52, lineHeight: 1 }}>ANTON TITLE 1932</div>
      <div style={{ fontFamily: bodyFont, fontWeight: 500, fontSize: 30, marginTop: 6 }}>Oswald 500 caption text</div>
      <div style={{ fontFamily: bodyFont, fontWeight: 700, fontSize: 30 }}>OSWALD 700 TAG · WESTERN AUSTRALIA</div>
    </div>
    <SafeAreaGuide />
  </Paper>
);
