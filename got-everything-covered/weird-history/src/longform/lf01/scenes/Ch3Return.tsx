import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { Carriage, CARRIAGE_POLE_TIP, Horse } from "../../../kit/figures/Coach";
import { Londoner } from "../../../kit/figures/Londoner";
import { Tag } from "../../kit/Tag";
import { LandOffice } from "../../figures/PlacesProps";
import { Reporter, Settler1820 } from "../../figures/Regency";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, ramp, Stage } from "../parts/stage";
import { Puff } from "../parts/ch1Land";
import { Clouds } from "../parts/coldParts";
import { Cobbles, LondonSkyline, Terrace } from "../parts/ch2Town";
import { Newspaper } from "../parts/ch3Parts";

/** 3.12 the survivors reach London and the papers take notice; 3.13 the Poyais office is shut and MacGregor is gone to Paris. */

const STREET = 840;

/** A paper dropping onto the pile: lands at `at` with a small settle. */
const Drop: React.FC<{ f: number; at: number; x: number; y: number; rot: number; children: React.ReactNode }> = ({ f, at, x, y, rot, children }) => {
  const p = lerpF(f, [at - 10, at + 4], [0, 1], Easing.out(Easing.cubic));
  if (p <= 0) return null;
  const s = 1.25 - 0.25 * p;
  return (
    <g opacity={Math.min(1, p * 2)} transform={`translate(${x},${y - (1 - p) * 80}) rotate(${rot + (1 - p) * 8}) scale(${s}) translate(${-x},${-y})`}>
      {children}
    </g>
  );
};

/** 3.12 "When the survivors reached London, the newspapers finally took notice. Remarkably, some of them still defended MacGregor, and blamed the men around him." */
export const B312Papers: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const london = wordAt("3.12", "London");
  const papers = wordAt("3.12", "newspapers");
  const notice = wordAt("3.12", "notice");
  const remark = wordAt("3.12", "Remarkably");
  const defended = wordAt("3.12", "defended");
  const blamed = wordAt("3.12", "blamed");
  const cam = camAt(
    [
      [0, { x: 760, y: 600, scale: 1.12 }],
      [london + 10, { x: 820, y: 580, scale: 1.04 }],
      [papers + 10, { x: 1180, y: 520, scale: 1.04 }],
      [notice + 6, { x: 1220, y: 470, scale: 1.16 }],
      [remark + 10, { x: 1060, y: 540, scale: 1.0 }],
      [blamed + 10, { x: 1180, y: 560, scale: 1.04 }],
      [302, { x: 1200, y: 560, scale: 1.07 }],
    ],
    f,
  );
  return (
    <Stage cam={cam} overlay={<div style={{ opacity: 1 - ramp(f, papers - 6, 10) }}><Tag text="LONDON, 1823" x={420} y={140} enterFrame={london} /></div>}>
      <rect x={-300} y={-300} width={2600} height={1200} fill={ink.paper} />
      <rect x={-300} y={-300} width={2600} height={1200} fill="url(#ht-mustard)" opacity={0.25} />
      <Clouds x0={-200} t={f} />
      <LondonSkyline x0={-300} x1={2300} y={560} domeX={1500} />
      <Terrace x0={-300} x1={2300} y={STREET} s={0.62} seed={4} />
      <Cobbles x0={-300} x1={2300} y={STREET} />
      {/* a survivor tells his story to a reporter */}
      <Settler1820 x={300} y={STREET + 170} scale={1.2} variant="man" facing="right" />
      <Settler1820 x={160} y={STREET + 180} scale={1.2} variant="woman" facing="right" />
      <Reporter x={520} y={STREET + 170} scale={1.2} facing="left" pose={f > papers ? "note" : "listen"} />
      <Londoner x={1880} y={STREET + 170} scale={1.1} variant="man" facing="left" pose="note" />
      <Drop f={f} at={papers + 4} x={1240} y={470} rot={-4}>
        <Newspaper x={1240} y={470} s={0.92} masthead="THE CITY HERALD" headline={["THE POYAIS", "EMIGRANTS"]} />
      </Drop>
      <Drop f={f} at={defended - 2} x={830} y={560} rot={5}>
        <Newspaper x={830} y={560} s={0.78} masthead="THE METROPOLITAN" headline={["IN DEFENCE", "OF SIR GREGOR"]} tint={ink.navy} />
      </Drop>
      <Drop f={f} at={blamed} x={1620} y={600} rot={-7}>
        <Newspaper x={1620} y={600} s={0.78} masthead="THE TOWN CRIER" headline={["HIS AGENTS", "TO BLAME?"]} tint={ink.brick} />
      </Drop>
    </Stage>
  );
};

/** 3.13 "But MacGregor wasn't there to answer questions. He had slipped away to Paris just before they arrived." */
export const B313Paris: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const there = wordAt("3.13", "there");
  const slipped = wordAt("3.13", "slipped");
  const paris = wordAt("3.13", "Paris");
  const before = wordAt("3.13", "before");
  const CS = 0.8;
  const drive = lerpF(f, [slipped - 20, 193], [0, 1], Easing.in(Easing.quad));
  const cx = 1700 + drive * 1300;
  const cam = camAt(
    [
      [0, { x: 640, y: 560, scale: 1.18 }],
      [there + 10, { x: 620, y: 560, scale: 1.12 }],
      [slipped - 4, { x: 1000, y: 540, scale: 1.0 }],
      [paris + 6, { x: 1640, y: 560, scale: 1.0 }],
      [193, { x: 1760, y: 560, scale: 1.0 }],
    ],
    f,
  );
  return (
    <Stage cam={cam} world={[3000, 1080]} overlay={<Tag text="→ PARIS" x={1420} y={150} enterFrame={paris} />}>
      <rect x={-300} y={-300} width={3600} height={1200} fill={ink.paper} />
      <rect x={-300} y={-300} width={3600} height={1200} fill="url(#ht-khaki)" opacity={0.3} />
      <Clouds x0={-200} t={f} />
      <Clouds x0={1500} t={f * 0.8} />
      <LondonSkyline x0={-300} x1={3300} y={560} domeX={2200} />
      <Terrace x0={1100} x1={3300} y={STREET} s={0.6} seed={2} />
      <Cobbles x0={-300} x1={3300} y={STREET} />
      <LandOffice x={600} y={STREET} scale={0.95} closed />
      {/* a survivor and a reporter at the shut door */}
      <Settler1820 x={260} y={STREET + 160} scale={1.1} variant="man" facing="right" />
      <Reporter x={930} y={STREET + 160} scale={1.1} facing="left" pose={f > there ? "note" : "stand"} />
      {/* the carriage, already leaving at the end of the street */}
      <Puff x={cx - 260 * CS} y={STREET - 30} p={lerpF(f, [before - 10, before + 30], [0, 1])} r={90} />
      <Horse x={cx + CARRIAGE_POLE_TIP[0] * CS + 70 * CS} y={STREET + 30} scale={CS} facing="right" phase={(f / 14) % 1} />
      <Carriage x={cx} y={STREET + 30} scale={CS} facing="right" wheelPhase={drive * 4} />
    </Stage>
  );
};
