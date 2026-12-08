# Task 5 polish round diff
diff --color -ruN docs/superpowers/sdd/snap/fix5/src/episodes/ep01/scenes/Beat09Denied.tsx src/episodes/ep01/scenes/Beat09Denied.tsx
--- docs/superpowers/sdd/snap/fix5/src/episodes/ep01/scenes/Beat09Denied.tsx	2026-12-07 11:08:57
+++ src/episodes/ep01/scenes/Beat09Denied.tsx	2026-12-07 11:11:05
@@ -7,17 +7,25 @@
 import { ink } from "../../../kit/palette";
 import { beat, BeatProps } from "../timeline";
 import { enter, jolt, Layer, PushIn, raysDeg, SkyBands, SkyDefs } from "./parts/Backdrop";
-import { TelegramSlip } from "./parts/Telegram";
+import { SLIP_H, TelegramSlip } from "./parts/Telegram";
 
 const TO = "TO: MINISTER FOR DEFENCE, CANBERRA";
 
-/** The three requests (farmers asked again in 1934, 1943 and 1948), top to bottom. */
+/** The three requests, top to bottom. Years are from the historical record; the wording is dramatised. */
 const SLIPS = [
-  { y: 430, rot: -3, fromX: -1100, year: "1934", message: "EMUS BACK STOP SEND HELP STOP", stampX: 640, stampRot: -14 },
-  { y: 800, rot: 2.2, fromX: 1100, year: "1943", message: "EMUS STILL HERE STOP HELP STOP", stampX: 610, stampRot: 9 },
-  { y: 1150, rot: -1.6, fromX: -1100, year: "1948", message: "MORE EMUS STOP PLEASE HELP STOP", stampX: 620, stampRot: -8 },
+  { y: 400, rot: -3, fromX: -1100, year: "1934", message: "EMUS BACK STOP SEND HELP STOP", stampRot: -6 },
+  { y: 765, rot: 2.2, fromX: 1100, year: "1943", message: "EMUS STILL HERE STOP HELP STOP", stampRot: 5 },
+  { y: 1130, rot: -1.6, fromX: -1100, year: "1948", message: "MORE EMUS STOP PLEASE HELP STOP", stampRot: -4 },
 ];
 
+/** Stamp centre in slip-local space: the clear strip under the message, toward the right. */
+const STAMP_LOCAL: [number, number] = [190, SLIP_H / 2 - 52];
+const stampPos = (s: (typeof SLIPS)[number]): [number, number] => {
+  const a = (s.rot * Math.PI) / 180;
+  const [lx, ly] = STAMP_LOCAL;
+  return [475 + lx * Math.cos(a) - ly * Math.sin(a), s.y + lx * Math.sin(a) + ly * Math.cos(a)];
+};
+
 /** Beat-local frames of the three stamp sfx (timeline atFrame values are absolute). */
 const stampFrames = (): number[] => {
   const b = beat(9);
@@ -55,9 +63,10 @@
             );
           })}
         </Layer>
-        {SLIPS.map((s, i) => (
-          <Stamp key={i} text="DENIED" color={ink.brick} x={s.stampX} y={s.y + 18} rotateDeg={s.rot + s.stampRot} enterFrame={stamps[i]} fontSize={92} />
-        ))}
+        {SLIPS.map((s, i) => {
+          const [sx, sy] = stampPos(s);
+          return <Stamp key={i} text="DENIED" color={ink.brick} x={sx} y={sy} rotateDeg={s.rot + s.stampRot} enterFrame={stamps[i]} fontSize={72} />;
+        })}
       </PushIn>
     </Paper>
   );
diff --color -ruN docs/superpowers/sdd/snap/fix5/src/episodes/ep01/scenes/Placeholder.tsx src/episodes/ep01/scenes/Placeholder.tsx
--- docs/superpowers/sdd/snap/fix5/src/episodes/ep01/scenes/Placeholder.tsx	2026-12-07 11:08:57
+++ src/episodes/ep01/scenes/Placeholder.tsx	1970-01-01 08:00:00
@@ -1,19 +0,0 @@
-import React from "react";
-import { AbsoluteFill } from "remotion";
-import { Paper } from "../../../kit/Paper";
-import { titleFont } from "../../../kit/fonts";
-import { ink } from "../../../kit/palette";
-import { BeatProps } from "../timeline";
-
-/** Stand-in for scenes built in a later task: a plain sheet showing the beat number. */
-export const placeholder = (n: number) => {
-  const Scene: React.FC<BeatProps> = () => (
-    <Paper>
-      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingRight: 130, paddingBottom: 300 }}>
-        <div style={{ fontFamily: titleFont, fontSize: 220, color: ink.navy }}>BEAT {n}</div>
-      </AbsoluteFill>
-    </Paper>
-  );
-  Scene.displayName = `Beat${n}Placeholder`;
-  return Scene;
-};
diff --color -ruN docs/superpowers/sdd/snap/fix5/src/episodes/ep01/scenes/parts/Telegram.tsx src/episodes/ep01/scenes/parts/Telegram.tsx
--- docs/superpowers/sdd/snap/fix5/src/episodes/ep01/scenes/parts/Telegram.tsx	2026-12-07 11:08:57
+++ src/episodes/ep01/scenes/parts/Telegram.tsx	2026-12-07 11:11:05
@@ -3,7 +3,8 @@
 import { ink } from "../../../../kit/palette";
 
 export const SLIP_W = 780;
-export const SLIP_H = 290;
+/** Tall enough to leave a clear strip under the message for the DENIED stamp. */
+export const SLIP_H = 350;
 
 /**
  * A 1930s telegram slip, centred at (0, 0) of its group: brick "TELEGRAM" header with the
diff --color -ruN docs/superpowers/sdd/snap/fix5/src/kit/Captions.tsx src/kit/Captions.tsx
--- docs/superpowers/sdd/snap/fix5/src/kit/Captions.tsx	2026-12-07 11:08:57
+++ src/kit/Captions.tsx	2026-12-07 11:12:16
@@ -53,23 +53,73 @@
   return spread(words, line.startFrame, line.endFrame);
 };
 
-/** Short readable groups: break after punctuation, or at maxChars / maxWords. */
+/** Short function words a chunk must never end on (they belong with the word after them). */
+const DANGLING = new Set(["a", "an", "the", "of", "to", "and", "in", "on", "at", "for", "so", "but", "or", "into", "with", "by", "from"]);
+const dangles = (w: string) => DANGLING.has(w.toLowerCase().replace(/[^a-z']/g, ""));
+const AUX = /^(could|would|can|will|was|were|is|are|had|has|have)$/;
+const NUMBERS = /^(one|two|three|four|five|six|seven|eight|nine|ten|twenty|thirty|forty|fifty|hundred|thousand|million|\d[\d,]*)$/;
+const isNum = (w: string) => NUMBERS.test(w.toLowerCase().replace(/[^a-z0-9,]/g, ""));
+
+/**
+ * Split one punctuation phrase into chunks by minimum cost: few chunks, within maxChars /
+ * maxWords, no chunk ending on a dangling function word, no lone-word orphans.
+ */
+const splitPhrase = (p: TimedWord[], maxChars: number, maxWords: number): TimedWord[][] => {
+  const n = p.length;
+  const cost = (i: number, j: number) => {
+    // chunk = p[i..j)
+    const c = p.slice(i, j);
+    const len = c.map((w) => w.text).join(" ").length;
+    let k = 30; // per chunk: prefer fewer
+    if (len > maxChars + 2 || c.length > maxWords + 1) k += 1000; // hard limit: ~24 chars is one plate line
+    if (len > maxChars) k += (len - maxChars) * 8; // slightly long is OK, mildly penalised
+    if (c.length > maxWords) k += 10;
+    if (j < n && dangles(c[c.length - 1].text)) k += 200; // never end on "a / the / of..."
+    if (j < n && AUX.test(c[c.length - 1].text.toLowerCase())) k += 15; // avoid "could / run"
+    if (j < n && dangles(p[j].text)) k -= 5; // breaking just before one is a natural break
+    if (c.length === 1 && n > 1) k += 40; // no lone-word orphans
+    const cap = (w: string) => /^[A-Z]/.test(w);
+    if (j < n && cap(c[c.length - 1].text) && cap(p[j].text)) k += 30; // keep "Western Australia" together
+    if (j < n && isNum(c[c.length - 1].text) && isNum(p[j].text)) k += 50; // keep "ten thousand" together
+    return k;
+  };
+  const best: number[] = [0];
+  const from: number[] = [0];
+  for (let j = 1; j <= n; j++) {
+    best[j] = Infinity;
+    for (let i = 0; i < j; i++) {
+      const v = best[i] + cost(i, j);
+      if (v < best[j]) {
+        best[j] = v;
+        from[j] = i;
+      }
+    }
+  }
+  const out: TimedWord[][] = [];
+  for (let j = n; j > 0; j = from[j]) out.unshift(p.slice(from[j], j));
+  return out;
+};
+
+/**
+ * Short readable groups: always break after punctuation; long phrases are split at the
+ * cheapest points (see splitPhrase), never leaving "a / an / the / of..." dangling.
+ */
 export const chunkLine = (line: CaptionLine, maxChars = 22, maxWords = 4): Chunk[] => {
   const words = timeWords(line);
   const chunks: Chunk[] = [];
-  let cur: TimedWord[] = [];
-  const flush = () => {
-    if (!cur.length) return;
-    chunks.push({ words: cur.map((w) => w.text), start: cur[0].start, end: 0 });
-    cur = [];
+  let phrase: TimedWord[] = [];
+  const flushPhrase = () => {
+    if (!phrase.length) return;
+    for (const c of splitPhrase(phrase, maxChars, maxWords)) {
+      chunks.push({ words: c.map((w) => w.text), start: c[0].start, end: 0 });
+    }
+    phrase = [];
   };
   for (const w of words) {
-    const len = cur.map((c) => c.text).join(" ").length;
-    if (cur.length && (len + 1 + w.text.length > maxChars || cur.length >= maxWords)) flush();
-    cur.push(w);
-    if (endsPhrase(w.text)) flush();
+    phrase.push(w);
+    if (endsPhrase(w.text)) flushPhrase();
   }
-  flush();
+  flushPhrase();
   // Each chunk holds until the next starts; the last ends exactly with the voice.
   chunks.forEach((c, i) => {
     c.start = Math.max(line.startFrame, c.start);
