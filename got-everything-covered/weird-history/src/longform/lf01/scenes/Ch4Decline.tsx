import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Tag } from "../../kit/Tag";
import { MacGregor } from "../../figures/MacGregor";
import { LandOffice } from "../../figures/PlacesProps";
import { Investor } from "../../figures/Regency";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { Clouds } from "../parts/coldParts";
import { Cobbles, LondonSkyline, Terrace } from "../parts/ch2Town";
import { Calendar } from "../parts/ch1Props";
import { Certificate } from "../parts/ch2Props";

/** 4.6 back in Britain, smaller and smaller schemes (1827 → 1837); 4.6a a back-street office in 1837. */

const STREET = 860;
const YEARS = Array.from({ length: 11 }, (_, i) => String(1827 + i));

/** A market booth with a striped awning and a hand-painted board, base centre (x,y). */
const Booth: React.FC<{ x: number; y: number; s?: number; text: string }> = ({ x, y, s = 1, text }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-150,0 L-150,-300 M150,0 L150,-300" stroke={ink.outline} strokeWidth={14} />
    <Plate d="M-180,-300 L180,-300 L160,-360 L-160,-360Z" fill={ink.brick} w={7} off={3.5} />
    {[-120, -40, 40, 120].map((sx) => (
      <path key={sx} d={`M${sx - 20},-300 L${sx - 16},-360 L${sx + 16},-360 L${sx + 20},-300Z`} fill={ink.paper} />
    ))}
    <path d="M-180,-300 L180,-300 L160,-360 L-160,-360Z" fill="none" stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
    <Plate d="M-170,-110 L170,-110 L170,0 L-170,0Z" fill={ink.khaki} w={7} off={3.5} ht="ht-khaki" htOpacity={0.5} />
    <Plate d="M-110,-250 L110,-250 L110,-180 L-110,-180Z" fill={ink.paper} w={6} off={3} />
    <text x={0} y={-200} textAnchor="middle" fontFamily={titleFont} fontSize={48} letterSpacing={3} fill={ink.navy}>
      {text}
    </text>
    {/* a few pamphlets on the counter */}
    {[-90, -20, 50].map((px, i) => (
      <rect key={px} x={px} y={-136 - i * 3} width={56} height={30} fill={ink.paper} stroke={ink.outline} strokeWidth={4} transform={`rotate(${i * 4 - 4} ${px + 28} -120)`} />
    ))}
  </g>
);

/** 4.6 "Back in Britain, believe it or not, he kept trying to sell Poyais, in smaller and smaller schemes, for about another ten years." */
export const B46Smaller: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const britain = wordAt("4.6", "Britain");
  const believe = wordAt("4.6", "believe");
  const kept = wordAt("4.6", "kept");
  const sm1 = wordAt("4.6", "smaller");
  const sm2 = wordAt("4.6", "smaller", 2);
  const schemes = wordAt("4.6", "schemes");
  const years = wordAt("4.6", "years");
  const cam = camAt(
    [
      [0, { x: 640, y: 560, scale: 1.06 }],
      [believe + 4, { x: 820, y: 580, scale: 1.12 }],
      [kept + 6, { x: 900, y: 560, scale: 1.0 }],
      [sm1 + 4, { x: 1760, y: 560, scale: 1.0 }],
      [sm2 + 4, { x: 2520, y: 580, scale: 1.0 }],
      [schemes + 16, { x: 3120, y: 600, scale: 1.0 }],
      [years, { x: 3240, y: 620, scale: 1.1 }],
      [258, { x: 3260, y: 640, scale: 1.18 }],
    ],
    f,
  );
  // the calendar riffles from 1827 to 1837 between "kept" and "years"
  const yp = lerpF(f, [kept, years], [0, YEARS.length - 1]);
  const idx = Math.floor(yp);
  const flip = idx < YEARS.length - 1 ? Math.min(1, (yp - idx) * 2.2) : 0;
  const calIn = ramp(f, kept - 10, 12);
  return (
    <Stage
      cam={cam}
      world={[4000, 1080]}
      overlay={
        <>
          <div style={{ opacity: 1 - ramp(f, kept - 12, 10) }}>
            <Tag text="BACK IN BRITAIN" x={460} y={140} enterFrame={britain} />
          </div>
          {calIn > 0 && (
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <g opacity={calIn} transform={`translate(0,${(1 - calIn) * -200})`}>
                <Calendar x={1660} y={220} s={0.7} year="LONDON" month={YEARS[idx]} next={YEARS[Math.min(idx + 1, YEARS.length - 1)]} flip={flip} />
              </g>
            </svg>
          )}
        </>
      }
    >
      <rect x={-400} y={-400} width={4800} height={1700} fill={ink.paper} />
      <rect x={-400} y={-400} width={4800} height={1700} fill="url(#ht-khaki)" opacity={0.3} />
      <Clouds x0={-200} t={f} />
      <Clouds x0={1800} t={f * 0.7} />
      <LondonSkyline x0={-400} x1={4400} y={560} domeX={1300} />
      <Terrace x0={-400} x1={4400} y={STREET} s={0.62} seed={6} />
      {/* each scheme smaller than the last */}
      <LandOffice x={600} y={STREET} scale={0.95} />
      <LandOffice x={1760} y={STREET} scale={0.5} sign="POYAIS LANDS" price={false} />
      <Booth x={2520} y={STREET} s={0.62} text="POYAIS" />
      <Cobbles x0={-400} x1={4400} y={STREET} />
      {/* fewer customers at each */}
      {[0, 1, 2, 3].map((i) => (
        <Investor key={i} x={220 + i * 130} y={STREET + 170} scale={1.05} facing="right" tint={(["navy", "brick", "khaki", "navy"] as const)[i]} pose="queue" />
      ))}
      <MacGregor x={1000} y={STREET + 170} scale={1.1} outfit="civilian" facing="left" pose={f > believe && f < kept + 10 ? "tiphat" : "stand"} />
      {[0, 1].map((i) => (
        <Investor key={i} x={1520 + i * 110} y={STREET + 150} scale={0.8} facing="right" tint={i ? "khaki" : "brick"} pose="queue" />
      ))}
      <Investor x={2300} y={STREET + 140} scale={0.7} facing="right" tint="navy" pose="stand" spectacles />
      {/* the smallest scheme: one man, one crate, one pamphlet */}
      <g>
        <Plate d={`M3330,${STREET + 160} L3450,${STREET + 160} L3450,${STREET + 70} L3330,${STREET + 70}Z`} fill={ink.khaki} w={6} off={3} ht="ht-khaki" htOpacity={0.5} />
        <path d={`M3330,${STREET + 115} L3450,${STREET + 115}`} stroke={ink.outline} strokeWidth={4} />
        <g transform={`translate(3390,${STREET + 52}) rotate(-6) scale(${pop(f, schemes, 10)})`}>
          <rect x={-40} y={-24} width={80} height={48} fill={ink.paper} stroke={ink.outline} strokeWidth={4} />
          <text x={0} y={8} textAnchor="middle" fontFamily={titleFont} fontSize={20} fill={ink.brick}>
            POYAIS
          </text>
        </g>
      </g>
      <MacGregor x={3220} y={STREET + 170} scale={1.0} outfit="civilian" facing="right" pose={f > schemes ? "gesture" : "stand"} />
    </Stage>
  );
};

/** 4.6a "As late as 1837, he was still trying to sell Poyais land certificates." A back street at dusk, one faded sign. */
export const B46aLate: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const y37 = wordAt("4.6a", "eighteen");
  const still = wordAt("4.6a", "still");
  const land = wordAt("4.6a", "land");
  const certs = wordAt("4.6a", "certificates");
  const cam = camAt(
    [
      [0, { x: 960, y: 520, scale: 1.0 }],
      [still, { x: 960, y: 560, scale: 1.18 }],
      [certs + 10, { x: 1010, y: 600, scale: 1.45 }],
      [172, { x: 1020, y: 600, scale: 1.5 }],
    ],
    f,
  );
  const door = lerpF(f, [still - 8, still + 10], [0, 1], Easing.out(Easing.cubic));
  const peek = lerpF(f, [still, still + 18], [0, 1], Easing.out(Easing.back(1.3)));
  const cert = f > land - 4 ? pop(f, land - 4, 12) : 0;
  const DX = 960;
  const DY = 900;
  const lamp = 0.75 + Math.sin(f / 5) * 0.08 + Math.sin(f / 2.3) * 0.04;
  return (
    <Stage cam={cam} overlay={<Tag text="1837" x={300} y={140} enterFrame={y37} />}>
      {/* dusk sky between the roofs */}
      <rect x={-300} y={-300} width={2520} height={1700} fill={ink.navy} />
      <rect x={-300} y={-300} width={2520} height={1700} fill="url(#ht-navy)" opacity={0.5} />
      {/* stars, and the rooftops beyond the end of the alley */}
      {[[560, 40], [820, 90], [1180, 30], [1400, 110], [700, 140]].map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r={5} fill={ink.paper} opacity={0.7} />
      ))}
      <path d="M420,250 L420,190 L500,190 L500,150 L540,150 L540,190 L700,190 L740,160 L880,160 L920,190 L1100,190 L1100,140 L1140,140 L1140,190 L1300,190 L1340,170 L1500,170 L1500,250Z" fill={ink.outline} />
      {/* back wall: soot-dark brick */}
      <rect x={420} y={240} width={1080} height={720} fill={ink.brick} stroke={ink.outline} strokeWidth={8} />
      <rect x={420} y={240} width={1080} height={720} fill="url(#ht-navy)" opacity={0.55} />
      {Array.from({ length: 13 }, (_, r) => (
        <path key={r} d={`M420,${270 + r * 56} L1500,${270 + r * 56}`} stroke={ink.outline} strokeWidth={3} opacity={0.35} />
      ))}
      {/* the side walls, closing in */}
      <path d="M-300,-140 L420,240 L420,960 L-300,1400Z" fill={ink.navy2} stroke={ink.outline} strokeWidth={8} />
      <path d="M-300,-140 L420,240 L420,960 L-300,1400Z" fill="url(#ht-navy)" opacity={0.6} />
      {[[60, 0.55], [260, 0.75]].map(([wx, k]) => (
        <path key={wx} d={`M${wx},${330 - wx * 0.5} L${wx + 90 * k},${330 - wx * 0.5 + 50 * k} L${wx + 90 * k},${560 - wx * 0.2 + 20 * k} L${wx},${560 - wx * 0.2}Z`} fill={ink.outline} opacity={0.75} />
      ))}
      <path d="M2220,-140 L1500,240 L1500,960 L2220,1400Z" fill={ink.navy2} stroke={ink.outline} strokeWidth={8} />
      <path d="M2220,-140 L1500,240 L1500,960 L2220,1400Z" fill="url(#ht-navy)" opacity={0.6} />
      <path d="M1600,190 L1600,1060" stroke={ink.outline} strokeWidth={22} />
      <path d="M1600,190 L1600,1060" stroke={ink.khaki} strokeWidth={10} />
      <path d="M420,960 L1500,960 L2220,1400 L-300,1400Z" fill={ink.khaki} stroke={ink.outline} strokeWidth={8} />
      <path d="M420,960 L1500,960 L2220,1400 L-300,1400Z" fill="url(#ht-navy)" opacity={0.5} />
      <ellipse cx={700} cy={1060} rx={150} ry={26} fill={ink.navy} stroke={ink.outline} strokeWidth={5} />
      {/* the lamp's warm pool */}
      <circle cx={1290} cy={420} r={150} fill={ink.mustard} opacity={0.18 * lamp} />
      <path d="M1290,330 L1290,300 L1380,300" stroke={ink.outline} strokeWidth={8} fill="none" />
      <path d="M1262,350 L1318,350 L1308,430 L1272,430Z" fill={ink.mustard} opacity={lamp} stroke={ink.outline} strokeWidth={6} />
      {/* the door: opens a crack and MacGregor leans out with a certificate */}
      <rect x={DX - 120} y={DY - 420} width={240} height={420} fill={ink.outline} />
      <defs>
        <clipPath id="lf01-door">
          <rect x={DX - 120} y={DY - 420} width={240} height={420} />
        </clipPath>
      </defs>
      <g clipPath="url(#lf01-door)">
        <MacGregor x={DX + 10 - (1 - peek) * 220} y={DY + 60} scale={1.1} outfit="civilian" facing="right" pose={f > certs - 10 ? "gesture" : "stand"} />
      </g>
      <g transform={`translate(${DX - 120},0) scale(${1 - door * 0.62},1) translate(${-(DX - 120)},0)`}>
        <Plate d={`M${DX - 120},${DY} L${DX + 120},${DY} L${DX + 120},${DY - 420} L${DX - 120},${DY - 420}Z`} fill={ink.navy} w={7} off={3.5} ht="ht-navy" htOpacity={0.5} />
        <path d={`M${DX - 90},${DY - 30} L${DX - 90},${DY - 390} L${DX + 90},${DY - 390} L${DX + 90},${DY - 30}Z M${DX - 90},${DY - 210} L${DX + 90},${DY - 210}`} stroke={ink.outline} strokeWidth={4} fill="none" />
      </g>
      <path d={`M${DX - 136},${DY} L${DX - 136},${DY - 436} L${DX + 136},${DY - 436} L${DX + 136},${DY}`} stroke={ink.outline} strokeWidth={12} fill="none" />
      {/* the faded sign, hanging crooked from one nail */}
      <g transform={`translate(${DX},${DY - 540}) rotate(${-7 + Math.sin(f / 30) * 1.5})`} opacity={0.82}>
        <Plate d="M-170,-46 L170,-46 L170,46 L-170,46Z" fill={ink.khaki} w={6} off={3} ht="ht-khaki" htOpacity={0.7} />
        <text x={0} y={20} textAnchor="middle" fontFamily={titleFont} fontSize={60} letterSpacing={8} fill={ink.paper} opacity={0.75}>
          POYAIS
        </text>
        <path d="M150,-46 l20,20 M130,-46 l40,40" stroke={ink.paper} strokeWidth={2} opacity={0.5} />
        <circle cx={-150} cy={-30} r={6} fill={ink.outline} />
      </g>
      {/* a card in the window */}
      <g transform={`translate(${DX - 330},${DY - 260})`}>
        <rect x={-110} y={-90} width={220} height={180} fill={ink.navy} stroke={ink.outline} strokeWidth={8} />
        <rect x={-80} y={-50} width={160} height={90} fill={ink.paper} stroke={ink.outline} strokeWidth={4} opacity={0.85} transform="rotate(4)" />
        <text x={0} y={-12} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={20} letterSpacing={2} fill={ink.outline} transform="rotate(4)">
          LAND
        </text>
        <text x={0} y={16} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={16} letterSpacing={1} fill={ink.outline} transform="rotate(4)">
          CERTIFICATES
        </text>
      </g>
      {cert > 0.01 && <Certificate x={DX + 200} y={DY - 300} s={0.48 * cert} rot={8} title="LAND" sub="CERTIFICATE · 1837" />}
    </Stage>
  );
};
