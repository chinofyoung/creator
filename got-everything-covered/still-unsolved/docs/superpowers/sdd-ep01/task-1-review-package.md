# Task 1 review package (diff vs snap/base1)
diff --color -ruN -x longform snap/base1/src/KitSheet.tsx src/KitSheet.tsx
--- snap/base1/src/KitSheet.tsx	1970-01-01 08:00:00
+++ src/KitSheet.tsx	2026-12-08 01:07:56
@@ -0,0 +1,170 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import {
+  AtlanticRoute,
+  BarrelGlyph,
+  BarrelVapour,
+  CabinScene,
+  CaptionPill,
+  CoffeeRing,
+  Desk,
+  EmptyDeck,
+  EmptySeaDusk,
+  Folder,
+  Grain,
+  Hull,
+  IndexCard,
+  INK,
+  LampAndVignette,
+  LifeboatGlyph,
+  MANILA,
+  MarkerArrow,
+  MarkerCircle,
+  MarkerNote,
+  PaperClip,
+  Pin,
+  Print,
+  PumpParts,
+  RailScene,
+  RedString,
+  SAFE,
+  SeaChest,
+  Sheet,
+  ShipScene,
+  Stamp,
+  StencilTitle,
+  StockedHold,
+  TabLabel,
+  Typed,
+  TwoShipsFog,
+  Waterspout,
+} from "./kit";
+
+export const KIT_W = 2160;
+export const KIT_H = 4320;
+
+const Note: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => (
+  <Typed text={text} x={x} y={y} size={30} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
+);
+
+const SCENES: [string, React.ReactNode][] = [
+  ["SHIP SCENE", <ShipScene />],
+  ["CABIN SCENE", <CabinScene />],
+  ["RAIL SCENE", <RailScene />],
+  ["ATLANTIC ROUTE", <AtlanticRoute />],
+  ["TWO SHIPS FOG", <TwoShipsFog />],
+  ["STOCKED HOLD", <StockedHold />],
+  ["SEA CHEST", <SeaChest />],
+  ["HULL", <Hull />],
+  ["EMPTY DECK", <EmptyDeck />],
+  ["BARREL VAPOUR", <BarrelVapour />],
+  ["PUMP PARTS", <PumpParts />],
+  ["WATERSPOUT", <Waterspout />],
+  ["EMPTY SEA DUSK", <EmptySeaDusk />],
+];
+
+/** Every kit component and scene at rest, plus a few mid-animation states. */
+export const KitSheet: React.FC = () => (
+  <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
+    <Desk cx={1080} cy={2300} w={KIT_W} h={KIT_H * 1.15} />
+
+    {/* ---- folders ---- */}
+    <Note x={60} y={120} text="FOLDER open=1 · clip · stamp" />
+    <Folder x={60} y={300} w={600} h={760} rot={-1} label={<TabLabel text="CASE NO. 1872-12" size={30} />}>
+      <Sheet x={30} y={30} w={540} h={690} rot={1.2} />
+      <Print x={40} y={40} w={520} h={420} rot={-2} scene={<ShipScene />} clip label="EXHIBIT A · 4 DEC 1872" />
+      <Stamp x={380} y={520} rot={-9} text="UNSOLVED" size={70} />
+    </Folder>
+    <Note x={780} y={120} text="FOLDER open=0.3 (closing)" />
+    <Folder x={780} y={300} w={600} h={760} open={0.3} label={<TabLabel text="CASE NO. 1872-12" size={30} />}>
+      <Sheet x={30} y={30} w={540} h={690} rot={1.2} />
+    </Folder>
+    <Note x={1500} y={120} text="FOLDER open=0 · cover" />
+    <Folder x={1500} y={300} w={600} h={760} open={0} label={<TabLabel text="CASE NO. 1872-12" size={30} />}>
+      <Sheet x={30} y={30} w={540} h={690} />
+    </Folder>
+    <Stamp x={1800} y={700} rot={-8} text="CASE OPEN" size={96} />
+
+    {/* ---- paper + marks ---- */}
+    <Note x={60} y={1150} text="INDEX CARD · TYPED progress=0.6 · STENCIL TITLE" />
+    <IndexCard
+      x={60}
+      y={1220}
+      w={600}
+      h={400}
+      rot={-3}
+      title="SHIP'S LOG · MARY CELESTE"
+      lines={["25 NOV 1872 · 8 A.M.", "6 MILES OFF SANTA MARIA", "LAST ENTRY"]}
+      pin
+    />
+    <Sheet x={740} y={1230} w={560} h={190} rot={1.5}>
+      <Typed text="FOUND ADRIFT · 4 DEC 1872" x={30} y={30} size={34} progress={0.6} />
+      <Typed text="+ 7 CREW" x={30} y={100} size={34} />
+    </Sheet>
+    <StencilTitle lines={["THE SHIP THAT", { text: "SAILED ITSELF", size: 150 }]} x={1380} y={1200} size={104} />
+    <StencilTitle lines={["STILL UNSOLVED"]} x={1380} y={1500} size={90} progress={0.5} />
+    <Note x={1700} y={1450} text="progress=0.5" />
+
+    <Note x={60} y={1700} text="STAMP 1 / 0.5 · RED STRING 1 / 0.5 · PINS · MARKER" />
+    <Stamp x={300} y={1880} rot={-8} text="UNPROVEN" size={80} />
+    <Stamp x={300} y={2060} rot={-8} text="UNPROVEN" size={80} progress={0.5} />
+    <Pin x={640} y={1800} />
+    <Pin x={1000} y={1900} />
+    <RedString from={[640, 1800]} to={[1000, 1900]} w={KIT_W} h={KIT_H} />
+    <Pin x={640} y={2000} />
+    <Pin x={1000} y={2100} progress={0.5} />
+    <RedString from={[640, 2000]} to={[1000, 2100]} progress={0.5} w={KIT_W} h={KIT_H} />
+    <Sheet x={1080} y={1780} w={420} h={360} rot={2}>
+      <MarkerCircle x={210} y={120} rx={120} ry={60} />
+      <MarkerNote text="9 DAYS" x={60} y={210} size={84} />
+    </Sheet>
+    <Sheet x={1560} y={1760} w={540} h={380} rot={-1.5}>
+      <div style={{ position: "absolute", left: 40, top: 60 }}>
+        <BarrelGlyph />
+      </div>
+      <div style={{ position: "absolute", left: 360, top: 250 }}>
+        <LifeboatGlyph />
+      </div>
+      <MarkerArrow from={[150, 130]} to={[350, 270]} dashed w={540} h={380} />
+      <MarkerCircle x={430} y={110} rx={60} progress={0.5} seed={3} />
+    </Sheet>
+    <PaperClip x={1530} y={1730} rot={8} />
+    <CoffeeRing x={1950} y={1250} r={90} opacity={0.45} />
+
+    {/* ---- caption pills, in 1080-wide frames with the 130 / 950 guides ---- */}
+    {[
+      ["NOT [ONE] PERSON ON BOARD.", "Some think fumes from the [alcohol] made the captain fear an explosion, so everyone fled into the lifeboat."],
+      ["But the [lifeboat] was gone.", "To this day, no one knows what happened on the [Mary Celeste]."],
+    ].map(([a, b], i) => (
+      <div key={i} style={{ position: "absolute", left: i * 1080, top: 2200, width: 1080, height: 440 }}>
+        <div style={{ position: "absolute", left: SAFE.left, top: 0, bottom: 0, width: 2, background: "rgba(176,38,28,0.6)" }} />
+        <div style={{ position: "absolute", left: SAFE.right, top: 0, bottom: 0, width: 2, background: "rgba(176,38,28,0.6)" }} />
+        <CaptionPill text={a} y={30} />
+        <CaptionPill text={b} y={190} />
+      </div>
+    ))}
+
+    {/* ---- scenes ---- */}
+    {SCENES.map(([name, scene], i) => {
+      const col = i % 4;
+      const row = Math.floor(i / 4);
+      return (
+        <Print
+          key={name}
+          x={50 + col * 528}
+          y={2700 + row * 400}
+          w={500}
+          h={380}
+          rot={i % 2 ? 1.2 : -1.2}
+          scene={scene}
+          label={name}
+          labelSize={32}
+          pin={i % 3 === 0}
+        />
+      );
+    })}
+
+    <LampAndVignette cx={1080} cy={2300} w={KIT_W} h={KIT_H * 1.15} />
+    <Grain seed={3} w={KIT_W} h={KIT_H} />
+  </AbsoluteFill>
+);
diff --color -ruN -x longform snap/base1/src/Root.tsx src/Root.tsx
--- snap/base1/src/Root.tsx	1970-01-01 08:00:00
+++ src/Root.tsx	2026-12-08 01:10:42
@@ -0,0 +1,13 @@
+import React from "react";
+import { Still } from "remotion";
+import { NoirHook } from "./styles/NoirHook";
+import { NoirBeat } from "./styles/NoirBeat";
+import { KitSheet, KIT_W, KIT_H } from "./KitSheet";
+
+export const RemotionRoot: React.FC = () => (
+  <>
+    <Still id="NoirHook" component={NoirHook} width={1080} height={1920} />
+    <Still id="NoirBeat" component={NoirBeat} width={1080} height={1920} />
+    <Still id="KitSheet" component={KitSheet} width={KIT_W} height={KIT_H} />
+  </>
+);
diff --color -ruN -x longform snap/base1/src/index.ts src/index.ts
--- snap/base1/src/index.ts	1970-01-01 08:00:00
+++ src/index.ts	2026-12-08 00:32:22
@@ -0,0 +1,4 @@
+import { registerRoot } from "remotion";
+import { RemotionRoot } from "./Root";
+
+registerRoot(RemotionRoot);
diff --color -ruN -x longform snap/base1/src/kit/Caption.tsx src/kit/Caption.tsx
--- snap/base1/src/kit/Caption.tsx	1970-01-01 08:00:00
+++ src/kit/Caption.tsx	2026-12-08 01:10:14
@@ -0,0 +1,156 @@
+import React from "react";
+import { PHOTO, RED, SAFE, W } from "./inks";
+import { CAPTION } from "./fonts";
+import { clamp01, easeOutCubic } from "./anim";
+
+// Oswald 700 advance widths (fraction of font size), measured in the render browser.
+const ADV: Record<string, number> = {
+  A: 0.551, B: 0.588, C: 0.563, D: 0.586, E: 0.447, F: 0.434, G: 0.582, H: 0.61, I: 0.301, J: 0.349, K: 0.567, L: 0.443,
+  M: 0.704, N: 0.561, O: 0.586, P: 0.571, Q: 0.586, R: 0.6, S: 0.498, T: 0.445, U: 0.588, V: 0.526, W: 0.697, X: 0.515,
+  Y: 0.493, Z: 0.433, "0": 0.55, "1": 0.385, "2": 0.514, "3": 0.514, "4": 0.524, "5": 0.509, "6": 0.538, "7": 0.439,
+  "8": 0.521, "9": 0.538, ".": 0.244, ",": 0.238, "'": 0.17, "?": 0.483, "!": 0.257, "-": 0.324, ":": 0.278, " ": 0.256,
+  "’": 0.204, '"': 0.36,
+};
+const charW = (c: string) => ADV[c] ?? 0.56;
+const LETTER = 1.5; // letterSpacing px
+const PAD_X = 34; // pill horizontal padding
+const BORDER = 2;
+const KEY_PAD = 12; // keyword horizontal padding (each side)
+
+type Tok = { text: string; key: boolean; glue?: boolean };
+
+const tokenize = (text: string): Tok[] => {
+  const out: Tok[] = [];
+  for (const part of text.split(/(\[[^\]]+\])/g).filter(Boolean)) {
+    if (part.startsWith("[")) {
+      out.push({ text: part.slice(1, -1).toUpperCase(), key: true });
+      continue;
+    }
+    // text touching the previous token (e.g. "." after a [keyword]) is glued to it, no space
+    const glueFirst = out.length > 0 && !/^\s/.test(part);
+    part
+      .split(/\s+/)
+      .filter(Boolean)
+      .forEach((w, i) => out.push({ text: w.toUpperCase(), key: false, glue: glueFirst && i === 0 }));
+  }
+  return out;
+};
+
+const lineWidth = (toks: Tok[], size: number) => {
+  let em = 0;
+  let chars = 0;
+  let extra = 0;
+  toks.forEach((t, i) => {
+    for (const c of t.text) em += charW(c);
+    chars += t.text.length;
+    if (t.key) extra += 2 * KEY_PAD + 4;
+    if (i > 0 && !t.glue) {
+      em += charW(" ");
+      chars += 1;
+    }
+  });
+  return em * size + chars * LETTER + extra;
+};
+
+/** Split tokens into n lines minimising the widest line (exhaustive; captions are short). */
+const bestSplit = (toks: Tok[], n: number, size: number): Tok[][] => {
+  if (n <= 1 || toks.length < 2) return [toks];
+  let best: Tok[][] = [toks];
+  let bestW = Infinity;
+  for (let i = 1; i <= toks.length - (n - 1); i++) {
+    if (toks[i]?.glue) continue;
+    const rest = bestSplit(toks.slice(i), n - 1, size);
+    const ls = [toks.slice(0, i), ...rest];
+    const w = Math.max(...ls.map((l) => lineWidth(l, size)));
+    if (w < bestW) [bestW, best] = [w, ls];
+  }
+  return best;
+};
+
+/** Pure layout: which font size and line breaks the pill will use. Exported for tests/timing. */
+export const layoutCaption = (text: string, size = 66, maxRight: number = SAFE.right) => {
+  const pillMax = 2 * (maxRight - W / 2); // centred on the frame, so right edge <= maxRight
+  const contentMax = (pillMax - 2 * PAD_X - 2 * BORDER) * 0.97;
+  const toks = tokenize(text);
+  const maxLines = Math.min(4, Math.max(1, toks.length));
+  // One line may shrink to 80%; wrapped pills sit at 85% / 80% so they don't outweigh one-liners.
+  for (let n = 1; n <= maxLines; n++)
+    for (const s of n === 1 ? [1, 0.92, 0.85, 0.8] : [0.85, 0.8]) {
+      const lines = bestSplit(toks, n, size * s);
+      if (Math.max(...lines.map((l) => lineWidth(l, size * s))) <= contentMax) return { size: size * s, lines, pillMax };
+    }
+  // Still too long: keep the most balanced split and shrink until it fits.
+  const n = Math.min(3, maxLines);
+  const lines = bestSplit(toks, n, size * 0.8);
+  let fs = size * 0.8;
+  while (fs > 20 && Math.max(...lines.map((l) => lineWidth(l, fs))) > contentMax) fs -= 1;
+  return { size: fs, lines, pillMax };
+};
+
+/**
+ * On-brand caption pill (Oswald 700, uppercase). Words in [brackets] get the red keyword tag.
+ * The pill is centred on the frame and never extends past x = 950 (SAFE.right): long text
+ * first shrinks (to 80%), then wraps onto up to 4 balanced lines (at 85% / 80%), then shrinks further.
+ * Anchoring: pass `y` for the pill's top edge, otherwise its bottom edge sits at `bottom`
+ * (default 1490, inside the 1498 safe line). `enter` 0..1 pops it in.
+ */
+export const CaptionPill: React.FC<{
+  text: string;
+  y?: number;
+  bottom?: number;
+  size?: number;
+  enter?: number;
+  maxRight?: number;
+}> = ({ text, y, bottom = 1490, size = 66, enter = 1, maxRight = SAFE.right }) => {
+  const { size: fs, lines, pillMax } = layoutCaption(text, size, maxRight);
+  const e = easeOutCubic(clamp01(enter));
+  const anchor: React.CSSProperties = y !== undefined ? { top: y } : { top: bottom, transform: "translateY(-100%)" };
+  return (
+    <div
+      style={{
+        position: "absolute",
+        left: W / 2 - pillMax / 2,
+        width: pillMax,
+        display: "flex",
+        justifyContent: "center",
+        ...anchor,
+      }}
+    >
+      <div
+        style={{
+          maxWidth: pillMax,
+          background: "rgba(18,20,23,0.96)",
+          border: `${BORDER}px solid rgba(230,216,184,0.35)`,
+          borderRadius: 16,
+          padding: `14px ${PAD_X}px 16px`,
+          fontFamily: CAPTION,
+          fontWeight: 700,
+          fontSize: fs,
+          lineHeight: 1.12,
+          letterSpacing: LETTER,
+          color: PHOTO,
+          textTransform: "uppercase",
+          textAlign: "center",
+          boxShadow: "0 14px 30px rgba(0,0,0,0.6)",
+          opacity: clamp01(enter * 2.5),
+          transform: `translateY(${(1 - e) * 14}px) scale(${0.96 + 0.04 * e})`,
+        }}
+      >
+        {lines.map((ln, li) => (
+          <div key={li} style={{ whiteSpace: "nowrap" }}>
+            {ln.map((t, i) => (
+              <React.Fragment key={i}>
+                {i > 0 && !t.glue ? " " : null}
+                {t.key ? (
+                  <span style={{ background: RED, padding: `0 ${KEY_PAD}px`, margin: "0 2px", borderRadius: 4 }}>{t.text}</span>
+                ) : (
+                  <span>{t.text}</span>
+                )}
+              </React.Fragment>
+            ))}
+          </div>
+        ))}
+      </div>
+    </div>
+  );
+};
diff --color -ruN -x longform snap/base1/src/kit/anim.ts src/kit/anim.ts
--- snap/base1/src/kit/anim.ts	1970-01-01 08:00:00
+++ src/kit/anim.ts	2026-12-08 00:55:07
@@ -0,0 +1,50 @@
+import { useId } from "react";
+
+// Pure easing helpers. Every animated kit prop is a 0..1 number the caller
+// derives from its own frame math; components never read the frame.
+
+export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
+/** Map p from [a, b] to 0..1, clamped. */
+export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
+export const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
+export const easeInCubic = (t: number) => Math.pow(clamp01(t), 3);
+export const easeInOutCubic = (t: number) => {
+  const x = clamp01(t);
+  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
+};
+export const easeOutBack = (t: number, s = 1.4) => {
+  const x = clamp01(t) - 1;
+  return 1 + (s + 1) * x * x * x + s * x * x;
+};
+export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
+
+/** Frame -> 0..1 progress helper for callers: progressAt(frame, start, durationFrames). */
+export const progressAt = (frame: number, start: number, duration: number) => clamp01((frame - start) / duration);
+
+/** A unique, url()-safe id for SVG defs (filters, gradients, clip paths). */
+export const useSvgId = (prefix: string) => `${prefix}${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
+
+export type SlideFrom = "left" | "right" | "bottom" | "top";
+
+/**
+ * Slide-in-and-settle for paper (prints, cards). enter 0 = off to the side and lifted,
+ * 1 = at rest. Returns an extra transform (prepend before the resting rotate),
+ * opacity and a shadow multiplier (lifted paper casts a bigger, softer shadow).
+ */
+export const slideIn = (enter: number, from: SlideFrom = "right", dist = 520) => {
+  const e = clamp01(enter);
+  const travel = easeOutCubic(seg(e, 0, 0.82));
+  const settle = seg(e, 0.72, 1);
+  const off = 1 - travel;
+  const dx = from === "left" ? -dist : from === "right" ? dist : 0;
+  const dy = from === "top" ? -dist : from === "bottom" ? dist : dist * 0.12;
+  // extra spin while sliding, a small counter-wobble while settling
+  const spin = off * (from === "left" ? -9 : 9) + Math.sin(settle * Math.PI) * (from === "left" ? 1.1 : -1.1);
+  const scale = 1 + off * 0.05 + Math.sin(settle * Math.PI) * 0.008;
+  return {
+    transform: `translate(${dx * off}px, ${dy * off}px) rotate(${spin}deg) scale(${scale})`,
+    opacity: clamp01(e * 5),
+    lift: 1 + off * 1.4,
+    settled: e >= 1,
+  };
+};
diff --color -ruN -x longform snap/base1/src/kit/desk.tsx src/kit/desk.tsx
--- snap/base1/src/kit/desk.tsx	1970-01-01 08:00:00
+++ src/kit/desk.tsx	2026-12-08 00:55:25
@@ -0,0 +1,99 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import { INK, W, H } from "./inks";
+import { clamp01, useSvgId } from "./anim";
+
+type Size = { w?: number; h?: number };
+
+/** Dark desk with a warm lamp pool centred at (cx, cy). */
+export const Desk: React.FC<{ cx?: number; cy?: number } & Size> = ({ cx = 540, cy = 980, w = W, h = H }) => {
+  const id = useSvgId("deskgrain");
+  return (
+    <AbsoluteFill
+      style={{
+        background: `radial-gradient(ellipse ${760 * (w / W)}px ${980 * (h / H)}px at ${cx}px ${cy}px, #4a4236 0%, #2c2924 38%, #17181a 70%, ${INK} 100%)`,
+      }}
+    >
+      <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity: 0.35, mixBlendMode: "overlay" }}>
+        <filter id={id}>
+          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.18" numOctaves={3} seed={4} />
+          <feColorMatrix type="saturate" values="0" />
+        </filter>
+        <rect width={w} height={h} filter={`url(#${id})`} />
+      </svg>
+    </AbsoluteFill>
+  );
+};
+
+/**
+ * Lamp light + vignette, laid over everything.
+ * flicker 0 = steady lamp; 1 = the deepest dip of a flicker (drive it with a short pulse).
+ */
+export const LampAndVignette: React.FC<{ cx?: number; cy?: number; flicker?: number } & Size> = ({
+  cx = 540,
+  cy = 980,
+  flicker = 0,
+  w = W,
+  h = H,
+}) => {
+  const f = clamp01(flicker);
+  const sx = w / W;
+  const sy = h / H;
+  const glow = 1 - 0.6 * f;
+  return (
+    <>
+      <AbsoluteFill
+        style={{
+          background: `radial-gradient(ellipse ${620 * sx}px ${760 * sy}px at ${cx}px ${cy}px, rgba(255,222,165,${0.22 * glow}) 0%, rgba(255,222,165,${0.07 * glow}) 55%, rgba(0,0,0,0) 80%)`,
+          mixBlendMode: "screen",
+          pointerEvents: "none",
+        }}
+      />
+      <AbsoluteFill
+        style={{
+          background: `radial-gradient(ellipse ${820 * sx}px ${1150 * sy}px at ${cx}px ${cy}px, rgba(0,0,0,0) ${45 - 12 * f}%, rgba(4,5,8,${0.55 + 0.2 * f}) 80%, rgba(4,5,8,${0.88 + 0.08 * f}) 100%)`,
+          pointerEvents: "none",
+        }}
+      />
+      {f > 0 ? <AbsoluteFill style={{ background: `rgba(4,5,8,${0.32 * f})`, pointerEvents: "none" }} /> : null}
+    </>
+  );
+};
+
+/** Film grain. Vary `seed` per frame (e.g. frame % 8) for live grain. */
+export const Grain: React.FC<{ seed?: number; opacity?: number } & Size> = ({ seed = 1, opacity = 0.22, w = W, h = H }) => {
+  const id = useSvgId("grain");
+  return (
+    <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity, mixBlendMode: "overlay", pointerEvents: "none" }}>
+      <filter id={id}>
+        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch" />
+        <feColorMatrix type="saturate" values="0" />
+        <feComponentTransfer>
+          <feFuncR type="linear" slope="1.6" intercept="-0.3" />
+          <feFuncG type="linear" slope="1.6" intercept="-0.3" />
+          <feFuncB type="linear" slope="1.6" intercept="-0.3" />
+        </feComponentTransfer>
+      </filter>
+      <rect width={w} height={h} filter={`url(#${id})`} />
+    </svg>
+  );
+};
+
+/** Paper fibre texture for a w x h sheet (multiply over its colour). */
+export const Fibres: React.FC<{ w: number; h: number; id?: string; strength?: number }> = ({ w, h, strength = 0.5 }) => {
+  const id = useSvgId("fib");
+  return (
+    <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity: strength, mixBlendMode: "multiply", pointerEvents: "none" }}>
+      <filter id={id} x="0" y="0" width="100%" height="100%">
+        <feTurbulence type="fractalNoise" baseFrequency="0.004 0.09" numOctaves={4} seed={Math.round(w) % 97} result="f" />
+        <feColorMatrix in="f" type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.3  -1.3 0 0 0 0.85" />
+      </filter>
+      <filter id={`${id}s`} x="0" y="0" width="100%" height="100%">
+        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={3} seed={Math.round(w + h) % 53} />
+        <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 0 0.2  0 0 0 -1.2 0.75" />
+      </filter>
+      <rect width={w} height={h} filter={`url(#${id})`} />
+      <rect width={w} height={h} filter={`url(#${id}s)`} opacity={0.6} />
+    </svg>
+  );
+};
diff --color -ruN -x longform snap/base1/src/kit/fonts.ts src/kit/fonts.ts
--- snap/base1/src/kit/fonts.ts	1970-01-01 08:00:00
+++ src/kit/fonts.ts	2026-12-08 00:55:07
@@ -0,0 +1,13 @@
+import { loadFont as loadElite } from "@remotion/google-fonts/SpecialElite";
+import { loadFont as loadStencil } from "@remotion/google-fonts/BigShouldersStencil";
+import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";
+import { loadFont as loadMarker } from "@remotion/google-fonts/PermanentMarker";
+
+/** Special Elite: typewriter labels. */
+export const TYPE = loadElite().fontFamily;
+/** Big Shoulders Stencil (use weight 800): titles and stamps. */
+export const TITLE = loadStencil("normal", { weights: ["700", "800", "900"], subsets: ["latin"] }).fontFamily;
+/** Oswald (use weight 700): caption pills. */
+export const CAPTION = loadOswald("normal", { weights: ["600", "700"], subsets: ["latin"] }).fontFamily;
+/** Permanent Marker: handwritten notes. */
+export const MARKER = loadMarker().fontFamily;
diff --color -ruN -x longform snap/base1/src/kit/index.ts src/kit/index.ts
--- snap/base1/src/kit/index.ts	1970-01-01 08:00:00
+++ src/kit/index.ts	2026-12-08 01:03:26
@@ -0,0 +1,10 @@
+// Still Unsolved noir kit. Components are pure functions of their props; animate them
+// by passing 0..1 progress values computed from the caller's frame.
+export * from "./inks";
+export * from "./fonts";
+export * from "./anim";
+export * from "./desk";
+export * from "./paper";
+export * from "./type";
+export * from "./Caption";
+export * from "./scenes";
diff --color -ruN -x longform snap/base1/src/kit/inks.ts src/kit/inks.ts
--- snap/base1/src/kit/inks.ts	1970-01-01 08:00:00
+++ src/kit/inks.ts	2026-12-08 00:55:07
@@ -0,0 +1,28 @@
+// Still Unsolved: noir inks, frame size, safe area and a deterministic rng.
+// RED is the only accent: string, pins, stamps, marker notes, caption keyword.
+
+export const INK = "#121417"; // desk / ink
+export const SLATE = "#1c2530"; // deep navy shadow, photo darks
+export const SLATE_MID = "#3d4b5a"; // photo mid-tone
+export const FOG = "#8e9ba6"; // cold blue-grey: fog, sea haze
+export const MANILA = "#e6d8b8"; // folder / paper
+export const MANILA_SHADE = "#c8b48a"; // folder edge / crease
+export const PHOTO = "#efe9dc"; // aged photo off-white
+export const RED = "#b0261c"; // evidence red (sparingly)
+
+export const W = 1080;
+export const H = 1920;
+
+/** Type must stay inside: y >= top, y <= bottom, x <= right. */
+export const SAFE = { top: 154, bottom: 1498, right: 950, left: 130 } as const;
+
+export const rng = (seed: number) => {
+  let a = seed;
+  return () => {
+    a |= 0;
+    a = (a + 0x6d2b79f5) | 0;
+    let t = Math.imul(a ^ (a >>> 15), 1 | a);
+    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
+    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
+  };
+};
diff --color -ruN -x longform snap/base1/src/kit/marks.tsx src/kit/marks.tsx
--- snap/base1/src/kit/marks.tsx	1970-01-01 08:00:00
+++ src/kit/marks.tsx	2026-12-08 01:04:57
@@ -0,0 +1,264 @@
+import React from "react";
+import { RED, W, H } from "./inks";
+import { MARKER, TITLE, TYPE } from "./fonts";
+import { clamp01, easeInCubic, easeOutBack, easeOutCubic, seg, useSvgId } from "./anim";
+
+type Pt = [number, number];
+type Size = { w?: number; h?: number };
+
+const sagPath = (pts: Pt[], sag: number) => {
+  let d = `M${pts[0][0]},${pts[0][1]}`;
+  for (let i = 1; i < pts.length; i++) {
+    const [x0, y0] = pts[i - 1];
+    const [x1, y1] = pts[i];
+    d += ` Q${(x0 + x1) / 2},${(y0 + y1) / 2 + sag} ${x1},${y1}`;
+  }
+  return d;
+};
+
+/**
+ * Red string with a slight sag, in the parent's coordinates (frame coords on a full-frame layer).
+ * Give `from`/`to`, or `pts` for a chain. progress 0..1 draws it from the first point.
+ */
+export const RedString: React.FC<
+  { pts?: Pt[]; from?: Pt; to?: Pt; sag?: number; progress?: number } & Size
+> = ({ pts, from, to, sag = 26, progress = 1, w = W, h = H }) => {
+  const id = useSvgId("str");
+  const P = pts ?? (from && to ? [from, to] : []);
+  if (P.length < 2 || progress <= 0) return null;
+  const d = sagPath(P, sag);
+  const partial = progress < 1;
+  return (
+    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
+      {partial ? (
+        <mask id={id} maskUnits="userSpaceOnUse" x={-w} y={-h} width={3 * w} height={3 * h}>
+          <path d={d} pathLength={1} fill="none" stroke="#fff" strokeWidth={16} strokeDasharray={`${clamp01(progress)} 2`} />
+        </mask>
+      ) : null}
+      <g mask={partial ? `url(#${id})` : undefined}>
+        <path d={d} fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth={5} transform="translate(5,9)" style={{ filter: "blur(2px)" }} />
+        <path d={d} fill="none" stroke={RED} strokeWidth={4.5} strokeLinecap="round" />
+        <path d={d} fill="none" stroke="#e05a4e" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.7} />
+      </g>
+    </svg>
+  );
+};
+
+/**
+ * Rubber stamp (Big Shoulders Stencil 800) with worn red ink, centred on (x, y).
+ * progress 0..1 is the thud: drops from 2x scale, undershoots, settles; ink fades up.
+ */
+export const Stamp: React.FC<{
+  x: number;
+  y: number;
+  rot?: number;
+  text: string;
+  size?: number;
+  id?: string;
+  sub?: string;
+  progress?: number;
+}> = ({ x, y, rot = -8, text, size = 104, sub, progress = 1 }) => {
+  const id = useSvgId("stamp");
+  if (progress <= 0) return null;
+  const drop = seg(progress, 0, 0.6);
+  const settle = seg(progress, 0.6, 1);
+  const scale = progress >= 1 ? 1 : 2 - 1.06 * easeInCubic(drop) + 0.06 * easeOutCubic(settle);
+  const ink = progress >= 1 ? 0.92 : 0.92 * clamp01(drop * 1.6);
+  return (
+    <div
+      style={{
+        position: "absolute",
+        left: x,
+        top: y,
+        transform: `translate(-50%,-50%) rotate(${rot + (1 - easeOutCubic(drop)) * 6}deg) scale(${scale})`,
+        mixBlendMode: "multiply",
+        opacity: ink,
+      }}
+    >
+      <svg width={0} height={0} style={{ position: "absolute" }}>
+        <filter id={id}>
+          <feTurbulence type="fractalNoise" baseFrequency="0.13" numOctaves={4} seed={7} result="n" />
+          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.95" result="m" />
+          <feComposite in="SourceGraphic" in2="m" operator="in" />
+        </filter>
+      </svg>
+      <div
+        style={{
+          filter: `url(#${id})`,
+          border: `${Math.max(6, size * 0.077)}px solid ${RED}`,
+          outline: `${Math.max(3, size * 0.029)}px solid ${RED}`,
+          outlineOffset: Math.max(5, size * 0.058),
+          padding: `${Math.max(4, size * 0.058)}px ${Math.max(18, size * 0.29)}px 0`,
+          color: RED,
+          fontFamily: TITLE,
+          fontWeight: 800,
+          fontSize: size,
+          lineHeight: 1,
+          letterSpacing: size * 0.058,
+          textAlign: "center",
+          whiteSpace: "nowrap",
+        }}
+      >
+        {text}
+        {sub ? (
+          <div style={{ fontFamily: TYPE, fontWeight: 400, fontSize: size * 0.24, letterSpacing: 4, margin: "2px 0 10px" }}>{sub}</div>
+        ) : null}
+      </div>
+    </div>
+  );
+};
+
+/** Smooth closed-ish path through points (Catmull-Rom -> cubic Bezier). */
+const smooth = (p: Pt[]) => {
+  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
+  for (let i = 0; i < p.length - 1; i++) {
+    const p0 = p[Math.max(0, i - 1)];
+    const p1 = p[i];
+    const p2 = p[i + 1];
+    const p3 = p[Math.min(p.length - 1, i + 2)];
+    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
+    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
+    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
+  }
+  return d;
+};
+
+/**
+ * Hand-drawn red marker loop around (x, y), radii rx/ry. progress 0..1 draws the stroke.
+ * The loop overshoots its start like a real marker circle.
+ */
+export const MarkerCircle: React.FC<{
+  x: number;
+  y: number;
+  rx: number;
+  ry?: number;
+  rot?: number;
+  progress?: number;
+  strokeWidth?: number;
+  seed?: number;
+}> = ({ x, y, rx, ry = rx * 0.75, rot = -6, progress = 1, strokeWidth = 7, seed = 1 }) => {
+  if (progress <= 0) return null;
+  const pts: Pt[] = [];
+  const n = 40;
+  const a0 = -Math.PI * 1.08;
+  for (let i = 0; i <= n; i++) {
+    const t = i / n;
+    const a = a0 + t * Math.PI * 2.22;
+    const k = 1 + 0.05 * Math.sin(3 * a + seed) - 0.07 * t;
+    pts.push([rx * 1.3 + Math.cos(a) * rx * k, ry * 1.3 + Math.sin(a) * ry * k * (1 + 0.04 * t)]);
+  }
+  const d = smooth(pts);
+  return (
+    <svg
+      width={rx * 2.6}
+      height={ry * 2.6}
+      style={{
+        position: "absolute",
+        left: x - rx * 1.3,
+        top: y - ry * 1.3,
+        overflow: "visible",
+        transform: `rotate(${rot}deg)`,
+        mixBlendMode: "multiply",
+        pointerEvents: "none",
+      }}
+    >
+      <path
+        d={d}
+        pathLength={1}
+        fill="none"
+        stroke={RED}
+        strokeWidth={strokeWidth}
+        strokeLinecap="round"
+        strokeDasharray={`${clamp01(progress)} 2`}
+        opacity={0.92}
+      />
+    </svg>
+  );
+};
+
+/** Handwritten red note (Permanent Marker). progress 0..1 wipes it on left to right. */
+export const MarkerNote: React.FC<{
+  text: string;
+  x: number;
+  y: number;
+  size?: number;
+  rot?: number;
+  progress?: number;
+  color?: string;
+}> = ({ text, x, y, size = 96, rot = -8, progress = 1, color = RED }) => {
+  if (progress <= 0) return null;
+  const p = clamp01(progress);
+  return (
+    <div
+      style={{
+        position: "absolute",
+        left: x,
+        top: y,
+        fontFamily: MARKER,
+        fontSize: size,
+        lineHeight: 1.1,
+        color,
+        whiteSpace: "nowrap",
+        transform: `rotate(${rot}deg)`,
+        transformOrigin: "left center",
+        textShadow: "0 2px 0 rgba(0,0,0,0.15)",
+        mixBlendMode: "multiply",
+        clipPath: p < 1 ? `inset(-20% ${(1 - p) * 100}% -20% -5%)` : undefined,
+      }}
+    >
+      {text}
+    </div>
+  );
+};
+
+/**
+ * Red marker arrow from -> to with a gentle bend. progress 0..1 draws the shaft, then the head.
+ * dashed = a dotted "trajectory" arrow.
+ */
+export const MarkerArrow: React.FC<
+  { from: Pt; to: Pt; bend?: number; progress?: number; dashed?: boolean; strokeWidth?: number } & Size
+> = ({ from, to, bend = 0.18, progress = 1, dashed = false, strokeWidth = 6, w = W, h = H }) => {
+  const id = useSvgId("arw");
+  if (progress <= 0) return null;
+  const [x0, y0] = from;
+  const [x1, y1] = to;
+  const dx = x1 - x0;
+  const dy = y1 - y0;
+  const cx = (x0 + x1) / 2 - dy * bend;
+  const cy = (y0 + y1) / 2 + dx * bend;
+  const d = `M${x0},${y0} Q${cx},${cy} ${x1},${y1}`;
+  const ang = Math.atan2(y1 - cy, x1 - cx);
+  const hl = strokeWidth * 4;
+  const head = `M${x1 - hl * Math.cos(ang - 0.5)},${y1 - hl * Math.sin(ang - 0.5)} L${x1},${y1} L${x1 - hl * Math.cos(ang + 0.5)},${y1 - hl * Math.sin(ang + 0.5)}`;
+  const shaft = seg(progress, 0, 0.85);
+  const headP = easeOutBack(seg(progress, 0.85, 1));
+  return (
+    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none", mixBlendMode: "multiply" }}>
+      <mask id={id} maskUnits="userSpaceOnUse" x={-w} y={-h} width={3 * w} height={3 * h}>
+        <path d={d} pathLength={1} fill="none" stroke="#fff" strokeWidth={strokeWidth * 3} strokeDasharray={`${shaft} 2`} />
+      </mask>
+      <path
+        d={d}
+        fill="none"
+        stroke={RED}
+        strokeWidth={strokeWidth}
+        strokeLinecap="round"
+        strokeDasharray={dashed ? `${strokeWidth * 0.2} ${strokeWidth * 2.6}` : undefined}
+        mask={`url(#${id})`}
+        opacity={0.92}
+      />
+      {headP > 0 ? (
+        <path
+          d={head}
+          fill="none"
+          stroke={RED}
+          strokeWidth={strokeWidth}
+          strokeLinecap="round"
+          strokeLinejoin="round"
+          opacity={0.92}
+          transform={`translate(${x1},${y1}) scale(${headP}) translate(${-x1},${-y1})`}
+        />
+      ) : null}
+    </svg>
+  );
+};
diff --color -ruN -x longform snap/base1/src/kit/paper.tsx src/kit/paper.tsx
--- snap/base1/src/kit/paper.tsx	1970-01-01 08:00:00
+++ src/kit/paper.tsx	2026-12-08 01:07:31
@@ -0,0 +1,399 @@
+import React from "react";
+import { INK, MANILA_SHADE, PHOTO, RED, SLATE } from "./inks";
+import { Fibres } from "./desk";
+import { Typed } from "./type";
+import { clamp01, easeInOutCubic, easeOutBack, seg, slideIn, SlideFrom, useSvgId } from "./anim";
+
+export * from "./marks";
+
+// ---- folder ------------------------------------------------------------------------
+/**
+ * Manila case folder. (x, y) is the top-left of the body (the tab sits above y).
+ * open 1 = open (contents visible, as in the style test); animate open 1 -> 0 and the
+ * front cover swings over from the left spine and closes. `cover` renders on the
+ * cover's face (e.g. a stencilled title); stamps that land after closing can be
+ * placed in frame coords above the folder.
+ */
+export const Folder: React.FC<{
+  x: number;
+  y: number;
+  w: number;
+  h: number;
+  rot?: number;
+  tabX?: number;
+  tabW?: number;
+  open?: number;
+  label?: React.ReactNode;
+  cover?: React.ReactNode;
+  children?: React.ReactNode;
+}> = ({ x, y, w, h, rot = 0, tabX = 40, tabW, open = 1, label, cover, children }) => {
+  const tw = tabW ?? Math.min(640, w - 2 * tabX);
+  const tabH = 74;
+  const gid = useSvgId("fold");
+  const d = `M0,${tabH} L${tabX},${tabH} L${tabX + 18},6 Q${tabX + 22},0 ${tabX + 34},0 L${tabX + tw - 34},0 Q${tabX + tw - 22},0 ${tabX + tw - 18},6 L${tabX + tw},${tabH} L${w},${tabH} L${w},${h + tabH} L0,${h + tabH} Z`;
+  const o = clamp01(open);
+  const angle = -180 * easeInOutCubic(o); // 0 = closed flat, -180 = folded open to the left
+  const shade = o < 1 ? (1 - o) * 0.45 * (angle > -90 ? 1 : 0.4) : 0;
+  return (
+    <div
+      style={{
+        position: "absolute",
+        left: x,
+        top: y - tabH,
+        width: w,
+        height: h + tabH,
+        transform: `rotate(${rot}deg)`,
+        filter: "drop-shadow(0 26px 30px rgba(0,0,0,0.7)) drop-shadow(0 4px 6px rgba(0,0,0,0.5))",
+      }}
+    >
+      <svg width={w} height={h + tabH} style={{ position: "absolute", inset: 0 }}>
+        <defs>
+          <clipPath id={`${gid}c`}>
+            <path d={d} />
+          </clipPath>
+          <linearGradient id={`${gid}g`} x1="0" y1="0" x2="0" y2="1">
+            <stop offset="0" stopColor="#ecdfc1" />
+            <stop offset="1" stopColor="#dccba4" />
+          </linearGradient>
+        </defs>
+        <path d={d} fill={`url(#${gid}g)`} />
+        <g clipPath={`url(#${gid}c)`}>
+          <rect x={0} y={h + tabH - 26} width={w} height={26} fill={MANILA_SHADE} />
+          <rect x={0} y={h + tabH - 27} width={w} height={2} fill="#a8946b" opacity={0.7} />
+          <rect x={0} y={tabH} width={w} height={3} fill="#fff7e2" opacity={0.6} />
+        </g>
+      </svg>
+      <div style={{ position: "absolute", inset: 0, clipPath: `path('${d}')` }}>
+        <Fibres w={w} h={h + tabH} strength={0.55} />
+      </div>
+      {label ? <div style={{ position: "absolute", left: tabX + 30, top: 14, width: tw - 60, height: tabH - 22 }}>{label}</div> : null}
+      <div style={{ position: "absolute", left: 0, top: tabH, width: w, height: h }}>{children}</div>
+      {shade > 0 ? <div style={{ position: "absolute", left: 0, top: tabH, width: w, height: h, background: `rgba(10,10,12,${shade})` }} /> : null}
+      {o < 1 ? (
+        <div
+          style={{
+            position: "absolute",
+            left: 0,
+            top: tabH,
+            width: w,
+            height: h,
+            transformOrigin: "left center",
+            transform: `perspective(${Math.max(2600, w * 3)}px) rotateY(${angle}deg)`,
+            transformStyle: "preserve-3d",
+          }}
+        >
+          {/* outer face */}
+          <div
+            style={{
+              position: "absolute",
+              inset: 0,
+              backfaceVisibility: "hidden",
+              background: "linear-gradient(180deg, #ebdec0 0%, #dccaa3 100%)",
+              boxShadow: "inset 0 3px 0 rgba(255,247,226,0.6), inset -6px 0 0 rgba(168,148,107,0.35), 0 8px 18px rgba(0,0,0,0.45)",
+              overflow: "hidden",
+            }}
+          >
+            <Fibres w={w} h={h} strength={0.55} />
+            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 10, background: "rgba(168,148,107,0.35)" }} />
+            {cover}
+          </div>
+          {/* inside face (seen while the cover is still folded back) */}
+          <div
+            style={{
+              position: "absolute",
+              inset: 0,
+              backfaceVisibility: "hidden",
+              transform: "rotateY(180deg)",
+              background: "linear-gradient(180deg, #d9c8a2 0%, #c8b48a 100%)",
+              overflow: "hidden",
+            }}
+          >
+            <Fibres w={w} h={h} strength={0.5} />
+          </div>
+        </div>
+      ) : null}
+    </div>
+  );
+};
+
+/** White sticker label with typed text, for the folder tab. progress types it on. */
+export const TabLabel: React.FC<{ text: string; size?: number; progress?: number }> = ({ text, size = 30, progress = 1 }) => (
+  <div
+    style={{
+      width: "100%",
+      height: "100%",
+      background: PHOTO,
+      boxShadow: "0 1px 2px rgba(0,0,0,0.35)",
+      display: "flex",
+      alignItems: "center",
+      justifyContent: "center",
+      borderTop: `4px solid ${RED}`,
+    }}
+  >
+    <Typed text={text} size={size} lh={1.2} progress={progress} style={{ letterSpacing: 1 }} />
+  </div>
+);
+
+// ---- sheets, photos, clips -----------------------------------------------------------
+export const Sheet: React.FC<{
+  x: number;
+  y: number;
+  w: number;
+  h: number;
+  rot?: number;
+  color?: string;
+  shadow?: number;
+  id?: string;
+  /** extra transform applied before the resting rotation (used by enter animations) */
+  transform?: string;
+  opacity?: number;
+  children?: React.ReactNode;
+  style?: React.CSSProperties;
+}> = ({ x, y, w, h, rot = 0, color = PHOTO, shadow = 1, transform = "", opacity, children, style }) => (
+  <div
+    style={{
+      position: "absolute",
+      left: x,
+      top: y,
+      width: w,
+      height: h,
+      transform: `${transform} rotate(${rot}deg)`,
+      opacity,
+      background: color,
+      boxShadow: `0 ${10 * shadow}px ${18 * shadow}px rgba(0,0,0,${0.45 * Math.min(1, shadow)}), 0 1px 2px rgba(0,0,0,0.4)`,
+      ...style,
+    }}
+  >
+    <Fibres w={w} h={h} strength={0.35} />
+    {children}
+  </div>
+);
+
+/** Fine rotated dot screen, multiplied over a photo so tones read as print. */
+export const HalftoneScreen: React.FC<{ w: number; h: number; id?: string }> = ({ w, h }) => {
+  const id = useSvgId("ht");
+  return (
+    <svg width={w} height={h} style={{ position: "absolute", inset: 0, mixBlendMode: "multiply", opacity: 0.16 }}>
+      <defs>
+        <pattern id={id} width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
+          <circle cx={3.5} cy={3.5} r={1.7} fill={SLATE} />
+        </pattern>
+      </defs>
+      <rect width={w} height={h} fill={`url(#${id})`} />
+    </svg>
+  );
+};
+
+export const PaperClip: React.FC<{ x: number; y: number; rot?: number; scale?: number }> = ({ x, y, rot = 0, scale = 1 }) => {
+  const id = useSvgId("clip");
+  return (
+    <svg
+      width={60 * scale}
+      height={150 * scale}
+      viewBox="0 0 60 150"
+      style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg)`, filter: "drop-shadow(2px 5px 3px rgba(0,0,0,0.55))", overflow: "visible" }}
+    >
+      <defs>
+        <linearGradient id={id} x1="0" x2="1">
+          <stop offset="0" stopColor="#9aa3ab" />
+          <stop offset="0.45" stopColor="#e9edf0" />
+          <stop offset="1" stopColor="#7d868e" />
+        </linearGradient>
+      </defs>
+      <path
+        d="M18,40 L18,118 Q18,138 32,138 Q46,138 46,118 L46,22 Q46,6 30,6 Q12,6 12,22 L12,104 Q12,112 20,112 Q28,112 28,104 L28,40"
+        fill="none"
+        stroke={`url(#${id})`}
+        strokeWidth={5.5}
+        strokeLinecap="round"
+      />
+    </svg>
+  );
+};
+
+/** Red push pin centred on (x, y). progress 0..1 presses it in (pop + shadow tighten). */
+export const Pin: React.FC<{ x: number; y: number; size?: number; progress?: number }> = ({ x, y, size = 34, progress = 1 }) => {
+  if (progress <= 0) return null;
+  const s = progress >= 1 ? 1 : 1.5 - 0.5 * easeOutBack(progress);
+  const lift = progress >= 1 ? 0 : 1 - progress;
+  return (
+    <div
+      style={{
+        position: "absolute",
+        left: x - size / 2,
+        top: y - size / 2,
+        width: size,
+        height: size,
+        borderRadius: "50%",
+        background: `radial-gradient(circle at 35% 30%, #e0645a 0%, ${RED} 45%, #5e120c 100%)`,
+        boxShadow: `${4 + lift * 8}px ${8 + lift * 14}px ${7 + lift * 10}px rgba(0,0,0,${0.55 - lift * 0.2})`,
+        transform: `scale(${s})`,
+        opacity: clamp01(progress * 4),
+      }}
+    />
+  );
+};
+
+/** Print / index-card label line in the bottom margin (Special Elite, >= 32 px). */
+const PrintLabel: React.FC<{ text: string; size: number; progress: number; align: "left" | "right" }> = ({ text, size, progress, align }) => (
+  <div style={{ marginLeft: align === "right" ? "auto" : 4, marginRight: align === "right" ? 6 : 0 }}>
+    <Typed text={text} size={size} lh={1.1} progress={progress} style={{ letterSpacing: 1.5 }} />
+  </div>
+);
+
+/**
+ * White-bordered evidence print with a duotone scene inside.
+ * enter 0..1: slides in from `from`, lifted, then settles; pin presses in at the end.
+ * label: typed exhibit label in the bottom margin (>= 32 px). clip / pin: fasteners.
+ * `scene` (or children) fills the image area; scenes size themselves to it.
+ */
+export const Print: React.FC<{
+  x: number;
+  y: number;
+  w: number;
+  h: number;
+  rot?: number;
+  scene?: React.ReactNode;
+  children?: React.ReactNode;
+  label?: string;
+  labelSize?: number;
+  labelAlign?: "left" | "right";
+  labelProgress?: number;
+  clip?: boolean | { x?: number; rot?: number };
+  pin?: boolean | { x?: number; y?: number };
+  enter?: number;
+  from?: SlideFrom;
+  border?: number;
+  bottom?: number;
+  id?: string;
+  footer?: React.ReactNode;
+}> = ({
+  x,
+  y,
+  w,
+  h,
+  rot = 0,
+  scene,
+  children,
+  label,
+  labelSize = 34,
+  labelAlign = "left",
+  labelProgress = 1,
+  clip,
+  pin,
+  enter = 1,
+  from = "right",
+  border = 26,
+  bottom,
+  footer,
+}) => {
+  if (enter <= 0) return null;
+  const b = border;
+  const bb = bottom ?? (label ? Math.max(border, Math.round(labelSize * 2.1)) : border);
+  const s = slideIn(enter, from);
+  const foot = footer ?? (label ? <PrintLabel text={label} size={labelSize} progress={labelProgress} align={labelAlign} /> : null);
+  const clipCfg = clip ? (typeof clip === "object" ? clip : {}) : null;
+  const pinCfg = pin ? (typeof pin === "object" ? pin : {}) : null;
+  return (
+    <Sheet x={x} y={y} w={w} h={h} rot={rot} shadow={1.3 * s.lift} transform={s.transform} opacity={s.opacity}>
+      <div
+        style={{
+          position: "absolute",
+          left: b,
+          top: b,
+          width: w - 2 * b,
+          height: h - b - bb,
+          overflow: "hidden",
+          background: SLATE,
+          boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.35)",
+        }}
+      >
+        {scene ?? children}
+        <HalftoneScreen w={w - 2 * b} h={h - b - bb} />
+        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(18,20,23,0.45) 100%)" }} />
+        <div style={{ position: "absolute", inset: 0, background: "rgba(214,190,140,0.12)", mixBlendMode: "multiply" }} />
+      </div>
+      {foot ? (
+        <div style={{ position: "absolute", left: b, right: b, top: h - bb, height: bb, display: "flex", alignItems: "center" }}>{foot}</div>
+      ) : null}
+      {clipCfg ? <PaperClip x={clipCfg.x ?? 40} y={-32} rot={clipCfg.rot ?? -6} /> : null}
+      {pinCfg ? <Pin x={pinCfg.x ?? w / 2} y={pinCfg.y ?? Math.max(16, b * 0.6)} progress={seg(enter, 0.86, 1)} /> : null}
+    </Sheet>
+  );
+};
+
+/**
+ * Ruled index card: a typed title over the red rule, typed lines on the blue rules.
+ * typeProgress 0..1 types title then lines; enter 0..1 slides it in like a print.
+ */
+export const IndexCard: React.FC<{
+  x: number;
+  y: number;
+  w: number;
+  h: number;
+  rot?: number;
+  title: string;
+  lines?: string[];
+  size?: number;
+  titleSize?: number;
+  typeProgress?: number;
+  enter?: number;
+  from?: SlideFrom;
+  pin?: boolean | { x?: number; y?: number };
+  children?: React.ReactNode;
+}> = ({ x, y, w, h, rot = 0, title, lines = [], size = 38, titleSize = 34, typeProgress = 1, enter = 1, from = "left", pin, children }) => {
+  if (enter <= 0) return null;
+  const s = slideIn(enter, from);
+  const titleTop = 34;
+  const rule = titleTop + titleSize * 1.5;
+  const linesTop = rule + 18;
+  const lineH = size * 1.21;
+  const firstRule = linesTop + lineH * 0.5 + size * 0.35;
+  const nRules = Math.max(0, Math.floor((h - firstRule) / lineH) + 1);
+  const tChars = title.length;
+  const lChars = lines.reduce((n, l) => n + l.length, 0);
+  const share = tChars + lChars > 0 ? tChars / (tChars + lChars) : 1;
+  const pinCfg = pin ? (typeof pin === "object" ? pin : {}) : null;
+  return (
+    <Sheet x={x} y={y} w={w} h={h} rot={rot} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
+      <div style={{ position: "absolute", left: 0, right: 0, top: rule, height: 3, background: RED, opacity: 0.75 }} />
+      {Array.from({ length: nRules }).map((_, i) => (
+        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: firstRule + i * lineH, height: 1.5, background: "#7c93a8", opacity: 0.45 }} />
+      ))}
+      <Typed text={title} x={34} y={titleTop} size={titleSize} lh={1.2} progress={seg(typeProgress, 0, share)} color={INK} />
+      {lines.length ? <Typed lines={lines} x={34} y={linesTop} size={size} lh={1.21} progress={seg(typeProgress, share, 1)} /> : null}
+      {children}
+      {pinCfg ? <Pin x={pinCfg.x ?? w - 44} y={pinCfg.y ?? 24} progress={seg(enter, 0.86, 1)} /> : null}
+    </Sheet>
+  );
+};
+
+/** Coffee ring stain (multiply). */
+export const CoffeeRing: React.FC<{ x: number; y: number; r: number; opacity?: number }> = ({ x, y, r, opacity = 0.5 }) => {
+  const id = useSvgId("cr");
+  return (
+    <svg
+      width={r * 2 + 40}
+      height={r * 2 + 40}
+      style={{ position: "absolute", left: x - r - 20, top: y - r - 20, mixBlendMode: "multiply", opacity, overflow: "visible" }}
+    >
+      <filter id={id}>
+        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={2} seed={3} />
+        <feDisplacementMap in="SourceGraphic" scale={7} />
+        <feGaussianBlur stdDeviation={0.8} />
+      </filter>
+      <g filter={`url(#${id})`}>
+        <circle cx={r + 20} cy={r + 20} r={r} fill="none" stroke="#7a4a22" strokeWidth={7} opacity={0.75} />
+        <circle cx={r + 20} cy={r + 20} r={r - 6} fill="none" stroke="#9a6534" strokeWidth={3} opacity={0.35} />
+        <path
+          d={`M${r + 20 - r * 0.9},${r + 20 + r * 0.5} A${r},${r} 0 0 0 ${r + 20 + r * 0.2},${r + 20 + r * 0.98}`}
+          fill="none"
+          stroke="#6a3c18"
+          strokeWidth={11}
+          opacity={0.45}
+        />
+      </g>
+    </svg>
+  );
+};
+
diff --color -ruN -x longform snap/base1/src/kit/scenes/cargo.tsx src/kit/scenes/cargo.tsx
--- snap/base1/src/kit/scenes/cargo.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/cargo.tsx	2026-12-08 01:03:26
@@ -0,0 +1,91 @@
+import React from "react";
+import { INK } from "../inks";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+/** Barrel side profile path, centred on x=0, from y=0 (top) to y=hh, bulging to half-width bw. */
+const barrelPath = (tw: number, bw: number, hh: number) =>
+  `M${-tw},0 Q${-bw - 6},${hh / 2} ${-tw},${hh} L${tw},${hh} Q${bw + 6},${hh / 2} ${tw},0 Z`;
+
+/** Theory 1: one cask of alcohol, faint vapour curling up from its bung into the dark. */
+export const BarrelVapour: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("vap");
+  const tw = 120;
+  const bw = 160;
+  const hh = 320;
+  const wisps = [-60, -20, 18, 58];
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("bg")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D0} />
+          <stop offset="0.45" stopColor={D1} />
+          <stop offset="1" stopColor={D3} />
+        </linearGradient>
+        <radialGradient id={id("back")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D6} stopOpacity={0.95} />
+          <stop offset="0.6" stopColor={D5} stopOpacity={0.5} />
+          <stop offset="1" stopColor={D4} stopOpacity={0} />
+        </radialGradient>
+        <Blur id={id("b")} sd={5} />
+        <Blur id={id("b2")} sd={2} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("bg")})`} />
+      <ellipse cx={400} cy={470} rx={380} ry={240} fill={`url(#${id("back")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={7} maxR={2.8} minR={0.5} color={D0} opacity={0.4} />
+      {/* floor */}
+      <rect y={566} width={800} height={54} fill={D1} />
+      <ellipse cx={400} cy={572} rx={200} ry={16} fill={D0} opacity={0.7} />
+      {/* the cask */}
+      <g transform={`translate(400,250)`}>
+        <path d={barrelPath(tw, bw, hh)} fill={D0} />
+        {[34, 92, hh - 92, hh - 34].map((y) => {
+          const k = 1 - Math.pow((y - hh / 2) / (hh / 2), 2);
+          const half = tw + (bw - tw) * k + 4;
+          return <rect key={y} x={-half} y={y - 7} width={half * 2} height={14} fill={D2} />;
+        })}
+        {[-0.6, -0.2, 0.2, 0.6].map((s) => (
+          <path key={s} d={`M${s * tw},4 Q${s * (bw + 6)},${hh / 2} ${s * tw},${hh - 4}`} stroke={D1} strokeWidth={3} fill="none" />
+        ))}
+        <ellipse cx={0} cy={0} rx={tw} ry={22} fill={D1} stroke={D2} strokeWidth={6} />
+        <ellipse cx={34} cy={-2} rx={14} ry={5} fill={D0} />
+        <path d={`M${-bw + 18},${hh * 0.3} Q${-bw - 2},${hh / 2} ${-bw + 18},${hh * 0.7}`} stroke={D4} strokeWidth={4} fill="none" opacity={0.7} />
+      </g>
+      {/* vapour */}
+      {wisps.map((x, i) => {
+        const sx = 434 + x * 0.5 + drift * (i % 2 ? 14 : -14);
+        return (
+          <path
+            key={x}
+            d={`M${434 + x * 0.15},244 C${sx - 40},200 ${sx + 50},160 ${sx},110 S${sx - 30 + i * 12},40 ${sx + 20},-10`}
+            stroke={D5}
+            strokeWidth={8 - i}
+            fill="none"
+            strokeLinecap="round"
+            opacity={0.55 - i * 0.07}
+            filter={`url(#${i % 2 ? id("b") : id("b2")})`}
+          />
+        );
+      })}
+    </svg>
+  );
+};
+
+/** Small flat barrel icon (for typed cards), in ink. */
+export const BarrelGlyph: React.FC<{ w?: number; h?: number; color?: string }> = ({ w = 90, h = 110, color = INK }) => (
+  <svg viewBox="-60 -6 120 132" width={w} height={h} style={{ display: "block", overflow: "visible" }}>
+    <path d={barrelPath(42, 54, 120)} fill={color} />
+    {[18, 102].map((y) => (
+      <rect key={y} x={-52} y={y - 4} width={104} height={8} fill="#efe9dc" opacity={0.9} />
+    ))}
+    <ellipse cx={0} cy={0} rx={42} ry={8} fill={color} stroke="#efe9dc" strokeWidth={3} />
+  </svg>
+);
+
+/** Small lifeboat (rowing boat) silhouette, side-on, for cards and arrows. */
+export const LifeboatGlyph: React.FC<{ w?: number; h?: number; color?: string }> = ({ w = 140, h = 56, color = INK }) => (
+  <svg viewBox="0 0 140 56" width={w} height={h} style={{ display: "block", overflow: "visible" }}>
+    <path d="M4,18 L136,18 Q128,46 104,50 L34,50 Q12,46 4,18 Z" fill={color} />
+    <path d="M30,18 L22,4 M110,18 L118,4" stroke={color} strokeWidth={4} strokeLinecap="round" />
+    <path d="M40,30 L-4,52 M100,30 L144,52" stroke={color} strokeWidth={3.5} strokeLinecap="round" />
+  </svg>
+);
diff --color -ruN -x longform snap/base1/src/kit/scenes/deck.tsx src/kit/scenes/deck.tsx
--- snap/base1/src/kit/scenes/deck.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/deck.tsx	2026-12-08 01:09:31
@@ -0,0 +1,150 @@
+import React from "react";
+import { rng } from "../inks";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+/**
+ * Where the rail gap sits in EmptyDeck, as fractions of the scene box (exact when the
+ * image area is ~800:620; close otherwise). Use it to place a MarkerCircle.
+ */
+export const EMPTY_DECK_GAP = { x: 410 / 800, y: 392 / 620, rx: 150 / 800, ry: 70 / 620 };
+
+/** A davit arm rising at x0 from the rail and curling over (dir -1 = left, 1 = right), an empty fall hanging. */
+const Davit: React.FC<{ x0: number; base: number; drift: number; dir: 1 | -1 }> = ({ x0, base, drift, dir }) => {
+  const X = (dx: number) => x0 + dir * dx;
+  return (
+    <g>
+      <path d={`M${x0},${base + 20} L${x0},150 Q${x0},74 ${X(56)},76 Q${X(96)},80 ${X(100)},128`} stroke={D0} strokeWidth={18} fill="none" strokeLinecap="round" />
+      <rect x={X(100) - 12} y={128} width={24} height={36} rx={8} fill={D0} />
+      <path d={`M${X(96)},164 Q${X(88) + drift * 8},230 ${X(102)},290 Q${X(108) - drift * 6},318 ${X(98)},340`} stroke={D0} strokeWidth={5} fill="none" />
+      <path d={`M${X(106)},164 Q${X(114) + drift * 6},214 ${X(108)},258`} stroke={D0} strokeWidth={5} fill="none" />
+      <path d={`M${X(94)},336 l-6,14 M${X(98)},340 l1,15 M${X(102)},337 l8,12`} stroke={D0} strokeWidth={2.5} />
+    </g>
+  );
+};
+
+/** The lifeboat's place: two empty davits, slack falls, a gap in the rail, open sea beyond. */
+export const EmptyDeck: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("deck");
+  const r = rng(9);
+  const waves = Array.from({ length: 50 }).map(() => ({ x: r() * 820 - 20, y: 306 + r() * 70, w: 14 + r() * 46 }));
+  const railY = 372;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="1" stopColor={D2} />
+        </linearGradient>
+        <linearGradient id={id("deck")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <Blur id={id("b")} sd={12} />
+      </defs>
+      <rect width={800} height={306} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={240} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.45} />
+      <rect y={300} width={800} height={120} fill={`url(#${id("sea")})`} />
+      {waves.map((v, i) => (
+        <rect key={i} x={v.x} y={v.y} width={v.w} height={2} fill={D5} opacity={0.35} />
+      ))}
+      <ellipse cx={400 + drift * 50} cy={302} rx={420} ry={26} fill={D6} filter={`url(#${id("b")})`} />
+
+      {/* deck, planks converging */}
+      <path d={`M0,${railY + 52} L800,${railY + 52} L800,620 L0,620 Z`} fill={`url(#${id("deck")})`} />
+      {Array.from({ length: 13 }).map((_, i) => (
+        <path key={i} d={`M${i * 66 - 20},${railY + 52} L${(i * 66 - 400) * 2.2 + 400},620`} stroke={D0} strokeWidth={2} opacity={0.6} />
+      ))}
+      {/* bulwark + rail with the gap */}
+      <g fill={D0}>
+        <rect x={0} y={railY} width={300} height={16} />
+        <rect x={520} y={railY} width={280} height={16} />
+        <rect x={0} y={railY + 34} width={300} height={20} />
+        <rect x={520} y={railY + 34} width={280} height={20} />
+        {[16, 96, 176, 256].map((x) => (
+          <rect key={x} x={x} y={railY} width={18} height={54} />
+        ))}
+        {[540, 620, 700, 780].map((x) => (
+          <rect key={x} x={x} y={railY} width={18} height={54} />
+        ))}
+        {/* broken stubs at the gap */}
+        <path d={`M300,${railY} L318,${railY + 3} L308,${railY + 8} L320,${railY + 13} L300,${railY + 16} Z`} />
+        <path d={`M520,${railY} L502,${railY + 4} L512,${railY + 8} L500,${railY + 12} L520,${railY + 16} Z`} />
+      </g>
+      <Davit x0={262} base={railY} drift={drift} dir={1} />
+      <Davit x0={558} base={railY} drift={-drift} dir={-1} />
+      {/* a coil of cut rope on deck */}
+      <ellipse cx={420} cy={560} rx={70} ry={18} fill="none" stroke={D2} strokeWidth={6} opacity={0.8} />
+      <ellipse cx={420} cy={560} rx={44} ry={11} fill="none" stroke={D2} strokeWidth={5} opacity={0.7} />
+    </svg>
+  );
+};
+
+/** Theory 2: the bilge pump, its brake handle up, and its parts laid out on the deck. */
+export const PumpParts: React.FC<SceneProps> = ({ w, h }) => {
+  const id = useIds("pump");
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("wall")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("deck")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D5} />
+          <stop offset="1" stopColor={D3} />
+        </linearGradient>
+      </defs>
+      <rect width={800} height={400} fill={`url(#${id("wall")})`} />
+      <HalftoneBands id={id("wht")} x={0} y={0} w={800} h={400} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.45} />
+      <rect y={400} width={800} height={220} fill={`url(#${id("deck")})`} />
+      {[430, 470, 520, 580].map((y) => (
+        <rect key={y} x={0} y={y} width={800} height={2} fill={D2} opacity={0.6} />
+      ))}
+      <rect y={392} width={800} height={10} fill={D1} />
+
+      {/* the pump: barrel, cap, spout, pivot post and raised brake handle */}
+      <ellipse cx={200} cy={540} rx={70} ry={14} fill={D1} opacity={0.6} />
+      <rect x={160} y={210} width={80} height={330} fill={D0} />
+      <rect x={150} y={200} width={100} height={26} rx={4} fill={D0} />
+      <rect x={154} y={300} width={92} height={10} fill={D2} />
+      <rect x={154} y={450} width={92} height={10} fill={D2} />
+      <path d="M240,280 L300,280 L300,300 L262,300 L262,318 L240,318 Z" fill={D0} />
+      <rect x={192} y={120} width={16} height={90} fill={D0} />
+      <path d="M200,128 L470,48" stroke={D0} strokeWidth={14} strokeLinecap="round" />
+      <path d="M200,128 L60,170" stroke={D0} strokeWidth={14} strokeLinecap="round" />
+      <circle cx={200} cy={128} r={14} fill={D0} />
+      <circle cx={200} cy={128} r={5} fill={D3} />
+
+      {/* parts laid out on the deck */}
+      <g transform="translate(0,-40)">
+      <g fill={D0}>
+        {/* piston rod */}
+        <rect x={330} y={548} width={380} height={12} rx={6} />
+        <path d="M700,540 L740,540 L740,568 L700,568 Z" />
+        {/* plunger bucket */}
+        <ellipse cx={380} cy={480} rx={44} ry={16} />
+        <rect x={336} y={452} width={88} height={28} />
+        <ellipse cx={380} cy={452} rx={44} ry={16} fill={D1} />
+        {/* valve disc + leather washer */}
+        <ellipse cx={510} cy={478} rx={42} ry={15} />
+        <ellipse cx={510} cy={474} rx={18} ry={6} fill={D3} />
+        {/* nuts and bolts */}
+        {[600, 640, 680].map((x, i) => (
+          <g key={x}>
+            <rect x={x} y={470 + (i % 2) * 6} width={26} height={10} rx={2} />
+            <rect x={x + 8} y={478 + (i % 2) * 6} width={8} height={22} />
+          </g>
+        ))}
+        {/* spanner */}
+        <path d="M560,604 L700,592 L702,600 L562,612 Z" />
+        <circle cx={712} cy={594} r={14} />
+      </g>
+      <circle cx={712} cy={594} r={6} fill={D4} />
+      </g>
+    </svg>
+  );
+};
diff --color -ruN -x longform snap/base1/src/kit/scenes/hold.tsx src/kit/scenes/hold.tsx
--- snap/base1/src/kit/scenes/hold.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/hold.tsx	2026-12-08 01:09:31
@@ -0,0 +1,117 @@
+import React from "react";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+/** One barrel seen end-on (head), centred at (cx, cy). */
+const BarrelEnd: React.FC<{ cx: number; cy: number; r: number }> = ({ cx, cy, r }) => (
+  <g>
+    <circle cx={cx} cy={cy} r={r} fill={D0} />
+    <circle cx={cx} cy={cy} r={r - 7} fill="none" stroke={D2} strokeWidth={5} />
+    <circle cx={cx} cy={cy} r={r - 16} fill={D1} />
+    {[-0.5, 0, 0.5].map((k) => (
+      <line key={k} x1={cx + k * r * 0.7} y1={cy - r * 0.78} x2={cx + k * r * 0.7} y2={cy + r * 0.78} stroke={D0} strokeWidth={2.5} />
+    ))}
+    <path d={`M${cx - r * 0.8},${cy - r * 0.45} A${r - 3},${r - 3} 0 0 1 ${cx + r * 0.2},${cy - r * 0.93}`} stroke={D4} strokeWidth={3} fill="none" opacity={0.7} />
+  </g>
+);
+
+/** Food and water: casks stacked end-on in a pyramid, backlit by the open hatch. */
+export const StockedHold: React.FC<SceneProps> = ({ w, h }) => {
+  const id = useIds("hold");
+  const r = 60;
+  const rows = [5, 4, 3, 2];
+  const barrels: { cx: number; cy: number }[] = [];
+  rows.forEach((n, row) => {
+    for (let i = 0; i < n; i++) barrels.push({ cx: 400 + (i - (n - 1) / 2) * (2 * r + 2), cy: 560 - row * (r * 1.75) });
+  });
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("shaft")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D6} stopOpacity={0.95} />
+          <stop offset="1" stopColor={D5} stopOpacity={0.35} />
+        </linearGradient>
+        <radialGradient id={id("pool")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D5} stopOpacity={0.9} />
+          <stop offset="1" stopColor={D5} stopOpacity={0} />
+        </radialGradient>
+        <Blur id={id("b")} sd={10} />
+      </defs>
+      <rect width={800} height={620} fill={D1} />
+      {/* hull ribs */}
+      {[40, 150, 650, 760].map((x, i) => (
+        <path key={x} d={`M${x},0 Q${x + (i < 2 ? 40 : -40)},320 ${x},620`} stroke={D0} strokeWidth={26} fill="none" />
+      ))}
+      {/* light shaft from the hatch */}
+      <path d="M300,0 L500,0 L700,620 L100,620 Z" fill={`url(#${id("shaft")})`} />
+      <ellipse cx={400} cy={600} rx={360} ry={70} fill={`url(#${id("pool")})`} />
+      <rect x={292} y={0} width={216} height={18} fill={D0} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.35} dir="up" />
+      {/* side sacks in shadow */}
+      <path d="M0,620 L0,470 Q30,430 80,450 Q120,420 150,470 L160,620 Z" fill={D0} />
+      <path d="M800,620 L800,480 Q760,440 720,462 Q690,440 660,480 L650,620 Z" fill={D0} />
+      {/* the stack */}
+      {barrels.map((b, i) => (
+        <BarrelEnd key={i} cx={b.cx} cy={b.cy} r={r} />
+      ))}
+      <rect x={60} y={612} width={680} height={8} fill={D0} />
+      <ellipse cx={400} cy={40} rx={200} ry={40} fill={D6} opacity={0.35} filter={`url(#${id("b")})`} />
+    </svg>
+  );
+};
+
+/** Belongings left behind: an open sea chest, a shirt over the edge, boots beside it. */
+export const SeaChest: React.FC<SceneProps> = ({ w, h }) => {
+  const id = useIds("chest");
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D6} stopOpacity={1} />
+          <stop offset="0.5" stopColor={D5} stopOpacity={0.7} />
+          <stop offset="1" stopColor={D3} stopOpacity={0} />
+        </radialGradient>
+        <linearGradient id={id("floor")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+      </defs>
+      {/* wall */}
+      <rect width={800} height={460} fill={D2} />
+      {Array.from({ length: 14 }).map((_, i) => (
+        <rect key={i} x={i * 60} y={0} width={2.5} height={460} fill={D1} opacity={0.6} />
+      ))}
+      <ellipse cx={420} cy={250} rx={380} ry={260} fill={`url(#${id("glow")})`} />
+      <HalftoneBands id={id("wht")} x={0} y={0} w={800} h={460} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.45} />
+      {/* floor */}
+      <rect y={460} width={800} height={160} fill={`url(#${id("floor")})`} />
+      {[490, 530, 580].map((y) => (
+        <rect key={y} x={0} y={y} width={800} height={2} fill={D0} opacity={0.5} />
+      ))}
+      <g transform="translate(0,-34)">
+      <ellipse cx={420} cy={560} rx={300} ry={26} fill={D0} opacity={0.55} />
+
+      {/* lid, thrown open */}
+      <path d="M232,318 L592,318 L622,150 L262,150 Z" fill={D0} />
+      <path d="M262,150 L622,150" stroke={D3} strokeWidth={4} />
+      <path d="M300,152 L280,316 M560,152 L548,316" stroke={D2} strokeWidth={8} />
+      {/* folded clothes peeking above the rim */}
+      <path d="M262,330 Q330,296 410,318 Q470,300 540,326 L540,346 L262,346 Z" fill={D3} />
+      <path d="M300,320 Q350,306 400,322" stroke={D1} strokeWidth={3} fill="none" />
+      {/* chest body */}
+      <path d="M222,336 L602,336 L602,552 L222,552 Z" fill={D0} />
+      <path d="M602,336 L652,320 L652,532 L602,552 Z" fill={D1} />
+      <path d="M222,336 L602,336 L652,320 L272,320 Z" fill={D1} />
+      <path d="M290,336 L290,552 M534,336 L534,552" stroke={D2} strokeWidth={9} />
+      <rect x={394} y={352} width={36} height={46} rx={4} fill={D2} />
+      <path d="M612,410 Q630,440 642,404" stroke={D2} strokeWidth={6} fill="none" />
+      {/* shirt draped over the front edge */}
+      <path d="M330,330 Q380,322 440,334 L452,350 Q446,420 470,470 L440,478 Q420,430 410,380 Q392,440 372,500 L340,494 Q356,420 346,352 Z" fill={D4} />
+      <path d="M346,352 Q380,362 440,350" stroke={D2} strokeWidth={3} fill="none" />
+      {/* boots */}
+      <path d="M672,420 L722,420 L726,530 L790,546 Q806,552 800,572 L668,572 Z" fill={D0} />
+      <path d="M672,420 L722,420" stroke={D3} strokeWidth={4} />
+      <path d="M112,446 L160,440 L170,540 L230,552 Q246,558 240,578 L112,578 Z" fill={D0} transform="rotate(-6 170 510)" />
+      </g>
+    </svg>
+  );
+};
diff --color -ruN -x longform snap/base1/src/kit/scenes/index.ts src/kit/scenes/index.ts
--- snap/base1/src/kit/scenes/index.ts	1970-01-01 08:00:00
+++ src/kit/scenes/index.ts	2026-12-08 01:03:26
@@ -0,0 +1,9 @@
+export { D0, D1, D2, D3, D4, D5, D6, HalftoneBands, sceneSvg, useIds } from "./tones";
+export type { SceneProps } from "./tones";
+export { ShipScene, CabinScene, RailScene } from "./styletest";
+export { ShipSilhouette, TwoShipsFog } from "./ship";
+export { AtlanticRoute } from "./map";
+export { StockedHold, SeaChest } from "./hold";
+export { Hull, Waterspout, EmptySeaDusk, EMPTY_SEA_HORIZON } from "./sea";
+export { EmptyDeck, PumpParts, EMPTY_DECK_GAP } from "./deck";
+export { BarrelVapour, BarrelGlyph, LifeboatGlyph } from "./cargo";
diff --color -ruN -x longform snap/base1/src/kit/scenes/map.tsx src/kit/scenes/map.tsx
--- snap/base1/src/kit/scenes/map.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/map.tsx	2026-12-08 01:07:31
@@ -0,0 +1,106 @@
+import React from "react";
+import { INK, PHOTO } from "../inks";
+import { TYPE } from "../fonts";
+import { clamp01 } from "../anim";
+import { D0, D1, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+// Equirectangular window: lon -84..16, lat 54..24, onto 800 x 620.
+const P = (lon: number, lat: number) => `${((lon + 84) * 8).toFixed(1)},${((54 - lat) * (620 / 30)).toFixed(1)}`;
+const poly = (pts: [number, number][]) => "M" + pts.map(([lo, la]) => P(lo, la)).join(" L") + " Z";
+
+const AMERICA: [number, number][] = [
+  [-84, 54], [-60, 54], [-57, 52], [-57, 51.5], [-64, 50], [-65, 49], [-64.5, 48], [-66, 46], [-64.5, 45.8], [-61, 45.5],
+  [-60, 46.2], [-59.8, 45.9], [-63.5, 44.6], [-65.7, 43.5], [-66.2, 44.5], [-67, 44.8], [-69, 43.9], [-70.6, 42.6],
+  [-70, 41.7], [-71, 41.4], [-73.7, 40.6], [-74, 40.5], [-74, 39.6], [-75, 38.9], [-75.3, 38.5], [-75.5, 35.3],
+  [-76.5, 34.6], [-78, 33.8], [-79.2, 33], [-80.5, 32], [-81.4, 30.3], [-81, 29], [-80, 26.5], [-80.4, 25.2], [-81, 25],
+  [-81.8, 26.5], [-82.7, 28], [-83, 29.2], [-84, 30], [-84, 24], [-84, 54],
+];
+const NEWFOUNDLAND: [number, number][] = [[-59.3, 47.6], [-56, 47.6], [-53, 46.6], [-52.7, 47.6], [-53.5, 49.3], [-55.5, 51.6], [-57.2, 50.6]];
+const EUROPE: [number, number][] = [
+  [8, 54], [8, 53.6], [5, 53.4], [4, 52], [3, 51.3], [1.6, 50.9], [0.2, 49.7], [-1.3, 49.6], [-1.8, 48.7], [-4.7, 48.4],
+  [-4.2, 47.8], [-2, 47.2], [-1.2, 46.2], [-1.4, 44.5], [-1.8, 43.4], [-4, 43.5], [-8, 43.7], [-9.3, 43], [-8.9, 41.8],
+  [-8.7, 40.5], [-9.5, 38.7], [-8.8, 38.4], [-8.8, 37], [-7.4, 37.2], [-6.3, 36.6], [-5.6, 36], [-4.4, 36.7], [-2, 36.8],
+  [-0.5, 38.3], [0.2, 38.8], [-0.3, 39.5], [0.9, 41], [3.2, 41.9], [3.1, 43], [4.8, 43.4], [6, 43.1], [7.5, 43.8],
+  [8.8, 44.4], [10.2, 43.9], [11, 42.5], [12.5, 41.5], [14, 40.8], [15.6, 40], [16, 38.5], [16, 54],
+];
+const AFRICA: [number, number][] = [
+  [16, 24], [16, 31.5], [15, 32.3], [11.5, 33.2], [10.2, 34.3], [11, 35.5], [10.3, 36.9], [9.8, 37.3], [8, 36.9], [3, 36.8],
+  [-1, 35.7], [-2.2, 35.1], [-5.3, 35.9], [-6, 35.8], [-6.9, 34], [-8.5, 33.3], [-9.6, 30.4], [-9.8, 29.5], [-11.5, 28.2],
+  [-13, 27.6], [-14.5, 26.2], [-16, 24],
+];
+const BRITAIN: [number, number][] = [[-5.7, 50], [1.4, 51.2], [1.7, 52.7], [0.3, 53.5], [-0.3, 54], [-3.2, 54], [-3, 53.3], [-4.6, 53.3], [-4.2, 52.2], [-5.2, 51.7], [-3.2, 51.4], [-4.5, 51.2]];
+const IRELAND: [number, number][] = [[-6, 54], [-6.1, 53], [-6.4, 52.2], [-8.5, 51.6], [-10.3, 51.8], [-9.5, 53], [-10, 54]];
+const ISLANDS: [number, number, number][] = [
+  [-31.1, 39.5, 5], [-28.6, 38.5, 7], [-28.2, 38.7, 6], [-27.2, 38.7, 7], [-25.5, 37.8, 9], [-25.1, 37, 5], // Azores
+  [9, 42.1, 9], [9.1, 40, 10], [14, 37.5, 11], [2.9, 39.6, 7], [-17, 32.7, 5], // Corsica, Sardinia, Sicily, Mallorca, Madeira
+];
+
+const ROUTE = `M${P(-74, 40.5)} C${P(-58, 42.5)} ${P(-38, 38.5)} ${P(-25, 37.3)} S${P(-10, 35.6)} ${P(-5.6, 35.95)} Q${P(1, 36.2)} ${P(4.6, 38.8)} T${P(7.6, 42)} L${P(8.9, 44.3)}`;
+
+/** A typed paper tag (map label). Font >= 32 units so it stays >= 32 px in a typical print. */
+const Tag: React.FC<{ x: number; y: number; text: string; size?: number }> = ({ x, y, text, size = 44 }) => {
+  const wpx = text.length * size * 0.62 + 24;
+  return (
+    <g>
+      <rect x={x} y={y} width={wpx} height={size * 1.35} fill={PHOTO} />
+      <text x={x + 12} y={y + size * 1.02} fontFamily={TYPE} fontSize={size} fill={INK} letterSpacing={1}>
+        {text}
+      </text>
+    </g>
+  );
+};
+
+/**
+ * Beat 2 route card: duotone North Atlantic, New York to Genoa, dotted route.
+ * progress 0..1 draws the route from New York. Prefers a landscape box (~800:620).
+ */
+export const AtlanticRoute: React.FC<SceneProps & { progress?: number; labels?: boolean }> = ({ w, h, progress = 1, labels = true }) => {
+  const id = useIds("map");
+  const p = clamp01(progress);
+  const [nyx, nyy] = P(-74, 40.7).split(",").map(Number);
+  const [gex, gey] = P(8.9, 44.4).split(",").map(Number);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="1" y2="1">
+          <stop offset="0" stopColor={D5} />
+          <stop offset="1" stopColor={D4} />
+        </linearGradient>
+        <mask id={id("m")} maskUnits="userSpaceOnUse" x={0} y={0} width={800} height={620}>
+          <path d={ROUTE} pathLength={1} fill="none" stroke="#fff" strokeWidth={20} strokeDasharray={`${p} 2`} />
+        </mask>
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.2} minR={0.5} color={D3} opacity={0.5} />
+      {/* graticule every 10 degrees */}
+      <g stroke={D3} strokeWidth={1.2} opacity={0.55}>
+        {[-80, -70, -60, -50, -40, -30, -20, -10, 0, 10].map((lo) => (
+          <line key={lo} x1={(lo + 84) * 8} y1={0} x2={(lo + 84) * 8} y2={620} />
+        ))}
+        {[50, 40, 30].map((la) => (
+          <line key={la} x1={0} y1={(54 - la) * (620 / 30)} x2={800} y2={(54 - la) * (620 / 30)} />
+        ))}
+      </g>
+      {/* land */}
+      <g fill={D0} stroke={D1} strokeWidth={2} strokeLinejoin="round">
+        {[AMERICA, NEWFOUNDLAND, EUROPE, AFRICA, BRITAIN, IRELAND].map((pts, i) => (
+          <path key={i} d={poly(pts)} />
+        ))}
+        {ISLANDS.map(([lo, la, r], i) => {
+          const [x, y] = P(lo, la).split(",").map(Number);
+          return <ellipse key={`i${i}`} cx={x} cy={y} rx={r} ry={r * 0.6} />;
+        })}
+      </g>
+      {/* route */}
+      <path d={ROUTE} fill="none" stroke={D0} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 14" mask={`url(#${id("m")})`} />
+      <circle cx={nyx} cy={nyy} r={10} fill={D6} stroke={D0} strokeWidth={4} />
+      {p >= 1 ? <circle cx={gex} cy={gey} r={10} fill={D6} stroke={D0} strokeWidth={4} /> : null}
+      {labels ? (
+        <>
+          <Tag x={30} y={nyy + 24} text="NEW YORK" />
+          <Tag x={560} y={gey - 96} text="GENOA" />
+        </>
+      ) : null}
+    </svg>
+  );
+};
diff --color -ruN -x longform snap/base1/src/kit/scenes/sea.tsx src/kit/scenes/sea.tsx
--- snap/base1/src/kit/scenes/sea.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/sea.tsx	2026-12-08 01:07:47
@@ -0,0 +1,193 @@
+import React from "react";
+import { rng } from "../inks";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+/** Seaworthy: the hull side-on, sound and riding level; the keel shows through clear water. */
+export const Hull: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("hull");
+  const r = rng(31);
+  const wl = 372;
+  const ripples = Array.from({ length: 46 }).map(() => ({ x: r() * 820 - 20, y: wl + 6 + r() * 230, w: 20 + r() * 60 }));
+  const top = (x: number) => 236 - 40 * Math.pow(Math.max(0, (x - 60) / 700), 2.2); // sheer rising to the bow
+  const sheer = Array.from({ length: 15 })
+    .map((_, i) => {
+      const x = 40 + i * 52;
+      return `${i ? "L" : "M"}${x},${top(x).toFixed(1)}`;
+    })
+    .join(" ");
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <Blur id={id("b")} sd={12} />
+        <Blur id={id("b2")} sd={3} />
+      </defs>
+      <rect width={800} height={wl} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={260} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.45} />
+      <ellipse cx={400 + drift * 50} cy={wl - 10} rx={460} ry={34} fill={D6} filter={`url(#${id("b")})`} />
+      {/* masts and bowsprit, cropped by the frame */}
+      <rect x={300} y={0} width={12} height={240} fill={D0} />
+      <rect x={540} y={0} width={12} height={240} fill={D0} />
+      <path d="M300,40 L120,236 M552,30 L790,200" stroke={D0} strokeWidth={2.5} />
+      <path d="M770,200 L830,150" stroke={D0} strokeWidth={10} strokeLinecap="round" />
+      <rect y={wl} width={800} height={620 - wl} fill={`url(#${id("sea")})`} />
+      {/* submerged hull, paler through the water */}
+      <path d={`M724,${wl} Q716,446 650,468 L150,474 Q96,450 84,${wl} Z`} fill={D2} opacity={0.75} filter={`url(#${id("b2")})`} />
+      <path d={`M170,474 L640,468`} stroke={D1} strokeWidth={10} opacity={0.8} filter={`url(#${id("b2")})`} />
+      <HalftoneBands id={id("seaht")} x={0} y={wl} w={800} h={620 - wl} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
+      {ripples.map((v, i) => (
+        <rect key={i} x={v.x} y={v.y} width={v.w} height={2} fill={D5} opacity={0.3} />
+      ))}
+      {/* the hull above water */}
+      <path d={`${sheer} L784,${top(784) - 6} Q770,300 724,${wl} L84,${wl} L40,${top(40)} Z`} fill={D0} />
+      {[0.25, 0.5, 0.75].map((k) => (
+        <path
+          key={k}
+          d={Array.from({ length: 15 })
+            .map((_, i) => {
+              const x = 60 + i * 46;
+              const y = top(x) + (wl - top(x)) * k;
+              return `${i ? "L" : "M"}${x},${y.toFixed(1)}`;
+            })
+            .join(" ")}
+          stroke={D2}
+          strokeWidth={2}
+          fill="none"
+          opacity={0.7}
+        />
+      ))}
+      <path d={sheer} stroke={D3} strokeWidth={3} fill="none" opacity={0.8} />
+      {/* waterline glint */}
+      <rect x={84} y={wl - 2} width={640} height={4} fill={D5} opacity={0.6} />
+    </svg>
+  );
+};
+
+/** Theory 3: a waterspout, the funnel dropping from the cloud base to a ring of spray. */
+export const Waterspout: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("spout");
+  const r = rng(41);
+  const hz = 420;
+  const sway = drift * 24;
+  const waves = Array.from({ length: 60 }).map(() => {
+    const y = hz + 6 + Math.pow(r(), 1.4) * 190;
+    return { x: r() * 820 - 20, y, w: 14 + ((y - hz) / 200) * 70, o: 0.15 + ((y - hz) / 200) * 0.3 };
+  });
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="0.6" stopColor={D5} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <linearGradient id={id("funnel")} x1="0" y1="0" x2="1" y2="0">
+          <stop offset="0" stopColor={D0} />
+          <stop offset="0.6" stopColor={D1} />
+          <stop offset="1" stopColor={D2} />
+        </linearGradient>
+        <Blur id={id("b")} sd={10} />
+        <Blur id={id("b4")} sd={4} />
+      </defs>
+      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={hz} bands={7} maxR={2.8} minR={0.4} color={D0} opacity={0.4} />
+      {/* storm cloud base */}
+      <path
+        d="M0,0 L800,0 L800,120 Q760,150 700,134 Q660,170 600,148 Q560,180 500,160 Q470,190 420,170 Q370,196 330,160 Q280,180 240,150 Q180,172 140,140 Q80,160 0,130 Z"
+        fill={D0}
+      />
+      <path d="M0,130 Q80,160 140,140 Q180,172 240,150" stroke={D2} strokeWidth={3} fill="none" opacity={0.6} />
+      {/* the funnel */}
+      <path
+        d={`M380,150 Q470,150 470,172 Q440,260 ${416 + sway},340 Q${400 + sway},392 ${398 + sway},${hz - 6} L${380 + sway},${hz - 6} Q${384 + sway},380 ${394 + sway * 0.6},330 Q404,250 380,150 Z`}
+        fill={`url(#${id("funnel")})`}
+      />
+      <path d={`M432,180 Q420,260 ${404 + sway},340`} stroke={D3} strokeWidth={3} fill="none" opacity={0.6} />
+      {/* sea */}
+      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("seaht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.5} dir="up" />
+      {waves.map((v, i) => (
+        <rect key={i} x={v.x} y={v.y} width={v.w} height={2.2} rx={1} fill={D5} opacity={v.o} />
+      ))}
+      {/* spray ring at the base */}
+      <ellipse cx={390 + sway} cy={hz - 4} rx={90} ry={26} fill={D5} opacity={0.85} filter={`url(#${id("b4")})`} />
+      <ellipse cx={390 + sway} cy={hz - 18} rx={60} ry={30} fill={D6} opacity={0.5} filter={`url(#${id("b")})`} />
+      <ellipse cx={390 + sway} cy={hz + 4} rx={120} ry={10} fill={D0} opacity={0.4} filter={`url(#${id("b4")})`} />
+    </svg>
+  );
+};
+
+/** Horizon line of the EmptySeaDusk scene, as a fraction of its height (place the red "?" here). */
+export const EMPTY_SEA_HORIZON = 372 / 620;
+
+/** The lifeboat was never found: an empty sea at dusk, the sun half under the horizon. */
+export const EmptySeaDusk: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("dusk");
+  const r = rng(53);
+  const hz = 372;
+  const glitter = Array.from({ length: 26 }).map((_, i) => ({
+    x: 400 + (r() - 0.5) * (16 + i * 9),
+    y: hz + 8 + i * 9 + r() * 3,
+    w: 34 + r() * 30 - i * 0.8,
+  }));
+  const swell = Array.from({ length: 36 }).map(() => ({ x: r() * 820 - 20, y: hz + 14 + r() * 230, w: 30 + r() * 80 }));
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D0} />
+          <stop offset="0.6" stopColor={D1} />
+          <stop offset="1" stopColor={D3} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D5} stopOpacity={0.95} />
+          <stop offset="0.35" stopColor={D4} stopOpacity={0.55} />
+          <stop offset="1" stopColor={D4} stopOpacity={0} />
+        </radialGradient>
+        <clipPath id={id("above")}>
+          <rect width={800} height={hz} />
+        </clipPath>
+        <Blur id={id("b")} sd={6} />
+      </defs>
+      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={hz} bands={7} maxR={3} minR={0.4} color={D0} opacity={0.35} />
+      <ellipse cx={400} cy={hz} rx={420} ry={190} fill={`url(#${id("glow")})`} />
+      {/* long low cloud streaks */}
+      {[
+        [80, 150, 380, 12],
+        [380, 210, 460, 9],
+        [-40, 262, 300, 7],
+        [520, 300, 320, 6],
+      ].map(([x, y, l, t], i) => (
+        <rect key={i} x={x + drift * (20 + i * 8)} y={y} width={l} height={t + 4} rx={t / 2} fill={D0} opacity={0.85} filter={`url(#${id("b")})`} />
+      ))}
+      <g clipPath={`url(#${id("above")})`}>
+        <circle cx={400} cy={hz + 10} r={70} fill={D6} />
+      </g>
+      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("seaht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.4} dir="up" />
+      {swell.map((v, i) => (
+        <rect key={i} x={v.x} y={v.y} width={v.w} height={2} fill={D4} opacity={0.25} />
+      ))}
+      {glitter.map((g, i) => (
+        <rect key={`g${i}`} x={g.x - g.w / 2} y={g.y} width={g.w} height={2.6} rx={1} fill={D6} opacity={0.75 - i * 0.025} />
+      ))}
+      <rect y={hz - 1} width={800} height={2} fill={D5} opacity={0.6} />
+    </svg>
+  );
+};
diff --color -ruN -x longform snap/base1/src/kit/scenes/ship.tsx src/kit/scenes/ship.tsx
--- snap/base1/src/kit/scenes/ship.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/ship.tsx	2026-12-08 01:09:56
@@ -0,0 +1,128 @@
+import React from "react";
+import { rng } from "../inks";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+/**
+ * Flat brigantine silhouette, waterline at y=0, bow to the right (x ~ +330 bowsprit tip,
+ * stern x ~ -220, masthead y ~ -404). ragged = blown-out / torn sails (the derelict).
+ */
+export const ShipSilhouette: React.FC<{ ragged?: boolean; fill?: string; sail?: string; rigging?: boolean }> = ({
+  ragged = false,
+  fill = D0,
+  sail,
+  rigging = true,
+}) => {
+  const sf = sail ?? fill;
+  return (
+    <g>
+      {rigging ? (
+        <g stroke={fill} strokeWidth={2.2} fill="none">
+          <path d="M110,-402 L330,-96" />
+          <path d="M110,-402 L-60,-382" />
+          <path d="M-60,-382 L-228,-48" />
+          <path d="M110,-402 L60,-46 M110,-402 L160,-48" />
+          <path d="M-60,-382 L-110,-44 M-60,-382 L-12,-46" />
+        </g>
+      ) : null}
+      {/* gaff mainsail + gaff topsail */}
+      <path d="M-63,-330 L-202,-292 Q-226,-180 -236,-62 L-63,-70 Q-78,-200 -63,-330 Z" fill={sf} />
+      <path d="M-63,-372 L-63,-334 L-176,-300 Z" fill={sf} />
+      <path d="M-60,-332 L-206,-290" stroke={fill} strokeWidth={5} />
+      <path d="M-60,-70 L-240,-60" stroke={fill} strokeWidth={5} />
+      {/* jibs */}
+      <path d="M108,-372 L322,-98 Q240,-82 178,-60 Q150,-210 108,-372 Z" fill={sf} />
+      {ragged ? null : <path d="M108,-300 L250,-76 L152,-56 Q138,-180 108,-300 Z" fill={sf} />}
+      {/* masts + bowsprit */}
+      <rect x={106} y={-404} width={8} height={360} fill={fill} />
+      <rect x={-64} y={-384} width={8} height={340} fill={fill} />
+      <path d="M200,-46 L332,-97" stroke={fill} strokeWidth={8} strokeLinecap="round" />
+      {/* foremast square sails */}
+      <path d="M54,-306 L166,-312" stroke={fill} strokeWidth={9} strokeLinecap="round" />
+      <path d="M40,-252 L180,-258" stroke={fill} strokeWidth={5} strokeLinecap="round" />
+      <path d="M24,-196 L196,-203" stroke={fill} strokeWidth={6} strokeLinecap="round" />
+      <path d="M4,-118 L214,-124" stroke={fill} strokeWidth={6} strokeLinecap="round" />
+      {ragged ? (
+        <g fill={sf}>
+          <path d="M46,-252 L70,-252 L62,-212 L56,-226 L50,-196 Z" />
+          <path d="M150,-256 L176,-257 L170,-226 L163,-236 L158,-205 L154,-232 Z" />
+          <path d="M28,-196 L192,-202 Q206,-160 196,-128 L24,-122 Q14,-160 28,-196 Z" />
+          <path d="M14,-118 L44,-119 L36,-90 L28,-100 L22,-74 Z" />
+          <path d="M186,-123 L210,-124 L204,-84 L196,-96 L192,-70 Z" />
+          <path d="M-56,-296 L40,-180 L22,-170 L44,-150 L4,-150 Q-30,-210 -56,-296 Z" />
+        </g>
+      ) : (
+        <g fill={sf}>
+          <path d="M54,-306 L166,-312 Q176,-286 170,-262 L50,-256 Q44,-282 54,-306 Z" />
+          <path d="M40,-252 L180,-258 Q192,-230 186,-206 L36,-200 Q28,-226 40,-252 Z" />
+          <path d="M28,-196 L192,-202 Q206,-160 196,-128 L24,-122 Q14,-160 28,-196 Z" />
+          <path d="M10,-118 L210,-124 Q224,-92 214,-62 L14,-58 Q2,-90 10,-118 Z" />
+        </g>
+      )}
+      {/* hull */}
+      <path d="M-218,-40 L192,-50 Q208,-49 214,-44 L178,8 Q0,18 -192,8 Q-214,-12 -218,-40 Z" fill={fill} />
+      <rect x={-150} y={-62} width={56} height={22} fill={fill} />
+    </g>
+  );
+};
+
+/**
+ * Exhibit A: the Dei Gratia (big foreground silhouette, full sail, bow to the right)
+ * comes up on the Mary Celeste, small and pale on the horizon at left, sails ragged.
+ */
+export const TwoShipsFog: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("two");
+  const r = rng(23);
+  const dx = drift * 60;
+  const waves = Array.from({ length: 80 }).map(() => {
+    const y = 412 + Math.pow(r(), 1.5) * 210;
+    const k = (y - 405) / 215;
+    return { x: r() * 840 - 20, y, w: 12 + k * 80 + r() * 30, o: 0.12 + k * 0.3 };
+  });
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="0.55" stopColor={D4} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="0.4" stopColor={D2} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <Blur id={id("b14")} sd={14} />
+        <Blur id={id("b3")} sd={2.2} />
+      </defs>
+      <rect width={800} height={410} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={260} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.5} />
+      <ellipse cx={260} cy={300} rx={420} ry={140} fill={D6} opacity={0.45} filter={`url(#${id("b14")})`} />
+
+      {/* distant derelict on the horizon */}
+      <g transform="translate(170,404) scale(0.34)" filter={`url(#${id("b3")})`} opacity={0.9}>
+        <ShipSilhouette ragged fill={D3} rigging={false} />
+      </g>
+      <ellipse cx={170 + dx} cy={400} rx={200} ry={20} fill={D6} opacity={0.75} filter={`url(#${id("b14")})`} />
+
+      {/* sea */}
+      <rect y={404} width={800} height={216} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("seaht")} x={0} y={404} w={800} h={216} bands={5} maxR={2.6} minR={0.7} color={D0} opacity={0.5} dir="up" />
+      {waves.map((v, i) => (
+        <rect key={i} x={v.x} y={v.y} width={v.w} height={2.2} rx={1} fill={D5} opacity={v.o} />
+      ))}
+
+      {/* Dei Gratia, foreground */}
+      <g transform="translate(470,562) scale(0.92)">
+        <path d="M-220,6 L200,6 L170,46 L-190,46 Z" fill={D0} opacity={0.35} filter={`url(#${id("b3")})`} />
+        <ShipSilhouette fill={D0} />
+      </g>
+      {/* bow wave */}
+      <path d="M760,520 Q790,528 800,540" stroke={D5} strokeWidth={4} fill="none" opacity={0.6} />
+
+      {/* drifting fog */}
+      <ellipse cx={420 + dx} cy={560} rx={330} ry={24} fill={D5} opacity={0.55} filter={`url(#${id("b14")})`} />
+      <ellipse cx={120 - dx} cy={470} rx={240} ry={22} fill={D5} opacity={0.45} filter={`url(#${id("b14")})`} />
+      <ellipse cx={600 + dx * 1.4} cy={260} rx={260} ry={18} fill={D5} opacity={0.3} filter={`url(#${id("b14")})`} />
+    </svg>
+  );
+};
diff --color -ruN -x longform snap/base1/src/kit/scenes/styletest.tsx src/kit/scenes/styletest.tsx
--- snap/base1/src/kit/scenes/styletest.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/styletest.tsx	2026-12-08 00:58:59
@@ -0,0 +1,316 @@
+import React from "react";
+import { rng } from "../inks";
+import { D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+// The three style-test scenes, unchanged in look (ids are now per-instance).
+// RailScene is superseded by EmptyDeck for Ep01 but kept for the style stills.
+
+// =============================================================================
+// 1. The ghost ship under sail in fog
+// =============================================================================
+export const ShipScene: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const dx = drift * 70;
+  const id = useIds("ship");
+  const r = rng(11);
+  const waves = Array.from({ length: 70 }).map(() => {
+    const y = 470 + Math.pow(r(), 1.6) * 170;
+    const k = (y - 460) / 180;
+    return { x: r() * 820 - 20, y, w: 14 + k * 70 + r() * 30, o: 0.15 + k * 0.35 };
+  });
+  const glints = Array.from({ length: 16 }).map((_, i) => ({
+    x: 612 + (r() - 0.5) * (30 + i * 9),
+    y: 474 + i * 10 + r() * 4,
+    w: 20 + r() * 30 - i,
+  }));
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D1} />
+          <stop offset="0.4" stopColor={D3} />
+          <stop offset="0.8" stopColor={D5} />
+        </linearGradient>
+        <radialGradient id={id("moonglow")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D6} stopOpacity={0.95} />
+          <stop offset="0.35" stopColor={D6} stopOpacity={0.45} />
+          <stop offset="1" stopColor={D6} stopOpacity={0} />
+        </radialGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="0.35" stopColor={D2} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <linearGradient id={id("sail")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="0.5" stopColor={D1} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <filter id={id("fogblur")} x="-20%" y="-50%" width="140%" height="200%">
+          <feGaussianBlur stdDeviation={14} />
+        </filter>
+        <filter id={id("fogblur2")} x="-20%" y="-50%" width="140%" height="200%">
+          <feGaussianBlur stdDeviation={6} />
+        </filter>
+      </defs>
+
+      {/* sky + moon behind fog */}
+      <rect width={800} height={470} fill={`url(#${id("sky")})`} />
+      <ellipse cx={370} cy={330} rx={420} ry={230} fill={`url(#${id("moonglow")})`} opacity={0.85} />
+      <circle cx={610} cy={150} r={170} fill={`url(#${id("moonglow")})`} />
+      <circle cx={610} cy={150} r={40} fill={D6} opacity={0.85} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={300} bands={7} maxR={3.0} minR={0.5} color={D0} opacity={0.6} />
+
+      {/* far fog bank on horizon */}
+      <ellipse cx={400} cy={455} rx={520} ry={42} fill={D5} filter={`url(#${id("fogblur")})`} opacity={0.95} />
+
+      {/* sea */}
+      <rect y={462} width={800} height={160} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("seaht")} x={0} y={462} w={800} h={160} bands={5} maxR={2.6} minR={0.7} color={D0} opacity={0.55} dir="up" />
+      {waves.map((w, i) => (
+        <rect key={i} x={w.x} y={w.y} width={w.w} height={2.2} rx={1} fill={D5} opacity={w.o} />
+      ))}
+      {glints.map((g, i) => (
+        <rect key={`g${i}`} x={g.x - g.w / 2} y={g.y} width={g.w} height={2.4} rx={1} fill={D6} opacity={0.55 - i * 0.025} />
+      ))}
+
+      {/* the ship */}
+      <g transform="translate(345,474) scale(1.06)">
+        {/* reflection */}
+        <path d="M-200,6 L180,6 L150,40 L-170,40 Z" fill={D0} opacity={0.35} filter={`url(#${id("fogblur2")})`} />
+
+        {/* rigging behind */}
+        <g stroke={D0} strokeWidth={1.8} fill="none" opacity={0.9}>
+          <path d="M110,-402 L330,-96" />
+          <path d="M110,-402 L-60,-382" />
+          <path d="M-60,-382 L-228,-48" />
+          <path d="M110,-402 L60,-46 M110,-402 L160,-48" />
+          <path d="M-60,-382 L-110,-44 M-60,-382 L-12,-46" />
+          <path d="M-60,-300 L110,-46" />
+        </g>
+
+        {/* main gaff sail */}
+        <path d="M-63,-330 L-202,-292 Q-226,-180 -236,-62 L-63,-70 Q-78,-200 -63,-330 Z" fill={`url(#${id("sail")})`} />
+        <path d="M-63,-372 L-63,-334 L-176,-300 Z" fill={D2} opacity={0.85} />
+        <path d="M-60,-332 L-206,-290" stroke={D0} strokeWidth={5} />
+        <path d="M-60,-70 L-240,-60" stroke={D0} strokeWidth={5} />
+
+        {/* jibs / staysails */}
+        <path d="M108,-372 L322,-98 Q240,-82 178,-60 Q150,-210 108,-372 Z" fill={`url(#${id("sail")})`} opacity={0.92} />
+        <path d="M108,-300 L250,-76 L152,-56 Q138,-180 108,-300 Z" fill={D1} opacity={0.9} />
+        {/* torn staysail flapping */}
+        <path d="M-56,-296 L40,-180 L22,-170 L44,-150 L4,-150 Q-30,-210 -56,-296 Z" fill={D2} opacity={0.75} />
+
+        {/* masts */}
+        <rect x={106} y={-404} width={8} height={360} fill={D0} />
+        <rect x={-64} y={-384} width={8} height={340} fill={D0} />
+        <path d="M200,-46 L332,-97" stroke={D0} strokeWidth={8} strokeLinecap="round" />
+
+        {/* fore yards & sails (3/4 view) */}
+        {/* topgallant: furled */}
+        <path d="M54,-306 L166,-312" stroke={D0} strokeWidth={9} strokeLinecap="round" />
+        {/* upper topsail: blown away - shreds */}
+        <path d="M40,-252 L180,-258" stroke={D0} strokeWidth={5} strokeLinecap="round" />
+        <path d="M46,-252 L70,-252 L62,-212 L56,-226 L50,-196 Z" fill={D2} />
+        <path d="M150,-256 L176,-257 L170,-226 L163,-236 L158,-205 L154,-232 Z" fill={D2} />
+        {/* lower topsail: set */}
+        <path d="M28,-196 L192,-202 Q206,-160 196,-128 L24,-122 Q14,-160 28,-196 Z" fill={`url(#${id("sail")})`} />
+        <path d="M24,-196 L196,-203" stroke={D0} strokeWidth={6} strokeLinecap="round" />
+        <path d="M22,-160 Q110,-150 200,-164" stroke={D0} strokeWidth={1.4} fill="none" opacity={0.6} />
+        {/* foresail: blown away - tatters on the yard */}
+        <path d="M4,-118 L214,-124" stroke={D0} strokeWidth={6} strokeLinecap="round" />
+        <path d="M14,-118 L44,-119 L36,-90 L28,-100 L22,-74 Z" fill={D2} />
+        <path d="M120,-121 L140,-122 L134,-98 L127,-104 Z" fill={D2} opacity={0.9} />
+        <path d="M186,-123 L210,-124 L204,-84 L196,-96 L192,-70 Z" fill={D2} />
+
+        {/* hull */}
+        <path d="M-218,-40 L192,-50 Q208,-49 214,-44 L178,8 Q0,18 -192,8 Q-214,-12 -218,-40 Z" fill={D0} />
+        <path d="M-214,-42 L194,-52" stroke={D3} strokeWidth={2} opacity={0.7} />
+        <path d="M-200,-22 L200,-30" stroke={D2} strokeWidth={1.5} opacity={0.6} />
+        {/* deck house / empty helm */}
+        <rect x={-150} y={-62} width={56} height={22} fill={D0} />
+        <circle cx={-188} cy={-62} r={11} fill="none" stroke={D0} strokeWidth={3} />
+      </g>
+
+      {/* foreground fog drifting across the hull */}
+      <ellipse cx={250 + dx} cy={480} rx={300} ry={26} fill={D5} opacity={0.75} filter={`url(#${id("fogblur")})`} />
+      <ellipse cx={600 - dx * 0.7} cy={492} rx={260} ry={22} fill={D5} opacity={0.6} filter={`url(#${id("fogblur")})`} />
+      <ellipse cx={330 + dx * 1.3} cy={300} rx={260} ry={18} fill={D5} opacity={0.35} filter={`url(#${id("fogblur")})`} />
+      <ellipse cx={120 + dx * 0.5} cy={560} rx={240} ry={30} fill={D4} opacity={0.35} filter={`url(#${id("fogblur")})`} />
+    </svg>
+  );
+};
+
+// =============================================================================
+// 2. The captain's cabin: table set, nobody there
+// =============================================================================
+export const CabinScene: React.FC<SceneProps> = ({ w, h }) => {
+  const id = useIds("cabin");
+  const planks = Array.from({ length: 14 }).map((_, i) => i * 60);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("wall")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D0} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <radialGradient id={id("portglow")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D6} stopOpacity={0.7} />
+          <stop offset="1" stopColor={D6} stopOpacity={0} />
+        </radialGradient>
+        <linearGradient id={id("shaft")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D6} stopOpacity={0.4} />
+          <stop offset="1" stopColor={D6} stopOpacity={0.05} />
+        </linearGradient>
+        <linearGradient id={id("floor")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <linearGradient id={id("tabletop")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="1" stopColor={D3} />
+        </linearGradient>
+        <filter id={id("cblur")}>
+          <feGaussianBlur stdDeviation={10} />
+        </filter>
+      </defs>
+
+      {/* back wall: planks */}
+      <rect width={800} height={400} fill={`url(#${id("wall")})`} />
+      {planks.map((x) => (
+        <rect key={x} x={x} y={0} width={2.5} height={400} fill={D2} opacity={0.5} />
+      ))}
+      <rect x={0} y={60} width={800} height={10} fill={D0} />
+      <rect x={0} y={384} width={800} height={16} fill={D0} />
+
+      {/* porthole with fog outside */}
+      <circle cx={560} cy={190} r={150} fill={`url(#${id("portglow")})`} />
+      <circle cx={560} cy={190} r={78} fill={D0} />
+      <circle cx={560} cy={190} r={66} fill={D5} />
+      <rect x={494} y={204} width={132} height={52} fill={D4} opacity={0.9} />
+      <circle cx={560} cy={190} r={66} fill="none" stroke={D3} strokeWidth={5} />
+      {[0, 60, 120, 180, 240, 300].map((a) => (
+        <circle
+          key={a}
+          cx={560 + 72 * Math.cos((a * Math.PI) / 180)}
+          cy={190 + 72 * Math.sin((a * Math.PI) / 180)}
+          r={4}
+          fill={D3}
+        />
+      ))}
+
+      {/* hanging lamp, unlit */}
+      <path d="M250,0 L250,96" stroke={D3} strokeWidth={3} />
+      <path d="M228,96 L272,96 L264,150 L236,150 Z" fill={D0} stroke={D3} strokeWidth={3} />
+      <rect x={240} y={104} width={20} height={38} fill={D2} />
+      <path d="M232,150 L268,150 L258,166 L242,166 Z" fill={D0} />
+
+      {/* floor */}
+      <rect y={400} width={800} height={220} fill={`url(#${id("floor")})`} />
+      {[430, 470, 520, 580].map((y) => (
+        <rect key={y} x={0} y={y} width={800} height={2} fill={D0} opacity={0.55} />
+      ))}
+      <HalftoneBands id={id("floorht")} x={0} y={400} w={800} h={220} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.6} dir="up" />
+
+      {/* light shaft from the porthole onto the table */}
+      <path d="M500,230 L620,150 L560,560 L250,560 Z" fill={`url(#${id("shaft")})`} />
+
+      {/* chair behind table (pushed back, askew) */}
+      <g transform="translate(560,300) rotate(8)">
+        <rect x={0} y={0} width={14} height={190} fill={D0} />
+        <rect x={110} y={0} width={14} height={190} fill={D0} />
+        <rect x={0} y={10} width={124} height={16} fill={D0} />
+        <rect x={0} y={52} width={124} height={12} fill={D0} />
+      </g>
+
+      {/* second chair, knocked askew at the table end */}
+      <g transform="translate(150,318) rotate(-12)">
+        <rect x={0} y={0} width={14} height={200} fill={D0} />
+        <rect x={96} y={0} width={14} height={200} fill={D0} />
+        <rect x={0} y={8} width={110} height={18} fill={D0} />
+        <rect x={0} y={50} width={110} height={12} fill={D0} />
+        <rect x={0} y={118} width={110} height={14} fill={D0} />
+      </g>
+      {/* table */}
+      <path d="M130,400 L670,400 L740,470 L60,470 Z" fill={`url(#${id("tabletop")})`} />
+      <rect x={60} y={470} width={680} height={22} fill={D1} />
+      <rect x={96} y={492} width={22} height={128} fill={D0} />
+      <rect x={682} y={492} width={22} height={128} fill={D0} />
+      <rect x={200} y={492} width={16} height={100} fill={D0} opacity={0.8} />
+      <rect x={584} y={492} width={16} height={100} fill={D0} opacity={0.8} />
+
+      {/* on the table: closed log book, tin cup, inkwell, rolled chart */}
+      <path d="M200,428 L330,420 L350,452 L210,462 Z" fill={D0} />
+      <path d="M206,432 L326,424" stroke={D3} strokeWidth={2} />
+      <rect x={430} y={402} width={44} height={50} rx={4} fill={D1} />
+      <ellipse cx={452} cy={404} rx={22} ry={6} fill={D3} />
+      <path d="M474,414 Q492,426 474,440" stroke={D1} strokeWidth={6} fill="none" />
+      <rect x={530} y={428} width={26} height={22} fill={D0} />
+      <path d="M548,428 L572,388" stroke={D0} strokeWidth={3} />
+      <rect x={590} y={440} width={110} height={18} rx={9} fill={D5} transform="rotate(-6 645 449)" />
+
+      {/* haze */}
+      <ellipse cx={560} cy={330} rx={260} ry={60} fill={D6} opacity={0.12} filter={`url(#${id("cblur")})`} />
+    </svg>
+  );
+};
+
+// =============================================================================
+// 3. The rail: a section removed where the lifeboat went over
+// =============================================================================
+export const RailScene: React.FC<SceneProps> = ({ w, h }) => {
+  const id = useIds("rail");
+  const r = rng(5);
+  const waves = Array.from({ length: 40 }).map(() => ({
+    x: r() * 600 - 20,
+    y: 300 + r() * 170,
+    w: 16 + r() * 50,
+  }));
+  return (
+    <svg viewBox="0 0 560 520" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("rsky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("rsea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <linearGradient id={id("rdeck")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <filter id={id("rblur")}>
+          <feGaussianBlur stdDeviation={12} />
+        </filter>
+      </defs>
+      <rect width={560} height={300} fill={`url(#${id("rsky")})`} />
+      <HalftoneBands id={id("rskyht")} x={0} y={0} w={560} h={220} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} />
+      <rect y={290} width={560} height={230} fill={`url(#${id("rsea")})`} />
+      {waves.map((w, i) => (
+        <rect key={i} x={w.x} y={w.y} width={w.w} height={2} fill={D5} opacity={0.3} />
+      ))}
+      <ellipse cx={280} cy={292} rx={360} ry={30} fill={D5} filter={`url(#${id("rblur")})`} />
+
+      {/* deck */}
+      <path d="M0,430 L560,400 L560,520 L0,520 Z" fill={`url(#${id("rdeck")})`} />
+      {/* rail: posts + top rail, with a gap in the middle */}
+      <g fill={D0}>
+        <path d="M0,326 L180,316 L180,336 L0,348 Z" />
+        <path d="M352,307 L560,296 L560,316 L352,328 Z" />
+        {[10, 70, 130, 172].map((x) => (
+          <rect key={x} x={x} y={330 - x * 0.055} width={16} height={110} />
+        ))}
+        {[358, 420, 480, 540].map((x) => (
+          <rect key={x} x={x} y={318 - (x - 352) * 0.055} width={16} height={100} />
+        ))}
+        {/* broken stubs */}
+        <path d="M180,320 L196,322 L190,328 L198,333 L180,334 Z" />
+        <path d="M352,311 L336,315 L344,318 L334,324 L352,326 Z" />
+      </g>
+      {/* dangling cut rope */}
+      <path d="M352,326 Q340,360 352,392 Q360,410 350,424" stroke={D0} strokeWidth={4} fill="none" />
+      <path d="M346,420 L342,432 M350,424 L352,436 M354,422 L360,432" stroke={D0} strokeWidth={2} />
+    </svg>
+  );
+};
diff --color -ruN -x longform snap/base1/src/kit/scenes/tones.tsx src/kit/scenes/tones.tsx
--- snap/base1/src/kit/scenes/tones.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/tones.tsx	2026-12-08 00:58:42
@@ -0,0 +1,75 @@
+import React from "react";
+import { SLATE, SLATE_MID, FOG } from "../inks";
+import { useSvgId } from "../anim";
+
+// Duotone photo tones (slate -> paper), used only inside evidence prints.
+export const D0 = SLATE; // darkest: silhouettes
+export const D1 = "#2a3542";
+export const D2 = SLATE_MID;
+export const D3 = "#66737f";
+export const D4 = FOG;
+export const D5 = "#c4c6c0"; // lit fog
+export const D6 = "#dcd8cc"; // brightest (moon / porthole)
+
+/**
+ * Every scene: <XScene w h /> fills its box (100% x 100% when w/h are omitted, which is
+ * what Print's image area wants). drift 0..1 (optional) slowly moves fog / water.
+ */
+export type SceneProps = { w?: number; h?: number; drift?: number };
+
+export const sceneSvg = (w?: number, h?: number): React.CSSProperties => ({
+  position: "absolute",
+  left: 0,
+  top: 0,
+  width: w ?? "100%",
+  height: h ?? "100%",
+});
+
+/** Unique-id factory for one scene instance: const id = useIds("ship"); id("sky"). */
+export const useIds = (prefix: string) => {
+  const base = useSvgId(prefix);
+  return (name: string) => `${base}${name}`;
+};
+
+/** Banded halftone: dot size steps across `bands` horizontal strips. */
+export const HalftoneBands: React.FC<{
+  id: string;
+  x: number;
+  y: number;
+  w: number;
+  h: number;
+  bands: number;
+  maxR: number;
+  minR?: number;
+  color: string;
+  opacity: number;
+  dir?: "down" | "up";
+  step?: number;
+}> = ({ id, x, y, w, h, bands, maxR, minR = 0.5, color, opacity, dir = "down", step = 9 }) => {
+  const bh = h / bands;
+  return (
+    <g opacity={opacity}>
+      <defs>
+        {Array.from({ length: bands }).map((_, i) => {
+          const t = i / (bands - 1);
+          const r = dir === "down" ? maxR - (maxR - minR) * t : minR + (maxR - minR) * t;
+          return (
+            <pattern key={i} id={`${id}${i}`} width={step} height={step} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
+              <circle cx={step / 2} cy={step / 2} r={r} fill={color} />
+            </pattern>
+          );
+        })}
+      </defs>
+      {Array.from({ length: bands }).map((_, i) => (
+        <rect key={i} x={x} y={y + i * bh} width={w} height={bh + 0.5} fill={`url(#${id}${i})`} />
+      ))}
+    </g>
+  );
+};
+
+/** Soft blur filter defs helper. */
+export const Blur: React.FC<{ id: string; sd: number }> = ({ id, sd }) => (
+  <filter id={id} x="-30%" y="-60%" width="160%" height="220%">
+    <feGaussianBlur stdDeviation={sd} />
+  </filter>
+);
diff --color -ruN -x longform snap/base1/src/kit/type.tsx src/kit/type.tsx
--- snap/base1/src/kit/type.tsx	1970-01-01 08:00:00
+++ src/kit/type.tsx	2026-12-08 00:55:45
@@ -0,0 +1,127 @@
+import React from "react";
+import { INK, MANILA } from "./inks";
+import { TITLE, TYPE } from "./fonts";
+import { clamp01, easeInCubic, easeOutCubic, seg } from "./anim";
+
+/**
+ * Typewriter text (Special Elite). progress 0..1 reveals characters in order across
+ * all lines; the unrevealed remainder keeps its space so layout never jumps.
+ * Give `text` (one line) or `lines`. With x/y it positions itself absolutely.
+ */
+export const Typed: React.FC<{
+  text?: string;
+  lines?: string[];
+  x?: number;
+  y?: number;
+  size?: number;
+  lh?: number;
+  color?: string;
+  progress?: number;
+  caret?: boolean;
+  rot?: number;
+  style?: React.CSSProperties;
+}> = ({ text, lines, x, y, size = 34, lh = 1.45, color = INK, progress = 1, caret = true, rot = 0, style }) => {
+  const ls = lines ?? (text !== undefined ? [text] : []);
+  const total = ls.reduce((n, l) => n + l.length, 0);
+  let left = Math.round(clamp01(progress) * total);
+  const typing = progress > 0 && progress < 1;
+  let caretPlaced = false;
+  const positioned: React.CSSProperties =
+    x !== undefined || y !== undefined ? { position: "absolute", left: x ?? 0, top: y ?? 0 } : {};
+  return (
+    <div
+      style={{
+        fontFamily: TYPE,
+        fontSize: size,
+        lineHeight: lh,
+        color,
+        whiteSpace: "pre",
+        transform: rot ? `rotate(${rot}deg)` : undefined,
+        transformOrigin: "left top",
+        ...positioned,
+        ...style,
+      }}
+    >
+      {ls.map((l, i) => {
+        const shown = Math.max(0, Math.min(l.length, left));
+        left -= shown;
+        const showCaret = typing && caret && !caretPlaced && (shown < l.length || i === ls.length - 1);
+        if (showCaret) caretPlaced = true;
+        return (
+          <div key={i} style={{ opacity: 0.86 + ((i * 37) % 10) / 70 }}>
+            {l.slice(0, shown)}
+            {showCaret ? (
+              <span
+                style={{
+                  display: "inline-block",
+                  width: size * 0.08,
+                  height: size * 0.9,
+                  marginLeft: size * 0.04,
+                  marginRight: -size * 0.12,
+                  verticalAlign: "-0.12em",
+                  background: color,
+                  opacity: 0.75,
+                }}
+              />
+            ) : null}
+            <span style={{ color: "transparent" }}>{l.slice(shown)}</span>
+          </div>
+        );
+      })}
+    </div>
+  );
+};
+
+export type TitleLine = string | { text: string; size?: number; letterSpacing?: number };
+
+/**
+ * Big Shoulders Stencil 800 title. Each line thuds in (drops from a larger scale,
+ * slight undershoot, settles) as progress goes 0 -> 1, staggered line by line.
+ */
+export const StencilTitle: React.FC<{
+  lines: TitleLine[];
+  x: number;
+  y: number;
+  size?: number;
+  progress?: number;
+  color?: string;
+  lh?: number;
+  width?: number;
+  rot?: number;
+}> = ({ lines, x, y, size = 120, progress = 1, color = MANILA, lh = 0.9, width, rot = 0 }) => {
+  const n = lines.length;
+  const stagger = n > 1 ? 0.35 / (n - 1) : 0;
+  const span = 1 - stagger * (n - 1);
+  return (
+    <div style={{ position: "absolute", left: x, top: y, width, transform: rot ? `rotate(${rot}deg)` : undefined }}>
+      {lines.map((ln, i) => {
+        const L = typeof ln === "string" ? { text: ln } : ln;
+        const lp = seg(progress, i * stagger, i * stagger + span);
+        const drop = seg(lp, 0, 0.7);
+        const settle = seg(lp, 0.7, 1);
+        const scale = lp >= 1 ? 1 : 1.3 - 0.33 * easeInCubic(drop) + 0.03 * easeOutCubic(settle);
+        const fs = L.size ?? size;
+        return (
+          <div
+            key={i}
+            style={{
+              fontFamily: TITLE,
+              fontWeight: 800,
+              color,
+              fontSize: fs,
+              lineHeight: lh,
+              letterSpacing: L.letterSpacing ?? (fs > 140 ? 0 : 1),
+              whiteSpace: "nowrap",
+              textShadow: "0 6px 24px rgba(0,0,0,0.7)",
+              opacity: clamp01(lp * 3),
+              transform: `scale(${scale})`,
+              transformOrigin: "left center",
+            }}
+          >
+            {L.text}
+          </div>
+        );
+      })}
+    </div>
+  );
+};
diff --color -ruN -x longform snap/base1/src/noir/kit.tsx src/noir/kit.tsx
--- snap/base1/src/noir/kit.tsx	1970-01-01 08:00:00
+++ src/noir/kit.tsx	2026-12-08 01:03:33
@@ -0,0 +1,7 @@
+// Legacy entry point for the style test. The kit now lives in src/kit/.
+export * from "../kit/inks";
+export * from "../kit/fonts";
+export * from "../kit/desk";
+export * from "../kit/paper";
+export * from "../kit/type";
+export * from "../kit/Caption";
diff --color -ruN -x longform snap/base1/src/noir/scenes.tsx src/noir/scenes.tsx
--- snap/base1/src/noir/scenes.tsx	1970-01-01 08:00:00
+++ src/noir/scenes.tsx	2026-12-08 01:03:33
@@ -0,0 +1,2 @@
+// Legacy entry point for the style test. Scenes now live in src/kit/scenes/.
+export { ShipScene, CabinScene, RailScene } from "../kit/scenes";
diff --color -ruN -x longform snap/base1/src/styles/NoirBeat.tsx src/styles/NoirBeat.tsx
--- snap/base1/src/styles/NoirBeat.tsx	1970-01-01 08:00:00
+++ src/styles/NoirBeat.tsx	2026-12-08 00:38:51
@@ -0,0 +1,179 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import {
+  CaptionPill,
+  CoffeeRing,
+  Desk,
+  Folder,
+  Grain,
+  INK,
+  LampAndVignette,
+  MANILA,
+  MARKER,
+  PHOTO,
+  Pin,
+  Print,
+  RED,
+  RedString,
+  Sheet,
+  Stamp,
+  TYPE,
+  Typed,
+} from "../noir/kit";
+import { CabinScene, RailScene } from "../noir/scenes";
+
+const LAMP = { cx: 560, cy: 900 };
+
+// pin positions in frame coordinates
+const P_LOG: [number, number] = [560, 318];
+const P_CABIN: [number, number] = [740, 652];
+const P_RAIL: [number, number] = [250, 950];
+
+export const NoirBeat: React.FC = () => (
+  <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
+    <Desk {...LAMP} />
+
+    <Folder x={-30} y={300} w={1140} h={1420} rot={1.2} tabX={640} tabW={420}>
+      {null}
+    </Folder>
+
+    {/* redacted sheet corner peeking in at the bottom (no legible type in the UI zone) */}
+    <Sheet x={-80} y={1620} w={560} h={480} rot={-8} id="redacted" color="#d9d2c2">
+      {[60, 110, 160, 210, 260, 310].map((y, i) => (
+        <div
+          key={y}
+          style={{
+            position: "absolute",
+            left: 110,
+            top: y,
+            width: [380, 300, 420, 260, 360, 320][i],
+            height: 22,
+            background: i % 2 ? "rgba(18,20,23,0.25)" : INK,
+          }}
+        />
+      ))}
+    </Sheet>
+    <CoffeeRing x={830} y={1600} r={92} opacity={0.4} />
+
+    {/* ship's log card */}
+    <Sheet x={70} y={300} w={600} h={380} rot={-4} id="logcard" color={PHOTO}>
+      {/* index-card rules */}
+      <div style={{ position: "absolute", left: 0, right: 0, top: 86, height: 3, background: RED, opacity: 0.75 }} />
+      {Array.from({ length: 6 }).map((_, i) => (
+        <div
+          key={i}
+          style={{ position: "absolute", left: 0, right: 0, top: 140 + i * 46, height: 1.5, background: "#7c93a8", opacity: 0.45 }}
+        />
+      ))}
+      <div style={{ position: "absolute", left: 34, top: 36 }}>
+        <Typed size={34} lines={["SHIP'S LOG · MARY CELESTE"]} />
+      </div>
+      <div style={{ position: "absolute", left: 34, top: 104 }}>
+        <Typed
+          size={38}
+          lh={1.21}
+          lines={["25 NOV 1872 · 8 A.M.", "EASTERN POINT OF STA.", "MARIA BORE S.S.W.,", "6 MILES DISTANT."]}
+        />
+      </div>
+      <Stamp x={190} y={322} rot={-6} text="LAST ENTRY" size={40} id="stampL" />
+    </Sheet>
+
+    {/* cabin photo */}
+    <Print
+      x={420}
+      y={640}
+      w={590}
+      h={560}
+      rot={3.5}
+      id="cabinprint"
+      border={22}
+      bottom={74}
+      footer={
+        <div style={{ fontFamily: TYPE, fontSize: 30, color: INK, letterSpacing: 2, marginLeft: "auto", paddingRight: 6 }}>
+          EXHIBIT B · CAPTAIN'S CABIN
+        </div>
+      }
+    >
+      <CabinScene />
+    </Print>
+
+    {/* rail photo */}
+    <Print
+      x={60}
+      y={936}
+      w={420}
+      h={430}
+      rot={-5}
+      id="railprint"
+      border={20}
+      bottom={70}
+      footer={<div style={{ fontFamily: TYPE, fontSize: 27, color: INK, letterSpacing: 1.5, paddingLeft: 4 }}>EXHIBIT C · THE RAIL</div>}
+    >
+      <RailScene />
+    </Print>
+
+    {/* marker circle on the rail gap */}
+    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
+      <path
+        d="M188,1152 C182,1110 242,1088 292,1096 C348,1104 364,1156 332,1186 C298,1216 212,1210 192,1170 C186,1156 198,1140 214,1134"
+        fill="none"
+        stroke={RED}
+        strokeWidth={7}
+        strokeLinecap="round"
+        opacity={0.9}
+      />
+    </svg>
+
+    {/* red string between clues */}
+    <RedString pts={[P_LOG, P_CABIN, P_RAIL]} sag={30} />
+    <Pin x={P_LOG[0]} y={P_LOG[1]} />
+    <Pin x={P_CABIN[0]} y={P_CABIN[1]} />
+    <Pin x={P_RAIL[0]} y={P_RAIL[1]} />
+
+    {/* handwritten annotation */}
+    <div
+      style={{
+        position: "absolute",
+        left: 86,
+        top: 724,
+        fontFamily: MARKER,
+        fontSize: 116,
+        color: RED,
+        transform: "rotate(-9deg)",
+        textShadow: "0 2px 0 rgba(0,0,0,0.15)",
+        mixBlendMode: "multiply",
+      }}
+    >
+      WHY?
+    </div>
+    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none", mixBlendMode: "multiply" }}>
+      <path d="M372,846 Q410,856 452,844" stroke={RED} strokeWidth={6} fill="none" strokeLinecap="round" />
+      <path d="M432,830 L455,843 L434,858" stroke={RED} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
+    </svg>
+
+    {/* chapter tag top-left */}
+    <div
+      style={{
+        position: "absolute",
+        left: 70,
+        top: 190,
+        fontFamily: TYPE,
+        fontSize: 34,
+        letterSpacing: 5,
+        color: MANILA,
+        opacity: 0.85,
+        display: "flex",
+        alignItems: "center",
+        gap: 16,
+      }}
+    >
+      <span style={{ width: 16, height: 16, borderRadius: 8, background: RED, display: "inline-block" }} />
+      EVIDENCE 02 / 05
+    </div>
+
+    <CaptionPill text="THE [LIFEBOAT] WAS GONE." y={1400} />
+
+    <LampAndVignette {...LAMP} />
+    <Grain seed={5} />
+  </AbsoluteFill>
+);
diff --color -ruN -x longform snap/base1/src/styles/NoirHook.tsx src/styles/NoirHook.tsx
--- snap/base1/src/styles/NoirHook.tsx	1970-01-01 08:00:00
+++ src/styles/NoirHook.tsx	2026-12-08 00:38:15
@@ -0,0 +1,121 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import {
+  CaptionPill,
+  CoffeeRing,
+  Desk,
+  Folder,
+  Grain,
+  INK,
+  LampAndVignette,
+  MANILA,
+  PaperClip,
+  Print,
+  RED,
+  Sheet,
+  Stamp,
+  TabLabel,
+  TITLE,
+  TYPE,
+  Typed,
+} from "../noir/kit";
+import { ShipScene } from "../noir/scenes";
+
+const LAMP = { cx: 540, cy: 1000 };
+
+export const NoirHook: React.FC = () => (
+  <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
+    <Desk {...LAMP} />
+
+    {/* desk props under the folder */}
+    <CoffeeRing x={905} y={1690} r={95} opacity={0.45} />
+
+    <Folder
+      x={46}
+      y={628}
+      w={990}
+      h={972}
+      rot={-1.6}
+      tabX={40}
+      tabW={640}
+      label={<TabLabel text="CASE NO. 1872-12 · MARY CELESTE" size={31} />}
+    >
+      {/* typed report sheet under the photo */}
+      <Sheet x={56} y={40} w={860} h={880} rot={1.4} id="report">
+        <div style={{ position: "absolute", left: 54, top: 606 }}>
+          <Typed size={37} lh={1.4} lines={["FOUND ADRIFT ...... 4 DEC 1872", "CREW OF 10 ........ NEVER SEEN AGAIN"]} />
+        </div>
+        <div style={{ position: "absolute", left: 50, right: 50, top: 592, height: 2, background: "rgba(18,20,23,0.25)" }} />
+      </Sheet>
+
+      {/* main evidence photo */}
+      <Print x={70} y={18} w={820} h={580} rot={-2.2} id="shipprint" border={24}>
+        <ShipScene />
+      </Print>
+      <PaperClip x={112} y={-14} rot={-6} scale={1.0} />
+
+      <Stamp x={590} y={548} rot={-9} text="UNSOLVED" size={96} id="stampU" />
+    </Folder>
+
+    {/* fountain pen on the desk */}
+    <div
+      style={{
+        position: "absolute",
+        left: -60,
+        top: 1730,
+        width: 560,
+        height: 34,
+        borderRadius: 17,
+        transform: "rotate(-14deg)",
+        background: "linear-gradient(180deg, #3a3f46 0%, #0c0d0f 55%, #000 100%)",
+        boxShadow: "0 18px 22px rgba(0,0,0,0.7)",
+      }}
+    >
+      <div style={{ position: "absolute", right: 120, top: 0, width: 16, height: 34, background: "linear-gradient(180deg,#d9c79c,#7d6a44)" }} />
+      <div style={{ position: "absolute", right: -70, top: 7, width: 80, height: 20, clipPath: "polygon(0 0, 100% 50%, 0 100%)", background: "linear-gradient(180deg,#d9c79c,#6d5a36)" }} />
+    </div>
+
+    {/* coffee ring also bleeding onto the folder corner */}
+    <CoffeeRing x={140} y={1560} r={70} opacity={0.32} />
+
+    {/* hook title on the desk, above the file */}
+    <div style={{ position: "absolute", left: 70, top: 168, width: 880 }}>
+      <div
+        style={{
+          fontFamily: TYPE,
+          fontSize: 34,
+          letterSpacing: 6,
+          color: MANILA,
+          opacity: 0.8,
+          display: "flex",
+          alignItems: "center",
+          gap: 18,
+        }}
+      >
+        <span style={{ width: 16, height: 16, borderRadius: 8, background: RED, display: "inline-block" }} />
+        COLD CASE · 1872
+      </div>
+      <div
+        style={{
+          fontFamily: TITLE,
+          fontWeight: 800,
+          color: MANILA,
+          fontSize: 120,
+          lineHeight: 0.9,
+          letterSpacing: 1,
+          marginTop: 14,
+          textShadow: "0 6px 24px rgba(0,0,0,0.7)",
+        }}
+      >
+        THE SHIP THAT
+        <br />
+        <span style={{ fontSize: 168, letterSpacing: 0 }}>SAILED ITSELF</span>
+      </div>
+    </div>
+
+    <CaptionPill text="NOT [ONE] PERSON ON BOARD." y={1398} />
+
+    <LampAndVignette {...LAMP} />
+    <Grain seed={3} />
+  </AbsoluteFill>
+);
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/KitSheet.tsx src/KitSheet.tsx
--- docs/superpowers/sdd-ep01/snap/base1/src/KitSheet.tsx	1970-01-01 08:00:00
+++ src/KitSheet.tsx	2026-12-08 01:07:56
@@ -0,0 +1,170 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import {
+  AtlanticRoute,
+  BarrelGlyph,
+  BarrelVapour,
+  CabinScene,
+  CaptionPill,
+  CoffeeRing,
+  Desk,
+  EmptyDeck,
+  EmptySeaDusk,
+  Folder,
+  Grain,
+  Hull,
+  IndexCard,
+  INK,
+  LampAndVignette,
+  LifeboatGlyph,
+  MANILA,
+  MarkerArrow,
+  MarkerCircle,
+  MarkerNote,
+  PaperClip,
+  Pin,
+  Print,
+  PumpParts,
+  RailScene,
+  RedString,
+  SAFE,
+  SeaChest,
+  Sheet,
+  ShipScene,
+  Stamp,
+  StencilTitle,
+  StockedHold,
+  TabLabel,
+  Typed,
+  TwoShipsFog,
+  Waterspout,
+} from "./kit";
+
+export const KIT_W = 2160;
+export const KIT_H = 4320;
+
+const Note: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => (
+  <Typed text={text} x={x} y={y} size={30} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
+);
+
+const SCENES: [string, React.ReactNode][] = [
+  ["SHIP SCENE", <ShipScene />],
+  ["CABIN SCENE", <CabinScene />],
+  ["RAIL SCENE", <RailScene />],
+  ["ATLANTIC ROUTE", <AtlanticRoute />],
+  ["TWO SHIPS FOG", <TwoShipsFog />],
+  ["STOCKED HOLD", <StockedHold />],
+  ["SEA CHEST", <SeaChest />],
+  ["HULL", <Hull />],
+  ["EMPTY DECK", <EmptyDeck />],
+  ["BARREL VAPOUR", <BarrelVapour />],
+  ["PUMP PARTS", <PumpParts />],
+  ["WATERSPOUT", <Waterspout />],
+  ["EMPTY SEA DUSK", <EmptySeaDusk />],
+];
+
+/** Every kit component and scene at rest, plus a few mid-animation states. */
+export const KitSheet: React.FC = () => (
+  <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
+    <Desk cx={1080} cy={2300} w={KIT_W} h={KIT_H * 1.15} />
+
+    {/* ---- folders ---- */}
+    <Note x={60} y={120} text="FOLDER open=1 · clip · stamp" />
+    <Folder x={60} y={300} w={600} h={760} rot={-1} label={<TabLabel text="CASE NO. 1872-12" size={30} />}>
+      <Sheet x={30} y={30} w={540} h={690} rot={1.2} />
+      <Print x={40} y={40} w={520} h={420} rot={-2} scene={<ShipScene />} clip label="EXHIBIT A · 4 DEC 1872" />
+      <Stamp x={380} y={520} rot={-9} text="UNSOLVED" size={70} />
+    </Folder>
+    <Note x={780} y={120} text="FOLDER open=0.3 (closing)" />
+    <Folder x={780} y={300} w={600} h={760} open={0.3} label={<TabLabel text="CASE NO. 1872-12" size={30} />}>
+      <Sheet x={30} y={30} w={540} h={690} rot={1.2} />
+    </Folder>
+    <Note x={1500} y={120} text="FOLDER open=0 · cover" />
+    <Folder x={1500} y={300} w={600} h={760} open={0} label={<TabLabel text="CASE NO. 1872-12" size={30} />}>
+      <Sheet x={30} y={30} w={540} h={690} />
+    </Folder>
+    <Stamp x={1800} y={700} rot={-8} text="CASE OPEN" size={96} />
+
+    {/* ---- paper + marks ---- */}
+    <Note x={60} y={1150} text="INDEX CARD · TYPED progress=0.6 · STENCIL TITLE" />
+    <IndexCard
+      x={60}
+      y={1220}
+      w={600}
+      h={400}
+      rot={-3}
+      title="SHIP'S LOG · MARY CELESTE"
+      lines={["25 NOV 1872 · 8 A.M.", "6 MILES OFF SANTA MARIA", "LAST ENTRY"]}
+      pin
+    />
+    <Sheet x={740} y={1230} w={560} h={190} rot={1.5}>
+      <Typed text="FOUND ADRIFT · 4 DEC 1872" x={30} y={30} size={34} progress={0.6} />
+      <Typed text="+ 7 CREW" x={30} y={100} size={34} />
+    </Sheet>
+    <StencilTitle lines={["THE SHIP THAT", { text: "SAILED ITSELF", size: 150 }]} x={1380} y={1200} size={104} />
+    <StencilTitle lines={["STILL UNSOLVED"]} x={1380} y={1500} size={90} progress={0.5} />
+    <Note x={1700} y={1450} text="progress=0.5" />
+
+    <Note x={60} y={1700} text="STAMP 1 / 0.5 · RED STRING 1 / 0.5 · PINS · MARKER" />
+    <Stamp x={300} y={1880} rot={-8} text="UNPROVEN" size={80} />
+    <Stamp x={300} y={2060} rot={-8} text="UNPROVEN" size={80} progress={0.5} />
+    <Pin x={640} y={1800} />
+    <Pin x={1000} y={1900} />
+    <RedString from={[640, 1800]} to={[1000, 1900]} w={KIT_W} h={KIT_H} />
+    <Pin x={640} y={2000} />
+    <Pin x={1000} y={2100} progress={0.5} />
+    <RedString from={[640, 2000]} to={[1000, 2100]} progress={0.5} w={KIT_W} h={KIT_H} />
+    <Sheet x={1080} y={1780} w={420} h={360} rot={2}>
+      <MarkerCircle x={210} y={120} rx={120} ry={60} />
+      <MarkerNote text="9 DAYS" x={60} y={210} size={84} />
+    </Sheet>
+    <Sheet x={1560} y={1760} w={540} h={380} rot={-1.5}>
+      <div style={{ position: "absolute", left: 40, top: 60 }}>
+        <BarrelGlyph />
+      </div>
+      <div style={{ position: "absolute", left: 360, top: 250 }}>
+        <LifeboatGlyph />
+      </div>
+      <MarkerArrow from={[150, 130]} to={[350, 270]} dashed w={540} h={380} />
+      <MarkerCircle x={430} y={110} rx={60} progress={0.5} seed={3} />
+    </Sheet>
+    <PaperClip x={1530} y={1730} rot={8} />
+    <CoffeeRing x={1950} y={1250} r={90} opacity={0.45} />
+
+    {/* ---- caption pills, in 1080-wide frames with the 130 / 950 guides ---- */}
+    {[
+      ["NOT [ONE] PERSON ON BOARD.", "Some think fumes from the [alcohol] made the captain fear an explosion, so everyone fled into the lifeboat."],
+      ["But the [lifeboat] was gone.", "To this day, no one knows what happened on the [Mary Celeste]."],
+    ].map(([a, b], i) => (
+      <div key={i} style={{ position: "absolute", left: i * 1080, top: 2200, width: 1080, height: 440 }}>
+        <div style={{ position: "absolute", left: SAFE.left, top: 0, bottom: 0, width: 2, background: "rgba(176,38,28,0.6)" }} />
+        <div style={{ position: "absolute", left: SAFE.right, top: 0, bottom: 0, width: 2, background: "rgba(176,38,28,0.6)" }} />
+        <CaptionPill text={a} y={30} />
+        <CaptionPill text={b} y={190} />
+      </div>
+    ))}
+
+    {/* ---- scenes ---- */}
+    {SCENES.map(([name, scene], i) => {
+      const col = i % 4;
+      const row = Math.floor(i / 4);
+      return (
+        <Print
+          key={name}
+          x={50 + col * 528}
+          y={2700 + row * 400}
+          w={500}
+          h={380}
+          rot={i % 2 ? 1.2 : -1.2}
+          scene={scene}
+          label={name}
+          labelSize={32}
+          pin={i % 3 === 0}
+        />
+      );
+    })}
+
+    <LampAndVignette cx={1080} cy={2300} w={KIT_W} h={KIT_H * 1.15} />
+    <Grain seed={3} w={KIT_W} h={KIT_H} />
+  </AbsoluteFill>
+);
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep01/snap/base1/src/Root.tsx	2026-12-08 00:51:25
+++ src/Root.tsx	2026-12-08 01:10:42
@@ -2,10 +2,12 @@
 import { Still } from "remotion";
 import { NoirHook } from "./styles/NoirHook";
 import { NoirBeat } from "./styles/NoirBeat";
+import { KitSheet, KIT_W, KIT_H } from "./KitSheet";
 
 export const RemotionRoot: React.FC = () => (
   <>
     <Still id="NoirHook" component={NoirHook} width={1080} height={1920} />
     <Still id="NoirBeat" component={NoirBeat} width={1080} height={1920} />
+    <Still id="KitSheet" component={KitSheet} width={KIT_W} height={KIT_H} />
   </>
 );
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/Caption.tsx src/kit/Caption.tsx
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/Caption.tsx	1970-01-01 08:00:00
+++ src/kit/Caption.tsx	2026-12-08 01:10:14
@@ -0,0 +1,156 @@
+import React from "react";
+import { PHOTO, RED, SAFE, W } from "./inks";
+import { CAPTION } from "./fonts";
+import { clamp01, easeOutCubic } from "./anim";
+
+// Oswald 700 advance widths (fraction of font size), measured in the render browser.
+const ADV: Record<string, number> = {
+  A: 0.551, B: 0.588, C: 0.563, D: 0.586, E: 0.447, F: 0.434, G: 0.582, H: 0.61, I: 0.301, J: 0.349, K: 0.567, L: 0.443,
+  M: 0.704, N: 0.561, O: 0.586, P: 0.571, Q: 0.586, R: 0.6, S: 0.498, T: 0.445, U: 0.588, V: 0.526, W: 0.697, X: 0.515,
+  Y: 0.493, Z: 0.433, "0": 0.55, "1": 0.385, "2": 0.514, "3": 0.514, "4": 0.524, "5": 0.509, "6": 0.538, "7": 0.439,
+  "8": 0.521, "9": 0.538, ".": 0.244, ",": 0.238, "'": 0.17, "?": 0.483, "!": 0.257, "-": 0.324, ":": 0.278, " ": 0.256,
+  "’": 0.204, '"': 0.36,
+};
+const charW = (c: string) => ADV[c] ?? 0.56;
+const LETTER = 1.5; // letterSpacing px
+const PAD_X = 34; // pill horizontal padding
+const BORDER = 2;
+const KEY_PAD = 12; // keyword horizontal padding (each side)
+
+type Tok = { text: string; key: boolean; glue?: boolean };
+
+const tokenize = (text: string): Tok[] => {
+  const out: Tok[] = [];
+  for (const part of text.split(/(\[[^\]]+\])/g).filter(Boolean)) {
+    if (part.startsWith("[")) {
+      out.push({ text: part.slice(1, -1).toUpperCase(), key: true });
+      continue;
+    }
+    // text touching the previous token (e.g. "." after a [keyword]) is glued to it, no space
+    const glueFirst = out.length > 0 && !/^\s/.test(part);
+    part
+      .split(/\s+/)
+      .filter(Boolean)
+      .forEach((w, i) => out.push({ text: w.toUpperCase(), key: false, glue: glueFirst && i === 0 }));
+  }
+  return out;
+};
+
+const lineWidth = (toks: Tok[], size: number) => {
+  let em = 0;
+  let chars = 0;
+  let extra = 0;
+  toks.forEach((t, i) => {
+    for (const c of t.text) em += charW(c);
+    chars += t.text.length;
+    if (t.key) extra += 2 * KEY_PAD + 4;
+    if (i > 0 && !t.glue) {
+      em += charW(" ");
+      chars += 1;
+    }
+  });
+  return em * size + chars * LETTER + extra;
+};
+
+/** Split tokens into n lines minimising the widest line (exhaustive; captions are short). */
+const bestSplit = (toks: Tok[], n: number, size: number): Tok[][] => {
+  if (n <= 1 || toks.length < 2) return [toks];
+  let best: Tok[][] = [toks];
+  let bestW = Infinity;
+  for (let i = 1; i <= toks.length - (n - 1); i++) {
+    if (toks[i]?.glue) continue;
+    const rest = bestSplit(toks.slice(i), n - 1, size);
+    const ls = [toks.slice(0, i), ...rest];
+    const w = Math.max(...ls.map((l) => lineWidth(l, size)));
+    if (w < bestW) [bestW, best] = [w, ls];
+  }
+  return best;
+};
+
+/** Pure layout: which font size and line breaks the pill will use. Exported for tests/timing. */
+export const layoutCaption = (text: string, size = 66, maxRight: number = SAFE.right) => {
+  const pillMax = 2 * (maxRight - W / 2); // centred on the frame, so right edge <= maxRight
+  const contentMax = (pillMax - 2 * PAD_X - 2 * BORDER) * 0.97;
+  const toks = tokenize(text);
+  const maxLines = Math.min(4, Math.max(1, toks.length));
+  // One line may shrink to 80%; wrapped pills sit at 85% / 80% so they don't outweigh one-liners.
+  for (let n = 1; n <= maxLines; n++)
+    for (const s of n === 1 ? [1, 0.92, 0.85, 0.8] : [0.85, 0.8]) {
+      const lines = bestSplit(toks, n, size * s);
+      if (Math.max(...lines.map((l) => lineWidth(l, size * s))) <= contentMax) return { size: size * s, lines, pillMax };
+    }
+  // Still too long: keep the most balanced split and shrink until it fits.
+  const n = Math.min(3, maxLines);
+  const lines = bestSplit(toks, n, size * 0.8);
+  let fs = size * 0.8;
+  while (fs > 20 && Math.max(...lines.map((l) => lineWidth(l, fs))) > contentMax) fs -= 1;
+  return { size: fs, lines, pillMax };
+};
+
+/**
+ * On-brand caption pill (Oswald 700, uppercase). Words in [brackets] get the red keyword tag.
+ * The pill is centred on the frame and never extends past x = 950 (SAFE.right): long text
+ * first shrinks (to 80%), then wraps onto up to 4 balanced lines (at 85% / 80%), then shrinks further.
+ * Anchoring: pass `y` for the pill's top edge, otherwise its bottom edge sits at `bottom`
+ * (default 1490, inside the 1498 safe line). `enter` 0..1 pops it in.
+ */
+export const CaptionPill: React.FC<{
+  text: string;
+  y?: number;
+  bottom?: number;
+  size?: number;
+  enter?: number;
+  maxRight?: number;
+}> = ({ text, y, bottom = 1490, size = 66, enter = 1, maxRight = SAFE.right }) => {
+  const { size: fs, lines, pillMax } = layoutCaption(text, size, maxRight);
+  const e = easeOutCubic(clamp01(enter));
+  const anchor: React.CSSProperties = y !== undefined ? { top: y } : { top: bottom, transform: "translateY(-100%)" };
+  return (
+    <div
+      style={{
+        position: "absolute",
+        left: W / 2 - pillMax / 2,
+        width: pillMax,
+        display: "flex",
+        justifyContent: "center",
+        ...anchor,
+      }}
+    >
+      <div
+        style={{
+          maxWidth: pillMax,
+          background: "rgba(18,20,23,0.96)",
+          border: `${BORDER}px solid rgba(230,216,184,0.35)`,
+          borderRadius: 16,
+          padding: `14px ${PAD_X}px 16px`,
+          fontFamily: CAPTION,
+          fontWeight: 700,
+          fontSize: fs,
+          lineHeight: 1.12,
+          letterSpacing: LETTER,
+          color: PHOTO,
+          textTransform: "uppercase",
+          textAlign: "center",
+          boxShadow: "0 14px 30px rgba(0,0,0,0.6)",
+          opacity: clamp01(enter * 2.5),
+          transform: `translateY(${(1 - e) * 14}px) scale(${0.96 + 0.04 * e})`,
+        }}
+      >
+        {lines.map((ln, li) => (
+          <div key={li} style={{ whiteSpace: "nowrap" }}>
+            {ln.map((t, i) => (
+              <React.Fragment key={i}>
+                {i > 0 && !t.glue ? " " : null}
+                {t.key ? (
+                  <span style={{ background: RED, padding: `0 ${KEY_PAD}px`, margin: "0 2px", borderRadius: 4 }}>{t.text}</span>
+                ) : (
+                  <span>{t.text}</span>
+                )}
+              </React.Fragment>
+            ))}
+          </div>
+        ))}
+      </div>
+    </div>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/anim.ts src/kit/anim.ts
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/anim.ts	1970-01-01 08:00:00
+++ src/kit/anim.ts	2026-12-08 00:55:07
@@ -0,0 +1,50 @@
+import { useId } from "react";
+
+// Pure easing helpers. Every animated kit prop is a 0..1 number the caller
+// derives from its own frame math; components never read the frame.
+
+export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
+/** Map p from [a, b] to 0..1, clamped. */
+export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
+export const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
+export const easeInCubic = (t: number) => Math.pow(clamp01(t), 3);
+export const easeInOutCubic = (t: number) => {
+  const x = clamp01(t);
+  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
+};
+export const easeOutBack = (t: number, s = 1.4) => {
+  const x = clamp01(t) - 1;
+  return 1 + (s + 1) * x * x * x + s * x * x;
+};
+export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
+
+/** Frame -> 0..1 progress helper for callers: progressAt(frame, start, durationFrames). */
+export const progressAt = (frame: number, start: number, duration: number) => clamp01((frame - start) / duration);
+
+/** A unique, url()-safe id for SVG defs (filters, gradients, clip paths). */
+export const useSvgId = (prefix: string) => `${prefix}${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
+
+export type SlideFrom = "left" | "right" | "bottom" | "top";
+
+/**
+ * Slide-in-and-settle for paper (prints, cards). enter 0 = off to the side and lifted,
+ * 1 = at rest. Returns an extra transform (prepend before the resting rotate),
+ * opacity and a shadow multiplier (lifted paper casts a bigger, softer shadow).
+ */
+export const slideIn = (enter: number, from: SlideFrom = "right", dist = 520) => {
+  const e = clamp01(enter);
+  const travel = easeOutCubic(seg(e, 0, 0.82));
+  const settle = seg(e, 0.72, 1);
+  const off = 1 - travel;
+  const dx = from === "left" ? -dist : from === "right" ? dist : 0;
+  const dy = from === "top" ? -dist : from === "bottom" ? dist : dist * 0.12;
+  // extra spin while sliding, a small counter-wobble while settling
+  const spin = off * (from === "left" ? -9 : 9) + Math.sin(settle * Math.PI) * (from === "left" ? 1.1 : -1.1);
+  const scale = 1 + off * 0.05 + Math.sin(settle * Math.PI) * 0.008;
+  return {
+    transform: `translate(${dx * off}px, ${dy * off}px) rotate(${spin}deg) scale(${scale})`,
+    opacity: clamp01(e * 5),
+    lift: 1 + off * 1.4,
+    settled: e >= 1,
+  };
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/desk.tsx src/kit/desk.tsx
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/desk.tsx	1970-01-01 08:00:00
+++ src/kit/desk.tsx	2026-12-08 00:55:25
@@ -0,0 +1,99 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import { INK, W, H } from "./inks";
+import { clamp01, useSvgId } from "./anim";
+
+type Size = { w?: number; h?: number };
+
+/** Dark desk with a warm lamp pool centred at (cx, cy). */
+export const Desk: React.FC<{ cx?: number; cy?: number } & Size> = ({ cx = 540, cy = 980, w = W, h = H }) => {
+  const id = useSvgId("deskgrain");
+  return (
+    <AbsoluteFill
+      style={{
+        background: `radial-gradient(ellipse ${760 * (w / W)}px ${980 * (h / H)}px at ${cx}px ${cy}px, #4a4236 0%, #2c2924 38%, #17181a 70%, ${INK} 100%)`,
+      }}
+    >
+      <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity: 0.35, mixBlendMode: "overlay" }}>
+        <filter id={id}>
+          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.18" numOctaves={3} seed={4} />
+          <feColorMatrix type="saturate" values="0" />
+        </filter>
+        <rect width={w} height={h} filter={`url(#${id})`} />
+      </svg>
+    </AbsoluteFill>
+  );
+};
+
+/**
+ * Lamp light + vignette, laid over everything.
+ * flicker 0 = steady lamp; 1 = the deepest dip of a flicker (drive it with a short pulse).
+ */
+export const LampAndVignette: React.FC<{ cx?: number; cy?: number; flicker?: number } & Size> = ({
+  cx = 540,
+  cy = 980,
+  flicker = 0,
+  w = W,
+  h = H,
+}) => {
+  const f = clamp01(flicker);
+  const sx = w / W;
+  const sy = h / H;
+  const glow = 1 - 0.6 * f;
+  return (
+    <>
+      <AbsoluteFill
+        style={{
+          background: `radial-gradient(ellipse ${620 * sx}px ${760 * sy}px at ${cx}px ${cy}px, rgba(255,222,165,${0.22 * glow}) 0%, rgba(255,222,165,${0.07 * glow}) 55%, rgba(0,0,0,0) 80%)`,
+          mixBlendMode: "screen",
+          pointerEvents: "none",
+        }}
+      />
+      <AbsoluteFill
+        style={{
+          background: `radial-gradient(ellipse ${820 * sx}px ${1150 * sy}px at ${cx}px ${cy}px, rgba(0,0,0,0) ${45 - 12 * f}%, rgba(4,5,8,${0.55 + 0.2 * f}) 80%, rgba(4,5,8,${0.88 + 0.08 * f}) 100%)`,
+          pointerEvents: "none",
+        }}
+      />
+      {f > 0 ? <AbsoluteFill style={{ background: `rgba(4,5,8,${0.32 * f})`, pointerEvents: "none" }} /> : null}
+    </>
+  );
+};
+
+/** Film grain. Vary `seed` per frame (e.g. frame % 8) for live grain. */
+export const Grain: React.FC<{ seed?: number; opacity?: number } & Size> = ({ seed = 1, opacity = 0.22, w = W, h = H }) => {
+  const id = useSvgId("grain");
+  return (
+    <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity, mixBlendMode: "overlay", pointerEvents: "none" }}>
+      <filter id={id}>
+        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch" />
+        <feColorMatrix type="saturate" values="0" />
+        <feComponentTransfer>
+          <feFuncR type="linear" slope="1.6" intercept="-0.3" />
+          <feFuncG type="linear" slope="1.6" intercept="-0.3" />
+          <feFuncB type="linear" slope="1.6" intercept="-0.3" />
+        </feComponentTransfer>
+      </filter>
+      <rect width={w} height={h} filter={`url(#${id})`} />
+    </svg>
+  );
+};
+
+/** Paper fibre texture for a w x h sheet (multiply over its colour). */
+export const Fibres: React.FC<{ w: number; h: number; id?: string; strength?: number }> = ({ w, h, strength = 0.5 }) => {
+  const id = useSvgId("fib");
+  return (
+    <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity: strength, mixBlendMode: "multiply", pointerEvents: "none" }}>
+      <filter id={id} x="0" y="0" width="100%" height="100%">
+        <feTurbulence type="fractalNoise" baseFrequency="0.004 0.09" numOctaves={4} seed={Math.round(w) % 97} result="f" />
+        <feColorMatrix in="f" type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.3  -1.3 0 0 0 0.85" />
+      </filter>
+      <filter id={`${id}s`} x="0" y="0" width="100%" height="100%">
+        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={3} seed={Math.round(w + h) % 53} />
+        <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 0 0.2  0 0 0 -1.2 0.75" />
+      </filter>
+      <rect width={w} height={h} filter={`url(#${id})`} />
+      <rect width={w} height={h} filter={`url(#${id}s)`} opacity={0.6} />
+    </svg>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/fonts.ts src/kit/fonts.ts
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/fonts.ts	1970-01-01 08:00:00
+++ src/kit/fonts.ts	2026-12-08 00:55:07
@@ -0,0 +1,13 @@
+import { loadFont as loadElite } from "@remotion/google-fonts/SpecialElite";
+import { loadFont as loadStencil } from "@remotion/google-fonts/BigShouldersStencil";
+import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";
+import { loadFont as loadMarker } from "@remotion/google-fonts/PermanentMarker";
+
+/** Special Elite: typewriter labels. */
+export const TYPE = loadElite().fontFamily;
+/** Big Shoulders Stencil (use weight 800): titles and stamps. */
+export const TITLE = loadStencil("normal", { weights: ["700", "800", "900"], subsets: ["latin"] }).fontFamily;
+/** Oswald (use weight 700): caption pills. */
+export const CAPTION = loadOswald("normal", { weights: ["600", "700"], subsets: ["latin"] }).fontFamily;
+/** Permanent Marker: handwritten notes. */
+export const MARKER = loadMarker().fontFamily;
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/index.ts src/kit/index.ts
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/index.ts	1970-01-01 08:00:00
+++ src/kit/index.ts	2026-12-08 01:03:26
@@ -0,0 +1,10 @@
+// Still Unsolved noir kit. Components are pure functions of their props; animate them
+// by passing 0..1 progress values computed from the caller's frame.
+export * from "./inks";
+export * from "./fonts";
+export * from "./anim";
+export * from "./desk";
+export * from "./paper";
+export * from "./type";
+export * from "./Caption";
+export * from "./scenes";
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/inks.ts src/kit/inks.ts
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/inks.ts	1970-01-01 08:00:00
+++ src/kit/inks.ts	2026-12-08 00:55:07
@@ -0,0 +1,28 @@
+// Still Unsolved: noir inks, frame size, safe area and a deterministic rng.
+// RED is the only accent: string, pins, stamps, marker notes, caption keyword.
+
+export const INK = "#121417"; // desk / ink
+export const SLATE = "#1c2530"; // deep navy shadow, photo darks
+export const SLATE_MID = "#3d4b5a"; // photo mid-tone
+export const FOG = "#8e9ba6"; // cold blue-grey: fog, sea haze
+export const MANILA = "#e6d8b8"; // folder / paper
+export const MANILA_SHADE = "#c8b48a"; // folder edge / crease
+export const PHOTO = "#efe9dc"; // aged photo off-white
+export const RED = "#b0261c"; // evidence red (sparingly)
+
+export const W = 1080;
+export const H = 1920;
+
+/** Type must stay inside: y >= top, y <= bottom, x <= right. */
+export const SAFE = { top: 154, bottom: 1498, right: 950, left: 130 } as const;
+
+export const rng = (seed: number) => {
+  let a = seed;
+  return () => {
+    a |= 0;
+    a = (a + 0x6d2b79f5) | 0;
+    let t = Math.imul(a ^ (a >>> 15), 1 | a);
+    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
+    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
+  };
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/marks.tsx src/kit/marks.tsx
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/marks.tsx	1970-01-01 08:00:00
+++ src/kit/marks.tsx	2026-12-08 01:04:57
@@ -0,0 +1,264 @@
+import React from "react";
+import { RED, W, H } from "./inks";
+import { MARKER, TITLE, TYPE } from "./fonts";
+import { clamp01, easeInCubic, easeOutBack, easeOutCubic, seg, useSvgId } from "./anim";
+
+type Pt = [number, number];
+type Size = { w?: number; h?: number };
+
+const sagPath = (pts: Pt[], sag: number) => {
+  let d = `M${pts[0][0]},${pts[0][1]}`;
+  for (let i = 1; i < pts.length; i++) {
+    const [x0, y0] = pts[i - 1];
+    const [x1, y1] = pts[i];
+    d += ` Q${(x0 + x1) / 2},${(y0 + y1) / 2 + sag} ${x1},${y1}`;
+  }
+  return d;
+};
+
+/**
+ * Red string with a slight sag, in the parent's coordinates (frame coords on a full-frame layer).
+ * Give `from`/`to`, or `pts` for a chain. progress 0..1 draws it from the first point.
+ */
+export const RedString: React.FC<
+  { pts?: Pt[]; from?: Pt; to?: Pt; sag?: number; progress?: number } & Size
+> = ({ pts, from, to, sag = 26, progress = 1, w = W, h = H }) => {
+  const id = useSvgId("str");
+  const P = pts ?? (from && to ? [from, to] : []);
+  if (P.length < 2 || progress <= 0) return null;
+  const d = sagPath(P, sag);
+  const partial = progress < 1;
+  return (
+    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
+      {partial ? (
+        <mask id={id} maskUnits="userSpaceOnUse" x={-w} y={-h} width={3 * w} height={3 * h}>
+          <path d={d} pathLength={1} fill="none" stroke="#fff" strokeWidth={16} strokeDasharray={`${clamp01(progress)} 2`} />
+        </mask>
+      ) : null}
+      <g mask={partial ? `url(#${id})` : undefined}>
+        <path d={d} fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth={5} transform="translate(5,9)" style={{ filter: "blur(2px)" }} />
+        <path d={d} fill="none" stroke={RED} strokeWidth={4.5} strokeLinecap="round" />
+        <path d={d} fill="none" stroke="#e05a4e" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.7} />
+      </g>
+    </svg>
+  );
+};
+
+/**
+ * Rubber stamp (Big Shoulders Stencil 800) with worn red ink, centred on (x, y).
+ * progress 0..1 is the thud: drops from 2x scale, undershoots, settles; ink fades up.
+ */
+export const Stamp: React.FC<{
+  x: number;
+  y: number;
+  rot?: number;
+  text: string;
+  size?: number;
+  id?: string;
+  sub?: string;
+  progress?: number;
+}> = ({ x, y, rot = -8, text, size = 104, sub, progress = 1 }) => {
+  const id = useSvgId("stamp");
+  if (progress <= 0) return null;
+  const drop = seg(progress, 0, 0.6);
+  const settle = seg(progress, 0.6, 1);
+  const scale = progress >= 1 ? 1 : 2 - 1.06 * easeInCubic(drop) + 0.06 * easeOutCubic(settle);
+  const ink = progress >= 1 ? 0.92 : 0.92 * clamp01(drop * 1.6);
+  return (
+    <div
+      style={{
+        position: "absolute",
+        left: x,
+        top: y,
+        transform: `translate(-50%,-50%) rotate(${rot + (1 - easeOutCubic(drop)) * 6}deg) scale(${scale})`,
+        mixBlendMode: "multiply",
+        opacity: ink,
+      }}
+    >
+      <svg width={0} height={0} style={{ position: "absolute" }}>
+        <filter id={id}>
+          <feTurbulence type="fractalNoise" baseFrequency="0.13" numOctaves={4} seed={7} result="n" />
+          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.95" result="m" />
+          <feComposite in="SourceGraphic" in2="m" operator="in" />
+        </filter>
+      </svg>
+      <div
+        style={{
+          filter: `url(#${id})`,
+          border: `${Math.max(6, size * 0.077)}px solid ${RED}`,
+          outline: `${Math.max(3, size * 0.029)}px solid ${RED}`,
+          outlineOffset: Math.max(5, size * 0.058),
+          padding: `${Math.max(4, size * 0.058)}px ${Math.max(18, size * 0.29)}px 0`,
+          color: RED,
+          fontFamily: TITLE,
+          fontWeight: 800,
+          fontSize: size,
+          lineHeight: 1,
+          letterSpacing: size * 0.058,
+          textAlign: "center",
+          whiteSpace: "nowrap",
+        }}
+      >
+        {text}
+        {sub ? (
+          <div style={{ fontFamily: TYPE, fontWeight: 400, fontSize: size * 0.24, letterSpacing: 4, margin: "2px 0 10px" }}>{sub}</div>
+        ) : null}
+      </div>
+    </div>
+  );
+};
+
+/** Smooth closed-ish path through points (Catmull-Rom -> cubic Bezier). */
+const smooth = (p: Pt[]) => {
+  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
+  for (let i = 0; i < p.length - 1; i++) {
+    const p0 = p[Math.max(0, i - 1)];
+    const p1 = p[i];
+    const p2 = p[i + 1];
+    const p3 = p[Math.min(p.length - 1, i + 2)];
+    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
+    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
+    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
+  }
+  return d;
+};
+
+/**
+ * Hand-drawn red marker loop around (x, y), radii rx/ry. progress 0..1 draws the stroke.
+ * The loop overshoots its start like a real marker circle.
+ */
+export const MarkerCircle: React.FC<{
+  x: number;
+  y: number;
+  rx: number;
+  ry?: number;
+  rot?: number;
+  progress?: number;
+  strokeWidth?: number;
+  seed?: number;
+}> = ({ x, y, rx, ry = rx * 0.75, rot = -6, progress = 1, strokeWidth = 7, seed = 1 }) => {
+  if (progress <= 0) return null;
+  const pts: Pt[] = [];
+  const n = 40;
+  const a0 = -Math.PI * 1.08;
+  for (let i = 0; i <= n; i++) {
+    const t = i / n;
+    const a = a0 + t * Math.PI * 2.22;
+    const k = 1 + 0.05 * Math.sin(3 * a + seed) - 0.07 * t;
+    pts.push([rx * 1.3 + Math.cos(a) * rx * k, ry * 1.3 + Math.sin(a) * ry * k * (1 + 0.04 * t)]);
+  }
+  const d = smooth(pts);
+  return (
+    <svg
+      width={rx * 2.6}
+      height={ry * 2.6}
+      style={{
+        position: "absolute",
+        left: x - rx * 1.3,
+        top: y - ry * 1.3,
+        overflow: "visible",
+        transform: `rotate(${rot}deg)`,
+        mixBlendMode: "multiply",
+        pointerEvents: "none",
+      }}
+    >
+      <path
+        d={d}
+        pathLength={1}
+        fill="none"
+        stroke={RED}
+        strokeWidth={strokeWidth}
+        strokeLinecap="round"
+        strokeDasharray={`${clamp01(progress)} 2`}
+        opacity={0.92}
+      />
+    </svg>
+  );
+};
+
+/** Handwritten red note (Permanent Marker). progress 0..1 wipes it on left to right. */
+export const MarkerNote: React.FC<{
+  text: string;
+  x: number;
+  y: number;
+  size?: number;
+  rot?: number;
+  progress?: number;
+  color?: string;
+}> = ({ text, x, y, size = 96, rot = -8, progress = 1, color = RED }) => {
+  if (progress <= 0) return null;
+  const p = clamp01(progress);
+  return (
+    <div
+      style={{
+        position: "absolute",
+        left: x,
+        top: y,
+        fontFamily: MARKER,
+        fontSize: size,
+        lineHeight: 1.1,
+        color,
+        whiteSpace: "nowrap",
+        transform: `rotate(${rot}deg)`,
+        transformOrigin: "left center",
+        textShadow: "0 2px 0 rgba(0,0,0,0.15)",
+        mixBlendMode: "multiply",
+        clipPath: p < 1 ? `inset(-20% ${(1 - p) * 100}% -20% -5%)` : undefined,
+      }}
+    >
+      {text}
+    </div>
+  );
+};
+
+/**
+ * Red marker arrow from -> to with a gentle bend. progress 0..1 draws the shaft, then the head.
+ * dashed = a dotted "trajectory" arrow.
+ */
+export const MarkerArrow: React.FC<
+  { from: Pt; to: Pt; bend?: number; progress?: number; dashed?: boolean; strokeWidth?: number } & Size
+> = ({ from, to, bend = 0.18, progress = 1, dashed = false, strokeWidth = 6, w = W, h = H }) => {
+  const id = useSvgId("arw");
+  if (progress <= 0) return null;
+  const [x0, y0] = from;
+  const [x1, y1] = to;
+  const dx = x1 - x0;
+  const dy = y1 - y0;
+  const cx = (x0 + x1) / 2 - dy * bend;
+  const cy = (y0 + y1) / 2 + dx * bend;
+  const d = `M${x0},${y0} Q${cx},${cy} ${x1},${y1}`;
+  const ang = Math.atan2(y1 - cy, x1 - cx);
+  const hl = strokeWidth * 4;
+  const head = `M${x1 - hl * Math.cos(ang - 0.5)},${y1 - hl * Math.sin(ang - 0.5)} L${x1},${y1} L${x1 - hl * Math.cos(ang + 0.5)},${y1 - hl * Math.sin(ang + 0.5)}`;
+  const shaft = seg(progress, 0, 0.85);
+  const headP = easeOutBack(seg(progress, 0.85, 1));
+  return (
+    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none", mixBlendMode: "multiply" }}>
+      <mask id={id} maskUnits="userSpaceOnUse" x={-w} y={-h} width={3 * w} height={3 * h}>
+        <path d={d} pathLength={1} fill="none" stroke="#fff" strokeWidth={strokeWidth * 3} strokeDasharray={`${shaft} 2`} />
+      </mask>
+      <path
+        d={d}
+        fill="none"
+        stroke={RED}
+        strokeWidth={strokeWidth}
+        strokeLinecap="round"
+        strokeDasharray={dashed ? `${strokeWidth * 0.2} ${strokeWidth * 2.6}` : undefined}
+        mask={`url(#${id})`}
+        opacity={0.92}
+      />
+      {headP > 0 ? (
+        <path
+          d={head}
+          fill="none"
+          stroke={RED}
+          strokeWidth={strokeWidth}
+          strokeLinecap="round"
+          strokeLinejoin="round"
+          opacity={0.92}
+          transform={`translate(${x1},${y1}) scale(${headP}) translate(${-x1},${-y1})`}
+        />
+      ) : null}
+    </svg>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/paper.tsx src/kit/paper.tsx
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/paper.tsx	1970-01-01 08:00:00
+++ src/kit/paper.tsx	2026-12-08 01:07:31
@@ -0,0 +1,399 @@
+import React from "react";
+import { INK, MANILA_SHADE, PHOTO, RED, SLATE } from "./inks";
+import { Fibres } from "./desk";
+import { Typed } from "./type";
+import { clamp01, easeInOutCubic, easeOutBack, seg, slideIn, SlideFrom, useSvgId } from "./anim";
+
+export * from "./marks";
+
+// ---- folder ------------------------------------------------------------------------
+/**
+ * Manila case folder. (x, y) is the top-left of the body (the tab sits above y).
+ * open 1 = open (contents visible, as in the style test); animate open 1 -> 0 and the
+ * front cover swings over from the left spine and closes. `cover` renders on the
+ * cover's face (e.g. a stencilled title); stamps that land after closing can be
+ * placed in frame coords above the folder.
+ */
+export const Folder: React.FC<{
+  x: number;
+  y: number;
+  w: number;
+  h: number;
+  rot?: number;
+  tabX?: number;
+  tabW?: number;
+  open?: number;
+  label?: React.ReactNode;
+  cover?: React.ReactNode;
+  children?: React.ReactNode;
+}> = ({ x, y, w, h, rot = 0, tabX = 40, tabW, open = 1, label, cover, children }) => {
+  const tw = tabW ?? Math.min(640, w - 2 * tabX);
+  const tabH = 74;
+  const gid = useSvgId("fold");
+  const d = `M0,${tabH} L${tabX},${tabH} L${tabX + 18},6 Q${tabX + 22},0 ${tabX + 34},0 L${tabX + tw - 34},0 Q${tabX + tw - 22},0 ${tabX + tw - 18},6 L${tabX + tw},${tabH} L${w},${tabH} L${w},${h + tabH} L0,${h + tabH} Z`;
+  const o = clamp01(open);
+  const angle = -180 * easeInOutCubic(o); // 0 = closed flat, -180 = folded open to the left
+  const shade = o < 1 ? (1 - o) * 0.45 * (angle > -90 ? 1 : 0.4) : 0;
+  return (
+    <div
+      style={{
+        position: "absolute",
+        left: x,
+        top: y - tabH,
+        width: w,
+        height: h + tabH,
+        transform: `rotate(${rot}deg)`,
+        filter: "drop-shadow(0 26px 30px rgba(0,0,0,0.7)) drop-shadow(0 4px 6px rgba(0,0,0,0.5))",
+      }}
+    >
+      <svg width={w} height={h + tabH} style={{ position: "absolute", inset: 0 }}>
+        <defs>
+          <clipPath id={`${gid}c`}>
+            <path d={d} />
+          </clipPath>
+          <linearGradient id={`${gid}g`} x1="0" y1="0" x2="0" y2="1">
+            <stop offset="0" stopColor="#ecdfc1" />
+            <stop offset="1" stopColor="#dccba4" />
+          </linearGradient>
+        </defs>
+        <path d={d} fill={`url(#${gid}g)`} />
+        <g clipPath={`url(#${gid}c)`}>
+          <rect x={0} y={h + tabH - 26} width={w} height={26} fill={MANILA_SHADE} />
+          <rect x={0} y={h + tabH - 27} width={w} height={2} fill="#a8946b" opacity={0.7} />
+          <rect x={0} y={tabH} width={w} height={3} fill="#fff7e2" opacity={0.6} />
+        </g>
+      </svg>
+      <div style={{ position: "absolute", inset: 0, clipPath: `path('${d}')` }}>
+        <Fibres w={w} h={h + tabH} strength={0.55} />
+      </div>
+      {label ? <div style={{ position: "absolute", left: tabX + 30, top: 14, width: tw - 60, height: tabH - 22 }}>{label}</div> : null}
+      <div style={{ position: "absolute", left: 0, top: tabH, width: w, height: h }}>{children}</div>
+      {shade > 0 ? <div style={{ position: "absolute", left: 0, top: tabH, width: w, height: h, background: `rgba(10,10,12,${shade})` }} /> : null}
+      {o < 1 ? (
+        <div
+          style={{
+            position: "absolute",
+            left: 0,
+            top: tabH,
+            width: w,
+            height: h,
+            transformOrigin: "left center",
+            transform: `perspective(${Math.max(2600, w * 3)}px) rotateY(${angle}deg)`,
+            transformStyle: "preserve-3d",
+          }}
+        >
+          {/* outer face */}
+          <div
+            style={{
+              position: "absolute",
+              inset: 0,
+              backfaceVisibility: "hidden",
+              background: "linear-gradient(180deg, #ebdec0 0%, #dccaa3 100%)",
+              boxShadow: "inset 0 3px 0 rgba(255,247,226,0.6), inset -6px 0 0 rgba(168,148,107,0.35), 0 8px 18px rgba(0,0,0,0.45)",
+              overflow: "hidden",
+            }}
+          >
+            <Fibres w={w} h={h} strength={0.55} />
+            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 10, background: "rgba(168,148,107,0.35)" }} />
+            {cover}
+          </div>
+          {/* inside face (seen while the cover is still folded back) */}
+          <div
+            style={{
+              position: "absolute",
+              inset: 0,
+              backfaceVisibility: "hidden",
+              transform: "rotateY(180deg)",
+              background: "linear-gradient(180deg, #d9c8a2 0%, #c8b48a 100%)",
+              overflow: "hidden",
+            }}
+          >
+            <Fibres w={w} h={h} strength={0.5} />
+          </div>
+        </div>
+      ) : null}
+    </div>
+  );
+};
+
+/** White sticker label with typed text, for the folder tab. progress types it on. */
+export const TabLabel: React.FC<{ text: string; size?: number; progress?: number }> = ({ text, size = 30, progress = 1 }) => (
+  <div
+    style={{
+      width: "100%",
+      height: "100%",
+      background: PHOTO,
+      boxShadow: "0 1px 2px rgba(0,0,0,0.35)",
+      display: "flex",
+      alignItems: "center",
+      justifyContent: "center",
+      borderTop: `4px solid ${RED}`,
+    }}
+  >
+    <Typed text={text} size={size} lh={1.2} progress={progress} style={{ letterSpacing: 1 }} />
+  </div>
+);
+
+// ---- sheets, photos, clips -----------------------------------------------------------
+export const Sheet: React.FC<{
+  x: number;
+  y: number;
+  w: number;
+  h: number;
+  rot?: number;
+  color?: string;
+  shadow?: number;
+  id?: string;
+  /** extra transform applied before the resting rotation (used by enter animations) */
+  transform?: string;
+  opacity?: number;
+  children?: React.ReactNode;
+  style?: React.CSSProperties;
+}> = ({ x, y, w, h, rot = 0, color = PHOTO, shadow = 1, transform = "", opacity, children, style }) => (
+  <div
+    style={{
+      position: "absolute",
+      left: x,
+      top: y,
+      width: w,
+      height: h,
+      transform: `${transform} rotate(${rot}deg)`,
+      opacity,
+      background: color,
+      boxShadow: `0 ${10 * shadow}px ${18 * shadow}px rgba(0,0,0,${0.45 * Math.min(1, shadow)}), 0 1px 2px rgba(0,0,0,0.4)`,
+      ...style,
+    }}
+  >
+    <Fibres w={w} h={h} strength={0.35} />
+    {children}
+  </div>
+);
+
+/** Fine rotated dot screen, multiplied over a photo so tones read as print. */
+export const HalftoneScreen: React.FC<{ w: number; h: number; id?: string }> = ({ w, h }) => {
+  const id = useSvgId("ht");
+  return (
+    <svg width={w} height={h} style={{ position: "absolute", inset: 0, mixBlendMode: "multiply", opacity: 0.16 }}>
+      <defs>
+        <pattern id={id} width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
+          <circle cx={3.5} cy={3.5} r={1.7} fill={SLATE} />
+        </pattern>
+      </defs>
+      <rect width={w} height={h} fill={`url(#${id})`} />
+    </svg>
+  );
+};
+
+export const PaperClip: React.FC<{ x: number; y: number; rot?: number; scale?: number }> = ({ x, y, rot = 0, scale = 1 }) => {
+  const id = useSvgId("clip");
+  return (
+    <svg
+      width={60 * scale}
+      height={150 * scale}
+      viewBox="0 0 60 150"
+      style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg)`, filter: "drop-shadow(2px 5px 3px rgba(0,0,0,0.55))", overflow: "visible" }}
+    >
+      <defs>
+        <linearGradient id={id} x1="0" x2="1">
+          <stop offset="0" stopColor="#9aa3ab" />
+          <stop offset="0.45" stopColor="#e9edf0" />
+          <stop offset="1" stopColor="#7d868e" />
+        </linearGradient>
+      </defs>
+      <path
+        d="M18,40 L18,118 Q18,138 32,138 Q46,138 46,118 L46,22 Q46,6 30,6 Q12,6 12,22 L12,104 Q12,112 20,112 Q28,112 28,104 L28,40"
+        fill="none"
+        stroke={`url(#${id})`}
+        strokeWidth={5.5}
+        strokeLinecap="round"
+      />
+    </svg>
+  );
+};
+
+/** Red push pin centred on (x, y). progress 0..1 presses it in (pop + shadow tighten). */
+export const Pin: React.FC<{ x: number; y: number; size?: number; progress?: number }> = ({ x, y, size = 34, progress = 1 }) => {
+  if (progress <= 0) return null;
+  const s = progress >= 1 ? 1 : 1.5 - 0.5 * easeOutBack(progress);
+  const lift = progress >= 1 ? 0 : 1 - progress;
+  return (
+    <div
+      style={{
+        position: "absolute",
+        left: x - size / 2,
+        top: y - size / 2,
+        width: size,
+        height: size,
+        borderRadius: "50%",
+        background: `radial-gradient(circle at 35% 30%, #e0645a 0%, ${RED} 45%, #5e120c 100%)`,
+        boxShadow: `${4 + lift * 8}px ${8 + lift * 14}px ${7 + lift * 10}px rgba(0,0,0,${0.55 - lift * 0.2})`,
+        transform: `scale(${s})`,
+        opacity: clamp01(progress * 4),
+      }}
+    />
+  );
+};
+
+/** Print / index-card label line in the bottom margin (Special Elite, >= 32 px). */
+const PrintLabel: React.FC<{ text: string; size: number; progress: number; align: "left" | "right" }> = ({ text, size, progress, align }) => (
+  <div style={{ marginLeft: align === "right" ? "auto" : 4, marginRight: align === "right" ? 6 : 0 }}>
+    <Typed text={text} size={size} lh={1.1} progress={progress} style={{ letterSpacing: 1.5 }} />
+  </div>
+);
+
+/**
+ * White-bordered evidence print with a duotone scene inside.
+ * enter 0..1: slides in from `from`, lifted, then settles; pin presses in at the end.
+ * label: typed exhibit label in the bottom margin (>= 32 px). clip / pin: fasteners.
+ * `scene` (or children) fills the image area; scenes size themselves to it.
+ */
+export const Print: React.FC<{
+  x: number;
+  y: number;
+  w: number;
+  h: number;
+  rot?: number;
+  scene?: React.ReactNode;
+  children?: React.ReactNode;
+  label?: string;
+  labelSize?: number;
+  labelAlign?: "left" | "right";
+  labelProgress?: number;
+  clip?: boolean | { x?: number; rot?: number };
+  pin?: boolean | { x?: number; y?: number };
+  enter?: number;
+  from?: SlideFrom;
+  border?: number;
+  bottom?: number;
+  id?: string;
+  footer?: React.ReactNode;
+}> = ({
+  x,
+  y,
+  w,
+  h,
+  rot = 0,
+  scene,
+  children,
+  label,
+  labelSize = 34,
+  labelAlign = "left",
+  labelProgress = 1,
+  clip,
+  pin,
+  enter = 1,
+  from = "right",
+  border = 26,
+  bottom,
+  footer,
+}) => {
+  if (enter <= 0) return null;
+  const b = border;
+  const bb = bottom ?? (label ? Math.max(border, Math.round(labelSize * 2.1)) : border);
+  const s = slideIn(enter, from);
+  const foot = footer ?? (label ? <PrintLabel text={label} size={labelSize} progress={labelProgress} align={labelAlign} /> : null);
+  const clipCfg = clip ? (typeof clip === "object" ? clip : {}) : null;
+  const pinCfg = pin ? (typeof pin === "object" ? pin : {}) : null;
+  return (
+    <Sheet x={x} y={y} w={w} h={h} rot={rot} shadow={1.3 * s.lift} transform={s.transform} opacity={s.opacity}>
+      <div
+        style={{
+          position: "absolute",
+          left: b,
+          top: b,
+          width: w - 2 * b,
+          height: h - b - bb,
+          overflow: "hidden",
+          background: SLATE,
+          boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.35)",
+        }}
+      >
+        {scene ?? children}
+        <HalftoneScreen w={w - 2 * b} h={h - b - bb} />
+        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(18,20,23,0.45) 100%)" }} />
+        <div style={{ position: "absolute", inset: 0, background: "rgba(214,190,140,0.12)", mixBlendMode: "multiply" }} />
+      </div>
+      {foot ? (
+        <div style={{ position: "absolute", left: b, right: b, top: h - bb, height: bb, display: "flex", alignItems: "center" }}>{foot}</div>
+      ) : null}
+      {clipCfg ? <PaperClip x={clipCfg.x ?? 40} y={-32} rot={clipCfg.rot ?? -6} /> : null}
+      {pinCfg ? <Pin x={pinCfg.x ?? w / 2} y={pinCfg.y ?? Math.max(16, b * 0.6)} progress={seg(enter, 0.86, 1)} /> : null}
+    </Sheet>
+  );
+};
+
+/**
+ * Ruled index card: a typed title over the red rule, typed lines on the blue rules.
+ * typeProgress 0..1 types title then lines; enter 0..1 slides it in like a print.
+ */
+export const IndexCard: React.FC<{
+  x: number;
+  y: number;
+  w: number;
+  h: number;
+  rot?: number;
+  title: string;
+  lines?: string[];
+  size?: number;
+  titleSize?: number;
+  typeProgress?: number;
+  enter?: number;
+  from?: SlideFrom;
+  pin?: boolean | { x?: number; y?: number };
+  children?: React.ReactNode;
+}> = ({ x, y, w, h, rot = 0, title, lines = [], size = 38, titleSize = 34, typeProgress = 1, enter = 1, from = "left", pin, children }) => {
+  if (enter <= 0) return null;
+  const s = slideIn(enter, from);
+  const titleTop = 34;
+  const rule = titleTop + titleSize * 1.5;
+  const linesTop = rule + 18;
+  const lineH = size * 1.21;
+  const firstRule = linesTop + lineH * 0.5 + size * 0.35;
+  const nRules = Math.max(0, Math.floor((h - firstRule) / lineH) + 1);
+  const tChars = title.length;
+  const lChars = lines.reduce((n, l) => n + l.length, 0);
+  const share = tChars + lChars > 0 ? tChars / (tChars + lChars) : 1;
+  const pinCfg = pin ? (typeof pin === "object" ? pin : {}) : null;
+  return (
+    <Sheet x={x} y={y} w={w} h={h} rot={rot} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
+      <div style={{ position: "absolute", left: 0, right: 0, top: rule, height: 3, background: RED, opacity: 0.75 }} />
+      {Array.from({ length: nRules }).map((_, i) => (
+        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: firstRule + i * lineH, height: 1.5, background: "#7c93a8", opacity: 0.45 }} />
+      ))}
+      <Typed text={title} x={34} y={titleTop} size={titleSize} lh={1.2} progress={seg(typeProgress, 0, share)} color={INK} />
+      {lines.length ? <Typed lines={lines} x={34} y={linesTop} size={size} lh={1.21} progress={seg(typeProgress, share, 1)} /> : null}
+      {children}
+      {pinCfg ? <Pin x={pinCfg.x ?? w - 44} y={pinCfg.y ?? 24} progress={seg(enter, 0.86, 1)} /> : null}
+    </Sheet>
+  );
+};
+
+/** Coffee ring stain (multiply). */
+export const CoffeeRing: React.FC<{ x: number; y: number; r: number; opacity?: number }> = ({ x, y, r, opacity = 0.5 }) => {
+  const id = useSvgId("cr");
+  return (
+    <svg
+      width={r * 2 + 40}
+      height={r * 2 + 40}
+      style={{ position: "absolute", left: x - r - 20, top: y - r - 20, mixBlendMode: "multiply", opacity, overflow: "visible" }}
+    >
+      <filter id={id}>
+        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={2} seed={3} />
+        <feDisplacementMap in="SourceGraphic" scale={7} />
+        <feGaussianBlur stdDeviation={0.8} />
+      </filter>
+      <g filter={`url(#${id})`}>
+        <circle cx={r + 20} cy={r + 20} r={r} fill="none" stroke="#7a4a22" strokeWidth={7} opacity={0.75} />
+        <circle cx={r + 20} cy={r + 20} r={r - 6} fill="none" stroke="#9a6534" strokeWidth={3} opacity={0.35} />
+        <path
+          d={`M${r + 20 - r * 0.9},${r + 20 + r * 0.5} A${r},${r} 0 0 0 ${r + 20 + r * 0.2},${r + 20 + r * 0.98}`}
+          fill="none"
+          stroke="#6a3c18"
+          strokeWidth={11}
+          opacity={0.45}
+        />
+      </g>
+    </svg>
+  );
+};
+
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/cargo.tsx src/kit/scenes/cargo.tsx
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/cargo.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/cargo.tsx	2026-12-08 01:03:26
@@ -0,0 +1,91 @@
+import React from "react";
+import { INK } from "../inks";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+/** Barrel side profile path, centred on x=0, from y=0 (top) to y=hh, bulging to half-width bw. */
+const barrelPath = (tw: number, bw: number, hh: number) =>
+  `M${-tw},0 Q${-bw - 6},${hh / 2} ${-tw},${hh} L${tw},${hh} Q${bw + 6},${hh / 2} ${tw},0 Z`;
+
+/** Theory 1: one cask of alcohol, faint vapour curling up from its bung into the dark. */
+export const BarrelVapour: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("vap");
+  const tw = 120;
+  const bw = 160;
+  const hh = 320;
+  const wisps = [-60, -20, 18, 58];
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("bg")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D0} />
+          <stop offset="0.45" stopColor={D1} />
+          <stop offset="1" stopColor={D3} />
+        </linearGradient>
+        <radialGradient id={id("back")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D6} stopOpacity={0.95} />
+          <stop offset="0.6" stopColor={D5} stopOpacity={0.5} />
+          <stop offset="1" stopColor={D4} stopOpacity={0} />
+        </radialGradient>
+        <Blur id={id("b")} sd={5} />
+        <Blur id={id("b2")} sd={2} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("bg")})`} />
+      <ellipse cx={400} cy={470} rx={380} ry={240} fill={`url(#${id("back")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={7} maxR={2.8} minR={0.5} color={D0} opacity={0.4} />
+      {/* floor */}
+      <rect y={566} width={800} height={54} fill={D1} />
+      <ellipse cx={400} cy={572} rx={200} ry={16} fill={D0} opacity={0.7} />
+      {/* the cask */}
+      <g transform={`translate(400,250)`}>
+        <path d={barrelPath(tw, bw, hh)} fill={D0} />
+        {[34, 92, hh - 92, hh - 34].map((y) => {
+          const k = 1 - Math.pow((y - hh / 2) / (hh / 2), 2);
+          const half = tw + (bw - tw) * k + 4;
+          return <rect key={y} x={-half} y={y - 7} width={half * 2} height={14} fill={D2} />;
+        })}
+        {[-0.6, -0.2, 0.2, 0.6].map((s) => (
+          <path key={s} d={`M${s * tw},4 Q${s * (bw + 6)},${hh / 2} ${s * tw},${hh - 4}`} stroke={D1} strokeWidth={3} fill="none" />
+        ))}
+        <ellipse cx={0} cy={0} rx={tw} ry={22} fill={D1} stroke={D2} strokeWidth={6} />
+        <ellipse cx={34} cy={-2} rx={14} ry={5} fill={D0} />
+        <path d={`M${-bw + 18},${hh * 0.3} Q${-bw - 2},${hh / 2} ${-bw + 18},${hh * 0.7}`} stroke={D4} strokeWidth={4} fill="none" opacity={0.7} />
+      </g>
+      {/* vapour */}
+      {wisps.map((x, i) => {
+        const sx = 434 + x * 0.5 + drift * (i % 2 ? 14 : -14);
+        return (
+          <path
+            key={x}
+            d={`M${434 + x * 0.15},244 C${sx - 40},200 ${sx + 50},160 ${sx},110 S${sx - 30 + i * 12},40 ${sx + 20},-10`}
+            stroke={D5}
+            strokeWidth={8 - i}
+            fill="none"
+            strokeLinecap="round"
+            opacity={0.55 - i * 0.07}
+            filter={`url(#${i % 2 ? id("b") : id("b2")})`}
+          />
+        );
+      })}
+    </svg>
+  );
+};
+
+/** Small flat barrel icon (for typed cards), in ink. */
+export const BarrelGlyph: React.FC<{ w?: number; h?: number; color?: string }> = ({ w = 90, h = 110, color = INK }) => (
+  <svg viewBox="-60 -6 120 132" width={w} height={h} style={{ display: "block", overflow: "visible" }}>
+    <path d={barrelPath(42, 54, 120)} fill={color} />
+    {[18, 102].map((y) => (
+      <rect key={y} x={-52} y={y - 4} width={104} height={8} fill="#efe9dc" opacity={0.9} />
+    ))}
+    <ellipse cx={0} cy={0} rx={42} ry={8} fill={color} stroke="#efe9dc" strokeWidth={3} />
+  </svg>
+);
+
+/** Small lifeboat (rowing boat) silhouette, side-on, for cards and arrows. */
+export const LifeboatGlyph: React.FC<{ w?: number; h?: number; color?: string }> = ({ w = 140, h = 56, color = INK }) => (
+  <svg viewBox="0 0 140 56" width={w} height={h} style={{ display: "block", overflow: "visible" }}>
+    <path d="M4,18 L136,18 Q128,46 104,50 L34,50 Q12,46 4,18 Z" fill={color} />
+    <path d="M30,18 L22,4 M110,18 L118,4" stroke={color} strokeWidth={4} strokeLinecap="round" />
+    <path d="M40,30 L-4,52 M100,30 L144,52" stroke={color} strokeWidth={3.5} strokeLinecap="round" />
+  </svg>
+);
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/deck.tsx src/kit/scenes/deck.tsx
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/deck.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/deck.tsx	2026-12-08 01:09:31
@@ -0,0 +1,150 @@
+import React from "react";
+import { rng } from "../inks";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+/**
+ * Where the rail gap sits in EmptyDeck, as fractions of the scene box (exact when the
+ * image area is ~800:620; close otherwise). Use it to place a MarkerCircle.
+ */
+export const EMPTY_DECK_GAP = { x: 410 / 800, y: 392 / 620, rx: 150 / 800, ry: 70 / 620 };
+
+/** A davit arm rising at x0 from the rail and curling over (dir -1 = left, 1 = right), an empty fall hanging. */
+const Davit: React.FC<{ x0: number; base: number; drift: number; dir: 1 | -1 }> = ({ x0, base, drift, dir }) => {
+  const X = (dx: number) => x0 + dir * dx;
+  return (
+    <g>
+      <path d={`M${x0},${base + 20} L${x0},150 Q${x0},74 ${X(56)},76 Q${X(96)},80 ${X(100)},128`} stroke={D0} strokeWidth={18} fill="none" strokeLinecap="round" />
+      <rect x={X(100) - 12} y={128} width={24} height={36} rx={8} fill={D0} />
+      <path d={`M${X(96)},164 Q${X(88) + drift * 8},230 ${X(102)},290 Q${X(108) - drift * 6},318 ${X(98)},340`} stroke={D0} strokeWidth={5} fill="none" />
+      <path d={`M${X(106)},164 Q${X(114) + drift * 6},214 ${X(108)},258`} stroke={D0} strokeWidth={5} fill="none" />
+      <path d={`M${X(94)},336 l-6,14 M${X(98)},340 l1,15 M${X(102)},337 l8,12`} stroke={D0} strokeWidth={2.5} />
+    </g>
+  );
+};
+
+/** The lifeboat's place: two empty davits, slack falls, a gap in the rail, open sea beyond. */
+export const EmptyDeck: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("deck");
+  const r = rng(9);
+  const waves = Array.from({ length: 50 }).map(() => ({ x: r() * 820 - 20, y: 306 + r() * 70, w: 14 + r() * 46 }));
+  const railY = 372;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="1" stopColor={D2} />
+        </linearGradient>
+        <linearGradient id={id("deck")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <Blur id={id("b")} sd={12} />
+      </defs>
+      <rect width={800} height={306} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={240} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.45} />
+      <rect y={300} width={800} height={120} fill={`url(#${id("sea")})`} />
+      {waves.map((v, i) => (
+        <rect key={i} x={v.x} y={v.y} width={v.w} height={2} fill={D5} opacity={0.35} />
+      ))}
+      <ellipse cx={400 + drift * 50} cy={302} rx={420} ry={26} fill={D6} filter={`url(#${id("b")})`} />
+
+      {/* deck, planks converging */}
+      <path d={`M0,${railY + 52} L800,${railY + 52} L800,620 L0,620 Z`} fill={`url(#${id("deck")})`} />
+      {Array.from({ length: 13 }).map((_, i) => (
+        <path key={i} d={`M${i * 66 - 20},${railY + 52} L${(i * 66 - 400) * 2.2 + 400},620`} stroke={D0} strokeWidth={2} opacity={0.6} />
+      ))}
+      {/* bulwark + rail with the gap */}
+      <g fill={D0}>
+        <rect x={0} y={railY} width={300} height={16} />
+        <rect x={520} y={railY} width={280} height={16} />
+        <rect x={0} y={railY + 34} width={300} height={20} />
+        <rect x={520} y={railY + 34} width={280} height={20} />
+        {[16, 96, 176, 256].map((x) => (
+          <rect key={x} x={x} y={railY} width={18} height={54} />
+        ))}
+        {[540, 620, 700, 780].map((x) => (
+          <rect key={x} x={x} y={railY} width={18} height={54} />
+        ))}
+        {/* broken stubs at the gap */}
+        <path d={`M300,${railY} L318,${railY + 3} L308,${railY + 8} L320,${railY + 13} L300,${railY + 16} Z`} />
+        <path d={`M520,${railY} L502,${railY + 4} L512,${railY + 8} L500,${railY + 12} L520,${railY + 16} Z`} />
+      </g>
+      <Davit x0={262} base={railY} drift={drift} dir={1} />
+      <Davit x0={558} base={railY} drift={-drift} dir={-1} />
+      {/* a coil of cut rope on deck */}
+      <ellipse cx={420} cy={560} rx={70} ry={18} fill="none" stroke={D2} strokeWidth={6} opacity={0.8} />
+      <ellipse cx={420} cy={560} rx={44} ry={11} fill="none" stroke={D2} strokeWidth={5} opacity={0.7} />
+    </svg>
+  );
+};
+
+/** Theory 2: the bilge pump, its brake handle up, and its parts laid out on the deck. */
+export const PumpParts: React.FC<SceneProps> = ({ w, h }) => {
+  const id = useIds("pump");
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("wall")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("deck")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D5} />
+          <stop offset="1" stopColor={D3} />
+        </linearGradient>
+      </defs>
+      <rect width={800} height={400} fill={`url(#${id("wall")})`} />
+      <HalftoneBands id={id("wht")} x={0} y={0} w={800} h={400} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.45} />
+      <rect y={400} width={800} height={220} fill={`url(#${id("deck")})`} />
+      {[430, 470, 520, 580].map((y) => (
+        <rect key={y} x={0} y={y} width={800} height={2} fill={D2} opacity={0.6} />
+      ))}
+      <rect y={392} width={800} height={10} fill={D1} />
+
+      {/* the pump: barrel, cap, spout, pivot post and raised brake handle */}
+      <ellipse cx={200} cy={540} rx={70} ry={14} fill={D1} opacity={0.6} />
+      <rect x={160} y={210} width={80} height={330} fill={D0} />
+      <rect x={150} y={200} width={100} height={26} rx={4} fill={D0} />
+      <rect x={154} y={300} width={92} height={10} fill={D2} />
+      <rect x={154} y={450} width={92} height={10} fill={D2} />
+      <path d="M240,280 L300,280 L300,300 L262,300 L262,318 L240,318 Z" fill={D0} />
+      <rect x={192} y={120} width={16} height={90} fill={D0} />
+      <path d="M200,128 L470,48" stroke={D0} strokeWidth={14} strokeLinecap="round" />
+      <path d="M200,128 L60,170" stroke={D0} strokeWidth={14} strokeLinecap="round" />
+      <circle cx={200} cy={128} r={14} fill={D0} />
+      <circle cx={200} cy={128} r={5} fill={D3} />
+
+      {/* parts laid out on the deck */}
+      <g transform="translate(0,-40)">
+      <g fill={D0}>
+        {/* piston rod */}
+        <rect x={330} y={548} width={380} height={12} rx={6} />
+        <path d="M700,540 L740,540 L740,568 L700,568 Z" />
+        {/* plunger bucket */}
+        <ellipse cx={380} cy={480} rx={44} ry={16} />
+        <rect x={336} y={452} width={88} height={28} />
+        <ellipse cx={380} cy={452} rx={44} ry={16} fill={D1} />
+        {/* valve disc + leather washer */}
+        <ellipse cx={510} cy={478} rx={42} ry={15} />
+        <ellipse cx={510} cy={474} rx={18} ry={6} fill={D3} />
+        {/* nuts and bolts */}
+        {[600, 640, 680].map((x, i) => (
+          <g key={x}>
+            <rect x={x} y={470 + (i % 2) * 6} width={26} height={10} rx={2} />
+            <rect x={x + 8} y={478 + (i % 2) * 6} width={8} height={22} />
+          </g>
+        ))}
+        {/* spanner */}
+        <path d="M560,604 L700,592 L702,600 L562,612 Z" />
+        <circle cx={712} cy={594} r={14} />
+      </g>
+      <circle cx={712} cy={594} r={6} fill={D4} />
+      </g>
+    </svg>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/hold.tsx src/kit/scenes/hold.tsx
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/hold.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/hold.tsx	2026-12-08 01:09:31
@@ -0,0 +1,117 @@
+import React from "react";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+/** One barrel seen end-on (head), centred at (cx, cy). */
+const BarrelEnd: React.FC<{ cx: number; cy: number; r: number }> = ({ cx, cy, r }) => (
+  <g>
+    <circle cx={cx} cy={cy} r={r} fill={D0} />
+    <circle cx={cx} cy={cy} r={r - 7} fill="none" stroke={D2} strokeWidth={5} />
+    <circle cx={cx} cy={cy} r={r - 16} fill={D1} />
+    {[-0.5, 0, 0.5].map((k) => (
+      <line key={k} x1={cx + k * r * 0.7} y1={cy - r * 0.78} x2={cx + k * r * 0.7} y2={cy + r * 0.78} stroke={D0} strokeWidth={2.5} />
+    ))}
+    <path d={`M${cx - r * 0.8},${cy - r * 0.45} A${r - 3},${r - 3} 0 0 1 ${cx + r * 0.2},${cy - r * 0.93}`} stroke={D4} strokeWidth={3} fill="none" opacity={0.7} />
+  </g>
+);
+
+/** Food and water: casks stacked end-on in a pyramid, backlit by the open hatch. */
+export const StockedHold: React.FC<SceneProps> = ({ w, h }) => {
+  const id = useIds("hold");
+  const r = 60;
+  const rows = [5, 4, 3, 2];
+  const barrels: { cx: number; cy: number }[] = [];
+  rows.forEach((n, row) => {
+    for (let i = 0; i < n; i++) barrels.push({ cx: 400 + (i - (n - 1) / 2) * (2 * r + 2), cy: 560 - row * (r * 1.75) });
+  });
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("shaft")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D6} stopOpacity={0.95} />
+          <stop offset="1" stopColor={D5} stopOpacity={0.35} />
+        </linearGradient>
+        <radialGradient id={id("pool")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D5} stopOpacity={0.9} />
+          <stop offset="1" stopColor={D5} stopOpacity={0} />
+        </radialGradient>
+        <Blur id={id("b")} sd={10} />
+      </defs>
+      <rect width={800} height={620} fill={D1} />
+      {/* hull ribs */}
+      {[40, 150, 650, 760].map((x, i) => (
+        <path key={x} d={`M${x},0 Q${x + (i < 2 ? 40 : -40)},320 ${x},620`} stroke={D0} strokeWidth={26} fill="none" />
+      ))}
+      {/* light shaft from the hatch */}
+      <path d="M300,0 L500,0 L700,620 L100,620 Z" fill={`url(#${id("shaft")})`} />
+      <ellipse cx={400} cy={600} rx={360} ry={70} fill={`url(#${id("pool")})`} />
+      <rect x={292} y={0} width={216} height={18} fill={D0} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.35} dir="up" />
+      {/* side sacks in shadow */}
+      <path d="M0,620 L0,470 Q30,430 80,450 Q120,420 150,470 L160,620 Z" fill={D0} />
+      <path d="M800,620 L800,480 Q760,440 720,462 Q690,440 660,480 L650,620 Z" fill={D0} />
+      {/* the stack */}
+      {barrels.map((b, i) => (
+        <BarrelEnd key={i} cx={b.cx} cy={b.cy} r={r} />
+      ))}
+      <rect x={60} y={612} width={680} height={8} fill={D0} />
+      <ellipse cx={400} cy={40} rx={200} ry={40} fill={D6} opacity={0.35} filter={`url(#${id("b")})`} />
+    </svg>
+  );
+};
+
+/** Belongings left behind: an open sea chest, a shirt over the edge, boots beside it. */
+export const SeaChest: React.FC<SceneProps> = ({ w, h }) => {
+  const id = useIds("chest");
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D6} stopOpacity={1} />
+          <stop offset="0.5" stopColor={D5} stopOpacity={0.7} />
+          <stop offset="1" stopColor={D3} stopOpacity={0} />
+        </radialGradient>
+        <linearGradient id={id("floor")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+      </defs>
+      {/* wall */}
+      <rect width={800} height={460} fill={D2} />
+      {Array.from({ length: 14 }).map((_, i) => (
+        <rect key={i} x={i * 60} y={0} width={2.5} height={460} fill={D1} opacity={0.6} />
+      ))}
+      <ellipse cx={420} cy={250} rx={380} ry={260} fill={`url(#${id("glow")})`} />
+      <HalftoneBands id={id("wht")} x={0} y={0} w={800} h={460} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.45} />
+      {/* floor */}
+      <rect y={460} width={800} height={160} fill={`url(#${id("floor")})`} />
+      {[490, 530, 580].map((y) => (
+        <rect key={y} x={0} y={y} width={800} height={2} fill={D0} opacity={0.5} />
+      ))}
+      <g transform="translate(0,-34)">
+      <ellipse cx={420} cy={560} rx={300} ry={26} fill={D0} opacity={0.55} />
+
+      {/* lid, thrown open */}
+      <path d="M232,318 L592,318 L622,150 L262,150 Z" fill={D0} />
+      <path d="M262,150 L622,150" stroke={D3} strokeWidth={4} />
+      <path d="M300,152 L280,316 M560,152 L548,316" stroke={D2} strokeWidth={8} />
+      {/* folded clothes peeking above the rim */}
+      <path d="M262,330 Q330,296 410,318 Q470,300 540,326 L540,346 L262,346 Z" fill={D3} />
+      <path d="M300,320 Q350,306 400,322" stroke={D1} strokeWidth={3} fill="none" />
+      {/* chest body */}
+      <path d="M222,336 L602,336 L602,552 L222,552 Z" fill={D0} />
+      <path d="M602,336 L652,320 L652,532 L602,552 Z" fill={D1} />
+      <path d="M222,336 L602,336 L652,320 L272,320 Z" fill={D1} />
+      <path d="M290,336 L290,552 M534,336 L534,552" stroke={D2} strokeWidth={9} />
+      <rect x={394} y={352} width={36} height={46} rx={4} fill={D2} />
+      <path d="M612,410 Q630,440 642,404" stroke={D2} strokeWidth={6} fill="none" />
+      {/* shirt draped over the front edge */}
+      <path d="M330,330 Q380,322 440,334 L452,350 Q446,420 470,470 L440,478 Q420,430 410,380 Q392,440 372,500 L340,494 Q356,420 346,352 Z" fill={D4} />
+      <path d="M346,352 Q380,362 440,350" stroke={D2} strokeWidth={3} fill="none" />
+      {/* boots */}
+      <path d="M672,420 L722,420 L726,530 L790,546 Q806,552 800,572 L668,572 Z" fill={D0} />
+      <path d="M672,420 L722,420" stroke={D3} strokeWidth={4} />
+      <path d="M112,446 L160,440 L170,540 L230,552 Q246,558 240,578 L112,578 Z" fill={D0} transform="rotate(-6 170 510)" />
+      </g>
+    </svg>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/index.ts src/kit/scenes/index.ts
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/index.ts	1970-01-01 08:00:00
+++ src/kit/scenes/index.ts	2026-12-08 01:03:26
@@ -0,0 +1,9 @@
+export { D0, D1, D2, D3, D4, D5, D6, HalftoneBands, sceneSvg, useIds } from "./tones";
+export type { SceneProps } from "./tones";
+export { ShipScene, CabinScene, RailScene } from "./styletest";
+export { ShipSilhouette, TwoShipsFog } from "./ship";
+export { AtlanticRoute } from "./map";
+export { StockedHold, SeaChest } from "./hold";
+export { Hull, Waterspout, EmptySeaDusk, EMPTY_SEA_HORIZON } from "./sea";
+export { EmptyDeck, PumpParts, EMPTY_DECK_GAP } from "./deck";
+export { BarrelVapour, BarrelGlyph, LifeboatGlyph } from "./cargo";
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/map.tsx src/kit/scenes/map.tsx
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/map.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/map.tsx	2026-12-08 01:07:31
@@ -0,0 +1,106 @@
+import React from "react";
+import { INK, PHOTO } from "../inks";
+import { TYPE } from "../fonts";
+import { clamp01 } from "../anim";
+import { D0, D1, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+// Equirectangular window: lon -84..16, lat 54..24, onto 800 x 620.
+const P = (lon: number, lat: number) => `${((lon + 84) * 8).toFixed(1)},${((54 - lat) * (620 / 30)).toFixed(1)}`;
+const poly = (pts: [number, number][]) => "M" + pts.map(([lo, la]) => P(lo, la)).join(" L") + " Z";
+
+const AMERICA: [number, number][] = [
+  [-84, 54], [-60, 54], [-57, 52], [-57, 51.5], [-64, 50], [-65, 49], [-64.5, 48], [-66, 46], [-64.5, 45.8], [-61, 45.5],
+  [-60, 46.2], [-59.8, 45.9], [-63.5, 44.6], [-65.7, 43.5], [-66.2, 44.5], [-67, 44.8], [-69, 43.9], [-70.6, 42.6],
+  [-70, 41.7], [-71, 41.4], [-73.7, 40.6], [-74, 40.5], [-74, 39.6], [-75, 38.9], [-75.3, 38.5], [-75.5, 35.3],
+  [-76.5, 34.6], [-78, 33.8], [-79.2, 33], [-80.5, 32], [-81.4, 30.3], [-81, 29], [-80, 26.5], [-80.4, 25.2], [-81, 25],
+  [-81.8, 26.5], [-82.7, 28], [-83, 29.2], [-84, 30], [-84, 24], [-84, 54],
+];
+const NEWFOUNDLAND: [number, number][] = [[-59.3, 47.6], [-56, 47.6], [-53, 46.6], [-52.7, 47.6], [-53.5, 49.3], [-55.5, 51.6], [-57.2, 50.6]];
+const EUROPE: [number, number][] = [
+  [8, 54], [8, 53.6], [5, 53.4], [4, 52], [3, 51.3], [1.6, 50.9], [0.2, 49.7], [-1.3, 49.6], [-1.8, 48.7], [-4.7, 48.4],
+  [-4.2, 47.8], [-2, 47.2], [-1.2, 46.2], [-1.4, 44.5], [-1.8, 43.4], [-4, 43.5], [-8, 43.7], [-9.3, 43], [-8.9, 41.8],
+  [-8.7, 40.5], [-9.5, 38.7], [-8.8, 38.4], [-8.8, 37], [-7.4, 37.2], [-6.3, 36.6], [-5.6, 36], [-4.4, 36.7], [-2, 36.8],
+  [-0.5, 38.3], [0.2, 38.8], [-0.3, 39.5], [0.9, 41], [3.2, 41.9], [3.1, 43], [4.8, 43.4], [6, 43.1], [7.5, 43.8],
+  [8.8, 44.4], [10.2, 43.9], [11, 42.5], [12.5, 41.5], [14, 40.8], [15.6, 40], [16, 38.5], [16, 54],
+];
+const AFRICA: [number, number][] = [
+  [16, 24], [16, 31.5], [15, 32.3], [11.5, 33.2], [10.2, 34.3], [11, 35.5], [10.3, 36.9], [9.8, 37.3], [8, 36.9], [3, 36.8],
+  [-1, 35.7], [-2.2, 35.1], [-5.3, 35.9], [-6, 35.8], [-6.9, 34], [-8.5, 33.3], [-9.6, 30.4], [-9.8, 29.5], [-11.5, 28.2],
+  [-13, 27.6], [-14.5, 26.2], [-16, 24],
+];
+const BRITAIN: [number, number][] = [[-5.7, 50], [1.4, 51.2], [1.7, 52.7], [0.3, 53.5], [-0.3, 54], [-3.2, 54], [-3, 53.3], [-4.6, 53.3], [-4.2, 52.2], [-5.2, 51.7], [-3.2, 51.4], [-4.5, 51.2]];
+const IRELAND: [number, number][] = [[-6, 54], [-6.1, 53], [-6.4, 52.2], [-8.5, 51.6], [-10.3, 51.8], [-9.5, 53], [-10, 54]];
+const ISLANDS: [number, number, number][] = [
+  [-31.1, 39.5, 5], [-28.6, 38.5, 7], [-28.2, 38.7, 6], [-27.2, 38.7, 7], [-25.5, 37.8, 9], [-25.1, 37, 5], // Azores
+  [9, 42.1, 9], [9.1, 40, 10], [14, 37.5, 11], [2.9, 39.6, 7], [-17, 32.7, 5], // Corsica, Sardinia, Sicily, Mallorca, Madeira
+];
+
+const ROUTE = `M${P(-74, 40.5)} C${P(-58, 42.5)} ${P(-38, 38.5)} ${P(-25, 37.3)} S${P(-10, 35.6)} ${P(-5.6, 35.95)} Q${P(1, 36.2)} ${P(4.6, 38.8)} T${P(7.6, 42)} L${P(8.9, 44.3)}`;
+
+/** A typed paper tag (map label). Font >= 32 units so it stays >= 32 px in a typical print. */
+const Tag: React.FC<{ x: number; y: number; text: string; size?: number }> = ({ x, y, text, size = 44 }) => {
+  const wpx = text.length * size * 0.62 + 24;
+  return (
+    <g>
+      <rect x={x} y={y} width={wpx} height={size * 1.35} fill={PHOTO} />
+      <text x={x + 12} y={y + size * 1.02} fontFamily={TYPE} fontSize={size} fill={INK} letterSpacing={1}>
+        {text}
+      </text>
+    </g>
+  );
+};
+
+/**
+ * Beat 2 route card: duotone North Atlantic, New York to Genoa, dotted route.
+ * progress 0..1 draws the route from New York. Prefers a landscape box (~800:620).
+ */
+export const AtlanticRoute: React.FC<SceneProps & { progress?: number; labels?: boolean }> = ({ w, h, progress = 1, labels = true }) => {
+  const id = useIds("map");
+  const p = clamp01(progress);
+  const [nyx, nyy] = P(-74, 40.7).split(",").map(Number);
+  const [gex, gey] = P(8.9, 44.4).split(",").map(Number);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="1" y2="1">
+          <stop offset="0" stopColor={D5} />
+          <stop offset="1" stopColor={D4} />
+        </linearGradient>
+        <mask id={id("m")} maskUnits="userSpaceOnUse" x={0} y={0} width={800} height={620}>
+          <path d={ROUTE} pathLength={1} fill="none" stroke="#fff" strokeWidth={20} strokeDasharray={`${p} 2`} />
+        </mask>
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.2} minR={0.5} color={D3} opacity={0.5} />
+      {/* graticule every 10 degrees */}
+      <g stroke={D3} strokeWidth={1.2} opacity={0.55}>
+        {[-80, -70, -60, -50, -40, -30, -20, -10, 0, 10].map((lo) => (
+          <line key={lo} x1={(lo + 84) * 8} y1={0} x2={(lo + 84) * 8} y2={620} />
+        ))}
+        {[50, 40, 30].map((la) => (
+          <line key={la} x1={0} y1={(54 - la) * (620 / 30)} x2={800} y2={(54 - la) * (620 / 30)} />
+        ))}
+      </g>
+      {/* land */}
+      <g fill={D0} stroke={D1} strokeWidth={2} strokeLinejoin="round">
+        {[AMERICA, NEWFOUNDLAND, EUROPE, AFRICA, BRITAIN, IRELAND].map((pts, i) => (
+          <path key={i} d={poly(pts)} />
+        ))}
+        {ISLANDS.map(([lo, la, r], i) => {
+          const [x, y] = P(lo, la).split(",").map(Number);
+          return <ellipse key={`i${i}`} cx={x} cy={y} rx={r} ry={r * 0.6} />;
+        })}
+      </g>
+      {/* route */}
+      <path d={ROUTE} fill="none" stroke={D0} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 14" mask={`url(#${id("m")})`} />
+      <circle cx={nyx} cy={nyy} r={10} fill={D6} stroke={D0} strokeWidth={4} />
+      {p >= 1 ? <circle cx={gex} cy={gey} r={10} fill={D6} stroke={D0} strokeWidth={4} /> : null}
+      {labels ? (
+        <>
+          <Tag x={30} y={nyy + 24} text="NEW YORK" />
+          <Tag x={560} y={gey - 96} text="GENOA" />
+        </>
+      ) : null}
+    </svg>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/sea.tsx src/kit/scenes/sea.tsx
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/sea.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/sea.tsx	2026-12-08 01:07:47
@@ -0,0 +1,193 @@
+import React from "react";
+import { rng } from "../inks";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+/** Seaworthy: the hull side-on, sound and riding level; the keel shows through clear water. */
+export const Hull: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("hull");
+  const r = rng(31);
+  const wl = 372;
+  const ripples = Array.from({ length: 46 }).map(() => ({ x: r() * 820 - 20, y: wl + 6 + r() * 230, w: 20 + r() * 60 }));
+  const top = (x: number) => 236 - 40 * Math.pow(Math.max(0, (x - 60) / 700), 2.2); // sheer rising to the bow
+  const sheer = Array.from({ length: 15 })
+    .map((_, i) => {
+      const x = 40 + i * 52;
+      return `${i ? "L" : "M"}${x},${top(x).toFixed(1)}`;
+    })
+    .join(" ");
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <Blur id={id("b")} sd={12} />
+        <Blur id={id("b2")} sd={3} />
+      </defs>
+      <rect width={800} height={wl} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={260} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.45} />
+      <ellipse cx={400 + drift * 50} cy={wl - 10} rx={460} ry={34} fill={D6} filter={`url(#${id("b")})`} />
+      {/* masts and bowsprit, cropped by the frame */}
+      <rect x={300} y={0} width={12} height={240} fill={D0} />
+      <rect x={540} y={0} width={12} height={240} fill={D0} />
+      <path d="M300,40 L120,236 M552,30 L790,200" stroke={D0} strokeWidth={2.5} />
+      <path d="M770,200 L830,150" stroke={D0} strokeWidth={10} strokeLinecap="round" />
+      <rect y={wl} width={800} height={620 - wl} fill={`url(#${id("sea")})`} />
+      {/* submerged hull, paler through the water */}
+      <path d={`M724,${wl} Q716,446 650,468 L150,474 Q96,450 84,${wl} Z`} fill={D2} opacity={0.75} filter={`url(#${id("b2")})`} />
+      <path d={`M170,474 L640,468`} stroke={D1} strokeWidth={10} opacity={0.8} filter={`url(#${id("b2")})`} />
+      <HalftoneBands id={id("seaht")} x={0} y={wl} w={800} h={620 - wl} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
+      {ripples.map((v, i) => (
+        <rect key={i} x={v.x} y={v.y} width={v.w} height={2} fill={D5} opacity={0.3} />
+      ))}
+      {/* the hull above water */}
+      <path d={`${sheer} L784,${top(784) - 6} Q770,300 724,${wl} L84,${wl} L40,${top(40)} Z`} fill={D0} />
+      {[0.25, 0.5, 0.75].map((k) => (
+        <path
+          key={k}
+          d={Array.from({ length: 15 })
+            .map((_, i) => {
+              const x = 60 + i * 46;
+              const y = top(x) + (wl - top(x)) * k;
+              return `${i ? "L" : "M"}${x},${y.toFixed(1)}`;
+            })
+            .join(" ")}
+          stroke={D2}
+          strokeWidth={2}
+          fill="none"
+          opacity={0.7}
+        />
+      ))}
+      <path d={sheer} stroke={D3} strokeWidth={3} fill="none" opacity={0.8} />
+      {/* waterline glint */}
+      <rect x={84} y={wl - 2} width={640} height={4} fill={D5} opacity={0.6} />
+    </svg>
+  );
+};
+
+/** Theory 3: a waterspout, the funnel dropping from the cloud base to a ring of spray. */
+export const Waterspout: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("spout");
+  const r = rng(41);
+  const hz = 420;
+  const sway = drift * 24;
+  const waves = Array.from({ length: 60 }).map(() => {
+    const y = hz + 6 + Math.pow(r(), 1.4) * 190;
+    return { x: r() * 820 - 20, y, w: 14 + ((y - hz) / 200) * 70, o: 0.15 + ((y - hz) / 200) * 0.3 };
+  });
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="0.6" stopColor={D5} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <linearGradient id={id("funnel")} x1="0" y1="0" x2="1" y2="0">
+          <stop offset="0" stopColor={D0} />
+          <stop offset="0.6" stopColor={D1} />
+          <stop offset="1" stopColor={D2} />
+        </linearGradient>
+        <Blur id={id("b")} sd={10} />
+        <Blur id={id("b4")} sd={4} />
+      </defs>
+      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={hz} bands={7} maxR={2.8} minR={0.4} color={D0} opacity={0.4} />
+      {/* storm cloud base */}
+      <path
+        d="M0,0 L800,0 L800,120 Q760,150 700,134 Q660,170 600,148 Q560,180 500,160 Q470,190 420,170 Q370,196 330,160 Q280,180 240,150 Q180,172 140,140 Q80,160 0,130 Z"
+        fill={D0}
+      />
+      <path d="M0,130 Q80,160 140,140 Q180,172 240,150" stroke={D2} strokeWidth={3} fill="none" opacity={0.6} />
+      {/* the funnel */}
+      <path
+        d={`M380,150 Q470,150 470,172 Q440,260 ${416 + sway},340 Q${400 + sway},392 ${398 + sway},${hz - 6} L${380 + sway},${hz - 6} Q${384 + sway},380 ${394 + sway * 0.6},330 Q404,250 380,150 Z`}
+        fill={`url(#${id("funnel")})`}
+      />
+      <path d={`M432,180 Q420,260 ${404 + sway},340`} stroke={D3} strokeWidth={3} fill="none" opacity={0.6} />
+      {/* sea */}
+      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("seaht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.5} dir="up" />
+      {waves.map((v, i) => (
+        <rect key={i} x={v.x} y={v.y} width={v.w} height={2.2} rx={1} fill={D5} opacity={v.o} />
+      ))}
+      {/* spray ring at the base */}
+      <ellipse cx={390 + sway} cy={hz - 4} rx={90} ry={26} fill={D5} opacity={0.85} filter={`url(#${id("b4")})`} />
+      <ellipse cx={390 + sway} cy={hz - 18} rx={60} ry={30} fill={D6} opacity={0.5} filter={`url(#${id("b")})`} />
+      <ellipse cx={390 + sway} cy={hz + 4} rx={120} ry={10} fill={D0} opacity={0.4} filter={`url(#${id("b4")})`} />
+    </svg>
+  );
+};
+
+/** Horizon line of the EmptySeaDusk scene, as a fraction of its height (place the red "?" here). */
+export const EMPTY_SEA_HORIZON = 372 / 620;
+
+/** The lifeboat was never found: an empty sea at dusk, the sun half under the horizon. */
+export const EmptySeaDusk: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("dusk");
+  const r = rng(53);
+  const hz = 372;
+  const glitter = Array.from({ length: 26 }).map((_, i) => ({
+    x: 400 + (r() - 0.5) * (16 + i * 9),
+    y: hz + 8 + i * 9 + r() * 3,
+    w: 34 + r() * 30 - i * 0.8,
+  }));
+  const swell = Array.from({ length: 36 }).map(() => ({ x: r() * 820 - 20, y: hz + 14 + r() * 230, w: 30 + r() * 80 }));
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D0} />
+          <stop offset="0.6" stopColor={D1} />
+          <stop offset="1" stopColor={D3} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D5} stopOpacity={0.95} />
+          <stop offset="0.35" stopColor={D4} stopOpacity={0.55} />
+          <stop offset="1" stopColor={D4} stopOpacity={0} />
+        </radialGradient>
+        <clipPath id={id("above")}>
+          <rect width={800} height={hz} />
+        </clipPath>
+        <Blur id={id("b")} sd={6} />
+      </defs>
+      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={hz} bands={7} maxR={3} minR={0.4} color={D0} opacity={0.35} />
+      <ellipse cx={400} cy={hz} rx={420} ry={190} fill={`url(#${id("glow")})`} />
+      {/* long low cloud streaks */}
+      {[
+        [80, 150, 380, 12],
+        [380, 210, 460, 9],
+        [-40, 262, 300, 7],
+        [520, 300, 320, 6],
+      ].map(([x, y, l, t], i) => (
+        <rect key={i} x={x + drift * (20 + i * 8)} y={y} width={l} height={t + 4} rx={t / 2} fill={D0} opacity={0.85} filter={`url(#${id("b")})`} />
+      ))}
+      <g clipPath={`url(#${id("above")})`}>
+        <circle cx={400} cy={hz + 10} r={70} fill={D6} />
+      </g>
+      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("seaht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.4} dir="up" />
+      {swell.map((v, i) => (
+        <rect key={i} x={v.x} y={v.y} width={v.w} height={2} fill={D4} opacity={0.25} />
+      ))}
+      {glitter.map((g, i) => (
+        <rect key={`g${i}`} x={g.x - g.w / 2} y={g.y} width={g.w} height={2.6} rx={1} fill={D6} opacity={0.75 - i * 0.025} />
+      ))}
+      <rect y={hz - 1} width={800} height={2} fill={D5} opacity={0.6} />
+    </svg>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/ship.tsx src/kit/scenes/ship.tsx
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/ship.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/ship.tsx	2026-12-08 01:09:56
@@ -0,0 +1,128 @@
+import React from "react";
+import { rng } from "../inks";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+/**
+ * Flat brigantine silhouette, waterline at y=0, bow to the right (x ~ +330 bowsprit tip,
+ * stern x ~ -220, masthead y ~ -404). ragged = blown-out / torn sails (the derelict).
+ */
+export const ShipSilhouette: React.FC<{ ragged?: boolean; fill?: string; sail?: string; rigging?: boolean }> = ({
+  ragged = false,
+  fill = D0,
+  sail,
+  rigging = true,
+}) => {
+  const sf = sail ?? fill;
+  return (
+    <g>
+      {rigging ? (
+        <g stroke={fill} strokeWidth={2.2} fill="none">
+          <path d="M110,-402 L330,-96" />
+          <path d="M110,-402 L-60,-382" />
+          <path d="M-60,-382 L-228,-48" />
+          <path d="M110,-402 L60,-46 M110,-402 L160,-48" />
+          <path d="M-60,-382 L-110,-44 M-60,-382 L-12,-46" />
+        </g>
+      ) : null}
+      {/* gaff mainsail + gaff topsail */}
+      <path d="M-63,-330 L-202,-292 Q-226,-180 -236,-62 L-63,-70 Q-78,-200 -63,-330 Z" fill={sf} />
+      <path d="M-63,-372 L-63,-334 L-176,-300 Z" fill={sf} />
+      <path d="M-60,-332 L-206,-290" stroke={fill} strokeWidth={5} />
+      <path d="M-60,-70 L-240,-60" stroke={fill} strokeWidth={5} />
+      {/* jibs */}
+      <path d="M108,-372 L322,-98 Q240,-82 178,-60 Q150,-210 108,-372 Z" fill={sf} />
+      {ragged ? null : <path d="M108,-300 L250,-76 L152,-56 Q138,-180 108,-300 Z" fill={sf} />}
+      {/* masts + bowsprit */}
+      <rect x={106} y={-404} width={8} height={360} fill={fill} />
+      <rect x={-64} y={-384} width={8} height={340} fill={fill} />
+      <path d="M200,-46 L332,-97" stroke={fill} strokeWidth={8} strokeLinecap="round" />
+      {/* foremast square sails */}
+      <path d="M54,-306 L166,-312" stroke={fill} strokeWidth={9} strokeLinecap="round" />
+      <path d="M40,-252 L180,-258" stroke={fill} strokeWidth={5} strokeLinecap="round" />
+      <path d="M24,-196 L196,-203" stroke={fill} strokeWidth={6} strokeLinecap="round" />
+      <path d="M4,-118 L214,-124" stroke={fill} strokeWidth={6} strokeLinecap="round" />
+      {ragged ? (
+        <g fill={sf}>
+          <path d="M46,-252 L70,-252 L62,-212 L56,-226 L50,-196 Z" />
+          <path d="M150,-256 L176,-257 L170,-226 L163,-236 L158,-205 L154,-232 Z" />
+          <path d="M28,-196 L192,-202 Q206,-160 196,-128 L24,-122 Q14,-160 28,-196 Z" />
+          <path d="M14,-118 L44,-119 L36,-90 L28,-100 L22,-74 Z" />
+          <path d="M186,-123 L210,-124 L204,-84 L196,-96 L192,-70 Z" />
+          <path d="M-56,-296 L40,-180 L22,-170 L44,-150 L4,-150 Q-30,-210 -56,-296 Z" />
+        </g>
+      ) : (
+        <g fill={sf}>
+          <path d="M54,-306 L166,-312 Q176,-286 170,-262 L50,-256 Q44,-282 54,-306 Z" />
+          <path d="M40,-252 L180,-258 Q192,-230 186,-206 L36,-200 Q28,-226 40,-252 Z" />
+          <path d="M28,-196 L192,-202 Q206,-160 196,-128 L24,-122 Q14,-160 28,-196 Z" />
+          <path d="M10,-118 L210,-124 Q224,-92 214,-62 L14,-58 Q2,-90 10,-118 Z" />
+        </g>
+      )}
+      {/* hull */}
+      <path d="M-218,-40 L192,-50 Q208,-49 214,-44 L178,8 Q0,18 -192,8 Q-214,-12 -218,-40 Z" fill={fill} />
+      <rect x={-150} y={-62} width={56} height={22} fill={fill} />
+    </g>
+  );
+};
+
+/**
+ * Exhibit A: the Dei Gratia (big foreground silhouette, full sail, bow to the right)
+ * comes up on the Mary Celeste, small and pale on the horizon at left, sails ragged.
+ */
+export const TwoShipsFog: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("two");
+  const r = rng(23);
+  const dx = drift * 60;
+  const waves = Array.from({ length: 80 }).map(() => {
+    const y = 412 + Math.pow(r(), 1.5) * 210;
+    const k = (y - 405) / 215;
+    return { x: r() * 840 - 20, y, w: 12 + k * 80 + r() * 30, o: 0.12 + k * 0.3 };
+  });
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="0.55" stopColor={D4} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="0.4" stopColor={D2} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <Blur id={id("b14")} sd={14} />
+        <Blur id={id("b3")} sd={2.2} />
+      </defs>
+      <rect width={800} height={410} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={260} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.5} />
+      <ellipse cx={260} cy={300} rx={420} ry={140} fill={D6} opacity={0.45} filter={`url(#${id("b14")})`} />
+
+      {/* distant derelict on the horizon */}
+      <g transform="translate(170,404) scale(0.34)" filter={`url(#${id("b3")})`} opacity={0.9}>
+        <ShipSilhouette ragged fill={D3} rigging={false} />
+      </g>
+      <ellipse cx={170 + dx} cy={400} rx={200} ry={20} fill={D6} opacity={0.75} filter={`url(#${id("b14")})`} />
+
+      {/* sea */}
+      <rect y={404} width={800} height={216} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("seaht")} x={0} y={404} w={800} h={216} bands={5} maxR={2.6} minR={0.7} color={D0} opacity={0.5} dir="up" />
+      {waves.map((v, i) => (
+        <rect key={i} x={v.x} y={v.y} width={v.w} height={2.2} rx={1} fill={D5} opacity={v.o} />
+      ))}
+
+      {/* Dei Gratia, foreground */}
+      <g transform="translate(470,562) scale(0.92)">
+        <path d="M-220,6 L200,6 L170,46 L-190,46 Z" fill={D0} opacity={0.35} filter={`url(#${id("b3")})`} />
+        <ShipSilhouette fill={D0} />
+      </g>
+      {/* bow wave */}
+      <path d="M760,520 Q790,528 800,540" stroke={D5} strokeWidth={4} fill="none" opacity={0.6} />
+
+      {/* drifting fog */}
+      <ellipse cx={420 + dx} cy={560} rx={330} ry={24} fill={D5} opacity={0.55} filter={`url(#${id("b14")})`} />
+      <ellipse cx={120 - dx} cy={470} rx={240} ry={22} fill={D5} opacity={0.45} filter={`url(#${id("b14")})`} />
+      <ellipse cx={600 + dx * 1.4} cy={260} rx={260} ry={18} fill={D5} opacity={0.3} filter={`url(#${id("b14")})`} />
+    </svg>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/styletest.tsx src/kit/scenes/styletest.tsx
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/styletest.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/styletest.tsx	2026-12-08 00:58:59
@@ -0,0 +1,316 @@
+import React from "react";
+import { rng } from "../inks";
+import { D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+// The three style-test scenes, unchanged in look (ids are now per-instance).
+// RailScene is superseded by EmptyDeck for Ep01 but kept for the style stills.
+
+// =============================================================================
+// 1. The ghost ship under sail in fog
+// =============================================================================
+export const ShipScene: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const dx = drift * 70;
+  const id = useIds("ship");
+  const r = rng(11);
+  const waves = Array.from({ length: 70 }).map(() => {
+    const y = 470 + Math.pow(r(), 1.6) * 170;
+    const k = (y - 460) / 180;
+    return { x: r() * 820 - 20, y, w: 14 + k * 70 + r() * 30, o: 0.15 + k * 0.35 };
+  });
+  const glints = Array.from({ length: 16 }).map((_, i) => ({
+    x: 612 + (r() - 0.5) * (30 + i * 9),
+    y: 474 + i * 10 + r() * 4,
+    w: 20 + r() * 30 - i,
+  }));
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D1} />
+          <stop offset="0.4" stopColor={D3} />
+          <stop offset="0.8" stopColor={D5} />
+        </linearGradient>
+        <radialGradient id={id("moonglow")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D6} stopOpacity={0.95} />
+          <stop offset="0.35" stopColor={D6} stopOpacity={0.45} />
+          <stop offset="1" stopColor={D6} stopOpacity={0} />
+        </radialGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="0.35" stopColor={D2} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <linearGradient id={id("sail")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="0.5" stopColor={D1} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <filter id={id("fogblur")} x="-20%" y="-50%" width="140%" height="200%">
+          <feGaussianBlur stdDeviation={14} />
+        </filter>
+        <filter id={id("fogblur2")} x="-20%" y="-50%" width="140%" height="200%">
+          <feGaussianBlur stdDeviation={6} />
+        </filter>
+      </defs>
+
+      {/* sky + moon behind fog */}
+      <rect width={800} height={470} fill={`url(#${id("sky")})`} />
+      <ellipse cx={370} cy={330} rx={420} ry={230} fill={`url(#${id("moonglow")})`} opacity={0.85} />
+      <circle cx={610} cy={150} r={170} fill={`url(#${id("moonglow")})`} />
+      <circle cx={610} cy={150} r={40} fill={D6} opacity={0.85} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={300} bands={7} maxR={3.0} minR={0.5} color={D0} opacity={0.6} />
+
+      {/* far fog bank on horizon */}
+      <ellipse cx={400} cy={455} rx={520} ry={42} fill={D5} filter={`url(#${id("fogblur")})`} opacity={0.95} />
+
+      {/* sea */}
+      <rect y={462} width={800} height={160} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("seaht")} x={0} y={462} w={800} h={160} bands={5} maxR={2.6} minR={0.7} color={D0} opacity={0.55} dir="up" />
+      {waves.map((w, i) => (
+        <rect key={i} x={w.x} y={w.y} width={w.w} height={2.2} rx={1} fill={D5} opacity={w.o} />
+      ))}
+      {glints.map((g, i) => (
+        <rect key={`g${i}`} x={g.x - g.w / 2} y={g.y} width={g.w} height={2.4} rx={1} fill={D6} opacity={0.55 - i * 0.025} />
+      ))}
+
+      {/* the ship */}
+      <g transform="translate(345,474) scale(1.06)">
+        {/* reflection */}
+        <path d="M-200,6 L180,6 L150,40 L-170,40 Z" fill={D0} opacity={0.35} filter={`url(#${id("fogblur2")})`} />
+
+        {/* rigging behind */}
+        <g stroke={D0} strokeWidth={1.8} fill="none" opacity={0.9}>
+          <path d="M110,-402 L330,-96" />
+          <path d="M110,-402 L-60,-382" />
+          <path d="M-60,-382 L-228,-48" />
+          <path d="M110,-402 L60,-46 M110,-402 L160,-48" />
+          <path d="M-60,-382 L-110,-44 M-60,-382 L-12,-46" />
+          <path d="M-60,-300 L110,-46" />
+        </g>
+
+        {/* main gaff sail */}
+        <path d="M-63,-330 L-202,-292 Q-226,-180 -236,-62 L-63,-70 Q-78,-200 -63,-330 Z" fill={`url(#${id("sail")})`} />
+        <path d="M-63,-372 L-63,-334 L-176,-300 Z" fill={D2} opacity={0.85} />
+        <path d="M-60,-332 L-206,-290" stroke={D0} strokeWidth={5} />
+        <path d="M-60,-70 L-240,-60" stroke={D0} strokeWidth={5} />
+
+        {/* jibs / staysails */}
+        <path d="M108,-372 L322,-98 Q240,-82 178,-60 Q150,-210 108,-372 Z" fill={`url(#${id("sail")})`} opacity={0.92} />
+        <path d="M108,-300 L250,-76 L152,-56 Q138,-180 108,-300 Z" fill={D1} opacity={0.9} />
+        {/* torn staysail flapping */}
+        <path d="M-56,-296 L40,-180 L22,-170 L44,-150 L4,-150 Q-30,-210 -56,-296 Z" fill={D2} opacity={0.75} />
+
+        {/* masts */}
+        <rect x={106} y={-404} width={8} height={360} fill={D0} />
+        <rect x={-64} y={-384} width={8} height={340} fill={D0} />
+        <path d="M200,-46 L332,-97" stroke={D0} strokeWidth={8} strokeLinecap="round" />
+
+        {/* fore yards & sails (3/4 view) */}
+        {/* topgallant: furled */}
+        <path d="M54,-306 L166,-312" stroke={D0} strokeWidth={9} strokeLinecap="round" />
+        {/* upper topsail: blown away - shreds */}
+        <path d="M40,-252 L180,-258" stroke={D0} strokeWidth={5} strokeLinecap="round" />
+        <path d="M46,-252 L70,-252 L62,-212 L56,-226 L50,-196 Z" fill={D2} />
+        <path d="M150,-256 L176,-257 L170,-226 L163,-236 L158,-205 L154,-232 Z" fill={D2} />
+        {/* lower topsail: set */}
+        <path d="M28,-196 L192,-202 Q206,-160 196,-128 L24,-122 Q14,-160 28,-196 Z" fill={`url(#${id("sail")})`} />
+        <path d="M24,-196 L196,-203" stroke={D0} strokeWidth={6} strokeLinecap="round" />
+        <path d="M22,-160 Q110,-150 200,-164" stroke={D0} strokeWidth={1.4} fill="none" opacity={0.6} />
+        {/* foresail: blown away - tatters on the yard */}
+        <path d="M4,-118 L214,-124" stroke={D0} strokeWidth={6} strokeLinecap="round" />
+        <path d="M14,-118 L44,-119 L36,-90 L28,-100 L22,-74 Z" fill={D2} />
+        <path d="M120,-121 L140,-122 L134,-98 L127,-104 Z" fill={D2} opacity={0.9} />
+        <path d="M186,-123 L210,-124 L204,-84 L196,-96 L192,-70 Z" fill={D2} />
+
+        {/* hull */}
+        <path d="M-218,-40 L192,-50 Q208,-49 214,-44 L178,8 Q0,18 -192,8 Q-214,-12 -218,-40 Z" fill={D0} />
+        <path d="M-214,-42 L194,-52" stroke={D3} strokeWidth={2} opacity={0.7} />
+        <path d="M-200,-22 L200,-30" stroke={D2} strokeWidth={1.5} opacity={0.6} />
+        {/* deck house / empty helm */}
+        <rect x={-150} y={-62} width={56} height={22} fill={D0} />
+        <circle cx={-188} cy={-62} r={11} fill="none" stroke={D0} strokeWidth={3} />
+      </g>
+
+      {/* foreground fog drifting across the hull */}
+      <ellipse cx={250 + dx} cy={480} rx={300} ry={26} fill={D5} opacity={0.75} filter={`url(#${id("fogblur")})`} />
+      <ellipse cx={600 - dx * 0.7} cy={492} rx={260} ry={22} fill={D5} opacity={0.6} filter={`url(#${id("fogblur")})`} />
+      <ellipse cx={330 + dx * 1.3} cy={300} rx={260} ry={18} fill={D5} opacity={0.35} filter={`url(#${id("fogblur")})`} />
+      <ellipse cx={120 + dx * 0.5} cy={560} rx={240} ry={30} fill={D4} opacity={0.35} filter={`url(#${id("fogblur")})`} />
+    </svg>
+  );
+};
+
+// =============================================================================
+// 2. The captain's cabin: table set, nobody there
+// =============================================================================
+export const CabinScene: React.FC<SceneProps> = ({ w, h }) => {
+  const id = useIds("cabin");
+  const planks = Array.from({ length: 14 }).map((_, i) => i * 60);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("wall")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D0} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <radialGradient id={id("portglow")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D6} stopOpacity={0.7} />
+          <stop offset="1" stopColor={D6} stopOpacity={0} />
+        </radialGradient>
+        <linearGradient id={id("shaft")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D6} stopOpacity={0.4} />
+          <stop offset="1" stopColor={D6} stopOpacity={0.05} />
+        </linearGradient>
+        <linearGradient id={id("floor")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <linearGradient id={id("tabletop")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="1" stopColor={D3} />
+        </linearGradient>
+        <filter id={id("cblur")}>
+          <feGaussianBlur stdDeviation={10} />
+        </filter>
+      </defs>
+
+      {/* back wall: planks */}
+      <rect width={800} height={400} fill={`url(#${id("wall")})`} />
+      {planks.map((x) => (
+        <rect key={x} x={x} y={0} width={2.5} height={400} fill={D2} opacity={0.5} />
+      ))}
+      <rect x={0} y={60} width={800} height={10} fill={D0} />
+      <rect x={0} y={384} width={800} height={16} fill={D0} />
+
+      {/* porthole with fog outside */}
+      <circle cx={560} cy={190} r={150} fill={`url(#${id("portglow")})`} />
+      <circle cx={560} cy={190} r={78} fill={D0} />
+      <circle cx={560} cy={190} r={66} fill={D5} />
+      <rect x={494} y={204} width={132} height={52} fill={D4} opacity={0.9} />
+      <circle cx={560} cy={190} r={66} fill="none" stroke={D3} strokeWidth={5} />
+      {[0, 60, 120, 180, 240, 300].map((a) => (
+        <circle
+          key={a}
+          cx={560 + 72 * Math.cos((a * Math.PI) / 180)}
+          cy={190 + 72 * Math.sin((a * Math.PI) / 180)}
+          r={4}
+          fill={D3}
+        />
+      ))}
+
+      {/* hanging lamp, unlit */}
+      <path d="M250,0 L250,96" stroke={D3} strokeWidth={3} />
+      <path d="M228,96 L272,96 L264,150 L236,150 Z" fill={D0} stroke={D3} strokeWidth={3} />
+      <rect x={240} y={104} width={20} height={38} fill={D2} />
+      <path d="M232,150 L268,150 L258,166 L242,166 Z" fill={D0} />
+
+      {/* floor */}
+      <rect y={400} width={800} height={220} fill={`url(#${id("floor")})`} />
+      {[430, 470, 520, 580].map((y) => (
+        <rect key={y} x={0} y={y} width={800} height={2} fill={D0} opacity={0.55} />
+      ))}
+      <HalftoneBands id={id("floorht")} x={0} y={400} w={800} h={220} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.6} dir="up" />
+
+      {/* light shaft from the porthole onto the table */}
+      <path d="M500,230 L620,150 L560,560 L250,560 Z" fill={`url(#${id("shaft")})`} />
+
+      {/* chair behind table (pushed back, askew) */}
+      <g transform="translate(560,300) rotate(8)">
+        <rect x={0} y={0} width={14} height={190} fill={D0} />
+        <rect x={110} y={0} width={14} height={190} fill={D0} />
+        <rect x={0} y={10} width={124} height={16} fill={D0} />
+        <rect x={0} y={52} width={124} height={12} fill={D0} />
+      </g>
+
+      {/* second chair, knocked askew at the table end */}
+      <g transform="translate(150,318) rotate(-12)">
+        <rect x={0} y={0} width={14} height={200} fill={D0} />
+        <rect x={96} y={0} width={14} height={200} fill={D0} />
+        <rect x={0} y={8} width={110} height={18} fill={D0} />
+        <rect x={0} y={50} width={110} height={12} fill={D0} />
+        <rect x={0} y={118} width={110} height={14} fill={D0} />
+      </g>
+      {/* table */}
+      <path d="M130,400 L670,400 L740,470 L60,470 Z" fill={`url(#${id("tabletop")})`} />
+      <rect x={60} y={470} width={680} height={22} fill={D1} />
+      <rect x={96} y={492} width={22} height={128} fill={D0} />
+      <rect x={682} y={492} width={22} height={128} fill={D0} />
+      <rect x={200} y={492} width={16} height={100} fill={D0} opacity={0.8} />
+      <rect x={584} y={492} width={16} height={100} fill={D0} opacity={0.8} />
+
+      {/* on the table: closed log book, tin cup, inkwell, rolled chart */}
+      <path d="M200,428 L330,420 L350,452 L210,462 Z" fill={D0} />
+      <path d="M206,432 L326,424" stroke={D3} strokeWidth={2} />
+      <rect x={430} y={402} width={44} height={50} rx={4} fill={D1} />
+      <ellipse cx={452} cy={404} rx={22} ry={6} fill={D3} />
+      <path d="M474,414 Q492,426 474,440" stroke={D1} strokeWidth={6} fill="none" />
+      <rect x={530} y={428} width={26} height={22} fill={D0} />
+      <path d="M548,428 L572,388" stroke={D0} strokeWidth={3} />
+      <rect x={590} y={440} width={110} height={18} rx={9} fill={D5} transform="rotate(-6 645 449)" />
+
+      {/* haze */}
+      <ellipse cx={560} cy={330} rx={260} ry={60} fill={D6} opacity={0.12} filter={`url(#${id("cblur")})`} />
+    </svg>
+  );
+};
+
+// =============================================================================
+// 3. The rail: a section removed where the lifeboat went over
+// =============================================================================
+export const RailScene: React.FC<SceneProps> = ({ w, h }) => {
+  const id = useIds("rail");
+  const r = rng(5);
+  const waves = Array.from({ length: 40 }).map(() => ({
+    x: r() * 600 - 20,
+    y: 300 + r() * 170,
+    w: 16 + r() * 50,
+  }));
+  return (
+    <svg viewBox="0 0 560 520" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("rsky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("rsea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <linearGradient id={id("rdeck")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <filter id={id("rblur")}>
+          <feGaussianBlur stdDeviation={12} />
+        </filter>
+      </defs>
+      <rect width={560} height={300} fill={`url(#${id("rsky")})`} />
+      <HalftoneBands id={id("rskyht")} x={0} y={0} w={560} h={220} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} />
+      <rect y={290} width={560} height={230} fill={`url(#${id("rsea")})`} />
+      {waves.map((w, i) => (
+        <rect key={i} x={w.x} y={w.y} width={w.w} height={2} fill={D5} opacity={0.3} />
+      ))}
+      <ellipse cx={280} cy={292} rx={360} ry={30} fill={D5} filter={`url(#${id("rblur")})`} />
+
+      {/* deck */}
+      <path d="M0,430 L560,400 L560,520 L0,520 Z" fill={`url(#${id("rdeck")})`} />
+      {/* rail: posts + top rail, with a gap in the middle */}
+      <g fill={D0}>
+        <path d="M0,326 L180,316 L180,336 L0,348 Z" />
+        <path d="M352,307 L560,296 L560,316 L352,328 Z" />
+        {[10, 70, 130, 172].map((x) => (
+          <rect key={x} x={x} y={330 - x * 0.055} width={16} height={110} />
+        ))}
+        {[358, 420, 480, 540].map((x) => (
+          <rect key={x} x={x} y={318 - (x - 352) * 0.055} width={16} height={100} />
+        ))}
+        {/* broken stubs */}
+        <path d="M180,320 L196,322 L190,328 L198,333 L180,334 Z" />
+        <path d="M352,311 L336,315 L344,318 L334,324 L352,326 Z" />
+      </g>
+      {/* dangling cut rope */}
+      <path d="M352,326 Q340,360 352,392 Q360,410 350,424" stroke={D0} strokeWidth={4} fill="none" />
+      <path d="M346,420 L342,432 M350,424 L352,436 M354,422 L360,432" stroke={D0} strokeWidth={2} />
+    </svg>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/tones.tsx src/kit/scenes/tones.tsx
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/scenes/tones.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/tones.tsx	2026-12-08 00:58:42
@@ -0,0 +1,75 @@
+import React from "react";
+import { SLATE, SLATE_MID, FOG } from "../inks";
+import { useSvgId } from "../anim";
+
+// Duotone photo tones (slate -> paper), used only inside evidence prints.
+export const D0 = SLATE; // darkest: silhouettes
+export const D1 = "#2a3542";
+export const D2 = SLATE_MID;
+export const D3 = "#66737f";
+export const D4 = FOG;
+export const D5 = "#c4c6c0"; // lit fog
+export const D6 = "#dcd8cc"; // brightest (moon / porthole)
+
+/**
+ * Every scene: <XScene w h /> fills its box (100% x 100% when w/h are omitted, which is
+ * what Print's image area wants). drift 0..1 (optional) slowly moves fog / water.
+ */
+export type SceneProps = { w?: number; h?: number; drift?: number };
+
+export const sceneSvg = (w?: number, h?: number): React.CSSProperties => ({
+  position: "absolute",
+  left: 0,
+  top: 0,
+  width: w ?? "100%",
+  height: h ?? "100%",
+});
+
+/** Unique-id factory for one scene instance: const id = useIds("ship"); id("sky"). */
+export const useIds = (prefix: string) => {
+  const base = useSvgId(prefix);
+  return (name: string) => `${base}${name}`;
+};
+
+/** Banded halftone: dot size steps across `bands` horizontal strips. */
+export const HalftoneBands: React.FC<{
+  id: string;
+  x: number;
+  y: number;
+  w: number;
+  h: number;
+  bands: number;
+  maxR: number;
+  minR?: number;
+  color: string;
+  opacity: number;
+  dir?: "down" | "up";
+  step?: number;
+}> = ({ id, x, y, w, h, bands, maxR, minR = 0.5, color, opacity, dir = "down", step = 9 }) => {
+  const bh = h / bands;
+  return (
+    <g opacity={opacity}>
+      <defs>
+        {Array.from({ length: bands }).map((_, i) => {
+          const t = i / (bands - 1);
+          const r = dir === "down" ? maxR - (maxR - minR) * t : minR + (maxR - minR) * t;
+          return (
+            <pattern key={i} id={`${id}${i}`} width={step} height={step} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
+              <circle cx={step / 2} cy={step / 2} r={r} fill={color} />
+            </pattern>
+          );
+        })}
+      </defs>
+      {Array.from({ length: bands }).map((_, i) => (
+        <rect key={i} x={x} y={y + i * bh} width={w} height={bh + 0.5} fill={`url(#${id}${i})`} />
+      ))}
+    </g>
+  );
+};
+
+/** Soft blur filter defs helper. */
+export const Blur: React.FC<{ id: string; sd: number }> = ({ id, sd }) => (
+  <filter id={id} x="-30%" y="-60%" width="160%" height="220%">
+    <feGaussianBlur stdDeviation={sd} />
+  </filter>
+);
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/kit/type.tsx src/kit/type.tsx
--- docs/superpowers/sdd-ep01/snap/base1/src/kit/type.tsx	1970-01-01 08:00:00
+++ src/kit/type.tsx	2026-12-08 00:55:45
@@ -0,0 +1,127 @@
+import React from "react";
+import { INK, MANILA } from "./inks";
+import { TITLE, TYPE } from "./fonts";
+import { clamp01, easeInCubic, easeOutCubic, seg } from "./anim";
+
+/**
+ * Typewriter text (Special Elite). progress 0..1 reveals characters in order across
+ * all lines; the unrevealed remainder keeps its space so layout never jumps.
+ * Give `text` (one line) or `lines`. With x/y it positions itself absolutely.
+ */
+export const Typed: React.FC<{
+  text?: string;
+  lines?: string[];
+  x?: number;
+  y?: number;
+  size?: number;
+  lh?: number;
+  color?: string;
+  progress?: number;
+  caret?: boolean;
+  rot?: number;
+  style?: React.CSSProperties;
+}> = ({ text, lines, x, y, size = 34, lh = 1.45, color = INK, progress = 1, caret = true, rot = 0, style }) => {
+  const ls = lines ?? (text !== undefined ? [text] : []);
+  const total = ls.reduce((n, l) => n + l.length, 0);
+  let left = Math.round(clamp01(progress) * total);
+  const typing = progress > 0 && progress < 1;
+  let caretPlaced = false;
+  const positioned: React.CSSProperties =
+    x !== undefined || y !== undefined ? { position: "absolute", left: x ?? 0, top: y ?? 0 } : {};
+  return (
+    <div
+      style={{
+        fontFamily: TYPE,
+        fontSize: size,
+        lineHeight: lh,
+        color,
+        whiteSpace: "pre",
+        transform: rot ? `rotate(${rot}deg)` : undefined,
+        transformOrigin: "left top",
+        ...positioned,
+        ...style,
+      }}
+    >
+      {ls.map((l, i) => {
+        const shown = Math.max(0, Math.min(l.length, left));
+        left -= shown;
+        const showCaret = typing && caret && !caretPlaced && (shown < l.length || i === ls.length - 1);
+        if (showCaret) caretPlaced = true;
+        return (
+          <div key={i} style={{ opacity: 0.86 + ((i * 37) % 10) / 70 }}>
+            {l.slice(0, shown)}
+            {showCaret ? (
+              <span
+                style={{
+                  display: "inline-block",
+                  width: size * 0.08,
+                  height: size * 0.9,
+                  marginLeft: size * 0.04,
+                  marginRight: -size * 0.12,
+                  verticalAlign: "-0.12em",
+                  background: color,
+                  opacity: 0.75,
+                }}
+              />
+            ) : null}
+            <span style={{ color: "transparent" }}>{l.slice(shown)}</span>
+          </div>
+        );
+      })}
+    </div>
+  );
+};
+
+export type TitleLine = string | { text: string; size?: number; letterSpacing?: number };
+
+/**
+ * Big Shoulders Stencil 800 title. Each line thuds in (drops from a larger scale,
+ * slight undershoot, settles) as progress goes 0 -> 1, staggered line by line.
+ */
+export const StencilTitle: React.FC<{
+  lines: TitleLine[];
+  x: number;
+  y: number;
+  size?: number;
+  progress?: number;
+  color?: string;
+  lh?: number;
+  width?: number;
+  rot?: number;
+}> = ({ lines, x, y, size = 120, progress = 1, color = MANILA, lh = 0.9, width, rot = 0 }) => {
+  const n = lines.length;
+  const stagger = n > 1 ? 0.35 / (n - 1) : 0;
+  const span = 1 - stagger * (n - 1);
+  return (
+    <div style={{ position: "absolute", left: x, top: y, width, transform: rot ? `rotate(${rot}deg)` : undefined }}>
+      {lines.map((ln, i) => {
+        const L = typeof ln === "string" ? { text: ln } : ln;
+        const lp = seg(progress, i * stagger, i * stagger + span);
+        const drop = seg(lp, 0, 0.7);
+        const settle = seg(lp, 0.7, 1);
+        const scale = lp >= 1 ? 1 : 1.3 - 0.33 * easeInCubic(drop) + 0.03 * easeOutCubic(settle);
+        const fs = L.size ?? size;
+        return (
+          <div
+            key={i}
+            style={{
+              fontFamily: TITLE,
+              fontWeight: 800,
+              color,
+              fontSize: fs,
+              lineHeight: lh,
+              letterSpacing: L.letterSpacing ?? (fs > 140 ? 0 : 1),
+              whiteSpace: "nowrap",
+              textShadow: "0 6px 24px rgba(0,0,0,0.7)",
+              opacity: clamp01(lp * 3),
+              transform: `scale(${scale})`,
+              transformOrigin: "left center",
+            }}
+          >
+            {L.text}
+          </div>
+        );
+      })}
+    </div>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/noir/kit.tsx src/noir/kit.tsx
--- docs/superpowers/sdd-ep01/snap/base1/src/noir/kit.tsx	2026-12-08 00:51:25
+++ src/noir/kit.tsx	2026-12-08 01:03:33
@@ -1,473 +1,7 @@
-import React from "react";
-import { AbsoluteFill } from "remotion";
-import { loadFont as loadElite } from "@remotion/google-fonts/SpecialElite";
-import { loadFont as loadStencil } from "@remotion/google-fonts/BigShouldersStencil";
-import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";
-import { loadFont as loadMarker } from "@remotion/google-fonts/PermanentMarker";
-
-// ---- inks --------------------------------------------------------------------
-export const INK = "#121417"; // desk / ink
-export const SLATE = "#1c2530"; // deep navy shadow, photo darks
-export const SLATE_MID = "#3d4b5a"; // photo mid-tone (slate lifted toward paper)
-export const FOG = "#8e9ba6"; // cold blue-grey: fog, sea haze
-export const MANILA = "#e6d8b8"; // folder / paper
-export const MANILA_SHADE = "#c8b48a"; // folder edge / crease
-export const PHOTO = "#efe9dc"; // aged photo off-white
-export const RED = "#b0261c"; // evidence red (sparingly)
-
-// ---- type ----------------------------------------------------------------------
-export const TYPE = loadElite().fontFamily; // typewriter: labels, notes
-export const TITLE = loadStencil("normal", { weights: ["700", "800", "900"], subsets: ["latin"] }).fontFamily;
-export const CAPTION = loadOswald("normal", { weights: ["600", "700"], subsets: ["latin"] }).fontFamily;
-export const MARKER = loadMarker().fontFamily;
-
-export const W = 1080;
-export const H = 1920;
-
-// ---- deterministic rng -----------------------------------------------------------
-export const rng = (seed: number) => {
-  let a = seed;
-  return () => {
-    a |= 0;
-    a = (a + 0x6d2b79f5) | 0;
-    let t = Math.imul(a ^ (a >>> 15), 1 | a);
-    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
-    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
-  };
-};
-
-// ---- desk ------------------------------------------------------------------------
-/** Dark desk with a warm lamp pool centred at (cx, cy). */
-export const Desk: React.FC<{ cx?: number; cy?: number }> = ({ cx = 540, cy = 980 }) => (
-  <AbsoluteFill
-    style={{
-      background: `radial-gradient(ellipse 760px 980px at ${cx}px ${cy}px, #4a4236 0%, #2c2924 38%, #17181a 70%, ${INK} 100%)`,
-    }}
-  >
-    {/* faint desk-leather grain */}
-    <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity: 0.35, mixBlendMode: "overlay" }}>
-      <filter id="deskgrain">
-        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.18" numOctaves={3} seed={4} />
-        <feColorMatrix type="saturate" values="0" />
-      </filter>
-      <rect width={W} height={H} filter="url(#deskgrain)" />
-    </svg>
-  </AbsoluteFill>
-);
-
-/** Lamp light + vignette, laid over everything. */
-export const LampAndVignette: React.FC<{ cx?: number; cy?: number }> = ({ cx = 540, cy = 980 }) => (
-  <>
-    <AbsoluteFill
-      style={{
-        background: `radial-gradient(ellipse 620px 760px at ${cx}px ${cy}px, rgba(255,222,165,0.22) 0%, rgba(255,222,165,0.07) 55%, rgba(0,0,0,0) 80%)`,
-        mixBlendMode: "screen",
-      }}
-    />
-    <AbsoluteFill
-      style={{
-        background: `radial-gradient(ellipse 820px 1150px at ${cx}px ${cy}px, rgba(0,0,0,0) 45%, rgba(4,5,8,0.55) 80%, rgba(4,5,8,0.88) 100%)`,
-      }}
-    />
-  </>
-);
-
-/** Film grain. */
-export const Grain: React.FC<{ seed?: number; opacity?: number }> = ({ seed = 1, opacity = 0.22 }) => (
-  <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity, mixBlendMode: "overlay", pointerEvents: "none" }}>
-    <filter id={`grain${seed}`}>
-      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch" />
-      <feColorMatrix type="saturate" values="0" />
-      <feComponentTransfer>
-        <feFuncR type="linear" slope="1.6" intercept="-0.3" />
-        <feFuncG type="linear" slope="1.6" intercept="-0.3" />
-        <feFuncB type="linear" slope="1.6" intercept="-0.3" />
-      </feComponentTransfer>
-    </filter>
-    <rect width={W} height={H} filter={`url(#grain${seed})`} />
-  </svg>
-);
-
-/** Paper fibre texture for a w x h sheet (multiply over its colour). */
-export const Fibres: React.FC<{ w: number; h: number; id: string; strength?: number }> = ({ w, h, id, strength = 0.5 }) => (
-  <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity: strength, mixBlendMode: "multiply", pointerEvents: "none" }}>
-    <filter id={id} x="0" y="0" width="100%" height="100%">
-      <feTurbulence type="fractalNoise" baseFrequency="0.004 0.09" numOctaves={4} seed={w % 97} result="f" />
-      <feColorMatrix
-        in="f"
-        type="matrix"
-        values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.3  -1.3 0 0 0 0.85"
-      />
-    </filter>
-    <filter id={`${id}s`} x="0" y="0" width="100%" height="100%">
-      <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={3} seed={(w + h) % 53} />
-      <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 0 0.2  0 0 0 -1.2 0.75" />
-    </filter>
-    <rect width={w} height={h} filter={`url(#${id})`} />
-    <rect width={w} height={h} filter={`url(#${id}s)`} opacity={0.6} />
-  </svg>
-);
-
-// ---- folder ------------------------------------------------------------------------
-export const Folder: React.FC<{
-  x: number;
-  y: number;
-  w: number;
-  h: number;
-  rot: number;
-  tabX: number;
-  tabW: number;
-  label?: React.ReactNode;
-  children?: React.ReactNode;
-}> = ({ x, y, w, h, rot, tabX, tabW, label, children }) => {
-  const tabH = 74;
-  const d = `M0,${tabH} L${tabX},${tabH} L${tabX + 18},6 Q${tabX + 22},0 ${tabX + 34},0 L${tabX + tabW - 34},0 Q${tabX + tabW - 22},0 ${tabX + tabW - 18},6 L${tabX + tabW},${tabH} L${w},${tabH} L${w},${h + tabH} L0,${h + tabH} Z`;
-  return (
-    <div
-      style={{
-        position: "absolute",
-        left: x,
-        top: y - tabH,
-        width: w,
-        height: h + tabH,
-        transform: `rotate(${rot}deg)`,
-        filter: "drop-shadow(0 26px 30px rgba(0,0,0,0.7)) drop-shadow(0 4px 6px rgba(0,0,0,0.5))",
-      }}
-    >
-      <svg width={w} height={h + tabH} style={{ position: "absolute", inset: 0 }}>
-        <defs>
-          <clipPath id="folderclip">
-            <path d={d} />
-          </clipPath>
-          <linearGradient id="folderg" x1="0" y1="0" x2="0" y2="1">
-            <stop offset="0" stopColor="#ecdfc1" />
-            <stop offset="1" stopColor="#dccba4" />
-          </linearGradient>
-        </defs>
-        <path d={d} fill="url(#folderg)" />
-        {/* front-cover edge peeking along the bottom */}
-        <g clipPath="url(#folderclip)">
-          <rect x={0} y={h + tabH - 26} width={w} height={26} fill={MANILA_SHADE} />
-          <rect x={0} y={h + tabH - 27} width={w} height={2} fill="#a8946b" opacity={0.7} />
-          <rect x={0} y={tabH} width={w} height={3} fill="#fff7e2" opacity={0.6} />
-        </g>
-      </svg>
-      <div style={{ position: "absolute", inset: 0, clipPath: `path('${d}')` }}>
-        <Fibres w={w} h={h + tabH} id="folderfib" strength={0.55} />
-      </div>
-      {label ? (
-        <div style={{ position: "absolute", left: tabX + 30, top: 14, width: tabW - 60, height: tabH - 22 }}>{label}</div>
-      ) : null}
-      <div style={{ position: "absolute", left: 0, top: tabH, width: w, height: h }}>{children}</div>
-    </div>
-  );
-};
-
-/** White sticker label with typed text, for the folder tab. */
-export const TabLabel: React.FC<{ text: string; size?: number }> = ({ text, size = 30 }) => (
-  <div
-    style={{
-      width: "100%",
-      height: "100%",
-      background: PHOTO,
-      boxShadow: "0 1px 2px rgba(0,0,0,0.35)",
-      display: "flex",
-      alignItems: "center",
-      justifyContent: "center",
-      fontFamily: TYPE,
-      fontSize: size,
-      color: INK,
-      letterSpacing: 1,
-      whiteSpace: "nowrap",
-      borderTop: `4px solid ${RED}`,
-    }}
-  >
-    {text}
-  </div>
-);
-
-// ---- sheets, photos, clips -----------------------------------------------------------
-export const Sheet: React.FC<{
-  x: number;
-  y: number;
-  w: number;
-  h: number;
-  rot: number;
-  color?: string;
-  shadow?: number;
-  id: string;
-  children?: React.ReactNode;
-  style?: React.CSSProperties;
-}> = ({ x, y, w, h, rot, color = PHOTO, shadow = 1, id, children, style }) => (
-  <div
-    style={{
-      position: "absolute",
-      left: x,
-      top: y,
-      width: w,
-      height: h,
-      transform: `rotate(${rot}deg)`,
-      background: color,
-      boxShadow: `0 ${10 * shadow}px ${18 * shadow}px rgba(0,0,0,${0.45 * Math.min(1, shadow)}), 0 1px 2px rgba(0,0,0,0.4)`,
-      ...style,
-    }}
-  >
-    <Fibres w={w} h={h} id={id} strength={0.35} />
-    {children}
-  </div>
-);
-
-/** White-bordered print with an illustration inside. */
-export const Print: React.FC<{
-  x: number;
-  y: number;
-  w: number;
-  h: number;
-  rot: number;
-  border?: number;
-  bottom?: number;
-  id: string;
-  children: React.ReactNode;
-  footer?: React.ReactNode;
-}> = ({ x, y, w, h, rot, border = 26, bottom, id, children, footer }) => {
-  const b = border;
-  const bb = bottom ?? border;
-  return (
-    <Sheet x={x} y={y} w={w} h={h} rot={rot} id={id} shadow={1.3}>
-      <div
-        style={{
-          position: "absolute",
-          left: b,
-          top: b,
-          width: w - 2 * b,
-          height: h - b - bb,
-          overflow: "hidden",
-          background: SLATE,
-          boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.35)",
-        }}
-      >
-        {children}
-        {/* print halftone screen + age */}
-        <HalftoneScreen w={w - 2 * b} h={h - b - bb} id={`${id}ht`} />
-        <div
-          style={{
-            position: "absolute",
-            inset: 0,
-            background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(18,20,23,0.45) 100%)",
-          }}
-        />
-        <div style={{ position: "absolute", inset: 0, background: "rgba(214,190,140,0.12)", mixBlendMode: "multiply" }} />
-      </div>
-      {footer ? (
-        <div style={{ position: "absolute", left: b, right: b, top: h - bb, height: bb, display: "flex", alignItems: "center" }}>
-          {footer}
-        </div>
-      ) : null}
-    </Sheet>
-  );
-};
-
-/** Fine rotated dot screen, multiplied over a photo so tones read as print. */
-export const HalftoneScreen: React.FC<{ w: number; h: number; id: string }> = ({ w, h, id }) => (
-  <svg width={w} height={h} style={{ position: "absolute", inset: 0, mixBlendMode: "multiply", opacity: 0.16 }}>
-    <defs>
-      <pattern id={id} width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
-        <circle cx={3.5} cy={3.5} r={1.7} fill={SLATE} />
-      </pattern>
-    </defs>
-    <rect width={w} height={h} fill={`url(#${id})`} />
-  </svg>
-);
-
-export const PaperClip: React.FC<{ x: number; y: number; rot?: number; scale?: number }> = ({ x, y, rot = 0, scale = 1 }) => (
-  <svg
-    width={60 * scale}
-    height={150 * scale}
-    viewBox="0 0 60 150"
-    style={{
-      position: "absolute",
-      left: x,
-      top: y,
-      transform: `rotate(${rot}deg)`,
-      filter: "drop-shadow(2px 5px 3px rgba(0,0,0,0.55))",
-      overflow: "visible",
-    }}
-  >
-    <defs>
-      <linearGradient id="clipg" x1="0" x2="1">
-        <stop offset="0" stopColor="#9aa3ab" />
-        <stop offset="0.45" stopColor="#e9edf0" />
-        <stop offset="1" stopColor="#7d868e" />
-      </linearGradient>
-    </defs>
-    <path
-      d="M18,40 L18,118 Q18,138 32,138 Q46,138 46,118 L46,22 Q46,6 30,6 Q12,6 12,22 L12,104 Q12,112 20,112 Q28,112 28,104 L28,40"
-      fill="none"
-      stroke="url(#clipg)"
-      strokeWidth={5.5}
-      strokeLinecap="round"
-    />
-  </svg>
-);
-
-export const Pin: React.FC<{ x: number; y: number; size?: number }> = ({ x, y, size = 34 }) => (
-  <div
-    style={{
-      position: "absolute",
-      left: x - size / 2,
-      top: y - size / 2,
-      width: size,
-      height: size,
-      borderRadius: "50%",
-      background: `radial-gradient(circle at 35% 30%, #e0645a 0%, ${RED} 45%, #5e120c 100%)`,
-      boxShadow: "4px 8px 7px rgba(0,0,0,0.55)",
-    }}
-  />
-);
-
-/** Red string through points, with a slight sag; draw in frame coords. */
-export const RedString: React.FC<{ pts: [number, number][]; sag?: number }> = ({ pts, sag = 26 }) => {
-  let d = `M${pts[0][0]},${pts[0][1]}`;
-  for (let i = 1; i < pts.length; i++) {
-    const [x0, y0] = pts[i - 1];
-    const [x1, y1] = pts[i];
-    d += ` Q${(x0 + x1) / 2},${(y0 + y1) / 2 + sag} ${x1},${y1}`;
-  }
-  return (
-    <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>
-      <path d={d} fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth={5} transform="translate(5,9)" style={{ filter: "blur(2px)" }} />
-      <path d={d} fill="none" stroke={RED} strokeWidth={4.5} strokeLinecap="round" />
-      <path d={d} fill="none" stroke="#e05a4e" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.7} />
-    </svg>
-  );
-};
-
-/** Rubber stamp with worn ink. */
-export const Stamp: React.FC<{
-  x: number;
-  y: number;
-  rot: number;
-  text: string;
-  size?: number;
-  id: string;
-  sub?: string;
-}> = ({ x, y, rot, text, size = 104, id, sub }) => (
-  <div
-    style={{
-      position: "absolute",
-      left: x,
-      top: y,
-      transform: `translate(-50%,-50%) rotate(${rot}deg)`,
-      mixBlendMode: "multiply",
-      opacity: 0.92,
-    }}
-  >
-    <svg width={0} height={0} style={{ position: "absolute" }}>
-      <filter id={id}>
-        <feTurbulence type="fractalNoise" baseFrequency="0.13" numOctaves={4} seed={7} result="n" />
-        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.95" result="m" />
-        <feComposite in="SourceGraphic" in2="m" operator="in" />
-      </filter>
-    </svg>
-    <div
-      style={{
-        filter: `url(#${id})`,
-        border: `8px solid ${RED}`,
-        outline: `3px solid ${RED}`,
-        outlineOffset: 6,
-        padding: "6px 30px 0",
-        color: RED,
-        fontFamily: TITLE,
-        fontWeight: 900,
-        fontSize: size,
-        lineHeight: 1,
-        letterSpacing: 6,
-        textAlign: "center",
-        whiteSpace: "nowrap",
-      }}
-    >
-      {text}
-      {sub ? (
-        <div style={{ fontFamily: TYPE, fontWeight: 400, fontSize: size * 0.24, letterSpacing: 4, margin: "2px 0 10px" }}>{sub}</div>
-      ) : null}
-    </div>
-  </div>
-);
-
-export const CoffeeRing: React.FC<{ x: number; y: number; r: number; opacity?: number }> = ({ x, y, r, opacity = 0.5 }) => (
-  <svg
-    width={r * 2 + 40}
-    height={r * 2 + 40}
-    style={{ position: "absolute", left: x - r - 20, top: y - r - 20, mixBlendMode: "multiply", opacity, overflow: "visible" }}
-  >
-    <filter id={`cr${r}`}>
-      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={2} seed={3} />
-      <feDisplacementMap in="SourceGraphic" scale={7} />
-      <feGaussianBlur stdDeviation={0.8} />
-    </filter>
-    <g filter={`url(#cr${r})`}>
-      <circle cx={r + 20} cy={r + 20} r={r} fill="none" stroke="#7a4a22" strokeWidth={7} opacity={0.75} />
-      <circle cx={r + 20} cy={r + 20} r={r - 6} fill="none" stroke="#9a6534" strokeWidth={3} opacity={0.35} />
-      <path
-        d={`M${r + 20 - r * 0.9},${r + 20 + r * 0.5} A${r},${r} 0 0 0 ${r + 20 + r * 0.2},${r + 20 + r * 0.98}`}
-        fill="none"
-        stroke="#6a3c18"
-        strokeWidth={11}
-        opacity={0.45}
-      />
-    </g>
-  </svg>
-);
-
-/** On-brand caption pill. Words wrapped in [brackets] get the red evidence tag. */
-export const CaptionPill: React.FC<{ text: string; y: number; size?: number }> = ({ text, y, size = 66 }) => {
-  const parts = text.split(/(\[[^\]]+\])/g).filter(Boolean);
-  return (
-    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}>
-      <div
-        style={{
-          background: "rgba(18,20,23,0.96)",
-          border: `2px solid rgba(230,216,184,0.35)`,
-          borderRadius: 16,
-          padding: "14px 34px 16px",
-          fontFamily: CAPTION,
-          fontWeight: 700,
-          fontSize: size,
-          lineHeight: 1.05,
-          letterSpacing: 1.5,
-          color: PHOTO,
-          textTransform: "uppercase",
-          boxShadow: "0 14px 30px rgba(0,0,0,0.6)",
-          whiteSpace: "nowrap",
-        }}
-      >
-        {parts.map((p, i) =>
-          p.startsWith("[") ? (
-            <span key={i} style={{ background: RED, padding: "0 12px", margin: "0 2px", borderRadius: 4 }}>
-              {p.slice(1, -1)}
-            </span>
-          ) : (
-            <span key={i}>{p}</span>
-          ),
-        )}
-      </div>
-    </div>
-  );
-};
-
-/** Typed lines (typewriter) with slight ink irregularity. */
-export const Typed: React.FC<{
-  lines: string[];
-  size?: number;
-  lh?: number;
-  color?: string;
-  style?: React.CSSProperties;
-}> = ({ lines, size = 34, lh = 1.45, color = INK, style }) => (
-  <div style={{ fontFamily: TYPE, fontSize: size, lineHeight: lh, color, whiteSpace: "pre", ...style }}>
-    {lines.map((l, i) => (
-      <div key={i} style={{ opacity: 0.86 + ((i * 37) % 10) / 70 }}>
-        {l}
-      </div>
-    ))}
-  </div>
-);
+// Legacy entry point for the style test. The kit now lives in src/kit/.
+export * from "../kit/inks";
+export * from "../kit/fonts";
+export * from "../kit/desk";
+export * from "../kit/paper";
+export * from "../kit/type";
+export * from "../kit/Caption";
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base1/src/noir/scenes.tsx src/noir/scenes.tsx
--- docs/superpowers/sdd-ep01/snap/base1/src/noir/scenes.tsx	2026-12-08 00:51:25
+++ src/noir/scenes.tsx	2026-12-08 01:03:33
@@ -1,355 +1,2 @@
-import React from "react";
-import { SLATE, SLATE_MID, FOG, rng } from "./kit";
-
-// Duotone photo tones (slate -> paper), all inside the photo prints.
-const D0 = SLATE; // darkest
-const D1 = "#2a3542";
-const D2 = SLATE_MID;
-const D3 = "#66737f";
-const D4 = FOG;
-const D5 = "#c4c6c0"; // lit fog
-const D6 = "#dcd8cc"; // brightest (moon / porthole)
-
-const svgStyle: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%" };
-
-/** Banded halftone: dot size steps up toward `dense` edge. */
-const HalftoneBands: React.FC<{
-  id: string;
-  x: number;
-  y: number;
-  w: number;
-  h: number;
-  bands: number;
-  maxR: number;
-  minR?: number;
-  color: string;
-  opacity: number;
-  dir?: "down" | "up";
-  step?: number;
-}> = ({ id, x, y, w, h, bands, maxR, minR = 0.5, color, opacity, dir = "down", step = 9 }) => {
-  const bh = h / bands;
-  return (
-    <g opacity={opacity}>
-      <defs>
-        {Array.from({ length: bands }).map((_, i) => {
-          const t = i / (bands - 1);
-          const r = dir === "down" ? maxR - (maxR - minR) * t : minR + (maxR - minR) * t;
-          return (
-            <pattern key={i} id={`${id}${i}`} width={step} height={step} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
-              <circle cx={step / 2} cy={step / 2} r={r} fill={color} />
-            </pattern>
-          );
-        })}
-      </defs>
-      {Array.from({ length: bands }).map((_, i) => (
-        <rect key={i} x={x} y={y + i * bh} width={w} height={bh + 0.5} fill={`url(#${id}${i})`} />
-      ))}
-    </g>
-  );
-};
-
-// =============================================================================
-// 1. The ghost ship under sail in fog
-// =============================================================================
-export const ShipScene: React.FC = () => {
-  const r = rng(11);
-  const waves = Array.from({ length: 70 }).map(() => {
-    const y = 470 + Math.pow(r(), 1.6) * 170;
-    const k = (y - 460) / 180;
-    return { x: r() * 820 - 20, y, w: 14 + k * 70 + r() * 30, o: 0.15 + k * 0.35 };
-  });
-  const glints = Array.from({ length: 16 }).map((_, i) => ({
-    x: 612 + (r() - 0.5) * (30 + i * 9),
-    y: 474 + i * 10 + r() * 4,
-    w: 20 + r() * 30 - i,
-  }));
-  return (
-    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={svgStyle}>
-      <defs>
-        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
-          <stop offset="0" stopColor={D1} />
-          <stop offset="0.4" stopColor={D3} />
-          <stop offset="0.8" stopColor={D5} />
-        </linearGradient>
-        <radialGradient id="moonglow" cx="0.5" cy="0.5" r="0.5">
-          <stop offset="0" stopColor={D6} stopOpacity={0.95} />
-          <stop offset="0.35" stopColor={D6} stopOpacity={0.45} />
-          <stop offset="1" stopColor={D6} stopOpacity={0} />
-        </radialGradient>
-        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
-          <stop offset="0" stopColor={D3} />
-          <stop offset="0.35" stopColor={D2} />
-          <stop offset="1" stopColor={D0} />
-        </linearGradient>
-        <linearGradient id="sail" x1="0" y1="0" x2="0" y2="1">
-          <stop offset="0" stopColor={D2} />
-          <stop offset="0.5" stopColor={D1} />
-          <stop offset="1" stopColor={D0} />
-        </linearGradient>
-        <filter id="fogblur" x="-20%" y="-50%" width="140%" height="200%">
-          <feGaussianBlur stdDeviation={14} />
-        </filter>
-        <filter id="fogblur2" x="-20%" y="-50%" width="140%" height="200%">
-          <feGaussianBlur stdDeviation={6} />
-        </filter>
-      </defs>
-
-      {/* sky + moon behind fog */}
-      <rect width={800} height={470} fill="url(#sky)" />
-      <ellipse cx={370} cy={330} rx={420} ry={230} fill="url(#moonglow)" opacity={0.85} />
-      <circle cx={610} cy={150} r={170} fill="url(#moonglow)" />
-      <circle cx={610} cy={150} r={40} fill={D6} opacity={0.85} />
-      <HalftoneBands id="skyht" x={0} y={0} w={800} h={300} bands={7} maxR={3.0} minR={0.5} color={D0} opacity={0.6} />
-
-      {/* far fog bank on horizon */}
-      <ellipse cx={400} cy={455} rx={520} ry={42} fill={D5} filter="url(#fogblur)" opacity={0.95} />
-
-      {/* sea */}
-      <rect y={462} width={800} height={160} fill="url(#sea)" />
-      <HalftoneBands id="seaht" x={0} y={462} w={800} h={160} bands={5} maxR={2.6} minR={0.7} color={D0} opacity={0.55} dir="up" />
-      {waves.map((w, i) => (
-        <rect key={i} x={w.x} y={w.y} width={w.w} height={2.2} rx={1} fill={D5} opacity={w.o} />
-      ))}
-      {glints.map((g, i) => (
-        <rect key={`g${i}`} x={g.x - g.w / 2} y={g.y} width={g.w} height={2.4} rx={1} fill={D6} opacity={0.55 - i * 0.025} />
-      ))}
-
-      {/* the ship */}
-      <g transform="translate(345,474) scale(1.06)">
-        {/* reflection */}
-        <path d="M-200,6 L180,6 L150,40 L-170,40 Z" fill={D0} opacity={0.35} filter="url(#fogblur2)" />
-
-        {/* rigging behind */}
-        <g stroke={D0} strokeWidth={1.8} fill="none" opacity={0.9}>
-          <path d="M110,-402 L330,-96" />
-          <path d="M110,-402 L-60,-382" />
-          <path d="M-60,-382 L-228,-48" />
-          <path d="M110,-402 L60,-46 M110,-402 L160,-48" />
-          <path d="M-60,-382 L-110,-44 M-60,-382 L-12,-46" />
-          <path d="M-60,-300 L110,-46" />
-        </g>
-
-        {/* main gaff sail */}
-        <path d="M-63,-330 L-202,-292 Q-226,-180 -236,-62 L-63,-70 Q-78,-200 -63,-330 Z" fill="url(#sail)" />
-        <path d="M-63,-372 L-63,-334 L-176,-300 Z" fill={D2} opacity={0.85} />
-        <path d="M-60,-332 L-206,-290" stroke={D0} strokeWidth={5} />
-        <path d="M-60,-70 L-240,-60" stroke={D0} strokeWidth={5} />
-
-        {/* jibs / staysails */}
-        <path d="M108,-372 L322,-98 Q240,-82 178,-60 Q150,-210 108,-372 Z" fill="url(#sail)" opacity={0.92} />
-        <path d="M108,-300 L250,-76 L152,-56 Q138,-180 108,-300 Z" fill={D1} opacity={0.9} />
-        {/* torn staysail flapping */}
-        <path d="M-56,-296 L40,-180 L22,-170 L44,-150 L4,-150 Q-30,-210 -56,-296 Z" fill={D2} opacity={0.75} />
-
-        {/* masts */}
-        <rect x={106} y={-404} width={8} height={360} fill={D0} />
-        <rect x={-64} y={-384} width={8} height={340} fill={D0} />
-        <path d="M200,-46 L332,-97" stroke={D0} strokeWidth={8} strokeLinecap="round" />
-
-        {/* fore yards & sails (3/4 view) */}
-        {/* topgallant: furled */}
-        <path d="M54,-306 L166,-312" stroke={D0} strokeWidth={9} strokeLinecap="round" />
-        {/* upper topsail: blown away - shreds */}
-        <path d="M40,-252 L180,-258" stroke={D0} strokeWidth={5} strokeLinecap="round" />
-        <path d="M46,-252 L70,-252 L62,-212 L56,-226 L50,-196 Z" fill={D2} />
-        <path d="M150,-256 L176,-257 L170,-226 L163,-236 L158,-205 L154,-232 Z" fill={D2} />
-        {/* lower topsail: set */}
-        <path d="M28,-196 L192,-202 Q206,-160 196,-128 L24,-122 Q14,-160 28,-196 Z" fill="url(#sail)" />
-        <path d="M24,-196 L196,-203" stroke={D0} strokeWidth={6} strokeLinecap="round" />
-        <path d="M22,-160 Q110,-150 200,-164" stroke={D0} strokeWidth={1.4} fill="none" opacity={0.6} />
-        {/* foresail: blown away - tatters on the yard */}
-        <path d="M4,-118 L214,-124" stroke={D0} strokeWidth={6} strokeLinecap="round" />
-        <path d="M14,-118 L44,-119 L36,-90 L28,-100 L22,-74 Z" fill={D2} />
-        <path d="M120,-121 L140,-122 L134,-98 L127,-104 Z" fill={D2} opacity={0.9} />
-        <path d="M186,-123 L210,-124 L204,-84 L196,-96 L192,-70 Z" fill={D2} />
-
-        {/* hull */}
-        <path d="M-218,-40 L192,-50 Q208,-49 214,-44 L178,8 Q0,18 -192,8 Q-214,-12 -218,-40 Z" fill={D0} />
-        <path d="M-214,-42 L194,-52" stroke={D3} strokeWidth={2} opacity={0.7} />
-        <path d="M-200,-22 L200,-30" stroke={D2} strokeWidth={1.5} opacity={0.6} />
-        {/* deck house / empty helm */}
-        <rect x={-150} y={-62} width={56} height={22} fill={D0} />
-        <circle cx={-188} cy={-62} r={11} fill="none" stroke={D0} strokeWidth={3} />
-      </g>
-
-      {/* foreground fog drifting across the hull */}
-      <ellipse cx={250} cy={480} rx={300} ry={26} fill={D5} opacity={0.75} filter="url(#fogblur)" />
-      <ellipse cx={600} cy={492} rx={260} ry={22} fill={D5} opacity={0.6} filter="url(#fogblur)" />
-      <ellipse cx={330} cy={300} rx={260} ry={18} fill={D5} opacity={0.35} filter="url(#fogblur)" />
-      <ellipse cx={120} cy={560} rx={240} ry={30} fill={D4} opacity={0.35} filter="url(#fogblur)" />
-    </svg>
-  );
-};
-
-// =============================================================================
-// 2. The captain's cabin: table set, nobody there
-// =============================================================================
-export const CabinScene: React.FC = () => {
-  const planks = Array.from({ length: 14 }).map((_, i) => i * 60);
-  return (
-    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={svgStyle}>
-      <defs>
-        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
-          <stop offset="0" stopColor={D0} />
-          <stop offset="1" stopColor={D1} />
-        </linearGradient>
-        <radialGradient id="portglow" cx="0.5" cy="0.5" r="0.5">
-          <stop offset="0" stopColor={D6} stopOpacity={0.7} />
-          <stop offset="1" stopColor={D6} stopOpacity={0} />
-        </radialGradient>
-        <linearGradient id="shaft" x1="0" y1="0" x2="0" y2="1">
-          <stop offset="0" stopColor={D6} stopOpacity={0.4} />
-          <stop offset="1" stopColor={D6} stopOpacity={0.05} />
-        </linearGradient>
-        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
-          <stop offset="0" stopColor={D2} />
-          <stop offset="1" stopColor={D1} />
-        </linearGradient>
-        <linearGradient id="tabletop" x1="0" y1="0" x2="0" y2="1">
-          <stop offset="0" stopColor={D4} />
-          <stop offset="1" stopColor={D3} />
-        </linearGradient>
-        <filter id="cblur">
-          <feGaussianBlur stdDeviation={10} />
-        </filter>
-      </defs>
-
-      {/* back wall: planks */}
-      <rect width={800} height={400} fill="url(#wall)" />
-      {planks.map((x) => (
-        <rect key={x} x={x} y={0} width={2.5} height={400} fill={D2} opacity={0.5} />
-      ))}
-      <rect x={0} y={60} width={800} height={10} fill={D0} />
-      <rect x={0} y={384} width={800} height={16} fill={D0} />
-
-      {/* porthole with fog outside */}
-      <circle cx={560} cy={190} r={150} fill="url(#portglow)" />
-      <circle cx={560} cy={190} r={78} fill={D0} />
-      <circle cx={560} cy={190} r={66} fill={D5} />
-      <rect x={494} y={204} width={132} height={52} fill={D4} opacity={0.9} />
-      <circle cx={560} cy={190} r={66} fill="none" stroke={D3} strokeWidth={5} />
-      {[0, 60, 120, 180, 240, 300].map((a) => (
-        <circle
-          key={a}
-          cx={560 + 72 * Math.cos((a * Math.PI) / 180)}
-          cy={190 + 72 * Math.sin((a * Math.PI) / 180)}
-          r={4}
-          fill={D3}
-        />
-      ))}
-
-      {/* hanging lamp, unlit */}
-      <path d="M250,0 L250,96" stroke={D3} strokeWidth={3} />
-      <path d="M228,96 L272,96 L264,150 L236,150 Z" fill={D0} stroke={D3} strokeWidth={3} />
-      <rect x={240} y={104} width={20} height={38} fill={D2} />
-      <path d="M232,150 L268,150 L258,166 L242,166 Z" fill={D0} />
-
-      {/* floor */}
-      <rect y={400} width={800} height={220} fill="url(#floor)" />
-      {[430, 470, 520, 580].map((y) => (
-        <rect key={y} x={0} y={y} width={800} height={2} fill={D0} opacity={0.55} />
-      ))}
-      <HalftoneBands id="floorht" x={0} y={400} w={800} h={220} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.6} dir="up" />
-
-      {/* light shaft from the porthole onto the table */}
-      <path d="M500,230 L620,150 L560,560 L250,560 Z" fill="url(#shaft)" />
-
-      {/* chair behind table (pushed back, askew) */}
-      <g transform="translate(560,300) rotate(8)">
-        <rect x={0} y={0} width={14} height={190} fill={D0} />
-        <rect x={110} y={0} width={14} height={190} fill={D0} />
-        <rect x={0} y={10} width={124} height={16} fill={D0} />
-        <rect x={0} y={52} width={124} height={12} fill={D0} />
-      </g>
-
-      {/* second chair, knocked askew at the table end */}
-      <g transform="translate(150,318) rotate(-12)">
-        <rect x={0} y={0} width={14} height={200} fill={D0} />
-        <rect x={96} y={0} width={14} height={200} fill={D0} />
-        <rect x={0} y={8} width={110} height={18} fill={D0} />
-        <rect x={0} y={50} width={110} height={12} fill={D0} />
-        <rect x={0} y={118} width={110} height={14} fill={D0} />
-      </g>
-      {/* table */}
-      <path d="M130,400 L670,400 L740,470 L60,470 Z" fill="url(#tabletop)" />
-      <rect x={60} y={470} width={680} height={22} fill={D1} />
-      <rect x={96} y={492} width={22} height={128} fill={D0} />
-      <rect x={682} y={492} width={22} height={128} fill={D0} />
-      <rect x={200} y={492} width={16} height={100} fill={D0} opacity={0.8} />
-      <rect x={584} y={492} width={16} height={100} fill={D0} opacity={0.8} />
-
-      {/* on the table: closed log book, tin cup, inkwell, rolled chart */}
-      <path d="M200,428 L330,420 L350,452 L210,462 Z" fill={D0} />
-      <path d="M206,432 L326,424" stroke={D3} strokeWidth={2} />
-      <rect x={430} y={402} width={44} height={50} rx={4} fill={D1} />
-      <ellipse cx={452} cy={404} rx={22} ry={6} fill={D3} />
-      <path d="M474,414 Q492,426 474,440" stroke={D1} strokeWidth={6} fill="none" />
-      <rect x={530} y={428} width={26} height={22} fill={D0} />
-      <path d="M548,428 L572,388" stroke={D0} strokeWidth={3} />
-      <rect x={590} y={440} width={110} height={18} rx={9} fill={D5} transform="rotate(-6 645 449)" />
-
-      {/* haze */}
-      <ellipse cx={560} cy={330} rx={260} ry={60} fill={D6} opacity={0.12} filter="url(#cblur)" />
-    </svg>
-  );
-};
-
-// =============================================================================
-// 3. The rail: a section removed where the lifeboat went over
-// =============================================================================
-export const RailScene: React.FC = () => {
-  const r = rng(5);
-  const waves = Array.from({ length: 40 }).map(() => ({
-    x: r() * 600 - 20,
-    y: 300 + r() * 170,
-    w: 16 + r() * 50,
-  }));
-  return (
-    <svg viewBox="0 0 560 520" preserveAspectRatio="xMidYMid slice" style={svgStyle}>
-      <defs>
-        <linearGradient id="rsky" x1="0" y1="0" x2="0" y2="1">
-          <stop offset="0" stopColor={D3} />
-          <stop offset="1" stopColor={D6} />
-        </linearGradient>
-        <linearGradient id="rsea" x1="0" y1="0" x2="0" y2="1">
-          <stop offset="0" stopColor={D3} />
-          <stop offset="1" stopColor={D1} />
-        </linearGradient>
-        <linearGradient id="rdeck" x1="0" y1="0" x2="0" y2="1">
-          <stop offset="0" stopColor={D2} />
-          <stop offset="1" stopColor={D0} />
-        </linearGradient>
-        <filter id="rblur">
-          <feGaussianBlur stdDeviation={12} />
-        </filter>
-      </defs>
-      <rect width={560} height={300} fill="url(#rsky)" />
-      <HalftoneBands id="rskyht" x={0} y={0} w={560} h={220} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} />
-      <rect y={290} width={560} height={230} fill="url(#rsea)" />
-      {waves.map((w, i) => (
-        <rect key={i} x={w.x} y={w.y} width={w.w} height={2} fill={D5} opacity={0.3} />
-      ))}
-      <ellipse cx={280} cy={292} rx={360} ry={30} fill={D5} filter="url(#rblur)" />
-
-      {/* deck */}
-      <path d="M0,430 L560,400 L560,520 L0,520 Z" fill="url(#rdeck)" />
-      {/* rail: posts + top rail, with a gap in the middle */}
-      <g fill={D0}>
-        <path d="M0,326 L180,316 L180,336 L0,348 Z" />
-        <path d="M352,307 L560,296 L560,316 L352,328 Z" />
-        {[10, 70, 130, 172].map((x) => (
-          <rect key={x} x={x} y={330 - x * 0.055} width={16} height={110} />
-        ))}
-        {[358, 420, 480, 540].map((x) => (
-          <rect key={x} x={x} y={318 - (x - 352) * 0.055} width={16} height={100} />
-        ))}
-        {/* broken stubs */}
-        <path d="M180,320 L196,322 L190,328 L198,333 L180,334 Z" />
-        <path d="M352,311 L336,315 L344,318 L334,324 L352,326 Z" />
-      </g>
-      {/* dangling cut rope */}
-      <path d="M352,326 Q340,360 352,392 Q360,410 350,424" stroke={D0} strokeWidth={4} fill="none" />
-      <path d="M346,420 L342,432 M350,424 L352,436 M354,422 L360,432" stroke={D0} strokeWidth={2} />
-    </svg>
-  );
-};
+// Legacy entry point for the style test. Scenes now live in src/kit/scenes/.
+export { ShipScene, CabinScene, RailScene } from "../kit/scenes";
--- docs/superpowers/sdd-ep01/snap/base1/package.json	2026-12-08 00:51:25
+++ package.json	2026-12-08 01:04:18
@@ -7,7 +7,8 @@
     "studio": "remotion studio",
     "typecheck": "tsc --noEmit",
     "still:hook": "remotion still src/index.ts NoirHook docs/screenshots/noir-style-hook.png",
-    "still:beat": "remotion still src/index.ts NoirBeat docs/screenshots/noir-style-beat.png"
+    "still:beat": "remotion still src/index.ts NoirBeat docs/screenshots/noir-style-beat.png",
+    "still:kit": "remotion still src/index.ts KitSheet docs/screenshots/kit-sheet.png"
   },
   "dependencies": {
     "@remotion/cli": "4.0.548",
