import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Gendarme } from "../../../kit/figures/Gendarme";
import { Tag } from "../../kit/Tag";
import { MacGregor } from "../../figures/MacGregor";
import { Bond } from "../../figures/Poyais";
import { Investor } from "../../figures/Regency";
import { Txt } from "../../figures/lfShared";
import { Plate } from "../../../kit/figures/shared";
import { BeatProps, wordAt } from "../timeline";
import { camAt, CamKey, lerpF, Stage } from "../parts/stage";
import { Gutter } from "../parts/coldParts";
import { Cobbles, HallWall } from "../parts/ch2Town";
import { CallOut } from "../parts/ch2Props";
import { ParisRow, ParisSkyline, Portico, VerdictStamp } from "../parts/ch4Paris";
import { COURT, CourtSet } from "../parts/ch4Court";

/** 4.4 arrest (1825) and trial (1826); 4.5 acquitted, the partner convicted, MacGregor walks free; 4.5a the crash of 1825. */

/** A decaying camera shake starting at `at`. */
const shakeAt = (f: number, at: number, amp = 1.4, len = 12) => {
  const t = f - at;
  return t >= 0 && t < len ? Math.sin(t * 2.6) * (len - t) * amp : 0;
};
const shaken = (keys: CamKey[], f: number, hits: number[]) => {
  const c = camAt(keys, f);
  const s = hits.reduce((a, h) => a + shakeAt(f, h), 0);
  return { ...c, x: c.x + s, y: c.y - s * 0.5 };
};

const COURT_X = 2600;

/** 4.4 "In 1825, MacGregor was arrested, and in 1826 he stood trial in Paris." */
export const B44Arrest: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const y25 = wordAt("4.4", "twenty-five");
  const arrested = wordAt("4.4", "arrested");
  const and = wordAt("4.4", "and");
  const y26 = wordAt("4.4", "eighteen", 2);
  const trial = wordAt("4.4", "trial");
  const STREET = 860;
  const walk = lerpF(f, [0, arrested - 4], [0, 1]);
  const mx = 640 + walk * 300;
  const grab = lerpF(f, [arrested - 6, arrested + 6], [0, 1], Easing.out(Easing.back(1.4)));
  const gavel = f < trial - 14 ? 0 : lerpF(f, [trial - 14, trial], [0, 1], Easing.in(Easing.quad));
  const cam = shaken(
    [
      [0, { x: 820, y: 560, scale: 1.12 }],
      [arrested - 6, { x: 960, y: 610, scale: 1.3 }],
      [arrested + 8, { x: 960, y: 570, scale: 1.04 }],
      [and + 2, { x: 990, y: 570, scale: 1.04 }],
      [y26 - 2, { x: COURT_X + COURT.bench.x, y: 540, scale: 1.0 }],
      [trial - 10, { x: COURT_X + COURT.bench.x - 80, y: 470, scale: 1.18 }],
      [trial + 8, { x: COURT_X + COURT.bench.x - 120, y: 500, scale: 1.12 }],
      [217, { x: COURT_X + COURT.bench.x - 140, y: 510, scale: 1.16 }],
    ],
    f,
    [arrested, trial],
  );
  return (
    <Stage
      cam={cam}
      world={[5200, 1080]}
      overlay={
        <>
          <div style={{ opacity: 1 - lerpF(f, [and - 10, and], [0, 1]) }}>
            <Tag text="1825" x={300} y={140} enterFrame={y25} />
          </div>
          <Tag text="PARIS, 1826" x={420} y={140} enterFrame={y26 + 6} />
        </>
      }
    >
      {/* A: a Paris street at night */}
      <rect x={-500} y={-400} width={3000} height={1800} fill={ink.navy} />
      <rect x={-500} y={-400} width={3000} height={1800} fill="url(#ht-navy)" opacity={0.6} />
      <circle cx={1500} cy={170} r={70} fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
      <circle cx={1500} cy={170} r={70} fill="url(#ht-khaki)" opacity={0.4} />
      <ParisSkyline x0={-500} x1={2500} y={540} ndX={300} domeX={1900} fill={ink.outline} />
      <ParisRow x0={-500} x1={2500} y={STREET} s={0.85} seed={11} lit={1} />
      <rect x={-500} y={-400} width={3000} height={1800} fill={ink.navy} opacity={0.25} />
      {/* a street lamp's pool of light */}
      <ellipse cx={980} cy={STREET + 160} rx={420} ry={90} fill={ink.mustard} opacity={0.35} />
      <path d={`M1240,${STREET + 170} L1240,${STREET - 260}`} stroke={ink.outline} strokeWidth={18} />
      <path d={`M1210,${STREET - 260} L1270,${STREET - 260} L1260,${STREET - 330} L1220,${STREET - 330}Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={7} />
      <Cobbles x0={-500} x1={2500} y={STREET} />
      <MacGregor x={mx} y={STREET + 170} scale={1.15} outfit="civilian" facing="right" expression={f > arrested - 2 ? "alarm" : "smug"} />
      <Gendarme x={1500 - grab * 380} y={STREET + 170} scale={1.0} facing="left" pose={f > arrested + 10 ? "stand" : "blowWhistle"} expression="angry" />
      <Gendarme x={160 + grab * 450} y={STREET + 170} scale={1.0} facing="right" pose="run" />
      <CallOut x={1200} y={STREET - 310} text="HALTE !" p={f > arrested ? lerpF(f, [arrested, arrested + 8], [0, 1], Easing.out(Easing.back(2))) : 0} size={44} />
      <Gutter x={2500} />
      {/* B: the courtroom, 1826 */}
      <g transform={`translate(${COURT_X},0)`}>
        <CourtSet f={f} gavel={gavel} macEx="neutral" />
      </g>
    </Stage>
  );
};

/** 4.5 "And he was acquitted. His French partner was convicted instead, and MacGregor walked free." */
export const B45Acquitted: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const acq = wordAt("4.5", "acquitted");
  const partner = wordAt("4.5", "partner");
  const convicted = wordAt("4.5", "convicted");
  const instead = wordAt("4.5", "instead");
  const mac = wordAt("4.5", "MacGregor");
  const walked = wordAt("4.5", "walked");
  const STAMP = acq + 12; // the stamp SFX frame
  const PX = 3700;
  const PY = 1000;
  const PS = 0.9;
  const gavel = lerpF(f, [acq - 10, acq], [0, 1], Easing.in(Easing.quad));
  const down = lerpF(f, [mac - 6, 193], [0, 1], Easing.inOut(Easing.sin));
  const cam = shaken(
    [
      [0, { x: COURT.bench.x - 60, y: 390, scale: 1.3 }],
      [acq + 2, { x: COURT.bench.x - 120, y: 410, scale: 1.25 }],
      [STAMP + 4, { x: COURT.mac.x + 260, y: 560, scale: 1.12 }],
      [partner - 2, { x: COURT.mac.x + 320, y: 560, scale: 1.08 }],
      [partner + 16, { x: COURT.partner.x - 320, y: 560, scale: 1.18 }],
      [instead + 6, { x: COURT.partner.x - 310, y: 560, scale: 1.2 }],
      [mac - 2, { x: PX - 60, y: 620, scale: 0.92 }],
      [walked + 10, { x: PX - 220, y: 720, scale: 1.08 }],
      [193, { x: PX - 300, y: 760, scale: 1.16 }],
    ],
    f,
    [acq, STAMP, convicted],
  );
  return (
    <Stage cam={cam} world={[5000, 1080]}>
      <CourtSet f={f} gavel={gavel} macEx="smug" partnerEx={f > convicted ? "weary" : "neutral"} />
      <VerdictStamp x={COURT.mac.x + 20} y={430} text="ACQUITTED" f={f} at={STAMP} size={86} rot={-7} />
      <VerdictStamp x={COURT.partner.x - 20} y={430} text="CONVICTED" f={f} at={convicted} size={86} rot={7} color={ink.navy} />
      <Gutter x={2500} />
      {/* outside: the Palais de Justice steps in the sun */}
      <defs>
        <clipPath id="lf01-steps-sky">
          <rect x={2522} y={-400} width={2900} height={1800} />
        </clipPath>
      </defs>
      <g clipPath="url(#lf01-steps-sky)">
        <rect x={2522} y={-400} width={2900} height={1800} fill={ink.mustard} />
        <g transform={`rotate(${f * 0.15} ${PX} 300)`}>
          <Sunburst cx={PX} cy={300} rays={26} color={ink.mustard} altColor={ink.paper} radius={1700} />
        </g>
      </g>
      <Portico x={PX} y={PY} s={PS} />
      <rect x={2522} y={PY} width={2900} height={400} fill={ink.khaki} stroke={ink.outline} strokeWidth={8} />
      <rect x={2522} y={PY} width={2900} height={400} fill="url(#ht-khaki)" opacity={0.5} />
      <MacGregor x={PX - 40 - down * 330} y={PY - 172 + down * 172 + (down > 0 && down < 1 ? Math.abs(Math.sin(f / 4)) * -6 : 0)} scale={1.05} outfit="civilian" facing="left" pose={f > walked - 4 ? "tiphat" : "stand"} />
    </Stage>
  );
};

/** One falling bond: pinned until `at`, then unpins and flutters down past the floor. */
const Falling: React.FC<{ f: number; at: number; x: number; y: number; dir: number; children: React.ReactNode }> = ({ f, at, x, y, dir, children }) => {
  const t = Math.max(0, f - at);
  const p = t / 60;
  const dy = p * p * 900 + t * 1.5;
  const dx = Math.sin(t / 7) * 40 * Math.min(1, p * 3) + dir * t * 2;
  const rot = dir * (t * 0.9 + Math.sin(t / 6) * 8);
  return <g transform={`translate(${x + dx},${y + dy}) rotate(${rot})`}>{children}</g>;
};

/** 4.5a "By then the Poyais bonds were worthless, and in the crash of 1825 many real Latin American investments went down too." */
export const B45aCrash: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const bonds = wordAt("4.5a", "bonds");
  const worthless = wordAt("4.5a", "worthless");
  const crash = wordAt("4.5a", "crash");
  const y25 = wordAt("4.5a", "eighteen");
  const real = wordAt("4.5a", "real");
  const american = wordAt("4.5a", "American");
  const went = wordAt("4.5a", "went");
  const BX = 960;
  const BY = 420;
  const SC = 1.3;
  const bx = (i: number) => BX + (-330 + i * 220) * SC;
  const by = BY + 24 * SC;
  const cam = shaken(
    [
      [0, { x: bx(3) - 20, y: by + 10, scale: 1.55 }],
      [bonds + 6, { x: bx(3), y: by, scale: 1.65 }],
      [worthless + 14, { x: bx(3) - 10, y: by + 10, scale: 1.6 }],
      [crash - 4, { x: bx(2) + 60, y: by + 40, scale: 1.4 }],
      [crash + 12, { x: 960, y: 560, scale: 1.0 }],
      [real, { x: 960, y: 560, scale: 1.0 }],
      [went, { x: 940, y: 560, scale: 1.06 }],
      [269, { x: 960, y: 580, scale: 1.0 }],
    ],
    f,
    [crash],
  );
  // the price line: wobbles along, then plunges on "crash"
  const pts: [number, number][] = [];
  const lineP = lerpF(f, [0, crash], [0.15, 0.7]);
  const plunge = lerpF(f, [crash, crash + 14], [0, 1], Easing.in(Easing.quad));
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    if (u > lineP) break;
    pts.push([BX - 400 * SC + u * 800 * SC, BY - 150 * SC + 20 - Math.sin(u * 17) * 10 - u * 30]);
  }
  const last = pts[pts.length - 1];
  const fallTo: [number, number] = [last[0] + 220 * plunge, last[1] + 760 * plunge];
  const headDeg = (Math.atan2(760, 220) * 180) / Math.PI;
  const falls = [real + 2, american, went - 4, crash + 2];
  const papers = Array.from({ length: 16 }, (_, i) => {
    const t0 = crash + 4 + i * 9;
    const t = f - t0;
    if (t < 0) return null;
    const x = 120 + ((i * 431) % 1700) + Math.sin(t / 9 + i) * 50;
    const y = -80 + t * (7 + (i % 4));
    return <rect key={i} x={-34} y={-22} width={68} height={44} fill={ink.paper} stroke={ink.outline} strokeWidth={4} transform={`translate(${x},${y}) rotate(${t * (i % 2 ? 6 : -5)})`} />;
  });
  const tints = ["navy", "brick", "khaki", "navy", "brick", "khaki", "navy"] as const;
  const BONDS = [
    { country: "COLOMBIA", amount: "£2,000,000", tint: ink.navy },
    { country: "CHILE", amount: "£1,000,000", tint: ink.navy2 },
    { country: "PERU", amount: "£450,000", tint: ink.khaki },
  ];
  return (
    <Stage cam={cam} overlay={<Tag text="LONDON, 1825" x={360} y={150} enterFrame={y25} />}>
      <HallWall w={1920} h={1080} floorY={960} t={f} />
      {/* the board (the same one as 2.15, three years on) */}
      <g transform={`translate(${BX},${BY}) scale(${SC})`}>
        <Plate d="M-450,-210 L450,-210 L450,210 L-450,210Z" fill={ink.khaki} w={7} off={3.5} ht="ht-khaki" htOpacity={0.6} />
        <rect x={-434} y={-194} width={868} height={388} fill="none" stroke={ink.outline} strokeWidth={3} />
        <Plate d="M-300,-236 L300,-236 L300,-184 L-300,-184Z" fill={ink.navy} w={6} off={2} />
        <Txt x={0} y={-200} size={30} spacing={4} fill={ink.mustard}>
          FOREIGN LOANS · LONDON 1825
        </Txt>
      </g>
      {/* the bonds: Poyais goes first, the real ones follow */}
      {[0, 1, 2, 3].map((i) => (
        <Falling key={i} f={f} at={falls[i]} x={bx(i)} y={by} dir={i % 2 ? 1 : -1}>
          {i < 3 ? (
            <Bond x={0} y={0} scale={0.5 * SC} country={BONDS[i].country} amount={BONDS[i].amount} tint={BONDS[i].tint} seal={false} />
          ) : (
            <g>
              <Bond x={0} y={0} scale={0.5 * SC} />
              <VerdictStamp x={0} y={20} text="WORTHLESS" f={f} at={worthless} size={44} rot={-14} />
            </g>
          )}
        </Falling>
      ))}
      {[0, 1, 2, 3].map((i) => f < falls[i] && <circle key={i} cx={bx(i)} cy={BY - 96 * SC} r={9} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />)}
      {pts.length > 1 && (
        <g>
          <path d={`M${pts.map((p) => p.join(",")).join(" L")}${plunge > 0 ? ` L${fallTo.join(",")}` : ""}`} stroke={ink.outline} strokeWidth={30} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          <path d={`M${pts.map((p) => p.join(",")).join(" L")}${plunge > 0 ? ` L${fallTo.join(",")}` : ""}`} stroke={ink.brick} strokeWidth={16} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          {plunge > 0.2 && <path d="M-40,-30 L40,0 L-40,30Z" transform={`translate(${fallTo.join(",")}) rotate(${headDeg})`} fill={ink.brick} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />}
        </g>
      )}
      {papers}
      {tints.map((t, i) => (
        <Investor key={i} x={140 + i * 275} y={1130} scale={1.25} tint={t} facing={i < 3 ? "right" : "left"} pose="stand" spectacles={i === 4} expression={f > crash + 4 + i * 6 ? (i % 2 ? "dazed" : "weary") : "neutral"} />
      ))}
    </Stage>
  );
};
