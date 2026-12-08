import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { Sunburst } from "../../../kit/Sunburst";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { DocStamp } from "../../kit/DocStamp";
import { Banknote, Bond, PoyaisFlag } from "../../figures/Poyais";
import { Investor } from "../../figures/Regency";
import { PoyaisCrest } from "../../figures/lfShared";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { CoinStack } from "../parts/coldParts";
import { DeskTexture, NoteShadow } from "../parts/noteParts";
import { OvalFrame, TinySoldier, Wallpaper } from "../parts/ch1Props";
import { PoyaisMap } from "../parts/PoyaisMap";
import { Certificate, Table, WorldStamp } from "../parts/ch2Props";
import { HallBanner } from "../parts/ch2Town";

/** 2.10 the trappings of a state; 2.10a commissions and titles for sale; 2.10b the paperwork. */

/** 2.10 "It had a government, an army, its own flag and its own money." A frieze panned left to right, one item per word. */
export const B210State: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const gov = wordAt("2.10", "government");
  const army = wordAt("2.10", "army");
  const flag = wordAt("2.10", "flag");
  const money = wordAt("2.10", "money");
  const cam = camAt(
    [
      [0, { x: 760, y: 560, scale: 1.08 }],
      [gov + 20, { x: 780, y: 540, scale: 1.0 }],
      [army + 4, { x: 1760, y: 540, scale: 1.0 }],
      [flag + 4, { x: 2700, y: 540, scale: 1.0 }],
      [money + 4, { x: 3460, y: 540, scale: 1.0 }],
      [148, { x: 3500, y: 540, scale: 1.05 }],
    ],
    f,
  );
  const ministers = ["FINANCE", "WAR", "WORKS", "FOREIGN AFFAIRS"];
  const tints = ["navy", "brick", "khaki", "navy"] as const;
  const march = lerpF(f, [army - 16, 148], [0, 1]);
  const raise = lerpF(f, [flag - 10, flag + 24], [0, 1], Easing.out(Easing.cubic));
  return (
    <Stage cam={cam} world={[4200, 1080]}>
      <rect x={-300} y={-300} width={4800} height={1700} fill={ink.paper} />
      {[
        [760, -300, 1260],
        [1760, 1260, 2230],
        [2700, 2230, 3080],
        [3460, 3080, 4500],
      ].map(([cx, x0, x1], i) => (
        <g key={cx}>
          <defs>
            <clipPath id={`lf01-frieze${i}`}>
              <rect x={x0} y={-300} width={x1 - x0} height={1300} />
            </clipPath>
          </defs>
          <g clipPath={`url(#lf01-frieze${i})`}>
            <g transform={`rotate(${f * 0.1} ${cx} 1000)`}>
              <Sunburst cx={cx} cy={1000} rays={20} color={i % 2 ? ink.mustard : ink.khaki} altColor={ink.paper} radius={1600} />
            </g>
          </g>
          {i > 0 && <path d={`M${x0},-300 L${x0},1000`} stroke={ink.outline} strokeWidth={7} />}
        </g>
      ))}
      <rect x={-300} y={900} width={4800} height={500} fill={ink.navy} stroke={ink.outline} strokeWidth={7} />
      <rect x={-300} y={900} width={4800} height={500} fill="url(#ht-navy)" opacity={0.5} />
      {/* the government: ministers on a dais */}
      <Plate d="M120,900 L1420,900 L1400,840 L140,840Z" fill={ink.khaki} w={7} off={3.5} ht="ht-khaki" htOpacity={0.6} />
      {ministers.map((m, i) => {
        const p = pop(f, Math.max(2, gov - 12) + i * 5, 10);
        return p > 0 ? (
          <g key={m}>
            <g transform={`translate(${280 + i * 330},840) scale(1,${p}) translate(${-(280 + i * 330)},-840)`}>
              <Investor x={280 + i * 330} y={840} scale={1.3} facing={i < 2 ? "right" : "left"} tint={tints[i]} spectacles={i === 0} />
              <path d={`M${280 + i * 330 - 36},${840 - 230 * 1.3} L${280 + i * 330 + 40},${840 - 120 * 1.3}`} stroke={ink.brick} strokeWidth={16} />
            </g>
            <g transform={`translate(${280 + i * 330},985) scale(${p})`}>
              <Plate d="M-150,-52 L150,-52 L150,52 L-150,52Z" fill={ink.paper} w={6} off={3} />
              <text y={-14} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={22} letterSpacing={4} fill={ink.outline}>
                MINISTER OF
              </text>
              <text y={30} textAnchor="middle" fontFamily={titleFont} fontSize={m.length > 8 ? 30 : 38} letterSpacing={2} fill={ink.brick}>
                {m}
              </text>
            </g>
          </g>
        ) : null;
      })}
      {/* the army: a toy parade marching right */}
      {Array.from({ length: 9 }, (_, i) => {
        const x = 1140 + i * 130 + march * 420;
        const bob = Math.abs(Math.sin(f / 5 + i * 0.6)) * 12;
        return f >= army - 16 ? <TinySoldier key={i} x={x} y={890 - bob} s={1.45} coat={i === 0 ? ink.brick : ink.navy2} cheer={i === 0 ? 0.4 : 0} /> : null;
      })}
      {/* the flag */}
      <path d="M2700,900 L2700,330" stroke={ink.outline} strokeWidth={16} />
      <path d="M2700,900 L2700,330" stroke={ink.khaki} strokeWidth={7} />
      <circle cx={2700} cy={322} r={14} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
      <g transform={`translate(0,${(1 - raise) * 440})`}>
        <PoyaisFlag x={2706} y={340} scale={1.5} wave={(f / 50) % 1} pole={false} />
      </g>
      {/* the money */}
      {[-2, -1, 0, 1, 2].map((k, i) => {
        const p = pop(f, money - 6 + i * 3, 10);
        return p > 0 ? (
          <g key={k} transform={`translate(${3460 + k * 70},${640 + Math.abs(k) * 20}) rotate(${k * 12 * p}) scale(${p})`}>
            <NoteShadow scale={0.95} />
            <Banknote x={0} y={0} scale={0.95} />
          </g>
        ) : null;
      })}
      <HallBanner x={760} y={170} text="A GOVERNMENT" p={ramp(f, gov - 4, 12)} size={52} />
      <HallBanner x={1760} y={170} text="AN ARMY" p={ramp(f, army - 4, 12)} size={52} />
      <HallBanner x={2700} y={170} text="ITS OWN FLAG" p={ramp(f, flag - 4, 12)} size={52} />
      <HallBanner x={3460} y={170} text="ITS OWN MONEY" p={ramp(f, money - 4, 12)} size={52} />
    </Stage>
  );
};

/** An officer's plumed bicorne (navy, brick plume, mustard cockade), centred on its brim at (x,y). */
const PlumedHat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Plate d="M-30,-40 Q-10,-150 40,-170 Q10,-110 20,-40Z" fill={ink.brick} w={6} off={3} ht="ht-brick" htOpacity={0.4} />
    <Plate d="M-90,0 Q-60,-70 0,-72 Q60,-70 90,0 Q0,-20 -90,0Z" fill={ink.navy} w={6} off={3} ht="ht-navy" htOpacity={0.4} />
    <path d="M-90,0 Q0,-20 90,0" stroke={ink.mustard} strokeWidth={8} fill="none" />
    <circle cx={10} cy={-40} r={14} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
  </g>
);

/** The friend in his new commission: the top hat he raises is masked out and the plumed hat rides in his hand instead. */
const Officer: React.FC<{ x: number; y: number; s: number; facing: "left" | "right"; on: number; id: string }> = ({ x, y, s, facing, on, id }) => {
  const d = facing === "right" ? 1 : -1;
  if (on <= 0) return <Investor x={x} y={y} scale={s} facing={facing} pose="stand" tint="khaki" />;
  const hx = x + d * 64 * s;
  const hy = y - 318 * s;
  const lo = Math.min(x + d * 8 * s, x + d * 150 * s);
  return (
    <g>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x={x - 600} y={y - 900} width={1200} height={1100}>
          <rect x={x - 600} y={y - 900} width={1200} height={1100} fill="white" />
          <rect x={lo} y={y - 520 * s} width={142 * s} height={192 * s} fill="black" />
        </mask>
      </defs>
      <g mask={`url(#${id})`}>
        <Investor x={x} y={y} scale={s} facing={facing} pose="cheer" tint="khaki" />
      </g>
      <g transform={`translate(${hx},${hy + (1 - on) * 60}) rotate(${d * -8}) scale(${d},1)`}>
        <PlumedHat x={0} y={0} s={(s / 1.55) * 1.15} />
      </g>
    </g>
  );
};

/** 2.10a "He even sold commissions in the Poyais army, and handed out grand titles to his friends." */
export const B210aTitles: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const sold = wordAt("2.10a", "sold");
  const comm = wordAt("2.10a", "commissions");
  const army = wordAt("2.10a", "army");
  const titles = wordAt("2.10a", "titles");
  const friends = wordAt("2.10a", "friends");
  const cam = camAt(
    [
      [0, { x: 620, y: 600, scale: 1.2 }],
      [army - 10, { x: 760, y: 580, scale: 1.12 }],
      [army + 14, { x: 1330, y: 520, scale: 1.12 }],
      [titles - 6, { x: 1200, y: 520, scale: 1.04 }],
      [titles + 14, { x: 900, y: 500, scale: 1.0 }],
      [181, { x: 920, y: 520, scale: 1.05 }],
    ],
    f,
  );
  const coins = lerpF(f, [sold - 12, sold + 6], [0, 1], Easing.out(Easing.cubic));
  const quill = lerpF(f, [comm, comm + 24], [0, 1]);
  const hatDown = lerpF(f, [army - 16, army + 2], [0, 1], Easing.out(Easing.back(1.6)));
  const S = 1.55;
  const ix = 1180;
  const FEET = 1010;
  const hatY = FEET - 296 * S - (1 - hatDown) * 260;
  const titleList: [string, number, number, number][] = [
    ["BARON", 260, 300, -8],
    ["COUNT", 560, 270, 4],
    ["SIR", 860, 310, -3],
  ];
  return (
    <Stage cam={cam}>
      <g transform="translate(-300,-100)">
        <Wallpaper w={2600} h={1300} base={ink.navy2} />
      </g>
      <rect x={-60} y={FEET} width={2040} height={200} fill={ink.navy} stroke={ink.outline} strokeWidth={7} />
      {/* the desk: a commission and the money that bought it */}
      <Certificate x={500} y={590} s={0.72} title="COMMISSION" sub="CAPTAIN · POYAIS ARMY" />
      <Table x0={90} x1={900} y={760} floor={FEET + 40} cloth={ink.brick} />
      <g transform={`translate(${380 + quill * 150},${700 - Math.sin(quill * 18) * 6}) rotate(-30)`} opacity={quill > 0 && quill < 1 ? 1 : 0}>
        <Plate d="M0,0 Q20,-80 60,-150 Q30,-60 6,2Z" fill={ink.paper} w={5} off={2} />
      </g>
      <WorldStamp x={540} y={640} text="SOLD" f={f} at={comm + 22} size={64} rot={-12} />
      <g transform={`translate(${1000 - coins * 220},0)`} opacity={coins}>
        <CoinStack x={0} y={790} n={6} r={56} />
        <CoinStack x={120} y={790} n={4} r={56} />
      </g>
      {/* the mirror and a friend trying on the hat */}
      <OvalFrame x={1620} y={540} rx={220} ry={320} id="lf01-mirror" bg={ink.navy}>
        <rect x={-240} y={-340} width={480} height={680} fill={ink.paper} opacity={0.25} />
        <Officer x={-10} y={400} s={1.35} facing="left" on={hatDown} id="lf01-officer-m" />
        <path d="M-150,-260 L-60,-300 M-170,-200 L-120,-220" stroke={ink.paper} strokeWidth={10} strokeLinecap="round" opacity={0.6} />
      </OvalFrame>
      <Officer x={ix} y={FEET} s={S} facing="right" on={hatDown} id="lf01-officer" />
      {/* titles handed out */}
      {titleList.map(([t, x, y, r], i) => {
        const p = pop(f, titles + i * 8, 10);
        return p > 0 ? <Certificate key={t} x={x} y={y} s={0.5 * p} rot={r} head="BY ORDER OF GREGOR I" title={t} sub="OF POYAIS" tint={ink.brick} /> : null;
      })}
    </Stage>
  );
};

/** 2.10b "And there was paperwork for everything: maps, proclamations and a coat of arms, all printed to look official." */
export const B210bPaperwork: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const paper = wordAt("2.10b", "paperwork");
  const maps = wordAt("2.10b", "maps");
  const procs = wordAt("2.10b", "proclamations");
  const coat = wordAt("2.10b", "coat");
  const printed = wordAt("2.10b", "printed");
  const official = wordAt("2.10b", "official");
  const cam = camAt(
    [
      [0, { x: 960, y: 520, scale: 1.12 }],
      [maps, { x: 760, y: 540, scale: 1.08 }],
      [coat - 4, { x: 1180, y: 520, scale: 1.18 }],
      [coat + 2, { x: 1180, y: 528, scale: 1.24 }],
      [printed, { x: 980, y: 560, scale: 1.04 }],
      [236, { x: 960, y: 550, scale: 1.0 }],
    ],
    f,
  );
  const slide = (at: number) => lerpF(f, [at - 10, at + 6], [0, 1], Easing.out(Easing.back(1.2)));
  const stampDown = lerpF(f, [coat - 10, coat], [0, 1], Easing.in(Easing.quad));
  const stampUp = lerpF(f, [coat + 6, coat + 26], [0, 1], Easing.inOut(Easing.cubic));
  const stampY = -240 + stampDown * 240 - stampUp * 700;
  const inked = f >= coat;
  const loose = [
    [260, 230, -14],
    [1650, 260, 10],
    [1700, 860, -6],
  ];
  return (
    <Stage cam={cam} bg={ink.navy} overlay={<DocStamp text="OFFICIAL" x={1500} y={880} rotate={-10} enterFrame={official} fontSize={80} />}>
      <DeskTexture />
      {loose.map(([x, y, r], i) => {
        const p = slide(paper + i * 5);
        return <Certificate key={i} x={x + (1 - p) * (i % 2 ? 600 : -600)} y={y} s={0.6} rot={r} head="STATE OF POYAIS" title={["DECREE", "CHARTER", "PATENT"][i]} seal={i !== 1} />;
      })}
      <PoyaisMap x={90} y={420} unroll={lerpF(f, [maps - 6, maps + 26], [0, 1], Easing.out(Easing.cubic))} scale={0.95} rot={-3} />
      {[0, 1].map((i) => {
        const p = slide(procs + i * 7);
        return <Certificate key={i} x={1060 + i * 220} y={300 + i * 30 + (1 - p) * -700} s={0.68} rot={i ? 7 : -4} head="BY ORDER OF GREGOR I" title="PROCLAMATION" sub="TO THE PEOPLE OF POYAIS" />;
      })}
      {/* the coat of arms, stamped */}
      <g transform="translate(1180,650)">
        {inked && (
          <g opacity={0.95}>
            <circle r={150} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
            <PoyaisCrest r={120} w={6} off={3} />
          </g>
        )}
        {stampUp < 1 && (
          <g transform={`translate(0,${stampY})`}>
            <Plate d="M-170,-20 L170,-20 L170,20 L-170,20Z" fill={ink.brick} w={7} off={3.5} />
            <Plate d="M-120,-20 L120,-20 L100,-90 L-100,-90Z" fill={ink.khaki} w={7} off={3.5} ht="ht-khaki" htOpacity={0.5} />
            <Plate d="M-30,-90 L30,-90 L30,-260 L-30,-260Z" fill={ink.khaki} w={7} off={3.5} />
            <Plate d="M-80,-260 Q-80,-340 0,-344 Q80,-340 80,-260Z" fill={ink.brick} w={7} off={3.5} ht="ht-brick" htOpacity={0.4} />
          </g>
        )}
      </g>
      {/* printed: a note and a bond */}
      {(() => {
        const p = slide(printed);
        return (
          <g>
            <g transform={`translate(${520},${900 + (1 - p) * 400}) rotate(-6)`}>
              <NoteShadow scale={0.9} />
              <Banknote x={0} y={0} scale={0.9} />
            </g>
            <Bond x={880} y={880 + (1 - slide(printed + 6)) * 500} scale={0.6} rot={5} />
          </g>
        );
      })()}
    </Stage>
  );
};
