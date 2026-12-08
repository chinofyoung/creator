import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { bodyFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { ParentScale, Plate } from "../../../kit/figures/shared";
import { Tag } from "../../kit/Tag";
import { Herschel, HERSCHEL_EYE } from "../../figures/MoonHoaxPeople";
import { CapeObservatory, HERSCHEL_EYEPIECE, HerschelTelescope } from "../../figures/MoonPlaces";
import { CalendarPage, LetterPile, SunPage } from "../../figures/NewsProps";
import { SailingShip } from "../../figures/Ships";
import { alongRoute, DottedRoute } from "../parts/route";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, Stage } from "../parts/stage";
import { NightSky } from "../parts/nightParts";
import { Globe, GlobePin, project } from "../parts/globe";

/** 1.6 globe spin NY -> Cape; 1.7 Herschel at the telescope; 1.8 real/respected, then the slow ship; 1.8a unread mail; 1.9 the pencil. */

const NY: [number, number] = [-74, 40.7];
const CAPE: [number, number] = [18.4, -34];

/** 1.6 "Meanwhile, on the other side of the world, the most famous astronomer in Britain was at work." */
export const B16Globe: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const world = wordAt("1.6", "world");
  const p = lerpF(f, [8, world + 70], [0, 1], Easing.inOut(Easing.cubic));
  const lon0 = NY[0] + (CAPE[0] - NY[0]) * p;
  const lat0 = 36 + (CAPE[1] - 36) * p;
  const R = 430;
  const GX = 960;
  const GY = 560;
  const ny = project(NY[0], NY[1], lon0, lat0, R);
  const cape = project(CAPE[0], CAPE[1], lon0, lat0, R);
  const cam = camAt(
    [
      [0, { x: 960, y: 540, scale: 1.0 }],
      [182, { x: 960, y: 560, scale: 1.1 }],
    ],
    f,
  );
  return (
    <Stage cam={cam} bg={ink.navy}>
      <NightSky w={1920} h={1080} f={f} />
      <Globe x={GX} y={GY} r={R} lon0={lon0} lat0={lat0} />
      <GlobePin x={GX + ny[0]} y={GY + ny[1]} vis={ny[2]} label="NEW YORK" f={f} />
      <GlobePin x={GX + cape[0]} y={GY + cape[1]} vis={cape[2]} label="CAPE OF GOOD HOPE" f={f} dy={58} />
    </Stage>
  );
};

/** Telescope + Herschel on its observing stage, lined up so his eye meets HERSCHEL_EYEPIECE. */
const T = 1.5;
const TX = 1250;
const TY = 828;
const HS = (80 * T) / -HERSCHEL_EYE[1];
const EYE = [TX + HERSCHEL_EYEPIECE[0] * T, TY + HERSCHEL_EYEPIECE[1] * T];

/** 1.7 "Sir John Herschel had sailed to the Cape of Good Hope, in South Africa, to map the stars of the southern sky." */
export const B17Cape: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const cape = wordAt("1.7", "Cape");
  const map = wordAt("1.7", "map");
  const stars = wordAt("1.7", "stars");
  const cam = camAt(
    [
      [0, { x: 1180, y: 480, scale: 1.55 }],
      [cape - 6, { x: 960, y: 540, scale: 1.0 }],
      [map - 4, { x: 1000, y: 500, scale: 1.04 }],
      [211, { x: 1350, y: 430, scale: 1.75 }],
    ],
    f,
  );
  // charted stars get little mustard rings as he "maps" them
  const charted = [
    [420, 150],
    [700, 260],
    [980, 120],
    [1240, 210],
    [1560, 110],
  ];
  return (
    <Stage cam={cam} bg={ink.navy} overlay={<div style={{ opacity: lerpF(f, [map + 4, map + 16], [1, 0]) }}><Tag text="CAPE OF GOOD HOPE, 1834" x={600} y={140} enterFrame={cape} fontSize={52} /></div>}>
      <CapeObservatory width={1920} height={1080} t={(f / 90) % 1} telescope={false} />
      <ParentScale.Provider value={1}>
        <HerschelTelescope x={TX} y={TY} scale={T} />
        <Herschel x={EYE[0] - HERSCHEL_EYE[0] * HS} y={EYE[1] - HERSCHEL_EYE[1] * HS} scale={HS} pose="observe" />
      </ParentScale.Provider>
      {charted.map(([x, y], i) => {
        const p = pop(f, stars + i * 6, 10);
        return p > 0 ? (
          <g key={i}>
            <circle cx={x} cy={y} r={26 * p} fill="none" stroke={ink.mustard} strokeWidth={5} strokeDasharray="8 6" />
            {i > 0 && <path d={`M${charted[i - 1][0]},${charted[i - 1][1]} L${charted[i - 1][0] + (x - charted[i - 1][0]) * Math.min(1, p)},${charted[i - 1][1] + (y - charted[i - 1][1]) * Math.min(1, p)}`} stroke={ink.mustard} strokeWidth={3} strokeDasharray="6 8" opacity={0.7} />}
          </g>
        ) : null;
      })}
    </Stage>
  );
};

const CheckPlate: React.FC<{ x: number; y: number; p: number; text: string }> = ({ x, y, p, text }) =>
  p <= 0 ? null : (
    <g transform={`translate(${x},${y}) scale(${p}) rotate(-3)`}>
      <Plate d="M-200,-46 L200,-46 L200,46 L-200,46Z" fill={ink.mustard} w={6} off={4} ht="ht-khaki" htOpacity={0.3} />
      <text x={-30} y={18} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={48} letterSpacing={6} fill={ink.outline}>
        {text}
      </text>
      <path d="M128,2 L148,22 L184,-22" stroke={ink.brick} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );

/** 1.8 "He was real, he was respected, and he was very, very far away. News from South Africa took months to reach New York." */
export const B18FarAway: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const real = wordAt("1.8", "real");
  const resp = wordAt("1.8", "respected");
  const very = wordAt("1.8", "very", 1);
  const away = wordAt("1.8", "away");
  const news = wordAt("1.8", "News");
  const months = wordAt("1.8", "months");
  const GX = 1920 + 920;
  const GY = 560;
  const R = 470;
  const LON0 = -28;
  const LAT0 = 3;
  const route: [number, number][] = (
    [CAPE, [5, -22], [-14, -4], [-32, 14], [-52, 28], NY] as [number, number][]
  ).map(([lo, la]) => {
    const [x, y] = project(lo, la, LON0, LAT0, R);
    return [GX + x, GY + y];
  });
  const prog = lerpF(f, [news - 6, 268], [0, 1], Easing.inOut(Easing.sin));
  const ship = alongRoute(route, prog);
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.08 }],
      [very - 4, { x: 1000, y: 540, scale: 1.14 }],
      [very + 22, { x: GX + 120, y: 540, scale: 1.0 }],
      [273, { x: GX + 140, y: 560, scale: 1.06 }],
    ],
    f,
  );
  const ny = project(NY[0], NY[1], LON0, LAT0, R);
  const cape = project(CAPE[0], CAPE[1], LON0, LAT0, R);
  const months3 = ["JUNE", "JULY", "AUGUST", "SEPTEMBER"];
  const tears = months3.map((_, i) => lerpF(f, [months - 30 + i * 22, months - 14 + i * 22], [0, 1]));
  return (
    <Stage cam={cam} world={[3840, 1080]} bg={ink.navy}>
      <g transform="translate(1920,0)">
        <NightSky w={1920} h={1080} f={f} />
      </g>
      {/* ---- portrait (0..1920) ---- */}
      <rect x={-200} y={-200} width={2120} height={1480} fill={ink.paper} />
      <rect x={-200} y={-200} width={2120} height={1480} fill="url(#ht-khaki)" opacity={0.3} />
      <ellipse cx={720} cy={560} rx={330} ry={430} fill={ink.navy} stroke={ink.outline} strokeWidth={10} />
      <ellipse cx={720} cy={560} rx={300} ry={400} fill="none" stroke={ink.mustard} strokeWidth={6} />
      <Herschel x={720} y={960} scale={2.2} pose="observe" />
      <CheckPlate x={1340} y={420} p={pop(f, real, 10)} text="REAL" />
      <CheckPlate x={1340} y={580} p={pop(f, resp, 10)} text="RESPECTED" />
      {/* ---- the globe (1920..3840) ---- */}
      <Globe x={GX} y={GY} r={R} lon0={LON0} lat0={LAT0} id="lf02-globe-18" />
      <DottedRoute pts={route} progress={lerpF(f, [away - 10, away + 20], [0, 1])} width={9} />
      <GlobePin x={GX + ny[0]} y={GY + ny[1]} vis={1} label="NEW YORK" f={f} dx={-20} />
      <GlobePin x={GX + cape[0]} y={GY + cape[1]} vis={1} label="CAPE TOWN" f={f} dy={60} />
      {prog > 0 && <SailingShip x={ship.x} y={ship.y + 8} scale={0.16} facing={ship.deg > 90 || ship.deg < -90 ? "left" : "right"} pitch={(f / 50) % 1} sea={false} />}
      {/* calendar pages tearing away for "took months" */}
      {[...months3].reverse().map((m, ri) => {
        const i = months3.length - 1 - ri;
        return <CalendarPage key={m} x={3560} y={340} scale={0.95} month={m} tear={i === months3.length - 1 ? 0 : tears[i]} />;
      })}
    </Stage>
  );
};

/** End pose of 1.8a = start of 1.9. */
const MAIL_END = { x: 1120, y: 560, scale: 1.3 };
const HX = 1080;
const HY = 1010;

/** Herschel under the stars beside his telescope, the unread mail piling at his feet. */
const MailScene: React.FC<{ f: number; letters: number; sun: number; children?: React.ReactNode }> = ({ f, letters, sun, children }) => (
  <>
    <CapeObservatory width={1920} height={1080} t={(f / 90) % 1} pan={0} telescope={false} />
    <ParentScale.Provider value={1}>
      <HerschelTelescope x={520} y={900} scale={1.75} />
    </ParentScale.Provider>
    <Herschel x={HX} y={HY} scale={1.9} pose="observe" facing="left" />
    <LetterPile x={1370} y={1012} scale={0.85} count={letters} />
    {sun > 0 && <SunPage x={1380} y={1004 - letters * 7.7 - 30} scale={0.2 * sun} rot={-74} day={0} />}
    {children}
  </>
);

/** 1.8a "And he really was busy. He had set up a twenty-one-foot telescope near Cape Town, and he was not reading New York papers." */
export const B18aMail: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const tele = wordAt("1.8a", "telescope");
  const reading = wordAt("1.8a", "reading");
  const cam = camAt(
    [
      [0, { x: 1080, y: 520, scale: 1.2 }],
      [tele - 20, { x: 960, y: 540, scale: 1.06 }],
      [tele + 40, { x: 940, y: 520, scale: 1.08 }],
      [reading - 10, { x: 1090, y: 580, scale: 1.2 }],
      [261, MAIL_END],
    ],
    f,
  );
  const letters = 3 + Math.floor(lerpF(f, [0, 250], [0, 14]));
  return (
    <Stage cam={cam} bg={ink.navy}>
      <MailScene f={f} letters={letters} sun={pop(f, reading, 10)} />
    </Stage>
  );
};

/** 1.9 "Which made him perfect." Hold on Herschel; a tiny pencil appears over him and starts to sketch. */
export const B19Pencil: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const perfect = wordAt("1.9", "perfect");
  const cam = camAt(
    [
      [0, MAIL_END],
      [80, { x: 1110, y: 520, scale: 1.42 }],
    ],
    f,
    Easing.inOut(Easing.sin),
  );
  const p = pop(f, perfect - 14, 12);
  const wig = Math.sin(f / 2.2) * 10;
  const ring = lerpF(f, [perfect, 78], [0, 1]);
  return (
    <Stage cam={cam} bg={ink.navy}>
      <MailScene f={f} letters={17} sun={1}>
        {/* the pencil's dotted outline creeping round him */}
        <ellipse cx={HX - 10} cy={HY - 320} rx={230} ry={380} fill="none" stroke={ink.mustard} strokeWidth={6} pathLength={100} strokeDasharray={`${ring * 100} 100`} strokeLinecap="round" opacity={ring > 0 ? 1 : 0} />
        {p > 0 && (
          <g transform={`translate(${HX + 40 + wig},${HY - 720 + wig * 0.4}) rotate(28) scale(${p})`}>
            <Plate d="M-14,-110 L14,-110 L14,40 L-14,40Z" fill={ink.mustard} w={5} off={3} />
            <Plate d="M-14,-130 L14,-130 L14,-110 L-14,-110Z" fill={ink.brick} w={5} off={0} />
            <Plate d="M-14,40 L14,40 L0,80Z" fill={ink.skin} w={5} off={0} />
            <path d="M-4,68 L0,80 L4,68Z" fill={ink.outline} />
          </g>
        )}
      </MailScene>
    </Stage>
  );
};
