import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Tag } from "../../kit/Tag";
import { MacGregor } from "../../figures/MacGregor";
import { Banknote, Bond, Guidebook, Passport } from "../../figures/Poyais";
import { LandOffice } from "../../figures/PlacesProps";
import { Clerk, Investor, Settler1820 } from "../../figures/Regency";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { Clouds } from "../parts/coldParts";
import { Cobbles } from "../parts/ch2Town";
import { CallOut, Glint } from "../parts/ch2Props";
import { PoyaisMap } from "../parts/PoyaisMap";
import { NoteShadow } from "../parts/noteParts";
import { BrassPlate, Globe, ParisRow, ParisSkyline } from "../parts/ch4Paris";

/** 4.1 Paris, the new company; 4.2 the same note and book, new customers; 4.3 the passport office smells a rat. */

const STREET = 860;

/** 4.1 "In France, he started over. With new partners, he set up a company to sell Poyais land and bonds to French investors." */
export const B41Paris: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const france = wordAt("4.1", "France");
  const started = wordAt("4.1", "started");
  const partners = wordAt("4.1", "partners");
  const company = wordAt("4.1", "company");
  const land = wordAt("4.1", "land");
  const bonds = wordAt("4.1", "bonds");
  const investors = wordAt("4.1", "investors");
  const OX = 2300;
  const OS = 0.95;
  const cam = camAt(
    [
      [0, { x: 760, y: 420, scale: 1.08 }],
      [started - 4, { x: 900, y: 440, scale: 1.04 }],
      [partners - 6, { x: 1560, y: 580, scale: 1.04 }],
      [company - 8, { x: 1900, y: 560, scale: 1.04 }],
      [company + 16, { x: OX, y: 400, scale: 1.1 }],
      [land + 4, { x: OX, y: 640, scale: 1.4 }],
      [investors - 4, { x: OX + 300, y: 580, scale: 1.0 }],
      [252, { x: OX + 380, y: 570, scale: 1.04 }],
    ],
    f,
  );
  // MacGregor strolls in along the street from "started over" and tips his hat to the partners
  const walk = lerpF(f, [started - 10, partners - 4], [0, 1], Easing.out(Easing.quad));
  const mx = 1080 + walk * 330;
  const bob = walk > 0 && walk < 1 ? Math.abs(Math.sin(f / 4)) * -8 : 0;
  const pIn = (i: number) => lerpF(f, [partners + i * 6, partners + 14 + i * 6], [0, 1], Easing.out(Easing.cubic));
  const qIn = (i: number) => lerpF(f, [investors - 6 + i * 4, investors + 16 + i * 4], [0, 1], Easing.out(Easing.cubic));
  return (
    <Stage cam={cam} world={[3400, 1080]} overlay={<div style={{ opacity: 1 - ramp(f, partners - 20, 14) }}><Tag text="PARIS, 1824" x={420} y={140} enterFrame={france} /></div>}>
      <rect x={-400} y={-500} width={4200} height={1700} fill={ink.paper} />
      <rect x={-400} y={-500} width={4200} height={1700} fill="url(#ht-mustard)" opacity={0.3} />
      <Clouds x0={-200} t={f} />
      <Clouds x0={1700} t={f * 0.8} />
      <ParisSkyline x0={-400} x1={3800} y={560} ndX={760} domeX={2900} />
      <ParisRow x0={-400} x1={3800} y={STREET} s={0.85} seed={3} skip={[OX - 420, OX + 420]} />
      <LandOffice x={OX} y={STREET} scale={OS} sign="NOUVELLE NEUSTRIE" price={false} />
      {/* the company's board over the roofline, on "company" */}
      {f >= company && <path d={`M${OX - 300},${STREET - 572} l0,-60 M${OX + 300},${STREET - 572} l0,-60`} stroke={ink.outline} strokeWidth={10} />}
      <BrassPlate x={OX} y={STREET - 650} text="COMPAGNIE DE LA NOUVELLE NEUSTRIE" size={40} p={pop(f, company, 12)} fill={ink.navy} color={ink.mustard} />
      {/* what's for sale, in the windows: the map on "land", the bond on "bonds" */}
      {f >= land - 2 && <PoyaisMap x={OX - 200 * OS} y={STREET - 176 * OS} scale={0.26 * pop(f, land - 2, 10)} rot={-3} />}
      {f >= bonds - 2 && <Bond x={OX + 200 * OS} y={STREET - 176 * OS} scale={0.4 * pop(f, bonds - 2, 10)} rot={3} />}
      <Glint x={OX + 230} y={STREET - 250} f={f} at={bonds + 6} r={34} />
      <Cobbles x0={-400} x1={3800} y={STREET} />
      {/* the new partners step out of the office */}
      {[0, 1].map((i) => (
        <g key={i} opacity={Math.min(1, pIn(i) * 3)}>
          <Investor x={1600 + 170 * i + (1 - pIn(i)) * 260} y={STREET + 170} scale={1.15} french facing="left" tint={i ? "brick" : "navy"} pose="stand" spectacles={i === 1} />
        </g>
      ))}
      <MacGregor x={mx} y={STREET + 170 + bob} scale={1.15} outfit="civilian" facing="right" pose={f > partners && f < company + 20 ? "tiphat" : "stand"} />
      {/* French investors queue at the door */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i} opacity={Math.min(1, qIn(i) * 3)}>
          <Investor x={2780 + i * 150 + (1 - qIn(i)) * 500} y={STREET + 170} scale={1.1} french facing="left" tint={(["khaki", "navy", "brick", "khaki"] as const)[i]} pose={i === 0 ? "holdBond" : "queue"} />
        </g>
      ))}
    </Stage>
  );
};

/** One triptych panel: slides up into place at `at`, children clipped to it. */
const Panel: React.FC<{ f: number; at: number; cx: number; bg: string; ht: string; id: string; children: React.ReactNode }> = ({ f, at, cx, bg, ht, id, children }) => {
  const p = lerpF(f, [at - 8, at + 6], [0, 1], Easing.out(Easing.back(1.4)));
  if (p <= 0) return null;
  const x0 = cx - 290;
  return (
    <g transform={`translate(0,${(1 - p) * 900})`}>
      <defs>
        <clipPath id={id}>
          <rect x={x0} y={150} width={580} height={780} />
        </clipPath>
      </defs>
      <rect x={x0 + 16} y={168} width={580} height={780} fill={ink.outline} opacity={0.5} />
      <g clipPath={`url(#${id})`}>
        <rect x={x0} y={150} width={580} height={780} fill={bg} />
        <rect x={x0} y={150} width={580} height={780} fill={`url(#${ht})`} opacity={0.45} />
        {children}
      </g>
      <rect x={x0} y={150} width={580} height={780} fill="none" stroke={ink.outline} strokeWidth={10} />
    </g>
  );
};

/** 4.2 "Same country. Same promises. New customers." Triptych: the same note, the same book (now in French), French buyers. */
export const B42Same: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const p2 = wordAt("4.2", "Same", 2);
  const newW = wordAt("4.2", "New");
  const cust = wordAt("4.2", "customers");
  const C = [350, 960, 1570];
  const cam = camAt(
    [
      [0, { x: C[0] + 40, y: 540, scale: 1.45 }],
      [p2 - 8, { x: C[0] + 80, y: 540, scale: 1.4 }],
      [p2 + 4, { x: C[1], y: 540, scale: 1.4 }],
      [newW - 8, { x: C[1] + 40, y: 540, scale: 1.36 }],
      [newW + 4, { x: C[2], y: 540, scale: 1.38 }],
      [cust + 16, { x: 960, y: 540, scale: 1.0 }],
      [130, { x: 960, y: 540, scale: 0.98 }],
    ],
    f,
  );
  const open = lerpF(f, [p2 + 4, p2 + 30], [0, 1], Easing.inOut(Easing.cubic));
  return (
    <Stage cam={cam} bg={ink.outline}>
      <rect x={-200} y={-200} width={2320} height={1480} fill={ink.outline} />
      <rect x={-200} y={-200} width={2320} height={1480} fill="url(#ht-navy)" opacity={0.4} />
      <Panel f={f} at={0} cx={C[0]} bg={ink.navy} ht="ht-navy" id="lf01-tri1">
        <g transform={`translate(${C[0]},540) rotate(${-4 + Math.sin(f / 30) * 1})`}>
          <NoteShadow scale={1.0} />
          <Banknote x={0} y={0} scale={1.0} />
        </g>
      </Panel>
      <Panel f={f} at={p2} cx={C[1]} bg={ink.brick} ht="ht-brick" id="lf01-tri2">
        <Guidebook x={C[1]} y={560} scale={0.98} open={open} lang="fr" />
        <CallOut x={C[1]} y={830} text="EN FRANÇAIS" p={f > p2 + 26 ? pop(f, p2 + 26, 10) : 0} size={34} />
      </Panel>
      <Panel f={f} at={newW} cx={C[2]} bg={ink.mustard} ht="ht-mustard" id="lf01-tri3">
        <g transform={`rotate(${f * 0.2} ${C[2]} 480)`}>
          <Sunburst cx={C[2]} cy={480} rays={20} color={ink.mustard} altColor={ink.paper} radius={700} />
        </g>
        {[-1, 0, 1].map((i) => (
          <Investor key={i} x={C[2] + i * 165} y={960 - (i === 0 ? 0 : 10)} scale={i === 0 ? 1.35 : 1.15} french facing={i < 0 ? "right" : "left"} tint={(["brick", "navy", "khaki"] as const)[i + 1]} pose={f > cust + i * 3 + 3 ? "cheer" : "stand"} />
        ))}
      </Panel>
    </Stage>
  );
};

/** 4.3 "But this time, something gave the game away. Dozens of people applied for passports to travel to Poyais, a country French officials had never heard of." */
export const B43Passports: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const game = wordAt("4.3", "game");
  const dozens = wordAt("4.3", "Dozens");
  const applied = wordAt("4.3", "applied");
  const passports = wordAt("4.3", "passports");
  const poyais = wordAt("4.3", "Poyais");
  const officials = wordAt("4.3", "officials");
  const never = wordAt("4.3", "never");
  const COUNTER = 770;
  const cam = camAt(
    [
      [0, { x: 1100, y: 560, scale: 1.18 }],
      [game + 6, { x: 1340, y: 600, scale: 1.4 }],
      [dozens - 4, { x: 960, y: 540, scale: 1.0 }],
      [passports - 6, { x: 900, y: 540, scale: 1.02 }],
      [passports + 10, { x: 700, y: 520, scale: 1.3 }],
      [officials - 6, { x: 720, y: 500, scale: 1.34 }],
      [officials + 10, { x: 1400, y: 520, scale: 1.25 }],
      [never + 4, { x: 1340, y: 470, scale: 1.55 }],
      [296, { x: 1330, y: 470, scale: 1.6 }],
    ],
    f,
  );
  const stack = Math.round(lerpF(f, [applied - 20, passports], [1, 9]));
  const queueIn = (i: number) => lerpF(f, [dozens - 4 + i * 5, dozens + 14 + i * 5], [0, 1], Easing.out(Easing.cubic));
  const card = lerpF(f, [passports - 8, passports + 6], [0, 1], Easing.out(Easing.back(1.3))) * (1 - lerpF(f, [officials - 8, officials + 6], [0, 1], Easing.in(Easing.cubic)));
  const spin = lerpF(f, [officials, never + 10], [0, 1.6], Easing.out(Easing.cubic));
  const clerkPose = f >= never ? "puzzled" : f >= officials ? "stand" : "write";
  const queue: React.ReactNode[] = [
    <Investor key="a" x={600} y={1000} scale={1.1} french facing="right" tint="khaki" pose="queue" />,
    <Settler1820 key="b" x={430} y={1000} scale={1.1} variant="woman" facing="right" />,
    <Investor key="c" x={270} y={1000} scale={1.1} french facing="right" tint="brick" pose="queue" spectacles />,
    <Settler1820 key="d" x={110} y={1000} scale={1.1} variant="man" facing="right" />,
    <Investor key="e" x={-50} y={1000} scale={1.1} french facing="right" tint="navy" pose="queue" />,
  ];
  return (
    <Stage cam={cam}>
      {/* the préfecture office: panelled wall, a tall window, a portrait-less frame, the counter */}
      <rect x={-400} y={-300} width={2800} height={1700} fill={ink.khaki} />
      <rect x={-400} y={-300} width={2800} height={1700} fill="url(#ht-khaki)" opacity={0.5} />
      <rect x={-400} y={560} width={2800} height={900} fill={ink.brick} stroke={ink.outline} strokeWidth={8} />
      <rect x={-400} y={560} width={2800} height={900} fill="url(#ht-brick)" opacity={0.4} />
      <g>
        <rect x={880} y={110} width={320} height={420} fill={ink.paper} stroke={ink.outline} strokeWidth={8} />
        <rect x={880} y={110} width={320} height={420} fill="url(#ht-mustard)" opacity={0.4} />
        <path d="M1040,110 L1040,530 M880,250 L1200,250 M880,390 L1200,390" stroke={ink.outline} strokeWidth={8} />
      </g>
      <BrassPlate x={420} y={300} text="BUREAU DES PASSE-PORTS" size={44} fill={ink.navy} color={ink.mustard} />
      {/* the clerk behind the counter, the application pile growing beside him */}
      <Clerk x={1240} y={COUNTER + 150} scale={1.15} tint="khaki" facing={f >= officials && f < never ? "right" : "left"} pose={clerkPose} />
      <Globe x={1700} y={520} s={0.95} spin={spin} id="lf01-globe" />
      <rect x={1560} y={740} width={300} height={30} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
      <rect x={-400} y={COUNTER} width={2800} height={40} fill={ink.navy} stroke={ink.outline} strokeWidth={8} />
      <rect x={-400} y={COUNTER + 40} width={2800} height={600} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} />
      <rect x={-400} y={COUNTER + 40} width={2800} height={600} fill="url(#ht-navy)" opacity={0.5} />
      <Passport x={1000} y={COUNTER - 76} scale={0.36} rot={-4} stack={stack} />
      <Glint x={1040} y={COUNTER - 160} f={f} at={game} r={40} />
      {/* the queue of applicants, in front of the counter */}
      {queue.map((q, i) => (
        <g key={i} opacity={Math.min(1, queueIn(i) * 3)} transform={`translate(${(1 - queueIn(i)) * -500},0)`}>
          {q}
        </g>
      ))}
      {/* "POYAIS?" on "never heard": the clerk's question over the globe */}
      <CallOut x={1540} y={300} text="POYAIS?" p={f > never + 4 ? pop(f, never + 4, 12) : 0} size={46} to={[1680, 420]} />
      {/* the close-up application card on "passports", stamped ? on "Poyais" */}
      {card > 0.01 && (
        <g transform={`translate(700,${520 + (1 - card) * 700}) rotate(${-3 + (1 - card) * 10})`}>
          <rect x={-190} y={-240} width={380} height={500} fill={ink.outline} opacity={0.4} transform="translate(16,18)" />
          <Passport x={0} y={0} scale={1.2} query={f >= poyais + 4 ? "?" : undefined} />
        </g>
      )}
    </Stage>
  );
};
