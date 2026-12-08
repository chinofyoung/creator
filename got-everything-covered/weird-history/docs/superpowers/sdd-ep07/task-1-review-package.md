```diff
diff --color -ruN docs/superpowers/sdd-ep07/snap/base1/src/CastSheetEp07.tsx src/CastSheetEp07.tsx
--- docs/superpowers/sdd-ep07/snap/base1/src/CastSheetEp07.tsx	1970-01-01 08:00:00
+++ src/CastSheetEp07.tsx	2026-12-07 16:35:06
@@ -0,0 +1,149 @@
+import React from "react";
+import { Paper } from "./kit/Paper";
+import { HalftoneDefs } from "./kit/Halftone";
+import { SafeAreaGuide } from "./kit/SafeAreaGuide";
+import { bodyFont, titleFont } from "./kit/fonts";
+import { ink } from "./kit/palette";
+import { BreweryFacade, Vat, VatRow } from "./kit/figures/Brewery";
+import { BeerPool, BeerWave } from "./kit/figures/BeerWave";
+import { MolassesPool, MolassesWave } from "./kit/figures/MolassesWave";
+import { GeorgianHouse, Plaque, PubFront, TheatreFacade } from "./kit/figures/Georgian";
+import { Londoner, LondonerPose, LondonerVariant } from "./kit/figures/Londoner";
+import { CoinPouch, InquestDoc, LedgerPage } from "./kit/figures/Ledger";
+
+const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number; color?: string }> = ({ x, y, children, size = 20, color = ink.outline }) => (
+  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1.5} fill={color}>
+    {children}
+  </text>
+);
+
+const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
+  <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
+);
+
+const R1A = 440;
+const R1B = 735;
+const R2A = 975;
+const R2B = 1075;
+const R3 = 1345;
+const R4A = 1590;
+const R4B = 1835;
+
+const LINEUP: [LondonerVariant, LondonerPose][] = [
+  ["worker", "stand"],
+  ["worker", "shrug"],
+  ["worker", "note"],
+  ["worker", "stroll"],
+  ["worker", "point"],
+  ["woman", "stand"],
+  ["woman", "stroll"],
+  ["woman", "note"],
+  ["man", "stand"],
+  ["man", "stroll"],
+  ["man", "point"],
+];
+
+/** Ep 7 design-review sheet: the London Beer Flood, St Giles, 1814. */
+export const CastSheetEp07: React.FC = () => {
+  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
+  return (
+    <Paper>
+      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
+        <HalftoneDefs />
+        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
+          CAST SHEET
+        </text>
+        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
+          WEIRD HISTORY · EP07
+        </text>
+
+        {/* Row 1a: one vat at rest, hoop slipped, bowing, bursting */}
+        <Ground x0={50} x1={1030} y={R1A} />
+        <Vat x={col(0, 4)} y={R1A} scale={0.5} />
+        <Label x={col(0, 4)} y={R1A + 32}>VAT · AT REST</Label>
+        <Vat x={col(1, 4)} y={R1A} scale={0.5} hoopSlip={1} />
+        <Label x={col(1, 4)} y={R1A + 32}>HOOP SLIPPED</Label>
+        <Vat x={col(2, 4)} y={R1A} scale={0.5} hoopSlip={1} burst={0.36} />
+        <Label x={col(2, 4)} y={R1A + 32}>BURST 0.36</Label>
+        <Vat x={col(3, 4)} y={R1A} scale={0.5} hoopSlip={1} burst={0.55} />
+        <Label x={col(3, 4)} y={R1A + 32}>BURST 0.55</Label>
+
+        {/* Row 1b: the vat house row with a worker for scale, and the brewery front */}
+        <Ground x0={50} x1={1030} y={R1B} />
+        <VatRow x={270} y={R1B} scale={0.42} count={3} />
+        <Londoner x={150} y={R1B} scale={0.17} variant="worker" pose="stand" />
+        <Label x={270} y={R1B + 32}>VAT ROW · WORKER FOR SCALE</Label>
+        <BreweryFacade x={690} y={R1B} scale={0.46} />
+        <Label x={690} y={R1B + 32}>BREWERY FACADE</Label>
+
+        {/* Row 2a: the porter wave rolling, then Ep 4's molasses wave for contrast */}
+        <Ground x0={50} x1={1030} y={R2A} />
+        {[0, 0.5, 1].map((p, i) => (
+          <g key={p}>
+            <BeerWave x={col(i, 4) - 20} y={R2A} scale={0.24} progress={p} />
+            <Label x={col(i, 4)} y={R2A + 28} size={18}>{`BEER WAVE · ${p}`}</Label>
+          </g>
+        ))}
+        <MolassesWave x={col(3, 4) - 20} y={R2A} scale={0.24} progress={0.5} />
+        <Label x={col(3, 4)} y={R2A + 28} size={18} color={ink.brick}>
+          EP04 MOLASSES · 0.5
+        </Label>
+
+        {/* Row 2b: pools */}
+        <BeerPool x={360} y={R2B} width={560} level={30} />
+        <Label x={360} y={R2B + 28} size={18}>BEER POOL</Label>
+        <MolassesPool x={820} y={R2B} width={260} level={30} />
+        <Label x={820} y={R2B + 28} size={18} color={ink.brick}>
+          EP04 MOLASSES POOL
+        </Label>
+
+        {/* Row 3: houses whole and collapsed, the pub whole and breached, the theatre, the plaque */}
+        <Ground x0={50} x1={1030} y={R3} />
+        <GeorgianHouse x={100} y={R3} scale={0.4} variant={0} />
+        <GeorgianHouse x={182} y={R3} scale={0.4} variant={1} />
+        <Label x={140} y={R3 + 30} size={16}>HOUSES 0 · 1</Label>
+        <GeorgianHouse x={262} y={R3} scale={0.4} variant={2} collapse={0.45} />
+        <Label x={262} y={R3 + 30} size={16}>FOLDING</Label>
+        <GeorgianHouse x={350} y={R3} scale={0.4} variant={0} collapse={1} />
+        <Label x={350} y={R3 + 30} size={16}>COLLAPSED</Label>
+        <PubFront x={500} y={R3} scale={0.36} />
+        <Label x={480} y={R3 + 30} size={16}>PUB</Label>
+        <PubFront x={680} y={R3} scale={0.36} breach={0.8} />
+        <Label x={660} y={R3 + 30} size={16}>BREACHED</Label>
+        <TheatreFacade x={870} y={R3} scale={0.27} lights={1} />
+        <Label x={870} y={R3 + 30} size={16}>THEATRE</Label>
+        <Plaque x={985} y={R3 - 60} scale={0.5} glint={0.6} />
+        <Label x={985} y={R3 + 30} size={16}>PLAQUE</Label>
+
+        {/* Row 4a: Londoners: the worker in every pose, then the woman and the man */}
+        <Ground x0={50} x1={1030} y={R4A} />
+        {LINEUP.map(([v, p], i) => {
+          const cx = 92 + i * 86 + (v === "woman" ? 14 : v === "man" ? 28 : 0);
+          return (
+            <g key={`${v}${p}`}>
+              <Londoner x={cx} y={R4A} scale={0.5} variant={v} pose={p} phase={0.25} />
+              <Label x={cx} y={R4A + 24} size={14}>{p.toUpperCase()}</Label>
+            </g>
+          );
+        })}
+        <Label x={92 + 2 * 86} y={R4A + 46} size={17} color={ink.brick}>WORKER</Label>
+        <Label x={92 + 6 * 86 + 14} y={R4A + 46} size={17} color={ink.brick}>WOMAN</Label>
+        <Label x={92 + 9 * 86 + 28} y={R4A + 46} size={17} color={ink.brick}>MAN</Label>
+
+        {/* Row 4b: the paperwork and the purse */}
+        <Ground x0={50} x1={1030} y={R4B} />
+        <LedgerPage x={170} y={R4B} scale={0.5} />
+        <Label x={170} y={R4B + 30} size={16}>LEDGER</Label>
+        <LedgerPage x={340} y={R4B} scale={0.5} stamp />
+        <Label x={340} y={R4B + 30} size={16}>LEDGER · STAMPED</Label>
+        <InquestDoc x={530} y={R4B} scale={0.5} />
+        <Label x={530} y={R4B + 30} size={16}>INQUEST</Label>
+        <InquestDoc x={700} y={R4B} scale={0.5} stamp />
+        <Label x={700} y={R4B + 30} size={16}>INQUEST · STAMPED</Label>
+        <CoinPouch x={880} y={R4B} scale={0.75} />
+        <Label x={880} y={R4B + 30} size={16}>COIN POUCH</Label>
+      </svg>
+      <SafeAreaGuide />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base1/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep07/snap/base1/src/Root.tsx	2026-12-07 16:20:50
+++ src/Root.tsx	2026-12-07 16:32:07
@@ -8,6 +8,7 @@
 import { CastSheetEp04 } from "./CastSheetEp04";
 import { CastSheetEp05 } from "./CastSheetEp05";
 import { CastSheetEp06 } from "./CastSheetEp06";
+import { CastSheetEp07 } from "./CastSheetEp07";
 import { Ep01 } from "./episodes/ep01/Ep01";
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 import { Ep02 } from "./episodes/ep02/Ep02";
@@ -30,6 +31,7 @@
       <Still id="CastSheetEp04" component={CastSheetEp04} width={1080} height={1920} />
       <Still id="CastSheetEp05" component={CastSheetEp05} width={1080} height={1920} />
       <Still id="CastSheetEp06" component={CastSheetEp06} width={1080} height={1920} />
+      <Still id="CastSheetEp07" component={CastSheetEp07} width={1080} height={1920} />
       <Composition
         id="Ep01"
         component={Ep01}
diff --color -ruN docs/superpowers/sdd-ep07/snap/base1/src/kit/figures/BeerWave.tsx src/kit/figures/BeerWave.tsx
--- docs/superpowers/sdd-ep07/snap/base1/src/kit/figures/BeerWave.tsx	1970-01-01 08:00:00
+++ src/kit/figures/BeerWave.tsx	2026-12-07 16:33:28
@@ -0,0 +1,176 @@
+import React from "react";
+import { ink } from "../palette";
+import { fmt, offFor, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { MolassesPool, MolassesWave, WAVE_CREST, WAVE_KEYFRAMES } from "./MolassesWave";
+import { Bubble, Droplet, Foam, foamAlong, PorterDefs, rnd, sampleC, sampleQ } from "./porter";
+
+/**
+ * Ep 7's flood of porter. The dark body is Ep 4's MolassesWave / MolassesPool (brick under a dense
+ * outline overprint, mustard gloss), unchanged; on top of it go the things that make it beer: a thick
+ * paper foam crest along the lip, a foam curtain falling off the curl, white lacing across the face,
+ * churning foam at the toe, and thin splash droplets instead of viscous globs.
+ */
+
+export type BeerWaveProps = {
+  /** Ground point under the middle of the wave body, in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 850 px long; the crest is 520 px high at height 1 (same frame as MolassesWave). */
+  scale?: number;
+  /** 0..1: the crest rolls from a low hump (0) to a towering, curling breaker (1). Foam drifts with it. */
+  progress?: number;
+  /** Height multiplier for the crest. Default 1. */
+  height?: number;
+  /** Direction of travel. Default "right". */
+  facing?: "left" | "right";
+};
+
+const smooth = (t: number) => t * t * (3 - 2 * t);
+type K = [number, number];
+
+/** A wall of dark porter with a foaming paper crest. */
+export const BeerWave: React.FC<BeerWaveProps> = ({ x, y, scale = 1, progress = 0, height = 1, facing = "right" }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const id = useFigureId("beer");
+  const dir = facing === "left" ? -1 : 1;
+  const p = Math.max(0, Math.min(1, progress));
+  const H = WAVE_CREST * height;
+  // same interpolation as MolassesWave, so the foam sits exactly on its outline
+  const [KA, KM, KB] = WAVE_KEYFRAMES;
+  const seg = p < 0.5 ? smooth(p * 2) : smooth((p - 0.5) * 2);
+  const [K0, K1] = p < 0.5 ? [KA, KM] : [KM, KB];
+  const k = K0.map((a, i): K => [a[0] + (K1[i][0] - a[0]) * seg, (a[1] + (K1[i][1] - a[1]) * seg) * H]);
+  const P = (i: number, dx = 0, dy = 0) => `${fmt(k[i][0] + dx)},${fmt(k[i][1] + dy)}`;
+  const body = `M${P(0)} Q${P(1)} ${P(2)} Q${P(3)} ${P(4)} C${P(5)} ${P(6)} ${P(7)} Q${P(8)} ${P(9)} Q${P(10)} ${P(11)} Q${P(12)} ${P(13)} Z`;
+  const tip = k[7];
+  const crest = k[4];
+  const curl = Math.max(0, (tip[0] - crest[0]) / 300); // 0 for a hump, ~1 for a full curl
+
+  // ---- the foam crest: back slope near the top, over the crest, round the lip and under the curl
+  const upper = [...sampleQ(k[1], k[2], k[3], 6).slice(3), ...sampleQ(k[3], k[3], k[4], 4).slice(1)];
+  const over = sampleC(k[4], k[5], k[6], k[7], 12);
+  const under = sampleQ(k[7], k[8], k[9], 6);
+  const crestLine: K[] = [...upper, ...over.slice(1), ...under.slice(1)];
+  const nU = upper.length;
+  const nAll = crestLine.length;
+  const sizeAt = (t: number) => {
+    const i = t * (nAll - 1);
+    if (i < nU) return 0.45 + 0.55 * (i / nU);
+    return 1 - 0.25 * Math.max(0, (i - nU - 12) / 6);
+  };
+  const crestFoam = foamAlong(crestLine, 26, 32, 3, sizeAt, -12);
+  // a second, smaller row just inside, so the crest reads thick and frothy
+  const innerFoam = foamAlong(crestLine.slice(2, nU + 10), 30, 20, 9, () => 1, -40);
+
+  // ---- foam curtain falling off the lip (in place of molasses strands)
+  const fallLen = H * (0.18 + 0.22 * curl);
+  const fall: Bubble[] = [];
+  for (let i = 0; i < 7; i++) {
+    const t = i / 6;
+    const drift = (((p * 3 + i * 0.37) % 1) + 1) % 1;
+    fall.push([tip[0] - 6 - t * 30 + 10 * rnd(i, 4), tip[1] + 14 + t * fallLen + drift * 10, (16 - t * 7) * (0.8 + 0.4 * rnd(i, 5))]);
+  }
+
+  // ---- churn at the toe and along the front foot
+  const toe = k[13];
+  const churn: Bubble[] = [];
+  for (let i = 0; i < 12; i++) {
+    const t = i / 11;
+    const cx = k[11][0] - 40 + (toe[0] + 50 - (k[11][0] - 40)) * t;
+    const hump = Math.sin(Math.PI * Math.min(1, t * 1.2));
+    churn.push([cx, -10 - hump * (26 + 14 * rnd(i, 6)), (14 + 12 * rnd(i, 7)) * (0.7 + 0.5 * hump)]);
+  }
+
+  // ---- lacing across the dark face: thin paper streaks that slide up the back slope
+  const lacing: string[] = [];
+  const nL = lod ? 3 : 6;
+  for (let i = 0; i < nL; i++) {
+    const f = (((i / nL + p * 1.2 + 0.1) % 1) + 1) % 1;
+    const sx = -380 + f * (crest[0] + 300);
+    const sy = -H * (0.1 + f * 0.62);
+    const len = 80 + 40 * Math.sin(i * 1.7);
+    lacing.push(`M${fmt(sx - len)},${fmt(sy + len * 0.5)} Q${fmt(sx - len * 0.1)},${fmt(sy - 8)} ${fmt(sx + len * 0.7)},${fmt(sy - len * 0.2)}`);
+  }
+
+  // ---- spray thrown ahead of the lip
+  const spray = Array.from({ length: lod ? 4 : 7 }, (_, i) => {
+    const t = (((p * 2 + i * 0.29) % 1) + 1) % 1;
+    const gx = tip[0] + 30 + 90 * rnd(i, 8) + t * 60;
+    const gy = tip[1] - 30 + 100 * rnd(i, 9) * 0.6 + t * t * 120;
+    return { gx, gy, r: (5 + 7 * rnd(i, 10)) * (1 - t * 0.3), foam: i % 2 === 0 };
+  });
+
+  return (
+    <g>
+      <MolassesWave x={x} y={y} scale={scale} progress={progress} height={height} facing={facing} />
+      <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+        <PorterDefs id={id} screen={screen} />
+        <defs>
+          <clipPath id={`${id}-body`}>
+            <path d={body} />
+          </clipPath>
+        </defs>
+        <g clipPath={`url(#${id}-body)`} fill="none" strokeLinecap="round">
+          {lacing.map((d, i) => (
+            <path key={i} d={d} stroke={ink.paper} strokeWidth={Math.max(3, w * 0.45)} strokeDasharray={`${fmt(18 + 14 * (i % 3))} ${fmt(10 + 6 * (i % 2))}`} opacity={0.85} />
+          ))}
+        </g>
+        <Foam bubbles={innerFoam} w={w * 0.6} off={off} rings={false} />
+        <Foam bubbles={[...crestFoam, ...fall]} w={w * 0.8} off={off} rings={!lod} />
+        <Foam bubbles={churn} w={w * 0.7} off={off} rings={!lod} />
+        {spray.map((s, i) =>
+          s.foam ? (
+            <Foam key={i} bubbles={[[s.gx, s.gy, s.r]]} w={w * 0.5} rings={false} />
+          ) : (
+            <Droplet key={i} x={s.gx} y={s.gy} r={s.r} dx={1} dy={0.6} id={id} w={w * 0.5} />
+          ),
+        )}
+      </g>
+    </g>
+  );
+};
+
+export type BeerPoolProps = {
+  /** Centre of the pool's bottom edge (street level), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** Width of the pool, in parent units. */
+  width: number;
+  /** Depth: the surface sits this many parent units above y. */
+  level: number;
+  /** Optional slow drift of the glints and foam, 0..1 loop. */
+  phase?: number;
+};
+
+/** A street flooded with porter: Ep 4's dark still pool, with a broken scum of foam along the surface. */
+export const BeerPool: React.FC<BeerPoolProps> = ({ x, y, width, level, phase = 0 }) => {
+  const screen = useScreenScale(1);
+  const w = strokeFor(screen, 1);
+  const x0 = x - width / 2;
+  const top = y - level;
+  const n = Math.max(6, Math.round(width / 26));
+  const scum: Bubble[] = [];
+  for (let i = 0; i < n; i++) {
+    if (rnd(i, 71) < 0.3) continue; // gaps: a broken line of foam, not a solid band
+    const f = (((i + 0.5) / n + phase * 0.05) % 1 + 1) % 1;
+    scum.push([x0 + 10 + f * (width - 20), top + 1 + 2 * rnd(i, 72), 3 + 4 * rnd(i, 73)]);
+  }
+  const islands: Bubble[] = [];
+  const nI = Math.max(1, Math.round(width / 240));
+  for (let i = 0; i < nI; i++) {
+    const f = ((((i + 0.3) / nI + phase * 0.08) % 1) + 1) % 1;
+    const cx = x0 + 40 + f * (width - 80);
+    const cy = top + Math.min(level * 0.5, 14);
+    for (let j = 0; j < 3; j++) islands.push([cx + (j - 1) * 7, cy + (j % 2) * 2, 3 + 2 * rnd(i * 3 + j, 74)]);
+  }
+  return (
+    <g>
+      <MolassesPool x={x} y={y} width={width} level={level} phase={phase} />
+      <Foam bubbles={scum} w={w * 0.4} rings={false} />
+      {level > 16 && <Foam bubbles={islands} w={w * 0.35} rings={false} opacity={0.9} />}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base1/src/kit/figures/Brewery.tsx src/kit/figures/Brewery.tsx
--- docs/superpowers/sdd-ep07/snap/base1/src/kit/figures/Brewery.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Brewery.tsx	2026-12-07 16:34:35
@@ -0,0 +1,458 @@
+import React from "react";
+import { ink } from "../palette";
+import { bodyFont } from "../fonts";
+import { ell, fmt, Limb, offFor, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { dripPath } from "./molasses";
+import { Bubble, Droplet, Foam, PorterDefs, PorterGloss, PorterPlate, rnd } from "./porter";
+
+/**
+ * Ep 7 brewery props: Meux's Horse Shoe Brewery, St Giles, 1814. A giant wooden porter vat (staves
+ * and iron hoops) that can lose its top hoop and burst, a row of vats on a gantry, and the brewery's
+ * brick street facade with its sign.
+ */
+
+const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
+const smooth = (t: number) => t * t * (3 - 2 * t);
+
+// ---- Vat ----------------------------------------------------------------------------------------
+
+export type VatProps = {
+  /** Ground point under the front of the vat, in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 300 px wide at the foot and 480 px tall to the lid. */
+  scale?: number;
+  /** 0..1: the top iron hoop slides down the staves, sits loose and askew; porter seeps at the rim. */
+  hoopSlip?: number;
+  /**
+   * 0..1: the staves bow outward and spurt at the seams (0..0.42), then the vat explodes: staves and
+   * broken hoops fly out, the lid lifts, and a foaming mass of porter blasts out (0.42..1).
+   */
+  burst?: number;
+};
+
+const BW = 150; // half width at the foot
+const TW = 134; // half width at the top
+const VH = 440; // stave height
+const VE = 18; // front bulge of the elliptical rims
+const NSTAVE = 11;
+export const VAT_HEIGHT = VH + VE;
+export const VAT_HALF_WIDTH = BW;
+const HOOPS = [0.06, 0.28, 0.5, 0.71, 0.92];
+
+/** Point on the vat surface: u in -1..1 across the front, t in 0..1 from foot to rim. */
+const vp = (u: number, t: number, bow: number, splay: number): [number, number] => {
+  const hw = BW + (TW - BW) * t + bow * Math.sin(Math.PI * t) + splay * Math.pow(t, 6);
+  return [u * hw, -t * VH + VE * (1 - u * u) - VE];
+};
+
+/** A giant porter vat: wooden staves bound by iron hoops, a planked lid with a manway. */
+export const Vat: React.FC<VatProps> = ({ x, y, scale = 1, hoopSlip = 0, burst = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const id = useFigureId("vat");
+  const hs = smooth(clamp01(hoopSlip));
+  const b = clamp01(burst);
+  const bow = 34 * smooth(clamp01(b / 0.42));
+  const e = clamp01((b - 0.42) / 0.58); // explosion
+  const ee = 1 - Math.pow(1 - e, 1.7); // fast out, slow settle
+  const splay = 10 * hs + 10 * smooth(clamp01(b / 0.42));
+  const sw = Math.max(1.2, 1.8 * Math.sqrt(screen)) / Math.abs(scale);
+
+  // stave edges spaced by angle, so the cylinder foreshortens at the sides
+  const us = Array.from({ length: NSTAVE + 1 }, (_, i) => Math.sin(-Math.PI / 2 + (Math.PI * i) / NSTAVE));
+  const staveD = (u0: number, u1: number) => {
+    const pts: [number, number][] = [];
+    for (let k = 0; k <= 8; k++) pts.push(vp(u0, k / 8, bow, splay));
+    for (let k = 1; k <= 3; k++) pts.push(vp(u0 + ((u1 - u0) * k) / 4, 1, bow, splay));
+    for (let k = 8; k >= 0; k--) pts.push(vp(u1, k / 8, bow, splay));
+    for (let k = 3; k >= 1; k--) pts.push(vp(u0 + ((u1 - u0) * k) / 4, 0, bow, splay));
+    return `M${pts.map(([a, c]) => `${fmt(a)},${fmt(c)}`).join(" L")} Z`;
+  };
+  const hoopLine = (t: number, tilt: number, loose: number, u0 = -1, u1 = 1) => {
+    const pts: string[] = [];
+    for (let k = 0; k <= 14; k++) {
+      const u = u0 + ((u1 - u0) * k) / 14;
+      const [px, py] = vp(u, t, bow, splay);
+      pts.push(`${fmt(px * (1 + loose / BW) + (u < 0 ? -2 : 2))},${fmt(py + u * tilt)}`);
+    }
+    return `M${pts.join(" L")}`;
+  };
+
+  // hoops: the top one slips down to jam just above the next and hangs askew
+  const hoops = HOOPS.map((t, i) => {
+    if (i === HOOPS.length - 1) return { t: t - 0.17 * hs, tilt: 12 * hs, loose: 6 * hs };
+    return { t, tilt: 0, loose: 0 };
+  });
+
+  // top rim and lid
+  const topY = -VH - VE;
+  const lidRx = TW + splay;
+  const lidLift = ee * 240;
+  const lidRot = ee * 28;
+
+  // seam spurts while bowing
+  const spurt = clamp01((b - 0.18) / 0.24) * (e > 0 ? 1 - clamp01(e * 3) : 1);
+  const SPURTS: [number, number, number][] = [
+    [3, 0.38, -1],
+    [7, 0.6, 1],
+    [5, 0.2, 1],
+    [8, 0.82, 1],
+    [2, 0.7, -1],
+  ];
+
+  // seep at the rim once the hoop is loose
+  const seep = clamp01((hoopSlip - 0.45) / 0.55) * (b > 0.42 ? 0 : 1);
+
+  const staves = us.slice(0, -1).map((u0, i) => {
+    const u1 = us[i + 1];
+    const um = (u0 + u1) / 2;
+    const [cx, cy] = vp(um, 0.5, bow, splay);
+    const side = um < 0 ? -1 : 1;
+    const fly = ee;
+    const dx = um * (70 + 300 * fly) + side * 20 * fly;
+    const dy = -fly * (120 + 100 * rnd(i, 3)) + 220 * fly * fly;
+    const rotA = (um * 80 + side * 30 * rnd(i, 5)) * fly;
+    const shade = Math.abs(um) > 0.55 ? (um > 0 ? 0.32 : 0.12) : 0;
+    const d = staveD(u0, u1);
+    return (
+      <g key={i} transform={fly > 0 ? `translate(${fmt(dx)},${fmt(dy)}) rotate(${fmt(rotA)} ${fmt(cx)} ${fmt(cy)})` : undefined}>
+        <Plate d={d} fill={i % 3 === 1 ? ink.mustard : ink.khaki} w={w * 0.8} off={off * 0.6} ht="ht-khaki" htOpacity={i % 3 === 1 ? 0.45 : 0.6} />
+        {shade > 0 && <path d={d} fill={ink.outline} opacity={shade} />}
+        {!lod && (
+          <g stroke={ink.outline} strokeWidth={sw} fill="none" opacity={0.35} strokeLinecap="round">
+            <path d={`M${fmt(vp(u0 + (u1 - u0) * 0.35, 0.05, bow, splay)[0])},${fmt(vp(u0, 0.05, bow, splay)[1])} Q${fmt(vp(u0 + (u1 - u0) * 0.5, 0.5, bow, splay)[0])},${fmt(cy)} ${fmt(vp(u0 + (u1 - u0) * 0.3, 0.95, bow, splay)[0])},${fmt(vp(u0, 0.95, bow, splay)[1])}`} />
+            {i % 2 === 0 && <path d={`M${fmt(vp(u0 + (u1 - u0) * 0.7, 0.3, bow, splay)[0])},${fmt(vp(u0, 0.3, bow, splay)[1])} l0,${fmt(VH * 0.14)}`} />}
+          </g>
+        )}
+      </g>
+    );
+  });
+
+  // porter blast
+  const blast = (() => {
+    if (e <= 0) return null;
+    const R = VH * (0.3 + 0.45 * ee);
+    const cy = -VH * 0.45 + ee * 60;
+    const n = 18;
+    const pts: [number, number][] = [];
+    const lobes: Bubble[] = [];
+    for (let i = 0; i < n; i++) {
+      const a = -Math.PI / 2 + (Math.PI * 2 * i) / n;
+      const rr = R * (0.72 + 0.4 * rnd(i, 11)) * (Math.sin(a) > 0.3 ? 0.8 : 1);
+      const px = Math.cos(a) * rr * 1.25;
+      const py = Math.min(0, cy + Math.sin(a) * rr);
+      pts.push([px, py]);
+      if (Math.sin(a) < 0.15) lobes.push([px * 0.96, py * 0.98 + (py < 0 ? 6 : 0), (18 + 18 * rnd(i, 13)) * (0.5 + ee)]);
+    }
+    const d = `M${pts.map(([a, c]) => `${fmt(a)},${fmt(c)}`).join(" L")} Z`;
+    // ground surge spreading both ways
+    const spread = BW + 320 * ee;
+    const gH = 60 + 50 * ee;
+    const ground = `M${fmt(-spread)},0 Q${fmt(-spread * 0.7)},${fmt(-gH * 0.9)} ${fmt(-spread * 0.3)},${fmt(-gH)} L${fmt(spread * 0.3)},${fmt(-gH)} Q${fmt(spread * 0.7)},${fmt(-gH * 0.9)} ${fmt(spread)},0 Z`;
+    const groundFoam: Bubble[] = [];
+    for (let i = 0; i < 16; i++) {
+      const f = i / 15;
+      const gx = -spread * 0.95 + f * spread * 1.9;
+      const t = 1 - Math.abs(gx) / spread;
+      groundFoam.push([gx, -gH * Math.min(1, t * 2.2) + 4, (10 + 10 * rnd(i, 17)) * (0.6 + 0.6 * t)]);
+    }
+    const drops = Array.from({ length: lod ? 8 : 14 }, (_, i) => {
+      const a = -Math.PI * (0.08 + 0.84 * rnd(i, 21));
+      const dist = R * (1.1 + 0.6 * rnd(i, 23)) * (0.6 + 0.6 * ee);
+      return { x: Math.cos(a) * dist * 1.3, y: cy + Math.sin(a) * dist + 80 * ee * ee, r: 7 + 7 * rnd(i, 25), dx: Math.cos(a), dy: Math.sin(a) + ee * 0.8 };
+    });
+    const flecks: Bubble[] = Array.from({ length: lod ? 6 : 12 }, (_, i) => {
+      const a = -Math.PI * (0.05 + 0.9 * rnd(i, 31));
+      const dist = R * (1.15 + 0.5 * rnd(i, 33));
+      return [Math.cos(a) * dist * 1.3, cy + Math.sin(a) * dist + 60 * ee * ee, 6 + 7 * rnd(i, 35)];
+    });
+    return (
+      <g>
+        <PorterPlate d={ground} id={id} w={w} off={off} />
+        <PorterPlate d={d} id={id} w={w} off={off} />
+        <PorterGloss d={`M${fmt(-R * 0.7)},${fmt(cy - R * 0.2)} Q${fmt(-R * 0.4)},${fmt(cy - R * 0.75)} ${fmt(R * 0.1)},${fmt(cy - R * 0.8)}`} width={Math.max(10, 6 / screen)} />
+        <PorterGloss d={`M${fmt(-spread * 0.6)},${fmt(-gH * 0.55)} Q0,${fmt(-gH * 0.75)} ${fmt(spread * 0.5)},${fmt(-gH * 0.5)}`} width={Math.max(5, 3 / screen)} glint={false} opacity={0.85} />
+        <Foam bubbles={lobes} w={w * 0.8} off={off} />
+        <Foam bubbles={groundFoam} w={w * 0.7} off={off} />
+        {drops.map((dr, i) => (
+          <Droplet key={i} x={dr.x} y={dr.y} r={dr.r} dx={dr.dx} dy={dr.dy} id={id} w={w * 0.5} />
+        ))}
+        <Foam bubbles={flecks} w={w * 0.5} rings={false} />
+      </g>
+    );
+  })();
+
+  // white flash at the moment of bursting
+  const flashA = e <= 0 ? 0 : e < 0.08 ? e / 0.08 : Math.max(0, 1 - (e - 0.08) / 0.3);
+  const flash = (() => {
+    if (flashA <= 0) return null;
+    const n = 12;
+    const R0 = (140 + 160 * e) * flashA;
+    const pts: string[] = [];
+    for (let i = 0; i < n * 2; i++) {
+      const a = (Math.PI * i) / n;
+      const r = i % 2 ? R0 * 0.42 : R0 * (0.85 + 0.3 * rnd(i, 41));
+      pts.push(`${fmt(Math.cos(a) * r)},${fmt(-VH * 0.5 + Math.sin(a) * r)}`);
+    }
+    const d = `M${pts.join(" L")} Z`;
+    return (
+      <g>
+        <path d={d} fill={ink.mustard} stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
+        <path d={d} fill={ink.paper} transform={`translate(0,${-VH * 0.5}) scale(0.62) translate(0,${VH * 0.5})`} />
+      </g>
+    );
+  })();
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <PorterDefs id={id} screen={screen} />
+      {/* shadow on the floor */}
+      {e < 0.3 && <path d={ell(0, -VE * 0.4, BW + 24, VE + 6)} fill={ink.outline} opacity={0.18 * (1 - e * 3)} />}
+
+      {/* lid (behind the front rim; it lifts off when the vat bursts) */}
+      <g transform={lidLift ? `translate(${fmt(-30 * ee)},${fmt(-lidLift)}) rotate(${fmt(-lidRot)} 0 ${topY})` : undefined} opacity={e > 0.85 ? 1 - (e - 0.85) / 0.15 : 1}>
+        <Plate d={ell(0, topY, lidRx + 4, VE + 3)} fill={ink.khaki} w={w * 0.9} off={off * 0.5} ht="ht-navy" htOpacity={0.45} />
+        {!lod && (
+          <g stroke={ink.outline} strokeWidth={sw} opacity={0.5}>
+            {[-0.66, -0.33, 0, 0.33, 0.66].map((f) => (
+              <path key={f} d={`M${fmt(f * lidRx)},${fmt(topY - VE * Math.sqrt(1 - f * f) + 2)} L${fmt(f * lidRx)},${fmt(topY + VE * Math.sqrt(1 - f * f) - 2)}`} />
+            ))}
+          </g>
+        )}
+        <Plate d={ell(-lidRx * 0.38, topY - 2, 26, 8)} fill={ink.navy} w={w * 0.6} off={0} />
+      </g>
+
+      {/* staves (the porter blast bursts through in front of them) */}
+      {staves}
+      {e > 0 && blast}
+
+      {/* hoops */}
+      {hoops.map((h, i) => {
+        if (e > 0) {
+          // snapped hoops spring off as two halves
+          return [-1, 1].map((s) => (
+            <g key={`${i}${s}`} transform={`translate(${fmt(s * (50 + 220 * ee))},${fmt(-ee * (60 + 40 * i) + 200 * ee * ee)}) rotate(${fmt(s * 50 * ee)} 0 ${fmt(-h.t * VH)})`} >
+              <Limb d={hoopLine(h.t, h.tilt, h.loose, s < 0 ? -1 : 0, s < 0 ? 0 : 1)} width={14} color={ink.navy} w={w * 0.8} off={off * 0.5} ht="ht-navy" htOpacity={0.5} />
+            </g>
+          ));
+        }
+        return (
+          <g key={i}>
+            <Limb d={hoopLine(h.t, h.tilt, h.loose)} width={15} color={ink.navy} w={w * 0.8} off={off * 0.5} ht="ht-navy" htOpacity={0.5} />
+            {!lod && <path d={hoopLine(h.t, h.tilt, h.loose, -0.85, -0.3)} transform="translate(0,-3)" stroke={ink.paper} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />}
+            {!lod &&
+              [-0.6, 0, 0.6].map((u) => {
+                const [px, py] = vp(u, h.t, bow, splay);
+                return <circle key={u} cx={fmt(px * (1 + h.loose / BW))} cy={fmt(py + u * h.tilt)} r={3.4} fill={ink.paper} stroke={ink.outline} strokeWidth={sw} />;
+              })}
+          </g>
+        );
+      })}
+
+      {/* porter seeping from under the loosened rim */}
+      {seep > 0 && (
+        <g>
+          {[
+            [-0.55, 70],
+            [0.1, 110],
+            [0.62, 56],
+          ].map(([u, len], i) => {
+            const [px, py] = vp(u, 0.985, bow, splay);
+            const L = Math.max(10, len * seep * (0.6 + 0.4 * rnd(i, 51)));
+            return <PorterPlate key={i} d={dripPath(px, py, L, 9)} id={id} w={w * 0.5} off={off * 0.3} />;
+          })}
+          <Foam
+            bubbles={[-0.75, -0.45, -0.15, 0.2, 0.5, 0.8].map((u, i): Bubble => {
+              const [px, py] = vp(u, 1, bow, splay);
+              return [px, py - 2, (6 + 6 * rnd(i, 53)) * seep];
+            })}
+            w={w * 0.5}
+            rings={false}
+          />
+        </g>
+      )}
+
+      {/* jets from the seams as the staves bow */}
+      {spurt > 0 &&
+        SPURTS.map(([si, t, s], i) => {
+          const u = us[si];
+          const [px, py] = vp(u, t, bow, splay);
+          const L = (60 + 60 * rnd(i, 61)) * spurt;
+          const dir = u < 0 ? -1 : u > 0 ? 1 : s;
+          const ex = px + dir * L;
+          const ey = py + L * 0.45;
+          const d = `M${fmt(px)},${fmt(py - 8)} Q${fmt(px + dir * L * 0.75)},${fmt(py - L * 0.4)} ${fmt(ex + dir * 6)},${fmt(ey - 4)} L${fmt(ex - dir * 6)},${fmt(ey + 6)} Q${fmt(px + dir * L * 0.5)},${fmt(py - L * 0.05)} ${fmt(px)},${fmt(py + 8)} Z`;
+          return (
+            <g key={i}>
+              <PorterPlate d={d} id={id} w={w * 0.6} off={off * 0.3} />
+              <Droplet x={ex + dir * 16} y={ey + 22} r={6 * spurt + 2} dx={dir * 0.4} dy={1} id={id} w={w * 0.4} />
+              <Foam bubbles={[[ex, ey, 9 * spurt + 3], [ex - dir * 9, ey - 5, 6 * spurt + 2]]} w={w * 0.5} rings={false} />
+            </g>
+          );
+        })}
+
+      {flash}
+    </g>
+  );
+};
+
+// ---- Vat row -----------------------------------------------------------------------------------
+
+export type VatRowProps = {
+  /** Ground point under the middle of the row. */
+  x: number;
+  y: number;
+  /** 1 = vats at Vat scale 1, about 330 px apart. */
+  scale?: number;
+  /** How many vats. Default 3. */
+  count?: number;
+  /** Per-vat burst values (index 0 = leftmost). */
+  bursts?: number[];
+  /** Per-vat hoopSlip values. */
+  hoopSlips?: number[];
+  /** Draw the plank gantry along the vat tops. Default true. */
+  gantry?: boolean;
+};
+
+const VAT_GAP = 330;
+
+/** A row of giant vats in the brewery's vat house, with a plank gantry running along the tops. */
+export const VatRow: React.FC<VatRowProps> = ({ x, y, scale = 1, count = 3, bursts = [], hoopSlips = [], gantry = true }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const span = (count - 1) * VAT_GAP;
+  const gy = -VH - VE - 70;
+  const x0 = -span / 2 - BW - 20;
+  const x1 = span / 2 + BW + 20;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      {gantry && (
+        <g>
+          {/* posts behind the vats */}
+          {Array.from({ length: count + 1 }).map((_, i) => {
+            const px = -span / 2 - VAT_GAP / 2 + i * VAT_GAP;
+            return <Plate key={i} d={`M${px - 9},0 L${px + 9},0 L${px + 9},${gy} L${px - 9},${gy} Z`} fill={ink.khaki} w={w * 0.7} off={off * 0.4} ht="ht-navy" htOpacity={0.4} />;
+          })}
+          {/* walkway with a rail */}
+          <Plate d={`M${x0},${gy} L${x1},${gy} L${x1},${gy + 16} L${x0},${gy + 16} Z`} fill={ink.khaki} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.5} />
+          <g stroke={ink.outline} strokeWidth={w * 0.6} strokeLinecap="round">
+            <path d={`M${x0 + 6},${gy - 50} L${x1 - 6},${gy - 50}`} />
+            {Array.from({ length: Math.floor((x1 - x0) / 60) + 1 }).map((_, i) => (
+              <path key={i} d={`M${x0 + 6 + i * 60},${gy} L${x0 + 6 + i * 60},${gy - 50}`} />
+            ))}
+          </g>
+        </g>
+      )}
+      {Array.from({ length: count }).map((_, i) => (
+        <Vat key={i} x={-span / 2 + i * VAT_GAP} y={0} scale={1} burst={bursts[i] ?? 0} hoopSlip={hoopSlips[i] ?? 0} />
+      ))}
+    </g>
+  );
+};
+
+// ---- Brewery facade -----------------------------------------------------------------------------
+
+export type BreweryFacadeProps = {
+  /** Ground point under the middle of the facade. */
+  x: number;
+  y: number;
+  /** 1 = about 640 px wide and 600 px tall to the chimney top. */
+  scale?: number;
+  /** Sign text. Default "HORSE SHOE BREWERY". */
+  sign?: string;
+};
+
+/** The brewery's street front: a long Georgian brick range with a pedimented centre bay, a cart gate and a chimney. */
+export const BreweryFacade: React.FC<BreweryFacadeProps> = ({ x, y, scale = 1, sign = "HORSE SHOE BREWERY" }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const sw = Math.max(1.2, 1.8 * Math.sqrt(screen)) / Math.abs(scale);
+  const archWin = (cx: number, top: number, ww: number, hh: number, k: string) => {
+    const d = `M${cx - ww / 2},${top + hh} L${cx - ww / 2},${top + ww / 2} A${ww / 2},${ww / 2} 0 0,1 ${cx + ww / 2},${top + ww / 2} L${cx + ww / 2},${top + hh} Z`;
+    return (
+      <g key={k}>
+        <Plate d={d} fill={ink.navy} w={w * 0.6} off={off * 0.3} ht="ht-navy" htOpacity={0.4} />
+        {!lod && (
+          <path d={`M${cx},${top + 4} L${cx},${top + hh} M${cx - ww / 2},${top + hh * 0.55} L${cx + ww / 2},${top + hh * 0.55} M${cx - ww / 2},${top + ww / 2 + 4} L${cx + ww / 2},${top + ww / 2 + 4}`} stroke={ink.paper} strokeWidth={sw * 1.3} opacity={0.7} />
+        )}
+        <path d={`M${cx - ww / 2 - 5},${top + hh + 4} L${cx + ww / 2 + 5},${top + hh + 4}`} stroke={ink.paper} strokeWidth={7} />
+        <path d={`M${cx - ww / 2 - 5},${top + hh + 8} L${cx + ww / 2 + 5},${top + hh + 8}`} stroke={ink.outline} strokeWidth={sw} />
+      </g>
+    );
+  };
+  const wings = [-1, 1].flatMap((s) =>
+    [0, 1, 2].flatMap((c) => {
+      const cx = s * (155 + c * 52);
+      return [archWin(cx, -262, 34, 84, `u${s}${c}`), archWin(cx, -146, 34, 92, `l${s}${c}`)];
+    }),
+  );
+  const coursing = (x0: number, x1: number, top: number) =>
+    !lod && (
+      <g stroke={ink.outline} strokeWidth={sw * 0.7} opacity={0.2}>
+        {Array.from({ length: Math.floor(-top / 14) }).map((_, i) => (
+          <path key={i} d={`M${x0 + 2},${top + 14 * (i + 1)} L${x1 - 2},${top + 14 * (i + 1)}`} />
+        ))}
+      </g>
+    );
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      {/* chimney and roof behind */}
+      <Plate d="M196,-330 L196,-600 L242,-600 L242,-330 Z" fill={ink.brick} w={w * 0.8} off={off * 0.5} ht="ht-navy" htOpacity={0.4} />
+      <Plate d="M190,-600 L248,-600 L248,-618 L190,-618 Z" fill={ink.paper} w={w * 0.7} off={off * 0.4} />
+      <path d="M196,-560 L242,-560" stroke={ink.mustard} strokeWidth={10} />
+      <Plate d="M-310,-340 L-262,-392 L262,-392 L310,-340 Z" fill={ink.navy} w={w * 0.8} off={off * 0.5} ht="ht-navy" htOpacity={0.5} />
+      {/* louvred vent on the roof */}
+      <Plate d="M-240,-392 L-240,-430 L-180,-430 L-180,-392 Z" fill={ink.khaki} w={w * 0.6} off={off * 0.3} />
+      <Plate d="M-250,-430 L-210,-452 L-170,-430 Z" fill={ink.navy} w={w * 0.6} off={off * 0.3} />
+      {!lod && <path d="M-234,-422 L-186,-422 M-234,-412 L-186,-412 M-234,-402 L-186,-402" stroke={ink.outline} strokeWidth={sw * 1.2} />}
+
+      {/* wings */}
+      <Plate d="M-300,0 L-300,-340 L300,-340 L300,0 Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
+      {coursing(-300, 300, -340)}
+      {wings}
+      {/* centre bay and pediment */}
+      <Plate d="M-118,0 L-118,-420 L118,-420 L118,0 Z" fill={ink.brick} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
+      {coursing(-118, 118, -420)}
+      <Plate d="M-136,-420 L0,-500 L136,-420 Z" fill={ink.paper} w={w} off={off * 0.6} ht="ht-khaki" htOpacity={0.35} />
+      {/* horseshoe emblem in the pediment */}
+      <path d="M-22,-432 L-22,-458 A22,22 0 1,1 22,-458 L22,-432" fill="none" stroke={ink.outline} strokeWidth={14 + 2 * w * 0.6} strokeLinecap="round" />
+      <path d="M-22,-432 L-22,-458 A22,22 0 1,1 22,-458 L22,-432" fill="none" stroke={ink.mustard} strokeWidth={14} strokeLinecap="round" />
+      {!lod && [[-22, -440], [-18, -468], [0, -478], [18, -468], [22, -440]].map(([cx, cy]) => <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={2.4} fill={ink.outline} />)}
+      {/* stone cornices */}
+      <Plate d="M-312,-340 L312,-340 L312,-326 L-312,-326 Z" fill={ink.paper} w={w * 0.7} off={off * 0.4} />
+      <Plate d="M-130,-420 L130,-420 L130,-406 L-130,-406 Z" fill={ink.paper} w={w * 0.7} off={off * 0.4} />
+      {/* lunette above the gate */}
+      <Plate d="M-50,-250 A50,50 0 0,1 50,-250 Z" fill={ink.navy} w={w * 0.6} off={off * 0.3} />
+      {!lod && <path d="M0,-250 L0,-298 M-35,-250 L-24,-284 M35,-250 L24,-284" stroke={ink.paper} strokeWidth={sw * 1.3} opacity={0.7} />}
+      {/* sign board */}
+      <Plate d="M-280,-318 L280,-318 L280,-274 L-280,-274 Z" fill={ink.navy} w={w * 0.8} off={off * 0.5} />
+      <path d="M-270,-311 L270,-311 L270,-281 L-270,-281 Z" fill="none" stroke={ink.mustard} strokeWidth={sw * 1.4} />
+      <text x={0} y={-284} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={30} letterSpacing={5} fill={ink.paper}>
+        {sign}
+      </text>
+      {/* cart gate */}
+      <Plate d="M-74,0 L-74,-150 Q0,-222 74,-150 L74,0 Z" fill={ink.paper} w={w * 0.8} off={off * 0.4} />
+      <Plate d="M-62,0 L-62,-146 Q0,-206 62,-146 L62,0 Z" fill={ink.khaki} w={w * 0.7} off={off * 0.4} ht="ht-khaki" htOpacity={0.5} />
+      <path d="M0,-178 L0,0" stroke={ink.outline} strokeWidth={w * 0.6} />
+      {!lod && (
+        <g stroke={ink.outline} strokeWidth={sw} opacity={0.4}>
+          {[-46, -31, -16, 16, 31, 46].map((gx) => (
+            <path key={gx} d={`M${gx},${fmt(-150 - (1 - (gx / 62) ** 2) * 40)} L${gx},0`} />
+          ))}
+        </g>
+      )}
+      {[-110, -40].map((hy) => (
+        <path key={hy} d={`M-58,${hy} L-12,${hy} M12,${hy} L58,${hy}`} stroke={ink.navy} strokeWidth={8} strokeLinecap="round" />
+      ))}
+      {/* plinth */}
+      <path d="M-300,-14 L300,-14" stroke={ink.outline} strokeWidth={w * 0.5} opacity={0.6} />
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base1/src/kit/figures/Georgian.tsx src/kit/figures/Georgian.tsx
--- docs/superpowers/sdd-ep07/snap/base1/src/kit/figures/Georgian.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Georgian.tsx	2026-12-07 16:33:28
@@ -0,0 +1,594 @@
+import React from "react";
+import { ink } from "../palette";
+import { bodyFont, titleFont } from "../fonts";
+import { ell, fmt, offFor, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { Sparkle } from "./human";
+import { Bubble, Foam, PorterDefs, PorterGloss, PorterPlate, rnd } from "./porter";
+
+/**
+ * Ep 7 street props: Georgian London. Narrow brick houses of the St Giles rookery (which can fold and
+ * collapse into rubble), the Tavistock Arms pub on a corner (whose side wall can be breached), the
+ * modern theatre that stands on the brewery site today, and a small round wall plaque.
+ */
+
+const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
+const smooth = (t: number) => t * t * (3 - 2 * t);
+
+/** Lines for brick coursing across a rectangle. */
+const Coursing: React.FC<{ x0: number; x1: number; top: number; bottom?: number; sw: number; step?: number }> = ({ x0, x1, top, bottom = 0, sw, step = 14 }) => (
+  <g stroke={ink.outline} strokeWidth={sw * 0.7} opacity={0.2}>
+    {Array.from({ length: Math.max(0, Math.floor((bottom - top) / step) - 1) }).map((_, i) => (
+      <path key={i} d={`M${x0 + 2},${top + step * (i + 1)} L${x1 - 2},${top + step * (i + 1)}`} />
+    ))}
+  </g>
+);
+
+/** A Georgian sash window (six-over-six panes) with a stone sill; `dark` = an unlit room. */
+const Sash: React.FC<{ x: number; y: number; ww: number; hh: number; w: number; off: number; sw: number; lod: boolean; lit?: boolean; patched?: boolean }> = ({
+  x,
+  y,
+  ww,
+  hh,
+  w,
+  off,
+  sw,
+  lod,
+  lit,
+  patched,
+}) => (
+  <g>
+    <Plate d={`M${x},${y} L${x + ww},${y} L${x + ww},${y + hh} L${x},${y + hh} Z`} fill={lit ? ink.mustard : ink.navy} w={w * 0.6} off={off * 0.3} ht={lit ? undefined : "ht-navy"} htOpacity={0.4} />
+    {patched && !lod && <path d={`M${x + ww * 0.36},${y + hh * 0.52} L${x + ww * 0.64},${y + hh * 0.52} L${x + ww * 0.64},${y + hh * 0.75} L${x + ww * 0.36},${y + hh * 0.75} Z`} fill={ink.khaki} />}
+    {!lod && (
+      <path
+        d={`M${x + ww / 3},${y} L${x + ww / 3},${y + hh} M${x + (2 * ww) / 3},${y} L${x + (2 * ww) / 3},${y + hh} M${x},${y + hh / 4} L${x + ww},${y + hh / 4} M${x},${y + hh / 2} L${x + ww},${y + hh / 2} M${x},${y + (3 * hh) / 4} L${x + ww},${y + (3 * hh) / 4}`}
+        stroke={ink.paper}
+        strokeWidth={sw * 1.1}
+        opacity={0.65}
+      />
+    )}
+    <path d={`M${x - 4},${y + hh + 3} L${x + ww + 4},${y + hh + 3}`} stroke={ink.paper} strokeWidth={6} />
+    <path d={`M${x - 4},${y + hh + 6} L${x + ww + 4},${y + hh + 6}`} stroke={ink.outline} strokeWidth={sw} />
+    {/* flat brick arch over the window */}
+    <path d={`M${x - 2},${y - 5} L${x + ww + 2},${y - 5}`} stroke={ink.outline} strokeWidth={sw * 1.6} opacity={0.5} />
+  </g>
+);
+
+// ---- Georgian house -----------------------------------------------------------------------------
+
+export type GeorgianHouseProps = {
+  /** Ground point under the middle of the house. */
+  x: number;
+  y: number;
+  /** 1 = about 200 px wide and 460 px tall to the chimney pots (variant 0). */
+  scale?: number;
+  /** 0, 1 or 2: width, height, brick tone and details. */
+  variant?: 0 | 1 | 2;
+  /** 0..1: cracks open (0..0.15), then the house tilts and folds down into a heap of rubble, with dust. */
+  collapse?: number;
+};
+
+type HouseSpec = { w: number; floors: number; fill: string; ht: string; htO: number; door: "left" | "right"; shutter?: boolean; patched?: number };
+const HOUSES: HouseSpec[] = [
+  { w: 200, floors: 3, fill: ink.brick, ht: "ht-brick", htO: 0.35, door: "left", patched: 3 },
+  { w: 180, floors: 3, fill: ink.khaki, ht: "ht-navy", htO: 0.3, door: "right", shutter: true },
+  { w: 210, floors: 2, fill: ink.brick, ht: "ht-navy", htO: 0.35, door: "left", patched: 1 },
+];
+const GF = 104; // ground floor height
+const FL = 92; // upper floor height
+
+/** A narrow, plain, three-storey brick house of the St Giles rookery. */
+export const GeorgianHouse: React.FC<GeorgianHouseProps> = ({ x, y, scale = 1, variant = 0, collapse = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const id = useFigureId("house");
+  const sw = Math.max(1.2, 1.8 * Math.sqrt(screen)) / Math.abs(scale);
+  const h = HOUSES[variant] ?? HOUSES[0];
+  const c = clamp01(collapse);
+  const W2 = h.w / 2;
+  const top = -(GF + h.floors * FL);
+  const crack = clamp01(c / 0.15);
+  const fall = smooth(clamp01((c - 0.15) / 0.85));
+  const tiltDir = variant === 1 ? -1 : 1;
+  const tilt = tiltDir * (6 * crack + 10 * fall);
+  const sink = fall * (-top + 90);
+  const heapH = 30 + 90 * smooth(clamp01((c - 0.2) / 0.8));
+  const dust = c > 0.15 ? Math.sin(Math.PI * clamp01((c - 0.15) / 0.85)) : 0;
+
+  const cols = h.w > 190 ? 3 : 2;
+  const winW = 34;
+  const gap = (h.w - cols * winW) / (cols + 1);
+  const windows: React.ReactNode[] = [];
+  for (let f = 0; f < h.floors; f++) {
+    const wy = -GF - f * FL - FL + 16;
+    for (let ci = 0; ci < cols; ci++) {
+      const wx = -W2 + gap + ci * (winW + gap);
+      windows.push(<Sash key={`${f}-${ci}`} x={wx} y={wy} ww={winW} hh={f === 0 ? 64 : 58} w={w} off={off} sw={sw} lod={lod} patched={h.patched === f * cols + ci} lit={(f + ci + variant) % 4 === 3} />);
+    }
+  }
+  const doorX = h.door === "left" ? -W2 + 46 : W2 - 46;
+  const shopX = h.door === "left" ? W2 - 62 : -W2 + 62;
+
+  const houseBody = (
+    <g>
+      {/* chimney stacks on the party walls */}
+      {[-W2 + 18, W2 - 18].map((cx, i) => (
+        <g key={i}>
+          <Plate d={`M${cx - 16},${top - 30} L${cx - 16},${top - 92} L${cx + 16},${top - 92} L${cx + 16},${top - 30} Z`} fill={h.fill} w={w * 0.8} off={off * 0.5} ht="ht-navy" htOpacity={0.4} />
+          <Plate d={`M${cx - 20},${top - 92} L${cx + 20},${top - 92} L${cx + 20},${top - 100} L${cx - 20},${top - 100} Z`} fill={ink.paper} w={w * 0.6} off={0} />
+          {[-8, 8].map((px) => (
+            <Plate key={px} d={`M${cx + px - 5},${top - 100} L${cx + px + 5},${top - 100} L${cx + px + 4},${top - 116} L${cx + px - 4},${top - 116} Z`} fill={ink.brick} w={w * 0.5} off={0} />
+          ))}
+        </g>
+      ))}
+      {/* slate roof */}
+      <Plate d={`M${-W2 - 6},${top} L${-W2 + 26},${top - 62} L${W2 - 26},${top - 62} L${W2 + 6},${top} Z`} fill={ink.navy} w={w * 0.85} off={off * 0.5} ht="ht-navy" htOpacity={0.5} />
+      {!lod && <path d={`M${-W2 + 8},${top - 20} L${W2 - 8},${top - 20} M${-W2 + 18},${top - 40} L${W2 - 18},${top - 40}`} stroke={ink.outline} strokeWidth={sw} opacity={0.4} />}
+      {/* dormer */}
+      <Plate d={`M-16,${top - 4} L-16,${top - 44} L0,${top - 58} L16,${top - 44} L16,${top - 4} Z`} fill={h.fill} w={w * 0.7} off={off * 0.4} />
+      <Plate d={`M-9,${top - 10} L9,${top - 10} L9,${top - 38} L-9,${top - 38} Z`} fill={ink.navy} w={w * 0.5} off={0} />
+      {/* facade */}
+      <Plate d={`M${-W2},0 L${-W2},${top} L${W2},${top} L${W2},0 Z`} fill={h.fill} w={w} off={off} ht={h.ht} htOpacity={h.htO} />
+      {!lod && <Coursing x0={-W2} x1={W2} top={top} sw={sw} />}
+      {/* parapet coping and a plain string course */}
+      <Plate d={`M${-W2 - 6},${top} L${W2 + 6},${top} L${W2 + 6},${top + 10} L${-W2 - 6},${top + 10} Z`} fill={ink.paper} w={w * 0.6} off={off * 0.3} />
+      <path d={`M${-W2},${-GF} L${W2},${-GF}`} stroke={ink.paper} strokeWidth={6} />
+      <path d={`M${-W2},${-GF + 4} L${W2},${-GF + 4}`} stroke={ink.outline} strokeWidth={sw} opacity={0.7} />
+      {windows}
+      {/* door with fanlight */}
+      <Plate d={`M${doorX - 20},-6 L${doorX - 20},-70 L${doorX + 20},-70 L${doorX + 20},-6 Z`} fill={variant === 1 ? ink.brick : ink.navy2} w={w * 0.7} off={off * 0.4} />
+      <Plate d={`M${doorX - 22},-72 A22,20 0 0,1 ${doorX + 22},-72 Z`} fill={ink.paper} w={w * 0.6} off={0} />
+      {!lod && <path d={`M${doorX},-72 L${doorX},-90 M${doorX - 14},-74 L${doorX - 9},-87 M${doorX + 14},-74 L${doorX + 9},-87`} stroke={ink.outline} strokeWidth={sw} />}
+      {!lod && <path d={`M${doorX - 14},-60 L${doorX - 14},-38 L${doorX - 3},-38 L${doorX - 3},-60 Z M${doorX + 3},-60 L${doorX + 3},-38 L${doorX + 14},-38 L${doorX + 14},-60 Z`} stroke={ink.outline} strokeWidth={sw} fill="none" opacity={0.5} />}
+      <circle cx={doorX + 12} cy={-36} r={2.6} fill={ink.mustard} stroke={ink.outline} strokeWidth={sw * 0.6} />
+      <Plate d={`M${doorX - 28},0 L${doorX + 28},0 L${doorX + 28},-7 L${doorX - 28},-7 Z`} fill={ink.paper} w={w * 0.5} off={0} />
+      {/* ground-floor window, or a shop with shutters */}
+      {h.shutter ? (
+        <g>
+          <Plate d={`M${shopX - 40},-12 L${shopX + 40},-12 L${shopX + 40},-82 L${shopX - 40},-82 Z`} fill={ink.navy2} w={w * 0.7} off={off * 0.4} />
+          {!lod && <path d={`M${shopX - 20},-12 L${shopX - 20},-82 M${shopX},-12 L${shopX},-82 M${shopX + 20},-12 L${shopX + 20},-82`} stroke={ink.outline} strokeWidth={sw} opacity={0.6} />}
+          <path d={`M${shopX - 44},-86 L${shopX + 44},-86`} stroke={ink.paper} strokeWidth={8} />
+        </g>
+      ) : (
+        <Sash x={shopX - 20} y={-86} ww={40} hh={64} w={w} off={off} sw={sw} lod={lod} />
+      )}
+      {/* crack running from a window corner */}
+      {crack > 0 && (
+        <path
+          d={`M${fmt(-W2 * 0.1)},${fmt(top + 14)} l10,${fmt(28 * crack)} l-12,${fmt(26 * crack)} l14,${fmt(30 * crack)} l-8,${fmt(34 * crack)} l10,${fmt(40 * crack)} l-14,${fmt(44 * crack)}`}
+          fill="none"
+          stroke={ink.outline}
+          strokeWidth={w * 0.6}
+          strokeLinejoin="round"
+          strokeLinecap="round"
+        />
+      )}
+    </g>
+  );
+
+  // rubble heap: a lumpy mound of brick, stone and a couple of broken beams
+  const heap = (() => {
+    if (c <= 0.15) return null;
+    const hw = W2 + 50;
+    const n = 9;
+    let d = `M${-hw},0`;
+    for (let i = 1; i < n; i++) {
+      const t = i / n;
+      const yy = -heapH * Math.sin(Math.PI * t) * (0.8 + 0.3 * rnd(i, 81));
+      d += ` L${fmt(-hw + 2 * hw * t)},${fmt(yy)}`;
+    }
+    d += ` L${hw},0 Z`;
+    const bricks = Array.from({ length: lod ? 8 : 16 }, (_, i) => {
+      const t = rnd(i, 83);
+      const bx = -hw * 0.8 + 1.6 * hw * t;
+      const by = -heapH * Math.sin(Math.PI * (0.1 + 0.8 * t)) * (0.3 + 0.6 * rnd(i, 84));
+      const rot = rnd(i, 85) * 180;
+      const fill = i % 4 === 0 ? ink.paper : i % 3 === 0 ? ink.khaki : ink.brick;
+      return <Plate key={i} d={`M${fmt(bx - 12)},${fmt(by - 5)} L${fmt(bx + 12)},${fmt(by - 5)} L${fmt(bx + 12)},${fmt(by + 5)} L${fmt(bx - 12)},${fmt(by + 5)} Z`} fill={fill} w={w * 0.5} off={0} />;
+    }).map((el, i) => (
+      <g key={i} transform={`rotate(${fmt(rnd(i, 85) * 60 - 30)} ${fmt(-hw * 0.8 + 1.6 * hw * rnd(i, 83))} ${fmt(-heapH * 0.4)})`}>
+        {el}
+      </g>
+    ));
+    return (
+      <g>
+        <Plate d={d} fill={h.fill} w={w * 0.9} off={off * 0.5} ht="ht-navy" htOpacity={0.55} />
+        {/* beams */}
+        <Plate d={`M${fmt(-hw * 0.5)},${fmt(-heapH * 0.3)} L${fmt(-hw * 0.05)},${fmt(-heapH * 1.15)} L${fmt(hw * 0.03)},${fmt(-heapH * 1.08)} L${fmt(-hw * 0.4)},${fmt(-heapH * 0.22)} Z`} fill={ink.khaki} w={w * 0.7} off={off * 0.3} ht="ht-khaki" htOpacity={0.5} />
+        <Plate d={`M${fmt(hw * 0.15)},${fmt(-heapH * 0.5)} L${fmt(hw * 0.75)},${fmt(-heapH * 0.95)} L${fmt(hw * 0.78)},${fmt(-heapH * 0.86)} L${fmt(hw * 0.2)},${fmt(-heapH * 0.4)} Z`} fill={ink.khaki} w={w * 0.7} off={off * 0.3} />
+        {bricks}
+        {/* a broken sash frame */}
+        <path d={`M${fmt(hw * 0.3)},${fmt(-heapH * 0.55)} l26,-10 l8,22 l-26,10 Z`} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
+      </g>
+    );
+  })();
+
+  const dustPuffs: Bubble[] =
+    dust > 0
+      ? Array.from({ length: 9 }, (_, i): Bubble => {
+          const t = i / 8;
+          const rise = clamp01((c - 0.15) / 0.85);
+          return [(-W2 - 40 + (h.w + 80) * t) * (1 + 0.3 * rise), -heapH * 0.6 - rise * (80 + 60 * rnd(i, 87)) - 30 * Math.sin(Math.PI * t), (28 + 20 * rnd(i, 88)) * (0.6 + 0.6 * dust)];
+        })
+      : [];
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <defs>
+        <clipPath id={`${id}-above`}>
+          <rect x={-2000} y={-3000} width={4000} height={3000} />
+        </clipPath>
+      </defs>
+      <g clipPath={`url(#${id}-above)`}>
+        <g transform={`translate(0,${fmt(sink)}) rotate(${fmt(tilt)} ${tiltDir * W2} 0)`}>{houseBody}</g>
+      </g>
+      {heap}
+      {dust > 0 && (
+        <g opacity={0.85 * dust}>
+          <Foam bubbles={dustPuffs} w={w * 0.6} rings={false} />
+          {dustPuffs.map(([cx, cy, r], i) => (
+            <circle key={i} cx={fmt(cx)} cy={fmt(cy)} r={fmt(r * 0.9)} fill="url(#ht-khaki)" opacity={0.6} />
+          ))}
+        </g>
+      )}
+    </g>
+  );
+};
+
+// ---- Pub front ----------------------------------------------------------------------------------
+
+export type PubFrontProps = {
+  /** Ground point under the middle of the pub's front (the side wall runs off to the left of it). */
+  x: number;
+  y: number;
+  /** 1 = about 480 px wide including the side wall, 420 px tall to the chimneys. */
+  scale?: number;
+  /** Name on the fascia. Default "TAVISTOCK ARMS". */
+  name?: string;
+  /** 0..1: the left side wall cracks, then a ragged hole bursts open, bricks tumble, porter pours through. */
+  breach?: number;
+};
+
+const PW = 170; // half width of the front
+const SIDE = 140; // receding side wall depth (to the left)
+const PT = -300; // parapet top
+
+/** A Georgian corner pub: painted timber front, gilt name board, small-paned windows, a hanging sign. */
+export const PubFront: React.FC<PubFrontProps> = ({ x, y, scale = 1, name = "TAVISTOCK ARMS", breach = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const id = useFigureId("pub");
+  const sw = Math.max(1.2, 1.8 * Math.sqrt(screen)) / Math.abs(scale);
+  const b = clamp01(breach);
+  const crack = clamp01(b / 0.2);
+  const open = smooth(clamp01((b - 0.15) / 0.6));
+  const pour = clamp01((b - 0.45) / 0.55);
+
+  const sx0 = -PW - SIDE;
+  const side = `M${sx0},-24 L${sx0},${PT + 26} L${-PW},${PT} L${-PW},0 Z`;
+  // side-wall point at depth f (0 = far left edge, 1 = corner) and height v (0 = ground, 1 = top)
+  const sp = (f: number, v: number): [number, number] => {
+    const xx = sx0 + SIDE * f;
+    const yb = -24 + 24 * f;
+    const yt = PT + 26 - 26 * f;
+    return [xx, yb + (yt - yb) * v];
+  };
+  // breach hole centre and ragged outline
+  const hc = sp(0.5, 0.36);
+  const hole = (() => {
+    if (open <= 0) return "";
+    const n = 14;
+    const out: string[] = [];
+    for (let i = 0; i < n; i++) {
+      const a = (Math.PI * 2 * i) / n;
+      const r = (i % 2 ? 0.72 : 1) * (0.85 + 0.3 * rnd(i, 91));
+      const xx = hc[0] + Math.cos(a) * 60 * open * r;
+      const yy = Math.min(-2, hc[1] + Math.sin(a) * 84 * open * r + Math.cos(a) * 10);
+      out.push(`${fmt(xx)},${fmt(yy)}`);
+    }
+    return `M${out.join(" L")} Z`;
+  })();
+
+  const flying = b > 0.15 && b < 0.95;
+  const bricks = flying
+    ? Array.from({ length: lod ? 6 : 10 }, (_, i) => {
+        const t = clamp01((b - 0.15 - rnd(i, 93) * 0.15) / 0.6);
+        if (t <= 0) return null;
+        const a = Math.PI * (0.9 + 0.6 * rnd(i, 94));
+        const dist = 30 + 140 * t;
+        const bx = hc[0] + Math.cos(a) * dist;
+        const by = hc[1] + Math.sin(a) * dist * 0.6 + 160 * t * t;
+        if (by > -4) return null;
+        return (
+          <g key={i} transform={`rotate(${fmt(t * 300 * (i % 2 ? 1 : -1))} ${fmt(bx)} ${fmt(by)})`}>
+            <Plate d={`M${fmt(bx - 10)},${fmt(by - 4.5)} L${fmt(bx + 10)},${fmt(by - 4.5)} L${fmt(bx + 10)},${fmt(by + 4.5)} L${fmt(bx - 10)},${fmt(by + 4.5)} Z`} fill={i % 4 ? ink.brick : ink.paper} w={w * 0.5} off={0} />
+          </g>
+        );
+      })
+    : null;
+
+  const winPanes = (x0: number, y0: number, ww: number, hh: number) => (
+    <g>
+      <Plate d={`M${x0},${y0} L${x0 + ww},${y0} L${x0 + ww},${y0 + hh} L${x0},${y0 + hh} Z`} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+      <path d={`M${x0},${y0} L${x0 + ww},${y0} L${x0 + ww},${y0 + hh} L${x0},${y0 + hh} Z`} fill="url(#ht-brick)" opacity={0.35} />
+      {!lod && (
+        <g stroke={ink.navy} strokeWidth={sw * 1.6}>
+          {[1, 2, 3, 4].map((i) => (
+            <path key={`v${i}`} d={`M${x0 + (ww * i) / 5},${y0} L${x0 + (ww * i) / 5},${y0 + hh}`} />
+          ))}
+          {[1, 2, 3].map((i) => (
+            <path key={`h${i}`} d={`M${x0},${y0 + (hh * i) / 4} L${x0 + ww},${y0 + (hh * i) / 4}`} />
+          ))}
+        </g>
+      )}
+    </g>
+  );
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <PorterDefs id={id} screen={screen} />
+      {/* chimneys and roof */}
+      {[-PW + 40, PW - 50].map((cx, i) => (
+        <g key={i}>
+          <Plate d={`M${cx - 18},${PT + 10} L${cx - 18},${PT - 70} L${cx + 18},${PT - 70} L${cx + 18},${PT + 10} Z`} fill={ink.brick} w={w * 0.8} off={off * 0.5} ht="ht-navy" htOpacity={0.4} />
+          <Plate d={`M${cx - 22},${PT - 70} L${cx + 22},${PT - 70} L${cx + 22},${PT - 78} L${cx - 22},${PT - 78} Z`} fill={ink.paper} w={w * 0.6} off={0} />
+          {[-8, 8].map((px) => (
+            <Plate key={px} d={`M${cx + px - 5},${PT - 78} L${cx + px + 5},${PT - 78} L${cx + px + 4},${PT - 94} L${cx + px - 4},${PT - 94} Z`} fill={ink.brick} w={w * 0.5} off={0} />
+          ))}
+        </g>
+      ))}
+      <Plate d={`M${sx0 + 6},${PT + 26} L${sx0 + 40},${PT - 20} L${PW - 30},${PT - 34} L${PW},${PT} L${-PW},${PT} Z`} fill={ink.navy} w={w * 0.8} off={off * 0.5} ht="ht-navy" htOpacity={0.5} />
+
+      {/* side wall, in shadow */}
+      <Plate d={side} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
+      <path d={side} fill={ink.outline} opacity={0.28} />
+      {!lod && (
+        <g stroke={ink.outline} strokeWidth={sw * 0.7} opacity={0.22}>
+          {Array.from({ length: 19 }).map((_, i) => {
+            const v = (i + 1) / 20;
+            const [ax, ay] = sp(0, v);
+            const [bx, by] = sp(1, v);
+            return <path key={i} d={`M${fmt(ax)},${fmt(ay)} L${fmt(bx)},${fmt(by)}`} />;
+          })}
+        </g>
+      )}
+      {/* side windows (upper floor) */}
+      {[0.3, 0.7].map((f) => {
+        const [ax, ay] = sp(f - 0.1, 0.62);
+        const [bx, by] = sp(f + 0.1, 0.62);
+        return <Plate key={f} d={`M${fmt(ax)},${fmt(ay)} L${fmt(bx)},${fmt(by)} L${fmt(bx)},${fmt(by - 56)} L${fmt(ax)},${fmt(ay - 58)} Z`} fill={ink.navy} w={w * 0.6} off={off * 0.3} />;
+      })}
+
+      {/* front: brick upper floor */}
+      <Plate d={`M${-PW},0 L${-PW},${PT} L${PW},${PT} L${PW},0 Z`} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
+      {!lod && <Coursing x0={-PW} x1={PW} top={PT} bottom={-160} sw={sw} />}
+      <Plate d={`M${-PW - 6},${PT} L${PW + 6},${PT} L${PW + 6},${PT + 12} L${-PW - 6},${PT + 12} Z`} fill={ink.paper} w={w * 0.6} off={off * 0.3} />
+      {[-110, -20, 70].map((wx) => (
+        <Sash key={wx} x={wx} y={PT + 36} ww={40} hh={70} w={w} off={off} sw={sw} lod={lod} />
+      ))}
+
+      {/* painted timber pub front */}
+      <Plate d={`M${-PW - 4},0 L${-PW - 4},-168 L${PW + 4},-168 L${PW + 4},0 Z`} fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
+      {/* fascia with the name */}
+      <Plate d={`M${-PW - 10},-172 L${PW + 10},-172 L${PW + 10},-130 L${-PW - 10},-130 Z`} fill={ink.navy} w={w * 0.9} off={off * 0.5} />
+      <path d={`M${-PW},-165 L${PW},-165 L${PW},-137 L${-PW},-137 Z`} fill="none" stroke={ink.mustard} strokeWidth={sw * 1.3} />
+      <text x={0} y={-140} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={25} letterSpacing={3} fill={ink.mustard}>
+        {name}
+      </text>
+      {/* pilasters */}
+      {[-PW + 6, -32, 32, PW - 6].map((px) => (
+        <Plate key={px} d={`M${px - 7},-6 L${px - 7},-128 L${px + 7},-128 L${px + 7},-6 Z`} fill={ink.navy} w={w * 0.6} off={off * 0.3} />
+      ))}
+      {winPanes(-PW + 20, -118, 112, 84)}
+      {winPanes(PW - 132, -118, 112, 84)}
+      {/* door */}
+      <Plate d={`M-24,-6 L-24,-112 L24,-112 L24,-6 Z`} fill={ink.brick} w={w * 0.7} off={off * 0.4} ht="ht-brick" htOpacity={0.4} />
+      {!lod && <path d="M-16,-100 L-2,-100 L-2,-66 L-16,-66 Z M2,-100 L16,-100 L16,-66 L2,-66 Z M-16,-56 L-2,-56 L-2,-16 L-16,-16 Z M2,-56 L16,-56 L16,-16 L2,-16 Z" stroke={ink.outline} strokeWidth={sw} fill="none" opacity={0.5} />}
+      <circle cx={14} cy={-58} r={3} fill={ink.mustard} stroke={ink.outline} strokeWidth={sw * 0.6} />
+      <Plate d={`M${-PW - 8},0 L${PW + 8},0 L${PW + 8},-8 L${-PW - 8},-8 Z`} fill={ink.paper} w={w * 0.5} off={0} />
+      {/* lantern by the door */}
+      <path d="M30,-112 L44,-112 L44,-102" stroke={ink.outline} strokeWidth={w * 0.5} fill="none" />
+      <Plate d="M37,-102 L51,-102 L49,-82 L39,-82 Z" fill={ink.mustard} w={w * 0.5} off={0} />
+      {/* hanging sign on a bracket at the corner */}
+      <path d={`M${PW},${PT + 130} L${PW + 70},${PT + 130} M${PW},${PT + 112} L${PW + 30},${PT + 130}`} stroke={ink.outline} strokeWidth={w * 0.7} strokeLinecap="round" />
+      <path d={`M${PW + 30},${PT + 130} L${PW + 30},${PT + 140} M${PW + 64},${PT + 130} L${PW + 64},${PT + 140}`} stroke={ink.outline} strokeWidth={w * 0.4} />
+      <Plate d={`M${PW + 22},${PT + 140} L${PW + 72},${PT + 140} L${PW + 72},${PT + 200} L${PW + 22},${PT + 200} Z`} fill={ink.navy} w={w * 0.7} off={off * 0.4} />
+      {/* a tankard emblem */}
+      <Plate d={`M${PW + 36},${PT + 156} L${PW + 54},${PT + 156} L${PW + 52},${PT + 188} L${PW + 38},${PT + 188} Z`} fill={ink.mustard} w={w * 0.4} off={0} />
+      <path d={`M${PW + 54},${PT + 162} Q${PW + 64},${PT + 166} ${PW + 53},${PT + 180}`} stroke={ink.mustard} strokeWidth={3} fill="none" />
+      <Foam bubbles={[[PW + 40, PT + 155, 4.5], [PW + 46, PT + 153, 5], [PW + 52, PT + 155, 4.5]]} w={sw} rings={false} />
+
+      {/* the breach in the side wall */}
+      {crack > 0 && (
+        <path
+          d={`M${fmt(hc[0])},${fmt(hc[1] - 60)} l-8,${fmt(-20 * crack)} l10,${fmt(-22 * crack)} M${fmt(hc[0] + 30)},${fmt(hc[1] - 30)} l14,${fmt(-18 * crack)} l-4,${fmt(-20 * crack)} M${fmt(hc[0] - 34)},${fmt(hc[1] + 10)} l-18,${fmt(-8 * crack)} l-8,${fmt(10 * crack)} M${fmt(hc[0])},${fmt(hc[1])} l-10,-24 l12,-20 l-8,-22`}
+          fill="none"
+          stroke={ink.outline}
+          strokeWidth={w * 0.6}
+          strokeLinecap="round"
+          strokeLinejoin="round"
+          opacity={crack}
+        />
+      )}
+      {open > 0 && (
+        <g>
+          <path d={hole} fill={ink.outline} stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
+          {/* broken brick ends round the hole */}
+          {!lod &&
+            Array.from({ length: 8 }).map((_, i) => {
+              const a = (Math.PI * 2 * i) / 8 + 0.3;
+              const bx = hc[0] + Math.cos(a) * 54 * open;
+              const by = Math.min(-8, hc[1] + Math.sin(a) * 76 * open);
+              return <rect key={i} x={fmt(bx - 8)} y={fmt(by - 4)} width={16} height={8} fill={ink.brick} stroke={ink.outline} strokeWidth={sw} transform={`rotate(${fmt((a * 180) / Math.PI)} ${fmt(bx)} ${fmt(by)})`} />;
+            })}
+          {pour > 0 && (
+            <g>
+              {/* porter pushing in through the hole and spilling down to the street */}
+              <PorterPlate
+                d={`M${fmt(hc[0] - 46 * open)},${fmt(hc[1] + 40)} Q${fmt(hc[0])},${fmt(hc[1] + 20 - 18 * pour)} ${fmt(hc[0] + 46 * open)},${fmt(hc[1] + 40)} L${fmt(hc[0] + 70 + 40 * pour)},0 L${fmt(hc[0] - 80 - 50 * pour)},0 Z`}
+                id={id}
+                w={w * 0.8}
+                off={off * 0.5}
+              />
+              <PorterGloss d={`M${fmt(hc[0] - 20)},${fmt(hc[1] + 20)} Q${fmt(hc[0] - 30)},${fmt(hc[1] + 60)} ${fmt(hc[0] - 60)},-10`} width={Math.max(4, 2.6 / screen)} glint={false} />
+              <Foam
+                bubbles={Array.from({ length: 7 }, (_, i): Bubble => [hc[0] - 40 * open + (80 * open * i) / 6, hc[1] + 36 + 4 - 14 * pour * Math.sin((Math.PI * i) / 6), 8 + 5 * rnd(i, 95)])}
+                w={w * 0.6}
+                off={off}
+                rings={false}
+              />
+              <Foam bubbles={Array.from({ length: 6 }, (_, i): Bubble => [hc[0] - 70 - 40 * pour + (150 + 80 * pour) * (i / 5), -6 - 6 * rnd(i, 96), 6 + 5 * rnd(i, 97)])} w={w * 0.5} rings={false} />
+            </g>
+          )}
+        </g>
+      )}
+      {bricks}
+    </g>
+  );
+};
+
+// ---- Theatre facade -----------------------------------------------------------------------------
+
+export type TheatreFacadeProps = {
+  /** Ground point under the middle of the facade. */
+  x: number;
+  y: number;
+  /** 1 = about 620 px wide and 560 px tall. */
+  scale?: number;
+  /** 0..1: marquee bulbs light in a chase from the left; at 1 everything glows, windows lit. */
+  lights?: number;
+  /** Marquee text. Default "THEATRE" (generic: no real theatre's name or logo). */
+  label?: string;
+};
+
+/** A generic 20th-century West End theatre front at evening: stepped deco block, marquee and bulbs. */
+export const TheatreFacade: React.FC<TheatreFacadeProps> = ({ x, y, scale = 1, lights = 1, label = "THEATRE" }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const sw = Math.max(1.2, 1.8 * Math.sqrt(screen)) / Math.abs(scale);
+  const L = clamp01(lights);
+  const bulbs: { x: number; y: number }[] = [];
+  for (let i = 0; i <= 26; i++) bulbs.push({ x: -286 + i * 22, y: -246 });
+  for (let i = 0; i <= 26; i++) bulbs.push({ x: -286 + i * 22, y: -172 });
+  const nLit = Math.round(L * bulbs.length);
+  const litBulb = (i: number) => (i % 27) < Math.ceil(nLit / 2) || L >= 1;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      {/* stepped deco block */}
+      <Plate d="M-260,0 L-260,-430 L-200,-430 L-200,-480 L-110,-480 L-110,-540 L110,-540 L110,-480 L200,-480 L200,-430 L260,-430 L260,0 Z" fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.45} />
+      {/* stone fins */}
+      {[-150, -75, 0, 75, 150].map((fx) => (
+        <Plate key={fx} d={`M${fx - 9},-270 L${fx - 9},${fx === 0 ? -530 : Math.abs(fx) > 100 ? -470 : -520} L${fx + 9},${fx === 0 ? -530 : Math.abs(fx) > 100 ? -470 : -520} L${fx + 9},-270 Z`} fill={ink.paper} w={w * 0.6} off={off * 0.3} ht="ht-khaki" htOpacity={0.3} />
+      ))}
+      {/* tall windows between the fins */}
+      {[-112, -38, 38, 112].map((wx) => (
+        <Plate key={wx} d={`M${wx - 24},-290 L${wx - 24},-450 L${wx + 24},-450 L${wx + 24},-290 Z`} fill={L > 0.5 ? ink.mustard : ink.navy} w={w * 0.6} off={off * 0.3} ht={L > 0.5 ? "ht-brick" : "ht-navy"} htOpacity={0.3} />
+      ))}
+      {!lod &&
+        [-112, -38, 38, 112].map((wx) => (
+          <path key={wx} d={`M${wx},-290 L${wx},-450 M${wx - 24},-370 L${wx + 24},-370`} stroke={ink.outline} strokeWidth={sw * 1.2} opacity={0.6} />
+        ))}
+      {/* side wings */}
+      {[-1, 1].map((s) => (
+        <g key={s}>
+          {[0, 1].map((r) => (
+            <Plate key={r} d={`M${s * 214 - 18},${-300 - r * 70} L${s * 214 + 18},${-300 - r * 70} L${s * 214 + 18},${-250 - r * 70} L${s * 214 - 18},${-250 - r * 70} Z`} fill={L > 0.5 ? ink.mustard : ink.navy} w={w * 0.5} off={off * 0.3} />
+          ))}
+        </g>
+      ))}
+      {/* entrance doors under the canopy */}
+      <Plate d="M-200,0 L-200,-150 L200,-150 L200,0 Z" fill={ink.navy} w={w * 0.8} off={off * 0.4} />
+      {[-150, -75, 0, 75, 150].map((dx) => (
+        <Plate key={dx} d={`M${dx - 28},-6 L${dx - 28},-120 L${dx + 28},-120 L${dx + 28},-6 Z`} fill={L > 0 ? ink.mustard : ink.navy2} w={w * 0.5} off={off * 0.3} ht="ht-brick" htOpacity={0.25} />
+      ))}
+      {!lod && [-150, -75, 0, 75, 150].map((dx) => <path key={dx} d={`M${dx},-6 L${dx},-120`} stroke={ink.outline} strokeWidth={sw} opacity={0.6} />)}
+      {/* poster frames either side */}
+      {[-1, 1].map((s) => (
+        <g key={s}>
+          <Plate d={`M${s * 232 - 22},-30 L${s * 232 + 22},-30 L${s * 232 + 22},-118 L${s * 232 - 22},-118 Z`} fill={ink.paper} w={w * 0.6} off={off * 0.3} />
+          <path d={`M${s * 232 - 14},-104 L${s * 232 + 14},-104 M${s * 232 - 14},-94 L${s * 232 + 10},-94`} stroke={ink.brick} strokeWidth={4} />
+          <Plate d={`M${s * 232 - 12},-84 L${s * 232 + 12},-84 L${s * 232 + 12},-42 L${s * 232 - 12},-42 Z`} fill={ink.brick} w={w * 0.4} off={0} ht="ht-brick" htOpacity={0.4} />
+        </g>
+      ))}
+      {/* marquee canopy */}
+      <Plate d="M-300,-256 L300,-256 L300,-162 L-300,-162 Z" fill={ink.navy} w={w} off={off * 0.6} />
+      <Plate d="M-286,-232 L286,-232 L286,-186 L-286,-186 Z" fill={ink.paper} w={w * 0.6} off={off * 0.3} />
+      <text x={0} y={-192} textAnchor="middle" fontFamily={titleFont} fontSize={50} letterSpacing={10} fill={ink.brick}>
+        {label}
+      </text>
+      <path d="M-300,-162 L300,-162 L290,-150 L-290,-150 Z" fill={ink.outline} />
+      {/* bulbs */}
+      {bulbs.map((bb, i) => {
+        const on = L > 0 && litBulb(i);
+        return (
+          <g key={i}>
+            {on && !lod && <circle cx={bb.x} cy={bb.y} r={13} fill={ink.mustard} opacity={0.35} />}
+            <circle cx={bb.x} cy={bb.y} r={5.5} fill={on ? ink.paper : ink.navy2} stroke={ink.outline} strokeWidth={sw} />
+          </g>
+        );
+      })}
+      {/* step and pavement edge */}
+      <Plate d="M-270,0 L270,0 L270,-8 L-270,-8 Z" fill={ink.paper} w={w * 0.5} off={0} />
+    </g>
+  );
+};
+
+// ---- Plaque -------------------------------------------------------------------------------------
+
+export type PlaqueProps = {
+  /** Bottom of the plaque, in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = a disc about 130 px across. */
+  scale?: number;
+  /** 0..1: a glint sweeps across the face, with a sparkle at its brightest. Default 0. */
+  glint?: number;
+};
+
+/** A small round commemorative wall plaque (generic, not any real scheme's design). */
+export const Plaque: React.FC<PlaqueProps> = ({ x, y, scale = 1, glint = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.3;
+  const id = useFigureId("plaque");
+  const R = 64;
+  const g = clamp01(glint);
+  const gx = -R * 1.6 + g * R * 3.2;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <defs>
+        <clipPath id={`${id}-disc`}>
+          <circle cx={0} cy={-R} r={R} />
+        </clipPath>
+      </defs>
+      <Plate d={ell(0, -R, R, R)} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
+      <circle cx={0} cy={-R} r={R - 9} fill="none" stroke={ink.paper} strokeWidth={4} />
+      {!lod && (
+        <g fontFamily={bodyFont} fontWeight={700} fill={ink.paper} textAnchor="middle">
+          <text x={0} y={-R - 18} fontSize={10} letterSpacing={1.5}>
+            ON THIS SITE
+          </text>
+          <text x={0} y={-R + 3} fontSize={16} letterSpacing={1}>
+            BEER FLOOD
+          </text>
+          <text x={0} y={-R + 26} fontSize={16} letterSpacing={2}>
+            1814
+          </text>
+        </g>
+      )}
+      {g > 0 && g < 1 && (
+        <g clipPath={`url(#${id}-disc)`}>
+          <path d={`M${fmt(gx)},${-2 * R - 10} L${fmt(gx + 26)},${-2 * R - 10} L${fmt(gx - 14)},10 L${fmt(gx - 40)},10 Z`} fill={ink.paper} opacity={0.55} />
+        </g>
+      )}
+      {g > 0.35 && g < 0.85 && <Sparkle x={R * 0.62} y={-R * 1.62} r={16 * Math.sin(Math.PI * ((g - 0.35) / 0.5))} w={w} />}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base1/src/kit/figures/Ledger.tsx src/kit/figures/Ledger.tsx
--- docs/superpowers/sdd-ep07/snap/base1/src/kit/figures/Ledger.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Ledger.tsx	2026-12-07 16:31:35
@@ -0,0 +1,224 @@
+import React from "react";
+import { ink } from "../palette";
+import { bodyFont, titleFont } from "../fonts";
+import { ell, fmt, offFor, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";
+
+/**
+ * Ep 7 paperwork: the excise ledger page (duty refunded), the inquest verdict, and a coin pouch.
+ * Stamps here are drawn inside the SVG so they sit on the paper; for a slam-in use `stampProgress`.
+ */
+
+const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
+
+/** A rubber-stamp impression: double ruled box, one or more lines of text (split on "\n"). */
+const InkStamp: React.FC<{ text: string; cx: number; cy: number; maxW: number; progress: number; deg?: number }> = ({ text, cx, cy, maxW, progress, deg = -12 }) => {
+  const p = clamp01(progress);
+  if (p <= 0) return null;
+  const lines = text.split("\n");
+  const longest = Math.max(...lines.map((l) => l.length));
+  const fs = Math.min(52, (maxW - 40) / (longest * 0.58 + 0.2));
+  const bw = longest * fs * 0.58 + 40;
+  const bh = lines.length * fs * 1.05 + 26;
+  const s = 1.5 - 0.5 * p;
+  return (
+    <g transform={`translate(${fmt(cx)},${fmt(cy)}) rotate(${deg}) scale(${fmt(s)})`} opacity={Math.min(0.92, p * 2)}>
+      <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} fill="none" stroke={ink.brick} strokeWidth={7} />
+      <rect x={-bw / 2 + 8} y={-bh / 2 + 8} width={bw - 16} height={bh - 16} fill="none" stroke={ink.brick} strokeWidth={2.5} />
+      {lines.map((l, i) => (
+        <text key={i} x={0} y={fmt(-bh / 2 + 13 + fs * 0.9 + i * fs * 1.05)} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={fmt(fs)} letterSpacing={2} fill={ink.brick}>
+          {l}
+        </text>
+      ))}
+    </g>
+  );
+};
+
+// ---- Ledger page --------------------------------------------------------------------------------
+
+export type LedgerPageProps = {
+  /** Bottom centre of the page. */
+  x: number;
+  y: number;
+  /** 1 = about 260 × 340 px. */
+  scale?: number;
+  /** Stamp across the entries: true = "DUTY\nREFUNDED", or your own text ("\n" for a line break). */
+  stamp?: string | boolean;
+  /** 0..1 stamp slam (1.5× → 1×, fading in). Default 1. */
+  stampProgress?: number;
+};
+
+/** An excise ledger page: ruled money columns, a header, hand-written entries in pounds. */
+export const LedgerPage: React.FC<LedgerPageProps> = ({ x, y, scale = 1, stamp, stampProgress = 1 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.35;
+  const lw = Math.max(1.2, 1.8 * Math.sqrt(screen)) / Math.abs(scale);
+  const W = 130;
+  const H = 340;
+  const sheet = `M${-W},0 L${-W},${-H} L${W},${-H} L${W},0 Z`;
+  const text = stamp === true ? "DUTY\nREFUNDED" : typeof stamp === "string" ? stamp : "";
+  const rows = Array.from({ length: 11 }, (_, i) => -H + 104 + i * 20);
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <Plate d={sheet} fill={ink.paper} w={w} off={off} />
+      <path d={sheet} fill="url(#ht-khaki)" opacity={0.18} />
+      <text x={0} y={-H + 40} textAnchor="middle" fontFamily={titleFont} fontSize={30} letterSpacing={2} fill={ink.navy}>
+        EXCISE
+      </text>
+      <text x={0} y={-H + 64} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={15} letterSpacing={3} fill={ink.navy}>
+        DUTY ON PORTER · 1814
+      </text>
+      <path d={`M${-W + 14},${-H + 76} L${W - 14},${-H + 76}`} stroke={ink.brick} strokeWidth={lw * 1.6} />
+      {/* ruled lines and the money columns (£ s d) */}
+      <g stroke={ink.navy} strokeWidth={lw * 0.6} opacity={0.45}>
+        {rows.map((ry) => (
+          <path key={ry} d={`M${-W + 10},${ry} L${W - 10},${ry}`} />
+        ))}
+      </g>
+      <g stroke={ink.brick} strokeWidth={lw} opacity={0.7}>
+        {[-W + 34, W - 92, W - 56, W - 30].map((cx) => (
+          <path key={cx} d={`M${cx},${-H + 84} L${cx},${-30}`} />
+        ))}
+      </g>
+      {!lod && (
+        <g fontFamily={bodyFont} fontWeight={500} fontSize={11} fill={ink.navy}>
+          <text x={W - 74} y={-H + 98} textAnchor="middle">£</text>
+          <text x={W - 43} y={-H + 98} textAnchor="middle">s</text>
+          <text x={W - 19} y={-H + 98} textAnchor="middle">d</text>
+        </g>
+      )}
+      {/* hand-written entries: scribbles and figures */}
+      {!lod &&
+        rows.slice(0, 9).map((ry, i) => (
+          <g key={ry}>
+            <path
+              d={`M${-W + 40},${ry - 6} q6,-6 12,0 t12,0 t12,0 t12,0 ${i % 2 ? "t12,0 t12,0" : "t12,0 t12,0 t12,0 t12,0"}`}
+              stroke={ink.navy}
+              strokeWidth={lw * 0.9}
+              fill="none"
+              opacity={0.75}
+            />
+            <path d={`M${W - 86},${ry - 6} l6,-4 l4,6 l6,-6 M${W - 50},${ry - 6} l5,-5 l4,6 M${W - 25},${ry - 6} l4,-5`} stroke={ink.navy} strokeWidth={lw * 0.9} fill="none" opacity={0.8} />
+          </g>
+        ))}
+      {/* total line */}
+      <path d={`M${W - 94},-40 L${W - 12},-40 M${W - 94},-36 L${W - 12},-36`} stroke={ink.navy} strokeWidth={lw} />
+      <path d={`M${W - 84},-14 l8,-10 l6,8 l8,-10 l6,8`} stroke={ink.navy} strokeWidth={lw * 1.3} fill="none" />
+      {/* dog-ear */}
+      <path d={`M${W - 30},${-H} L${W},${-H + 30} L${W - 30},${-H + 30} Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
+      {text && <InkStamp text={text} cx={0} cy={-H * 0.42} maxW={W * 2 - 10} progress={stampProgress} />}
+    </g>
+  );
+};
+
+// ---- Inquest document ---------------------------------------------------------------------------
+
+export type InquestDocProps = {
+  /** Bottom centre of the sheet. */
+  x: number;
+  y: number;
+  /** 1 = about 260 × 340 px. */
+  scale?: number;
+  /** Stamp across the verdict: true = "ACT OF GOD", or your own text ("\n" for a line break). */
+  stamp?: string | boolean;
+  /** 0..1 stamp slam (1.5× → 1×, fading in). Default 1. */
+  stampProgress?: number;
+};
+
+/** The coroner's inquest verdict: heading, ruled text, signatures and a wax seal. */
+export const InquestDoc: React.FC<InquestDocProps> = ({ x, y, scale = 1, stamp, stampProgress = 1 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.35;
+  const id = useFigureId("inq");
+  const lw = Math.max(1.2, 1.8 * Math.sqrt(screen)) / Math.abs(scale);
+  const W = 130;
+  const H = 340;
+  const sheet = `M${-W},0 L${-W},${-H} L${W},${-H} L${W},0 Z`;
+  const text = stamp === true ? "ACT OF GOD" : typeof stamp === "string" ? stamp : "";
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <defs>
+        <clipPath id={`${id}-sheet`}>
+          <path d={sheet} />
+        </clipPath>
+      </defs>
+      <Plate d={sheet} fill={ink.paper} w={w} off={off} />
+      <path d={sheet} fill="url(#ht-khaki)" opacity={0.22} />
+      <path d={`M${-W + 10},${-H + 10} L${W - 10},${-H + 10} L${W - 10},-10 L${-W + 10},-10 Z`} fill="none" stroke={ink.navy} strokeWidth={lw} opacity={0.6} />
+      <text x={0} y={-H + 52} textAnchor="middle" fontFamily={titleFont} fontSize={36} letterSpacing={3} fill={ink.navy}>
+        INQUEST
+      </text>
+      <text x={0} y={-H + 76} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={14} letterSpacing={3} fill={ink.navy}>
+        ST GILES · OCTOBER 1814
+      </text>
+      <path d={`M-70,${-H + 88} L70,${-H + 88}`} stroke={ink.brick} strokeWidth={lw * 1.6} />
+      {!lod &&
+        Array.from({ length: 8 }).map((_, i) => (
+          <path key={i} d={`M${-W + 28},${-H + 112 + i * 18} L${i === 7 ? 10 : W - 28},${-H + 112 + i * 18}`} stroke={ink.outline} strokeWidth={lw * 0.7} opacity={0.5} />
+        ))}
+      <text x={0} y={-H + 278} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={16} letterSpacing={4} fill={ink.navy}>
+        VERDICT
+      </text>
+      {/* signatures */}
+      {!lod && <path d={`M${-W + 28},-34 q8,-14 14,0 t14,-4 t16,2 M30,-36 q6,-12 12,0 t12,-2 t14,0`} stroke={ink.navy} strokeWidth={lw * 1.1} fill="none" />}
+      {/* wax seal with ribbon */}
+      <path d={`M${W - 46},-46 L${W - 56},-6 L${W - 42},-14 L${W - 34},-2 L${W - 30},-44 Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
+      <Plate d={ell(W - 40, -54, 18, 18)} fill={ink.brick} w={w * 0.8} off={off * 0.4} ht="ht-brick" htOpacity={0.4} />
+      {text && (
+        <g clipPath={`url(#${id}-sheet)`}>
+          <InkStamp text={text} cx={0} cy={-H * 0.5 + 10} maxW={W * 2 - 20} progress={stampProgress} />
+        </g>
+      )}
+    </g>
+  );
+};
+
+// ---- Coin pouch ---------------------------------------------------------------------------------
+
+export type CoinPouchProps = {
+  /** Ground point under the pouch. */
+  x: number;
+  y: number;
+  /** 1 = about 130 px wide, 150 px tall. */
+  scale?: number;
+};
+
+/** A small drawstring purse of coin, a couple of sovereigns spilled at its foot. */
+export const CoinPouch: React.FC<CoinPouchProps> = ({ x, y, scale = 1 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lw = Math.max(1.2, 1.8 * Math.sqrt(screen)) / Math.abs(scale);
+  const coin = (cx: number, cy: number, r: number, k: string) => (
+    <g key={k}>
+      <Plate d={ell(cx, cy, r, r * 0.42)} fill={ink.mustard} w={w * 0.6} off={off * 0.3} />
+      <path d={ell(cx, cy, r * 0.62, r * 0.25)} fill="none" stroke={ink.outline} strokeWidth={lw * 0.8} opacity={0.5} />
+    </g>
+  );
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <path d={ell(0, -4, 64, 10)} fill={ink.outline} opacity={0.16} />
+      {/* pouch body */}
+      <Plate d="M-22,-104 Q-62,-90 -60,-46 Q-58,-4 0,-4 Q58,-4 60,-46 Q62,-90 22,-104 Z" fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
+      <path d="M-40,-60 Q-30,-20 0,-14" stroke={ink.outline} strokeWidth={w * 0.4} fill="none" opacity={0.4} />
+      <path d="M30,-80 Q44,-50 36,-24" stroke={ink.paper} strokeWidth={lw * 2.4} fill="none" opacity={0.45} strokeLinecap="round" />
+      {/* gathered neck and ruffle */}
+      <Plate d="M-20,-104 L20,-104 L16,-116 L-16,-116 Z" fill={ink.khaki} w={w * 0.8} off={off * 0.4} />
+      <Plate d="M-24,-116 Q-30,-136 -12,-130 Q-6,-144 4,-132 Q16,-142 20,-128 Q34,-134 26,-116 Z" fill={ink.khaki} w={w * 0.8} off={off * 0.4} ht="ht-navy" htOpacity={0.3} />
+      {/* drawstring with a knot and tails */}
+      <path d="M-22,-108 Q0,-100 22,-108" stroke={ink.brick} strokeWidth={6} fill="none" />
+      <circle cx={4} cy={-104} r={5} fill={ink.brick} stroke={ink.outline} strokeWidth={lw} />
+      <path d="M4,-100 Q0,-80 -10,-70 M6,-100 Q16,-82 14,-66" stroke={ink.brick} strokeWidth={4} fill="none" strokeLinecap="round" />
+      {/* £ mark */}
+      <text x={0} y={-30} textAnchor="middle" fontFamily={titleFont} fontSize={40} fill={ink.navy} opacity={0.85}>
+        £
+      </text>
+      {coin(58, -8, 18, "a")}
+      {coin(80, -4, 15, "b")}
+      {coin(-62, -6, 16, "c")}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base1/src/kit/figures/Londoner.tsx src/kit/figures/Londoner.tsx
--- docs/superpowers/sdd-ep07/snap/base1/src/kit/figures/Londoner.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Londoner.tsx	2026-12-07 16:30:51
@@ -0,0 +1,245 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
+import { Arm, ArmSpec, Shoe } from "./human";
+import { HairSides, HeadShape, ik, MedExpression, MedFace, Neck, SoftCap } from "./medieval";
+
+export type LondonerVariant = "worker" | "woman" | "man";
+export type LondonerPose = "stand" | "shrug" | "note" | "stroll" | "point";
+
+export type LondonerProps = {
+  /** Foot centre (ground point under the hips), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 300 px tall to the cap (the man's top hat stands taller). Reads at 0.2–0.5. */
+  scale?: number;
+  /** Which way they face. Default "right". 1 / -1 are accepted too. */
+  facing?: "left" | "right" | 1 | -1;
+  /**
+   * 1814 dress. "worker": brewery hand in shirt sleeves, waistcoat, long apron and cap;
+   * "woman": high-waisted gown, shawl and straw bonnet; "man": tailcoat, cravat and top hat.
+   */
+  variant?: LondonerVariant;
+  /** "stand", "shrug" (palms up), "note" (writing in a pocket book), "stroll" (walk cycle), "point". */
+  pose?: LondonerPose;
+  /** 0..1 loop phase for "stroll". Use (frame / 30) % 1. */
+  phase?: number;
+};
+
+const HIP_Y = -140;
+const SH_Y = -232;
+const SH_X = 22;
+const HEAD: Pt = [0, -270];
+const RX = 26;
+const RY = 30;
+const THIGH = 72;
+const SHIN = 70;
+const UPPER = 46;
+const FORE = 44;
+
+/** A Londoner of 1814, drawn plainly and with dignity: a brewery worker, a woman of St Giles, a gentleman. */
+export const Londoner: React.FC<LondonerProps> = ({ x, y, scale = 1, facing = "right", variant = "worker", pose = "stand", phase = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const dir = facing === "left" || facing === -1 ? -1 : 1;
+  const a = phase * Math.PI * 2;
+  const strolling = pose === "stroll";
+  const bob = strolling ? -Math.abs(Math.cos(a)) * 2 : 0;
+  const hipY = HIP_Y + bob;
+  const shrugUp = pose === "shrug" ? -7 : 0;
+  const shY = SH_Y + bob + shrugUp;
+  const woman = variant === "woman";
+  const man = variant === "man";
+
+  // ---- legs (hidden under the gown for the woman: only her shoes peek out)
+  const stride = woman ? 14 : 28;
+  const foot = (o: number): Pt => {
+    if (!strolling) return [o > 0 ? 12 : -12, 0];
+    const s = Math.sin(a + o);
+    const c = Math.cos(a + o);
+    return [stride * s, c > 0 ? -c * (woman ? 4 : 12) : 0];
+  };
+  const fF = foot(0);
+  const fB = foot(Math.PI);
+  const hipF: Pt = [8, hipY];
+  const hipB: Pt = [-8, hipY];
+  const ankleF: Pt = [fF[0] - 2, fF[1] - 12];
+  const ankleB: Pt = [fB[0] - 2, fB[1] - 12];
+  const kneeF = ik(hipF, ankleF, THIGH, SHIN, -1);
+  const kneeB = ik(hipB, ankleB, THIGH, SHIN, -1);
+  const legColor = man ? ink.khaki : ink.navy2;
+  const leg = (hip: Pt, knee: Pt, ankle: Pt, f: Pt, back: boolean) =>
+    woman ? (
+      <Shoe f={f} t={1} kind="oxford" w={w} off={off} small />
+    ) : (
+      <g>
+        <Limb d={`M${fmt(hip[0])},${fmt(hip[1])} L${fmt(knee[0])},${fmt(knee[1])} L${fmt(ankle[0])},${fmt(ankle[1])}`} width={man ? 20 : 23} color={back && !man ? ink.navy : legColor} w={w} off={off} ht={man ? "ht-khaki" : undefined} htOpacity={0.3} />
+        <Shoe f={f} t={1} kind="boot" w={w} off={off} />
+      </g>
+    );
+
+  // ---- arms
+  const SB: Pt = [-SH_X, shY];
+  const SF: Pt = [SH_X, shY];
+  const hang = (s: Pt, swing: number, out: number): ArmSpec => {
+    const hand: Pt = [s[0] + out - swing, s[1] + UPPER + FORE - 6];
+    return { elbow: ik(s, hand, UPPER, FORE, 1), hand, shape: "fist" };
+  };
+  let armB: ArmSpec;
+  let armF: ArmSpec;
+  const sway = strolling ? 16 : 0;
+  switch (pose) {
+    case "shrug":
+      armB = { elbow: [-44, shY + 42], hand: [-80, shY + 30], shape: "open", handDeg: 200 };
+      armF = { elbow: [44, shY + 42], hand: [80, shY + 30], shape: "open", handDeg: -20 };
+      break;
+    case "note":
+      armB = { elbow: [-14, shY + 50], hand: [22, shY + 46], shape: "grip", handDeg: -10 };
+      armF = { elbow: [48, shY + 44], hand: [34, shY + 36], shape: "fist", handDeg: 200 };
+      break;
+    case "point":
+      armB = hang(SB, 0, -4);
+      armF = { elbow: [SH_X + 42, shY - 10], hand: [SH_X + 84, shY - 26], shape: "point" };
+      break;
+    default:
+      armB = hang(SB, Math.sin(a) * sway, -4);
+      armF = hang(SF, Math.sin(a + Math.PI) * sway, 4);
+  }
+
+  const sleeve = man ? ink.navy : woman ? ink.navy2 : ink.paper;
+  const sleeveHt = man ? "ht-navy" : woman ? "ht-navy" : undefined;
+  const armNode = (s: Pt, sp: ArmSpec) => (
+    <Arm sh={s} a={sp} width={woman ? 15 : 18} color={sleeve} w={w} off={off} ht={sleeveHt} cuff={man ? ink.paper : null} forearm={variant === "worker" ? ink.skin : undefined} handR={9.5} />
+  );
+
+  // ---- torso
+  const top = shY - 4;
+  const torso = (() => {
+    if (variant === "worker") {
+      const shirt = `M-30,${top} L30,${top} Q38,${top + 50} 32,${hipY + 2} L-32,${hipY + 2} Q-38,${top + 50} -30,${top} Z`;
+      const vest = `M-29,${top + 4} L-9,${top + 4} L0,${top + 38} L9,${top + 4} L29,${top + 4} Q35,${top + 50} 31,${hipY + 4} L-31,${hipY + 4} Q-35,${top + 50} -29,${top + 4} Z`;
+      const apron = `M-17,${top + 34} L17,${top + 34} L19,${hipY - 12} L36,${hipY + 2} L33,-62 Q0,-56 -33,-62 L-36,${hipY + 2} L-19,${hipY - 12} Z`;
+      return (
+        <g>
+          <Plate d={shirt} fill={ink.paper} w={w} off={off} />
+          <Plate d={vest} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
+          <Plate d={apron} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.45} />
+          {/* apron strap round the neck and a tie at the waist */}
+          <path d={`M-15,${top + 34} L-8,${top + 4} M15,${top + 34} L8,${top + 4}`} stroke={ink.outline} strokeWidth={w * 0.6} strokeLinecap="round" />
+          <path d={`M-34,${hipY - 4} L34,${hipY - 4}`} stroke={ink.outline} strokeWidth={w * 0.5} opacity={0.6} />
+          {!lod && <path d={`M0,${top + 50} L0,-70`} stroke={ink.outline} strokeWidth={w * 0.3} opacity={0.35} />}
+          {/* neckerchief */}
+          <path d={`M-12,${top + 2} Q0,${top + 14} 12,${top + 2} L6,${top + 18} L0,${top + 12} L-6,${top + 18} Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinejoin="round" />
+        </g>
+      );
+    }
+    if (man) {
+      const vest = `M-20,${top + 8} L20,${top + 8} L22,${hipY - 6} L-22,${hipY - 6} Z`;
+      const coat = `M-32,${top} L32,${top} Q40,${top + 46} 34,${hipY - 8} L22,${hipY - 8} L12,${top + 34} L0,${top + 40} L-12,${top + 34} L-22,${hipY - 8} L-34,${hipY - 8} Q-40,${top + 46} -32,${top} Z`;
+      return (
+        <g>
+          <Plate d={vest} fill={ink.mustard} w={w} off={off} />
+          {!lod && [top + 50, top + 66, top + 82].map((by) => <circle key={by} cx={0} cy={by} r={2.6} fill={ink.outline} />)}
+          <Plate d={coat} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
+          {/* lapels */}
+          <path d={`M-14,${top + 2} L-6,${top + 36} L-18,${top + 22} Z M14,${top + 2} L6,${top + 36} L18,${top + 22} Z`} fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinejoin="round" />
+          {/* cravat and high collar points */}
+          <path d={`M-12,${top - 8} L-6,${top + 6} L-14,${top + 4} Z M12,${top - 8} L6,${top + 6} L14,${top + 4} Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.4} strokeLinejoin="round" />
+          <Plate d={ell(0, top + 10, 12, 9)} fill={ink.paper} w={w * 0.7} off={0} />
+          <path d={`M-4,${top + 18} L-7,${top + 30} M4,${top + 18} L7,${top + 30}`} stroke={ink.paper} strokeWidth={6} strokeLinecap="round" />
+        </g>
+      );
+    }
+    // woman: high-waisted gown, shawl
+    const swing = strolling ? 6 * Math.sin(a) : 0;
+    const gown = `M-22,${top + 2} L22,${top + 2} Q30,${top + 30} 26,${top + 40} Q40,-90 ${fmt(48 + swing)},-12 Q0,-4 ${fmt(-48 + swing)},-12 Q-40,-90 -26,${top + 40} Q-30,${top + 30} -22,${top + 2} Z`;
+    const shawl = `M-32,${top + 2} Q0,${top - 8} 32,${top + 2} Q38,${top + 30} 30,${top + 52} L4,${top + 70} L0,${top + 62} L-4,${top + 70} L-30,${top + 52} Q-38,${top + 30} -32,${top + 2} Z`;
+    return (
+      <g>
+        <Plate d={gown} fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
+        {!lod && <path d={`M-30,-60 Q0,-52 30,-60`} stroke={ink.outline} strokeWidth={w * 0.35} fill="none" opacity={0.4} />}
+        <path d={`M-26,${top + 40} Q0,${top + 46} 26,${top + 40}`} stroke={ink.paper} strokeWidth={5} fill="none" />
+        <Plate d={shawl} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.4} />
+        {!lod && <path d={`M-28,${top + 52} L4,${top + 70} M28,${top + 52} L-4,${top + 70}`} stroke={ink.paper} strokeWidth={2.4} strokeDasharray="3 4" opacity={0.8} />}
+      </g>
+    );
+  })();
+
+  // ---- head and headwear
+  const tilt = pose === "shrug" ? -7 : pose === "note" ? 8 : 0;
+  const expression: MedExpression = pose === "shrug" ? "puzzled" : "neutral";
+  const headY = HEAD[1] + bob + shrugUp * 0.4 + (pose === "note" ? 4 : 0);
+  const head = (
+    <g transform={`translate(${HEAD[0]},${headY}) rotate(${tilt})`}>
+      {woman && <Plate d={ell(0, -16, 34, 30)} fill={ink.mustard} w={w} off={off * 0.5} ht="ht-khaki" htOpacity={0.35} />}
+      <HeadShape rx={RX} ry={RY} w={w} off={off} ears={!woman} />
+      {!woman && <HairSides rx={RX} w={w} />}
+      {woman && <path d={`M-24,-12 Q0,-30 24,-12 Q12,-20 0,-20 Q-12,-20 -24,-12 Z`} fill={ink.outline} />}
+      {man && !lod && <path d={`M${-RX + 2},2 L${-RX + 4},16 M${RX - 2},2 L${RX - 4},16`} stroke={ink.outline} strokeWidth={w * 0.9} strokeLinecap="round" />}
+      {!lod && (
+        <g transform={`translate(0,${pose === "note" ? 3 : 0}) scale(0.85)`}>
+          <MedFace ex={expression} w={w / 0.85} lod={lod} rx={RX / 0.85} />
+        </g>
+      )}
+      {lod && <circle cx={10} cy={0} r={4} fill={ink.outline} />}
+      {variant === "worker" && (
+        <g transform="translate(2,-4) scale(0.88)">
+          <SoftCap color={ink.navy2} w={w / 0.88} off={off / 0.88} />
+        </g>
+      )}
+      {man && (
+        <g>
+          {/* 1814 top hat: tall, slightly flared crown, curled brim */}
+          <Plate d="M-21,-24 L-25,-100 Q0,-106 25,-100 L21,-24 Z" fill={ink.navy} w={w} off={off * 0.6} ht="ht-navy" htOpacity={0.5} />
+          <path d="M-22,-36 L22,-36 L22,-44 L-22,-44 Z" fill={ink.outline} />
+          <Plate d="M-40,-20 Q-44,-32 -22,-28 L22,-28 Q44,-32 40,-20 Q20,-14 0,-16 Q-20,-14 -40,-20 Z" fill={ink.navy} w={w} off={off * 0.5} />
+        </g>
+      )}
+      {woman && (
+        <g>
+          {/* poke bonnet brim framing the face, ribbon tied under the chin */}
+          <Plate d="M-40,20 Q-50,-52 0,-56 Q50,-52 40,20 L31,16 Q36,-34 0,-36 Q-36,-34 -31,16 Z" fill={ink.mustard} w={w} off={off * 0.5} />
+          {!lod && <path d="M-36,4 Q-40,-40 0,-46 Q40,-40 36,4" stroke={ink.outline} strokeWidth={w * 0.35} fill="none" opacity={0.45} />}
+          <path d="M-32,14 Q-18,34 0,36 Q18,34 32,14" stroke={ink.brick} strokeWidth={6} fill="none" />
+          <path d="M0,36 L-10,50 M0,36 L8,52" stroke={ink.brick} strokeWidth={5} strokeLinecap="round" />
+        </g>
+      )}
+    </g>
+  );
+
+  // ---- props: the pocket book
+  const notebook = pose === "note" && (
+    <g transform={`translate(${fmt(armB.hand[0] + 4)},${fmt(armB.hand[1] - 10)}) rotate(-14)`}>
+      <Plate d="M-4,-16 L22,-16 L22,16 L-4,16 Z" fill={ink.paper} w={w * 0.7} off={off * 0.3} />
+      <path d="M-4,-16 L-4,16" stroke={ink.brick} strokeWidth={4} />
+      {!lod && <path d="M2,-8 L18,-8 M2,-2 L16,-2 M2,4 L18,4" stroke={ink.outline} strokeWidth={w * 0.25} />}
+    </g>
+  );
+  const pencil = pose === "note" && <path d={`M${fmt(armF.hand[0] - 2)},${fmt(armF.hand[1] + 4)} L${fmt(armF.hand[0] - 14)},${fmt(armF.hand[1] + 16)}`} stroke={ink.outline} strokeWidth={w * 0.7} strokeLinecap="round" />;
+
+  // ---- tailcoat tails behind the legs
+  const tails = man && (
+    <g>
+      <Plate d={`M-30,${hipY - 10} L-6,${hipY - 10} L-10,-66 L-32,-74 Z`} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
+      <Plate d={`M30,${hipY - 10} L8,${hipY - 10} L12,-70 L28,-76 Z`} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
+    </g>
+  );
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {tails}
+      {leg(hipB, kneeB, ankleB, fB, true)}
+      {pose !== "note" && armNode(SB, armB)}
+      {leg(hipF, kneeF, ankleF, fF, false)}
+      <Neck headY={headY} ry={RY} collarY={top + 6} hw={11} w={w} off={off} />
+      {torso}
+      {head}
+      {pose === "note" && armNode(SB, armB)}
+      {notebook}
+      {armNode(SF, armF)}
+      {pencil}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base1/src/kit/figures/MolassesWave.tsx src/kit/figures/MolassesWave.tsx
--- docs/superpowers/sdd-ep07/snap/base1/src/kit/figures/MolassesWave.tsx	2026-12-07 16:20:50
+++ src/kit/figures/MolassesWave.tsx	2026-12-07 16:27:20
@@ -52,6 +52,8 @@
   [300, -0.72], [262, -0.36],
   [282, -0.05], [430, 0],
 ];
+/** The three crest keyframes above (low, peak, curl), for wrappers such as Ep 7's BeerWave that trace the same outline. */
+export const WAVE_KEYFRAMES: readonly (readonly [number, number])[][] = [KA, KM, KB];
 
 // Globs flung ahead of the lip: [dx from tip, dy (crest units), r, phase].
 const smooth = (t: number) => t * t * (3 - 2 * t);
diff --color -ruN docs/superpowers/sdd-ep07/snap/base1/src/kit/figures/porter.tsx src/kit/figures/porter.tsx
--- docs/superpowers/sdd-ep07/snap/base1/src/kit/figures/porter.tsx	1970-01-01 08:00:00
+++ src/kit/figures/porter.tsx	2026-12-07 16:25:28
@@ -0,0 +1,138 @@
+import React from "react";
+import { ink } from "../palette";
+import { fmt } from "./shared";
+import { Gloss, MolassesDefs, MolassesPlate } from "./molasses";
+
+/**
+ * Porter ink for Ep 7. Porter is printed with Ep 4's molasses treatment (a brick plate under a dense
+ * outline-ink halftone, mustard highlights), re-exported here under porter names. What makes it read
+ * as *beer* rather than molasses is the paper-coloured foam: crests, flecks and a scum line, drawn with
+ * the helpers below. Nothing here touches molasses.tsx or the shared HalftoneDefs.
+ */
+export { MolassesDefs as PorterDefs, MolassesPlate as PorterPlate, Gloss as PorterGloss };
+
+/** One foam bubble: [cx, cy, r] in the caller's local units. */
+export type Bubble = [number, number, number];
+
+/** Deterministic 0..1 noise from an integer seed. */
+export const rnd = (i: number, s = 1) => {
+  const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
+  return v - Math.floor(v);
+};
+
+/**
+ * A clump of foam: overlapping paper bubbles that merge into one blob with a single inked outline
+ * (outline discs underneath, paper discs on top, nudged off register). A few bubbles get a small
+ * inner ring so the foam reads as froth rather than cloud.
+ */
+export const Foam: React.FC<{ bubbles: Bubble[]; w: number; off?: number; rings?: boolean; opacity?: number }> = ({
+  bubbles,
+  w,
+  off = 0,
+  rings = true,
+  opacity = 1,
+}) => {
+  if (!bubbles.length) return null;
+  return (
+    <g opacity={opacity}>
+      {bubbles.map(([cx, cy, r], i) => (
+        <circle key={`o${i}`} cx={fmt(cx)} cy={fmt(cy)} r={fmt(r + w * 0.5)} fill={ink.outline} />
+      ))}
+      <g transform={`translate(${fmt(off * 0.5)},${fmt(off * 0.35)})`}>
+        {bubbles.map(([cx, cy, r], i) => (
+          <circle key={`p${i}`} cx={fmt(cx)} cy={fmt(cy)} r={fmt(Math.max(0.5, r - w * 0.5))} fill={ink.paper} />
+        ))}
+      </g>
+      {rings &&
+        bubbles.map(([cx, cy, r], i) =>
+          i % 3 === 1 && r > w * 2.2 ? (
+            <circle key={`r${i}`} cx={fmt(cx - r * 0.2)} cy={fmt(cy - r * 0.15)} r={fmt(r * 0.32)} fill="none" stroke={ink.outline} strokeWidth={fmt(w * 0.32)} opacity={0.6} />
+          ) : null,
+        )}
+    </g>
+  );
+};
+
+/**
+ * Bubbles laid along a polyline, `step` apart, radius `r` (±40% jitter) scaled by `size(t)` where t is
+ * 0..1 along the line. `lift` moves each bubble perpendicular to the line (positive = to the left of
+ * the direction of travel, i.e. "up" for a left-to-right crest).
+ */
+export const foamAlong = (
+  line: [number, number][],
+  step: number,
+  r: number,
+  seed = 1,
+  size: (t: number) => number = () => 1,
+  lift = 0,
+): Bubble[] => {
+  const segs: number[] = [];
+  let total = 0;
+  for (let i = 1; i < line.length; i++) {
+    const L = Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]);
+    segs.push(L);
+    total += L;
+  }
+  const out: Bubble[] = [];
+  if (total <= 0) return out;
+  const n = Math.max(1, Math.round(total / step));
+  for (let k = 0; k <= n; k++) {
+    let d = (k / n) * total;
+    let i = 0;
+    while (i < segs.length - 1 && d > segs[i]) {
+      d -= segs[i];
+      i++;
+    }
+    const a = line[i];
+    const b = line[i + 1];
+    const f = segs[i] ? Math.min(1, d / segs[i]) : 0;
+    const dx = b[0] - a[0];
+    const dy = b[1] - a[1];
+    const len = Math.hypot(dx, dy) || 1;
+    const nx = dy / len;
+    const ny = -dx / len;
+    const j = rnd(k, seed);
+    const rr = r * size(k / n) * (0.7 + 0.6 * j);
+    const lf = lift * (0.6 + 0.8 * rnd(k, seed + 7)) * size(k / n);
+    out.push([a[0] + dx * f + nx * lf, a[1] + dy * f + ny * lf, rr]);
+  }
+  return out;
+};
+
+/** Sample a quadratic Bezier into n+1 points. */
+export const sampleQ = (a: [number, number], c: [number, number], b: [number, number], n = 8): [number, number][] =>
+  Array.from({ length: n + 1 }, (_, i) => {
+    const t = i / n;
+    const u = 1 - t;
+    return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
+  });
+
+/** Sample a cubic Bezier into n+1 points. */
+export const sampleC = (a: [number, number], c1: [number, number], c2: [number, number], b: [number, number], n = 10): [number, number][] =>
+  Array.from({ length: n + 1 }, (_, i) => {
+    const t = i / n;
+    const u = 1 - t;
+    return [
+      u * u * u * a[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * b[0],
+      u * u * u * a[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * b[1],
+    ];
+  });
+
+/** A splash droplet of porter: a small dark teardrop pointing along (dx, dy), with a paper glint. */
+export const Droplet: React.FC<{ x: number; y: number; r: number; dx: number; dy: number; id: string; w: number }> = ({ x, y, r, dx, dy, id, w }) => {
+  const len = Math.hypot(dx, dy) || 1;
+  const ux = dx / len;
+  const uy = dy / len;
+  // tail trails behind the direction of travel
+  const tx = x - ux * r * 2.4;
+  const ty = y - uy * r * 2.4;
+  const px = -uy * r;
+  const py = ux * r;
+  const d = `M${fmt(tx)},${fmt(ty)} L${fmt(x + px)},${fmt(y + py)} A${fmt(r)},${fmt(r)} 0 1,0 ${fmt(x - px)},${fmt(y - py)} Z`;
+  return (
+    <g>
+      <MolassesPlate d={d} id={id} w={w} off={0} />
+      <circle cx={fmt(x - r * 0.3)} cy={fmt(y - r * 0.3)} r={fmt(r * 0.28)} fill={ink.mustard} />
+    </g>
+  );
+};
--- docs/superpowers/sdd-ep07/snap/base1/package.json	2026-12-07 16:20:50
+++ package.json	2026-12-07 16:32:07
@@ -14,6 +14,7 @@
     "still:cast04": "remotion still src/index.ts CastSheetEp04 docs/screenshots/cast-sheet-ep04.png",
     "still:cast05": "remotion still src/index.ts CastSheetEp05 docs/screenshots/cast-sheet-ep05.png",
     "still:cast06": "remotion still src/index.ts CastSheetEp06 docs/screenshots/cast-sheet-ep06.png",
+    "still:cast07": "remotion still src/index.ts CastSheetEp07 docs/screenshots/cast-sheet-ep07.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
```
