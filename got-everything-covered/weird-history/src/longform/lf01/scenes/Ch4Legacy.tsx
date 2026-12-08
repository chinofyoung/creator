import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Banknote } from "../../figures/Poyais";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { DeskTexture, NoteShadow, Vignette } from "../parts/noteParts";
import { MapPin } from "../parts/AtlanticMap";
import { Glint } from "../parts/ch2Props";
import { amGeo, AmericasMap } from "../parts/ch4Map";

/** 4.9 the banknote again (matches the cold open's C.4 hold exactly); 4.9a new nations appear, and Poyais fits right in. */

const CX = 960;
const CY = 540;

/** 4.9 "He was never punished for Poyais." The same note, the same desk, the same slow hold as C.4. */
export const B49Note: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const cam = camAt(
    [
      [0, { x: CX - 30, y: CY - 10, scale: 1.0 }],
      [96, { x: CX, y: CY + 6, scale: 1.1 }],
    ],
    f,
    Easing.inOut(Easing.sin),
  );
  const dark = lerpF(f, [0, 80], [0.35, 0.85]);
  return (
    <Stage cam={cam} bg={ink.navy} overlay={<Vignette strength={dark} />}>
      <DeskTexture />
      <g transform={`translate(${CX},${CY}) rotate(-2)`}>
        <NoteShadow scale={2.4} />
        <Banknote x={0} y={0} scale={2.4} />
      </g>
    </Stage>
  );
};

type Nation = { name: string; year: string; lon: number; lat: number; dx?: number; dy?: number };
const NATIONS: Nation[] = [
  { name: "UNITED PROVINCES", year: "1816", lon: -58.4, lat: -34.6, dx: 40, dy: 40 },
  { name: "CHILE", year: "1818", lon: -70.7, lat: -33.4, dx: -70, dy: 10 },
  { name: "GRAN COLOMBIA", year: "1819", lon: -74.1, lat: 4.6, dx: 20, dy: 44 },
  { name: "MEXICO", year: "1821", lon: -99.1, lat: 19.4, dx: 0, dy: 44 },
  { name: "PERU", year: "1821", lon: -77.0, lat: -12.0, dx: 60, dy: 8 },
  { name: "BRAZIL", year: "1822", lon: -43.2, lat: -22.9, dx: 20, dy: -34 },
  { name: "CENTRAL AMERICA", year: "1823", lon: -90.5, lat: 14.6, dx: -40, dy: 44 },
  { name: "BOLIVIA", year: "1825", lon: -65.3, lat: -19.0, dx: 30, dy: -30 },
];
const POYAIS = { lon: -84.6, lat: 15.3 };
const MX = 880; // map origin in the world
const MY = 30;

/** 4.9a "Why did so many people believe him? Partly because the world really was changing that fast. New nations were appearing in South America every few years, so one more didn't sound so strange." */
export const B49aNations: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const believe = wordAt("4.9a", "believe");
  const partly = wordAt("4.9a", "Partly");
  const changing = wordAt("4.9a", "changing");
  const nations = wordAt("4.9a", "nations");
  const years = wordAt("4.9a", "years");
  const one = wordAt("4.9a", "one");
  const strange = wordAt("4.9a", "strange");
  const at = (i: number) => nations - 4 + Math.round(i * ((years + 10 - nations) / (NATIONS.length - 1)));
  const pg = (lon: number, lat: number): [number, number] => {
    const [x, y] = amGeo(lon, lat);
    return [MX + x, MY + y];
  };
  const [px, py] = pg(POYAIS.lon, POYAIS.lat);
  const cam = camAt(
    [
      [0, { x: px, y: py + 40, scale: 1.8 }],
      [believe + 10, { x: px + 20, y: py + 30, scale: 1.7 }],
      [partly + 10, { x: 1300, y: 540, scale: 1.02 }],
      [changing + 10, { x: 1280, y: 540, scale: 1.0 }],
      [nations - 8, { x: 960, y: 540, scale: 1.0 }],
      [years + 20, { x: 980, y: 540, scale: 1.02 }],
      [one + 10, { x: 950, y: 552, scale: 1.05 }],
      [404, { x: 940, y: 560, scale: 1.1 }],
    ],
    f,
  );
  const empire = 1 - lerpF(f, [changing - 4, changing + 20], [0, 1]);
  const crack = lerpF(f, [changing - 6, changing + 6], [0, 1]);
  const ledger = lerpF(f, [nations - 14, nations + 2], [0, 1], Easing.out(Easing.cubic));
  const q = Math.sin(f / 6) * 0.06 + 1;
  const ROW = 72;
  const rowY = (i: number) => 280 + i * ROW;
  const row = (i: number, year: string, name: string, t0: number, hot = false) => {
    const w = lerpF(f, [t0, t0 + 10], [0, 1]);
    if (w <= 0) return null;
    return (
      <g key={name}>
        <defs>
          <clipPath id={`lf01-row-${i}`}>
            <rect x={150} y={rowY(i) - 50} width={560 * w} height={70} />
          </clipPath>
        </defs>
        <g clipPath={`url(#lf01-row-${i})`}>
          <text x={170} y={rowY(i)} fontFamily={bodyFont} fontWeight={700} fontSize={34} letterSpacing={2} fill={hot ? ink.brick : ink.navy}>
            {year}
          </text>
          <text x={290} y={rowY(i)} fontFamily={hot ? titleFont : bodyFont} fontWeight={700} fontSize={hot ? 42 : 34} letterSpacing={3} fill={hot ? ink.brick : ink.outline}>
            {name}
          </text>
        </g>
        <path d={`M170,${rowY(i) + 18} L${170 + 520 * w},${rowY(i) + 18}`} stroke={ink.outline} strokeWidth={2} opacity={0.3} />
      </g>
    );
  };
  return (
    <Stage cam={cam}>
      <g transform={`translate(${MX},${MY})`}>
        <AmericasMap t={f} empire={empire} />
        {/* the old empires' names, struck through as they break up */}
        <g opacity={1 - lerpF(f, [changing + 10, changing + 30], [0, 1])}>
          {[
            { t: "SPANISH EMPIRE", lon: -72, lat: -12, s: 46 },
            { t: "PORTUGUESE BRAZIL", lon: -50, lat: -8, s: 30 },
          ].map((l) => {
            const [x, y] = amGeo(l.lon, l.lat);
            const w = l.t.length * l.s * 0.52;
            return (
              <g key={l.t}>
                <text x={x} y={y} textAnchor="middle" fontFamily={titleFont} fontSize={l.s} letterSpacing={5} fill={ink.paper} stroke={ink.outline} strokeWidth={6} paintOrder="stroke">
                  {l.t}
                </text>
                <path d={`M${x - w / 2},${y - l.s * 0.35} L${x - w / 2 + w * crack},${y - l.s * 0.35}`} stroke={ink.brick} strokeWidth={10} strokeLinecap="round" />
              </g>
            );
          })}
        </g>
              </g>
      {/* "?" on "believe": where Poyais will be */}
      {f < partly + 10 && (
        <text x={px} y={py + 30} textAnchor="middle" fontFamily={titleFont} fontSize={110 * q * pop(f, believe - 6, 10)} fill={ink.mustard} stroke={ink.outline} strokeWidth={8} paintOrder="stroke" opacity={1 - ramp(f, partly, 10)}>
          ?
        </text>
      )}
      {/* the new nations pop up one after another */}
      {NATIONS.map((n, i) => {
        const s = f > at(i) ? pop(f, at(i), 10) : 0;
        if (s <= 0.01) return null;
        const [x, y] = pg(n.lon, n.lat);
        return (
          <g key={n.name}>
            <g transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}>
              <MapPin x={x} y={y} t={f + i * 7} />
              <text x={x + (n.dx ?? 0)} y={y + (n.dy ?? 0)} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={24} letterSpacing={2} fill={ink.paper} stroke={ink.outline} strokeWidth={7} paintOrder="stroke">
                {n.name}
              </text>
            </g>
          </g>
        );
      })}
      {/* ... and one more */}
      {f > one - 2 && (
        <g transform={`translate(${px},${py}) scale(${pop(f, one - 2, 12)}) translate(${-px},${-py})`}>
          <circle cx={px} cy={py} r={22} fill={ink.mustard} stroke={ink.outline} strokeWidth={6} />
          <text x={px + 70} y={py - 30} textAnchor="middle" fontFamily={titleFont} fontSize={40} letterSpacing={4} fill={ink.mustard} stroke={ink.outline} strokeWidth={8} paintOrder="stroke">
            POYAIS
          </text>
        </g>
      )}
      <Glint x={px + 20} y={py - 20} f={f} at={strange} r={40} />
      {/* the ledger of new nations */}
      {ledger > 0 && (
        <g transform={`translate(${(1 - ledger) * -900},0)`}>
          <Plate d="M110,120 L760,120 L760,1000 L110,1000Z" fill={ink.paper} w={8} off={5} ht="ht-khaki" htOpacity={0.2} />
          <rect x={130} y={140} width={610} height={840} fill="none" stroke={ink.navy} strokeWidth={3} />
          <text x={435} y={220} textAnchor="middle" fontFamily={titleFont} fontSize={60} letterSpacing={6} fill={ink.brick}>
            NEW NATIONS
          </text>
          {NATIONS.map((n, i) => row(i, n.year, n.name, at(i)))}
          {row(NATIONS.length, "1822", "POYAIS", one - 2, true)}
        </g>
      )}
    </Stage>
  );
};
