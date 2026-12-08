import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { rnd } from "../../figures/lfShared";
import { MoonUnicorn } from "../../figures/MoonCreatures";
import { Moon, Telescope1835 } from "../../figures/MoonPlaces";
import { SunPage } from "../../figures/NewsProps";
import { Tag } from "../../kit/Tag";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { NightSky } from "../parts/nightParts";
import { ArticleOpen, Callout, Desk, Iris } from "../parts/article";

/** 2.4 the telescope (day 1 → diagram); 2.4a seventeen thousand words; 2.5 the eyepiece sweep onto the Moon. */

/** Blueprint plate: navy with a faint mustard grid (world w × h). */
const Blueprint: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <g>
    <rect x={-300} y={-300} width={w + 600} height={h + 600} fill={ink.navy} />
    <rect x={-300} y={-300} width={w + 600} height={h + 600} fill="url(#ht-navy)" opacity={0.45} />
    {Array.from({ length: Math.ceil((w + 600) / 80) }, (_, i) => (
      <path key={`v${i}`} d={`M${-300 + i * 80},-300 L${-300 + i * 80},${h + 300}`} stroke={ink.mustard} strokeWidth={2} opacity={0.18} />
    ))}
    {Array.from({ length: Math.ceil((h + 600) / 80) }, (_, i) => (
      <path key={`h${i}`} d={`M-300,${-300 + i * 80} L${w + 300},${-300 + i * 80}`} stroke={ink.mustard} strokeWidth={2} opacity={0.18} />
    ))}
    <path d={`M-300,905 L${w + 300},905`} stroke={ink.paper} strokeWidth={4} opacity={0.5} />
  </g>
);

// Telescope at (TX, TY) × TS: lens centre (TX, TY - 270·TS), lens radius 150·TS.
const TX = 1060;
const TY = 900;
const TS = 1.45;
const LENS_Y = TY - 270 * TS;
const LENS_R = 150 * TS;

/** 2.4 "The first day was all about the telescope. Its main lens, the paper said, was twenty-four feet across and weighed nearly seven tons." */
export const B24Telescope: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const tel = wordAt("2.4", "telescope");
  const lens = wordAt("2.4", "lens");
  const ft = wordAt("2.4", "twenty-four");
  const tons = wordAt("2.4", "seven");
  const dim = lerpF(f, [ft - 8, ft + 14], [0, 1], Easing.inOut(Easing.cubic));
  const cam = camAt(
    [
      [tel + 20, { x: TX, y: LENS_Y + 10, scale: 1.7 }],
      [lens - 4, { x: TX - 10, y: LENS_Y + 20, scale: 1.55 }],
      [lens + 40, { x: 980, y: 600, scale: 1.0 }],
      [285, { x: 990, y: 590, scale: 1.05 }],
    ],
    f,
  );
  const ax = TX - LENS_R - 70;
  const vision = (
    <Stage cam={cam} bg={ink.navy}>
      <Blueprint w={1920} h={1080} />
      <Telescope1835 x={TX} y={TY} scale={TS} />
      {/* the 24-ft dimension arrow up the lens's left side */}
      {dim > 0 && (
        <g stroke={ink.mustard} strokeWidth={6} strokeLinecap="round" fill="none">
          <path d={`M${ax},${LENS_Y} L${ax},${LENS_Y - LENS_R * dim} M${ax},${LENS_Y} L${ax},${LENS_Y + LENS_R * dim}`} />
          <path d={`M${ax - 20},${LENS_Y - LENS_R} L${ax + 20},${LENS_Y - LENS_R} M${ax - 20},${LENS_Y + LENS_R} L${ax + 20},${LENS_Y + LENS_R}`} opacity={dim} />
          <path d={`M${ax},${LENS_Y - LENS_R} L${TX},${LENS_Y - LENS_R} M${ax},${LENS_Y + LENS_R} L${TX},${LENS_Y + LENS_R}`} strokeDasharray="10 12" strokeWidth={3} opacity={dim * 0.8} />
        </g>
      )}
    </Stage>
  );
  return (
    <ArticleOpen
      f={f}
      day={1}
      pageCam={[
        [0, { x: 960, y: 520, scale: 1.05 }],
        [tel + 4, { x: 960, y: 380, scale: 1.6 }],
      ]}
      irisAt={tel - 16}
      irisLen={26}
      vision={
        <AbsoluteFill>
          {vision}
          <Tag text="24 FT" x={470} y={330} enterFrame={ft - 2} />
          <Tag text="7 TONS" x={470} y={470} enterFrame={tons - 6} />
        </AbsoluteFill>
      }
    />
  );
};

/** 2.4a "All six articles together ran to about seventeen thousand words. That is a very long way to get a unicorn onto the front page." */
export const B24aWords: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const six = wordAt("2.4a", "six");
  const seventeen = wordAt("2.4a", "seventeen");
  const words = wordAt("2.4a", "words");
  const way = wordAt("2.4a", "way");
  const uni = wordAt("2.4a", "unicorn");
  const count = Math.round(lerpF(f, [seventeen - 4, words + 4], [0, 17000], Easing.out(Easing.cubic)) / 100) * 100;
  const sideFade = 1 - ramp(f, way - 14, 14);
  const cam = camAt(
    [
      [0, { x: 960, y: 540, scale: 1.0 }],
      [way - 14, { x: 950, y: 540, scale: 1.05 }],
      [uni + 4, { x: 640, y: 430, scale: 1.5 }],
      [269, { x: 640, y: 420, scale: 1.56 }],
    ],
    f,
  );
  const pages: [number, number, number][] = [
    [380, 330, -3],
    [660, 320, 2],
    [940, 336, -1],
    [380, 740, 2],
    [660, 750, -2],
    [940, 736, 3],
  ];
  // the unicorn trots in along the bottom edge of the first page
  const ux = lerpF(f, [uni - 26, uni + 18], [1100, 470], Easing.out(Easing.quad));
  const bob = Math.abs(Math.sin(f / 3.2)) * 8 * (f < uni + 18 ? 1 : 0);
  return (
    <Stage
      cam={cam}
      overlay={
        <div style={{ opacity: sideFade }}>
          <Tag text="17,000 WORDS" x={1450} y={760} enterFrame={words + 2} />
        </div>
      }
    >
      <Desk w={1920} h={1080} lx={900} ly={540} />
      {pages.map(([x, y, r], i) => {
        const p = pop(f, six - 6 + i * 5, 12);
        return p > 0 ? <SunPage key={i} x={x} y={y} scale={0.44 * p} rot={r} day={i + 1} /> : null;
      })}
      {count > 0 && (
        <g opacity={sideFade}>
          <text x={1450} y={600} textAnchor="middle" fontFamily={titleFont} fontSize={230} letterSpacing={6} fill={ink.paper} stroke={ink.outline} strokeWidth={10} paintOrder="stroke">
            {count.toLocaleString("en-US")}
          </text>
        </g>
      )}
      {f >= uni - 26 && <MoonUnicorn x={ux} y={516 - bob} scale={0.62} facing="left" phase={(f / 14) % 1} />}
    </Stage>
  );
};

/** Lunar close-up under the eyepiece: khaki regolith, a crater rim, one small stone with a dark red flower. */
const Surface: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-300} y={-300} width={2520} height={1680} fill={ink.khaki} />
    <rect x={-300} y={-300} width={2520} height={1680} fill="url(#ht-navy)" opacity={0.3} />
    {Array.from({ length: 16 }, (_, i) => (
      <ellipse key={i} cx={rnd(i, 11) * 1920} cy={rnd(i, 12) * 1080} rx={30 + rnd(i, 13) * 120} ry={(30 + rnd(i, 13) * 120) * 0.45} fill="none" stroke={ink.outline} strokeWidth={5} opacity={0.35} />
    ))}
    <path d="M-100,820 Q600,700 1200,760 Q1700,800 2100,720" stroke={ink.paper} strokeWidth={8} fill="none" opacity={0.4} />
    {/* the stone */}
    <Plate d="M860,640 Q880,560 960,556 Q1050,552 1070,620 Q1080,660 1040,668 L880,668 Q850,664 860,640Z" fill={ink.navy2} w={6} off={4} ht="ht-navy" htOpacity={0.4} />
    <path d="M900,590 Q950,566 1010,574" stroke={ink.paper} strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" />
    {/* a dark red flower nodding beside it */}
    <g transform={`translate(1120,668) rotate(${Math.sin(f / 14) * 4})`}>
      <path d="M0,0 Q4,-40 0,-80" stroke={ink.outline} strokeWidth={6} fill="none" />
      <circle cx={0} cy={-92} r={20} fill={ink.brick} stroke={ink.outline} strokeWidth={5} />
      <circle cx={0} cy={-92} r={7} fill={ink.outline} />
    </g>
  </g>
);

/** 2.5 "It was so powerful it could see objects on the Moon not much more than eighteen inches wide." */
export const B25Sweep: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const moon = wordAt("2.5", "Moon");
  const eighteen = wordAt("2.5", "eighteen");
  const cross = ramp(f, moon + 16, 18);
  const camA = camAt(
    [
      [0, { x: 960, y: 540, scale: 0.9 }],
      [moon + 34, { x: 1080, y: 640, scale: 7 }],
    ],
    f,
    Easing.in(Easing.cubic),
  );
  const camB = camAt(
    [
      [moon + 16, { x: 960, y: 560, scale: 2.4 }],
      [eighteen, { x: 965, y: 600, scale: 1.45 }],
      [193, { x: 965, y: 600, scale: 1.4 }],
    ],
    f,
    Easing.out(Easing.cubic),
  );
  const br = pop(f, eighteen - 6, 12);
  return (
    <AbsoluteFill style={{ backgroundColor: ink.outline }}>
      <Iris r={470}>
        <AbsoluteFill>
          {cross < 1 && (
            <Stage cam={camA} bg={ink.navy}>
              <NightSky w={1920} h={1080} f={f} />
              <Moon x={960} y={540} r={400} glow={0.6} />
            </Stage>
          )}
          {cross > 0 && (
            <AbsoluteFill style={{ opacity: cross }}>
              <Stage cam={camB} bg={ink.khaki}>
                <Surface f={f} />
                {br > 0 && (
                  <g>
                    <g stroke={ink.paper} strokeWidth={7} strokeLinecap="round" fill="none" transform={`translate(965,720) scale(${br},1)`}>
                      <path d="M-105,0 L105,0 M-105,-18 L-105,18 M105,-18 L105,18" />
                    </g>
                    <g opacity={br}>
                      <Callout x={965} y={800} size={64} text="18 INCHES" />
                    </g>
                  </g>
                )}
              </Stage>
            </AbsoluteFill>
          )}
          {/* eyepiece crosshair */}
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <path d="M960,90 L960,240 M960,840 L960,990 M510,540 L660,540 M1260,540 L1410,540" stroke={ink.mustard} strokeWidth={4} opacity={0.7} />
          </svg>
        </AbsoluteFill>
      </Iris>
      {/* brass collar of the eyepiece filling the dark */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <circle cx={960} cy={540} r={530} fill="none" stroke={ink.navy} strokeWidth={60} opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
