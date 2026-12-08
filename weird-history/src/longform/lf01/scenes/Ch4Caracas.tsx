import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Londoner } from "../../../kit/figures/Londoner";
import { Tag } from "../../kit/Tag";
import { MacGregor } from "../../figures/MacGregor";
import { SailingShip } from "../../figures/Ships";
import { Clerk } from "../../figures/Regency";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { alongRoute, AtlanticMap, DEFAULT_LABELS, DottedRoute, geo, MAP_H, MAP_W, MapPin } from "../parts/AtlanticMap";
import { OvalFrame, Standard, TinySoldier, Wallpaper } from "../parts/ch1Props";
import { CallOut, Certificate, Glint, ThoughtCloud } from "../parts/ch2Props";
import { CoinStack } from "../parts/coldParts";
import { Palm, Puff } from "../parts/ch1Land";
import { Vignette } from "../parts/noteParts";
import { BrassPlate } from "../parts/ch4Paris";
import { Avila, Bunting, Candle, CaracasCathedral, CoffinParty, ColonialRow, MourningBow } from "../parts/ch4Caracas";

/** 4.7 to Caracas, 1838: citizenship, rank, pension; 4.7a Josefa's portrait with a black ribbon; 4.8 the funeral, 1845. */

const ROUTE: [number, number][] = [geo(-4, 50), geo(-14, 44), geo(-30, 32), geo(-48, 20), geo(-60, 13.5), geo(-66.9, 11.2)];
const PLAZA = 900;

const VoyageMap: React.FC<{ f: number }> = ({ f }) => {
  const ven = wordAt("4.7", "Venezuela");
  const p = lerpF(f, [4, ven + 6], [0, 1], Easing.inOut(Easing.sin));
  const ship = alongRoute(ROUTE, p);
  const [bx, by] = geo(-8, 48);
  const [cx, cy] = geo(-66.9, 10.5);
  const cam = camAt(
    [
      [0, { x: bx, y: by, scale: 1.0 }],
      [34, { x: geo(-34, 32)[0], y: geo(-34, 32)[1], scale: 0.78 }],
      [ven + 6, { x: cx, y: cy - 60, scale: 1.1 }],
      [110, { x: cx, y: cy - 40, scale: 1.4 }],
    ],
    f,
  );
  return (
    <Stage cam={cam} world={[MAP_W, MAP_H]} overlay={<Tag text="CARACAS, 1838" x={1420} y={150} enterFrame={ven} />}>
      <AtlanticMap t={f} labels={[...DEFAULT_LABELS, { text: "VENEZUELA", lon: -66, lat: 7.5, size: 30 }]} />
      <DottedRoute pts={ROUTE} progress={p} />
      {f > ven && <MapPin x={cx} y={cy} label="CARACAS" t={f} dy={56} />}
      <SailingShip x={ship.x} y={ship.y + 30} scale={0.42} facing="left" sea={false} pitch={(f / 40) % 1} />
    </Stage>
  );
};

const Plaza: React.FC<{ f: number }> = ({ f }) => {
  const remembered = wordAt("4.7", "remembered");
  const war = wordAt("4.7", "war");
  const he = wordAt("4.7", "He", 2);
  const cit = wordAt("4.7", "citizenship");
  const rank = wordAt("4.7", "general's");
  const partial = wordAt("4.7", "partial");
  const pension = wordAt("4.7", "pension");
  const cam = camAt(
    [
      [90, { x: 960, y: 520, scale: 1.04 }],
      [war - 4, { x: 900, y: 500, scale: 1.08 }],
      [remembered + 8, { x: 820, y: 430, scale: 1.16 }],
      [cit + 6, { x: 980, y: 560, scale: 1.12 }],
      [rank + 10, { x: 800, y: 520, scale: 1.28 }],
      [pension + 10, { x: 960, y: 580, scale: 1.14 }],
      [320, { x: 970, y: 580, scale: 1.18 }],
    ],
    f,
  );
  const cloud = lerpF(f, [war, remembered], [0, 1], Easing.out(Easing.back(1.2))) * (1 - ramp(f, he - 6, 12));
  const cert = f > cit - 6 ? pop(f, cit - 6, 12) : 0;
  const MX = 720;
  return (
    <Stage cam={cam}>
      <rect x={-300} y={-300} width={2520} height={1700} fill={ink.mustard} />
      <g transform={`rotate(${f * 0.1} 960 300)`}>
        <Sunburst cx={960} cy={300} rays={28} color={ink.mustard} altColor={ink.paper} radius={1600} />
      </g>
      <Avila x0={-300} x1={2220} y={560} h={380} />
      <ColonialRow x0={-300} x1={2220} y={PLAZA - 60} s={0.9} seed={2} />
      <Bunting x0={-100} x1={900} y={340} t={f} sag={50} />
      <Bunting x0={1000} x1={2050} y={330} t={f + 30} sag={60} />
      <rect x={-300} y={PLAZA - 60} width={2520} height={700} fill={ink.khaki} stroke={ink.outline} strokeWidth={8} />
      <rect x={-300} y={PLAZA - 60} width={2520} height={700} fill="url(#ht-mustard)" opacity={0.4} />
      <Palm x={110} y={PLAZA + 40} h={560} lean={70} sway={f / 80} />
      <Palm x={1830} y={PLAZA + 40} h={600} lean={-80} sway={f / 90 + 0.3} />
      {/* townsfolk watching */}
      <Londoner x={1520} y={PLAZA + 40} scale={1.0} variant="woman" facing="left" />
      <Londoner x={1660} y={PLAZA + 50} scale={1.05} variant="man" facing="left" />
      {/* the official and the old general */}
      <Clerk x={1180} y={PLAZA + 70} scale={1.3} tint="khaki" facing="left" pose="stand" />
      <MacGregor x={MX} y={PLAZA + 70} scale={1.35} outfit="old" facing="right" pose="stand" expression={f > he ? "smug" : "neutral"} />
      {/* the memory of the war, on "remembered" */}
      <ThoughtCloud x={MX - 60} y={250} w={620} h={360} open={cloud} id="lf01-memory" tail={[MX - 10, PLAZA - 300]}>
        <rect x={-400} y={-300} width={800} height={600} fill={ink.mustard} />
        <rect x={-400} y={-300} width={800} height={600} fill="url(#ht-brick)" opacity={0.35} />
        <Standard x={130} y={150} s={0.55} t={f} />
        {[-260, -200, -140].map((tx, i) => (
          <TinySoldier key={i} x={tx + 400} y={160} s={0.5} cheer={0.5 + 0.5 * Math.sin(f / 6 + i)} />
        ))}
        <MacGregor x={-80} y={160} scale={0.6} outfit="general" pose="ride" facing="right" phase={(f / 16) % 1} />
      </ThoughtCloud>
      {/* citizenship */}
      {cert > 0.01 && <Certificate x={1000} y={640} s={0.55 * cert} rot={-4} head="REPÚBLICA DE VENEZUELA" title="CIUDADANO" sub="CARTA DE NATURALEZA · 1838" tint={ink.brick} />}
      {/* rank */}
      <CallOut x={MX - 40} y={360} text="GENERAL" p={f > rank ? pop(f, rank, 10) : 0} size={44} to={[MX + 30, PLAZA - 330]} />
      <Glint x={MX - 40} y={PLAZA - 240} f={f} at={rank + 4} r={36} />
      <Glint x={MX + 40} y={PLAZA - 290} f={f} at={rank + 10} r={30} />
      {/* a partial pension: a modest little stack */}
      {f > partial && (
        <g transform={`translate(${MX + 170},${PLAZA + 30}) scale(${pop(f, partial, 10)})`}>
          <CoinStack x={0} y={0} n={2} r={40} />
        </g>
      )}
      <CallOut x={MX + 200} y={PLAZA - 90} text="PARTIAL" p={f > pension ? pop(f, pension, 10) : 0} size={30} fill={ink.navy} />
    </Stage>
  );
};

/** 4.7 "In 1838, he moved to Venezuela, where his old war service was remembered. He was given citizenship, his general's rank, and a partial pension." */
export const B47Caracas: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const where = wordAt("4.7", "where");
  const fade = lerpF(f, [where - 12, where + 4], [0, 1]);
  return (
    <AbsoluteFill>
      {fade < 1 && <VoyageMap f={f} />}
      {fade > 0 && (
        <AbsoluteFill style={{ opacity: fade }}>
          <Plaza f={f} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** 4.7a "His wife Josefa had died that May, just before he left." Quiet: the wedding portrait from 1.5, a black ribbon. */
export const B47aJosefa: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const died = wordAt("4.7a", "died");
  const may = wordAt("4.7a", "May");
  const cam = camAt(
    [
      [0, { x: 880, y: 540, scale: 1.0 }],
      [129, { x: 930, y: 520, scale: 1.1 }],
    ],
    f,
    Easing.inOut(Easing.sin),
  );
  const ribbon = lerpF(f, [died - 16, died + 20], [0, 1], Easing.inOut(Easing.sin));
  const plate = lerpF(f, [may - 4, may + 20], [0, 1]);
  return (
    <Stage cam={cam} overlay={<Vignette strength={0.7} />}>
      <Wallpaper w={1920} h={1080} base={ink.navy2} />
      <rect x={-200} y={-200} width={2320} height={1480} fill={ink.outline} opacity={0.35} />
      <rect x={-40} y={960} width={2000} height={160} fill={ink.navy} stroke={ink.outline} strokeWidth={7} />
      <OvalFrame x={880} y={480} rx={330} ry={380} id="lf01-josefa" bg={ink.navy2}>
        <g transform="translate(0,430)">
          <rect x={-400} y={-120} width={800} height={200} fill={ink.navy} />
          <MacGregor x={-110} y={0} scale={1.45} outfit="general" pose="stand" facing="right" />
          <Londoner x={120} y={0} scale={1.45} variant="woman" pose="stand" facing="left" />
        </g>
      </OvalFrame>
      {/* the black ribbon across the frame's corner and a bow at its top */}
      <g opacity={ribbon}>
        <path d="M1170,60 L1290,60 L1290,180Z" fill={ink.outline} />
        <path d={`M1080,70 L${1080 + 230 * ribbon},${70 + 230 * ribbon}`} stroke={ink.outline} strokeWidth={46} />
      </g>
      <MourningBow x={880} y={70} s={1.1} p={ribbon} />
      <Candle x={1480} y={960} s={1.2} t={f} />
      <Candle x={290} y={960} s={1.0} t={f + 17} />
      <g opacity={plate}>
        <BrassPlate x={880} y={960} text="JOSEFA · MAY 1838" size={34} />
      </g>
    </Stage>
  );
};

/** 4.8 "Gregor MacGregor died in Caracas in 1845, and was buried with full military honours, as a hero of independence." */
export const B48Funeral: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const y45 = wordAt("4.8", "eighteen");
  const buried = wordAt("4.8", "buried");
  const honours = wordAt("4.8", "honours");
  const military = wordAt("4.8", "military");
  const hero = wordAt("4.8", "hero");
  const cam = camAt(
    [
      [0, { x: 900, y: 560, scale: 1.0 }],
      [buried, { x: 1060, y: 560, scale: 1.0 }],
      [hero, { x: 1240, y: 550, scale: 1.03 }],
      [264, { x: 1300, y: 545, scale: 1.05 }],
    ],
    f,
    Easing.inOut(Easing.sin),
  );
  const walkX = 640 + f * 1.3;
  const present = lerpF(f, [military, honours + 10], [0, 0.42]);
  const glow = lerpF(f, [hero - 20, hero + 30], [0, 1]);
  const bell = Math.sin(f / 14) * lerpF(f, [buried, buried + 30], [0, 1]);
  return (
    <Stage cam={cam} world={[2400, 1080]} overlay={<Tag text="CARACAS, 1845" x={420} y={140} enterFrame={y45} />}>
      {/* a muted evening */}
      <rect x={-300} y={-300} width={3000} height={1700} fill={ink.paper} />
      <rect x={-300} y={-300} width={3000} height={1700} fill="url(#ht-khaki)" opacity={0.55} />
      <circle cx={1560} cy={140} r={260 + 80 * glow} fill={ink.mustard} opacity={0.18 + 0.22 * glow} />
      <Avila x0={-300} x1={2700} y={560} h={360} fill={ink.navy2} />
      <ColonialRow x0={-300} x1={1100} y={PLAZA - 80} s={0.85} seed={5} />
      <CaracasCathedral x={1500} y={PLAZA - 80} s={0.95} bell={bell} />
      <ColonialRow x0={2050} x1={2700} y={PLAZA - 80} s={0.85} seed={9} />
      <rect x={-300} y={PLAZA - 80} width={3000} height={700} fill={ink.khaki} stroke={ink.outline} strokeWidth={8} />
      <rect x={-300} y={PLAZA - 80} width={3000} height={700} fill="url(#ht-navy)" opacity={0.35} />
      {/* the honour guard, lining the way to the cathedral door */}
      {Array.from({ length: 8 }, (_, i) => (
        <TinySoldier key={i} x={1200 + i * 92} y={PLAZA - 66} s={0.52} coat={ink.navy} cheer={present} facing={-1} />
      ))}
      {[0, 1, 2].map((i) => (
        <Puff key={i} x={1120 + i * 260} y={PLAZA - 200} p={lerpF(f, [honours + i * 5, honours + 50 + i * 5], [0, 1])} r={50} />
      ))}
      {/* the procession, slow */}
      {[0, 1].map((i) => (
        <TinySoldier key={`t${i}`} x={walkX - 330 + i * 110} y={PLAZA + 90} s={0.78} coat={ink.navy2} />
      ))}
      <g transform={`translate(${walkX},0) scale(-1,1) translate(${-walkX},0)`}>
        <CoffinParty x={walkX} y={PLAZA + 90} s={0.82} step={f} />
      </g>
      {[0, 1].map((i) => (
        <TinySoldier key={`l${i}`} x={walkX + 260 + i * 110} y={PLAZA + 90} s={0.78} coat={ink.navy2} />
      ))}
      <Standard x={walkX + 520} y={PLAZA + 90} s={0.5} t={f} bands={[ink.navy, ink.mustard, ink.navy]} star droop={0.65} />
      <TinySoldier x={walkX + 500} y={PLAZA + 90} s={0.78} coat={ink.navy} />
      {/* mourners in the foreground, seen from behind */}
      {[-160, 40, 220, 2060, 2260, 2450].map((hx0, i) => {
        const hx = hx0 + (i % 2) * 30;
        return (
          <g key={i}>
            <path d={`M${hx - 80},1140 Q${hx - 80},1000 ${hx},990 Q${hx + 80},1000 ${hx + 80},1140Z`} fill={ink.outline} />
            <circle cx={hx} cy={955} r={44} fill={ink.outline} />
          </g>
        );
      })}
    </Stage>
  );
};
