diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/creator.config.json dashboard/fixtures/repo/creator.config.json
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/creator.config.json	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/creator.config.json	2026-12-08 18:34:08
@@ -0,0 +1,7 @@
+{
+  "niches": [
+    {"slug":"still-unsolved","name":"Still Unsolved","channel":"Got Everything Covered","tagline":"noir","glyph":"S","contentFolder":"output/Got Everything Covered/Still Unsolved","project":"got-everything-covered/still-unsolved"},
+    {"slug":"weird-history","name":"Weird History","channel":"Got Everything Covered","tagline":"poster","glyph":"W","contentFolder":"output/Got Everything Covered/Weird History"},
+    {"slug":"fern","name":"Fern","channel":"Got Everything Covered","tagline":"science","glyph":"F","contentFolder":"output/Got Everything Covered/Fern"}
+  ]
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/got-everything-covered/still-unsolved/docs/superpowers/sdd-ep05/progress.md dashboard/fixtures/repo/got-everything-covered/still-unsolved/docs/superpowers/sdd-ep05/progress.md
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/got-everything-covered/still-unsolved/docs/superpowers/sdd-ep05/progress.md	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/got-everything-covered/still-unsolved/docs/superpowers/sdd-ep05/progress.md	2026-12-08 18:34:08
@@ -0,0 +1,3 @@
+# Ep05 ledger
+- Task 2 done
+- Task 3 in progress
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/got-everything-covered/still-unsolved/episodes/ep04/timeline.json dashboard/fixtures/repo/got-everything-covered/still-unsolved/episodes/ep04/timeline.json
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/got-everything-covered/still-unsolved/episodes/ep04/timeline.json	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/got-everything-covered/still-unsolved/episodes/ep04/timeline.json	2026-12-08 18:34:08
@@ -0,0 +1 @@
+{}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/got-everything-covered/still-unsolved/episodes.manifest.json dashboard/fixtures/repo/got-everything-covered/still-unsolved/episodes.manifest.json
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/got-everything-covered/still-unsolved/episodes.manifest.json	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/got-everything-covered/still-unsolved/episodes.manifest.json	2026-12-08 18:34:08
@@ -0,0 +1,11 @@
+{
+  "version": 1,
+  "project": "still-unsolved",
+  "episodes": [
+    {"id":"still-unsolved/s1/01","niche":"still-unsolved","season":1,"number":1,"title":"The Mary Celeste","composition":"Ep01","entry":"src/index.ts","rawOutput":"out/ep01.mp4","deliveredFolder":"output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste"},
+    {"id":"still-unsolved/s1/02","niche":"still-unsolved","season":1,"number":2,"title":"The Lost Colony of Roanoke","composition":"Ep02","entry":"src/index.ts","rawOutput":"out/ep02.mp4","deliveredFolder":"output/Got Everything Covered/Still Unsolved/Season 1/Ep02 - The Lost Colony of Roanoke"},
+    {"id":"still-unsolved/s1/04","niche":"still-unsolved","season":1,"number":4,"title":"Manifest Title Four","composition":"Ep04","entry":"src/index.ts","rawOutput":"out/ep04.mp4","deliveredFolder":"output/Got Everything Covered/Still Unsolved/Season 1/Ep04 - Manifest Title Four","timeline":"episodes/ep04/timeline.json"},
+    {"id":"still-unsolved/s1/05","niche":"still-unsolved","season":1,"number":5,"title":"Not Yet Built","composition":"Ep05","entry":"src/index.ts","rawOutput":"out/ep05.mp4","deliveredFolder":"output/Got Everything Covered/Still Unsolved/Season 1/Ep05 - Not Yet Built","ledger":"docs/superpowers/sdd-ep05/progress.md"},
+    {"id":"still-unsolved/s1/06","niche":"still-unsolved","season":1,"number":6,"title":"Missing Composition","entry":"src/index.ts","rawOutput":"out/ep06.mp4","deliveredFolder":"x"}
+  ]
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/got-everything-covered/still-unsolved/src/Root.tsx dashboard/fixtures/repo/got-everything-covered/still-unsolved/src/Root.tsx
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/got-everything-covered/still-unsolved/src/Root.tsx	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/got-everything-covered/still-unsolved/src/Root.tsx	2026-12-08 18:34:08
@@ -0,0 +1,5 @@
+export const R = () => (<>
+<Composition id="Ep01" />
+<Composition id={"Ep02"} />
+<Composition id="Ep04" />
+</>);
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/got-everything-covered/still-unsolved/src/index.ts dashboard/fixtures/repo/got-everything-covered/still-unsolved/src/index.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/got-everything-covered/still-unsolved/src/index.ts	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/got-everything-covered/still-unsolved/src/index.ts	2026-12-08 18:34:08
@@ -0,0 +1 @@
+export {};
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Channel Art/x.png dashboard/fixtures/repo/output/Got Everything Covered/Channel Art/x.png
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Channel Art/x.png	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/output/Got Everything Covered/Channel Art/x.png	2026-12-08 18:34:08
@@ -0,0 +1 @@
+png
\ No newline at end of file
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Fern/Cast and Voices/a.mp3 dashboard/fixtures/repo/output/Got Everything Covered/Fern/Cast and Voices/a.mp3
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Fern/Cast and Voices/a.mp3	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/output/Got Everything Covered/Fern/Cast and Voices/a.mp3	2026-12-08 18:34:08
@@ -0,0 +1 @@
+mp3
\ No newline at end of file
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Fern/Season 1/Ep01 - Why Do Onions Make You Cry/Ep01.mp4 dashboard/fixtures/repo/output/Got Everything Covered/Fern/Season 1/Ep01 - Why Do Onions Make You Cry/Ep01.mp4
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Fern/Season 1/Ep01 - Why Do Onions Make You Cry/Ep01.mp4	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/output/Got Everything Covered/Fern/Season 1/Ep01 - Why Do Onions Make You Cry/Ep01.mp4	2026-12-08 18:34:08
@@ -0,0 +1 @@
+mp4
\ No newline at end of file
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Fern/Season 1/Ep01 - Why Do Onions Make You Cry/Post copy.txt dashboard/fixtures/repo/output/Got Everything Covered/Fern/Season 1/Ep01 - Why Do Onions Make You Cry/Post copy.txt
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Fern/Season 1/Ep01 - Why Do Onions Make You Cry/Post copy.txt	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/output/Got Everything Covered/Fern/Season 1/Ep01 - Why Do Onions Make You Cry/Post copy.txt	2026-12-08 18:34:08
@@ -0,0 +1,13 @@
+=== YOUTUBE SHORTS ===
+Title:
+Headerless Title
+
+Description:
+Headerless description.
+
+#Shorts #Fern
+
+=== FACEBOOK REELS ===
+Headerless Facebook body, no label.
+
+#Fern #Reels
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/.DS_Store dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/.DS_Store
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/.DS_Store	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/.DS_Store	2026-12-08 18:34:08
@@ -0,0 +1 @@
+x
\ No newline at end of file
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/._Ep01 - The Mary Celeste.mp4 dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/._Ep01 - The Mary Celeste.mp4
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/._Ep01 - The Mary Celeste.mp4	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/._Ep01 - The Mary Celeste.mp4	2026-12-08 18:34:08
@@ -0,0 +1 @@
+apple
\ No newline at end of file
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/Ep01 - The Mary Celeste.mp4 dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/Ep01 - The Mary Celeste.mp4
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/Ep01 - The Mary Celeste.mp4	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/Ep01 - The Mary Celeste.mp4	2026-12-08 18:34:08
@@ -0,0 +1 @@
+dummy-mp4
\ No newline at end of file
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/Post copy.txt dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/Post copy.txt
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/Post copy.txt	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/Post copy.txt	2026-12-08 18:34:08
@@ -0,0 +1,16 @@
+EP07 - THE EXAMPLE CASE
+
+=== YOUTUBE SHORTS ===
+Title:
+The Example Case Nobody Solved
+
+Description:
+A quiet town, one strange night, and a case that still has no answer.
+
+#Shorts #Mystery #ColdCase
+
+=== FACEBOOK REELS ===
+Post text:
+A quiet town, one strange night. Watch the full story.
+
+#Mystery #ColdCase #Reels
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/Script.md dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/Script.md
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/Script.md	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/Script.md	2026-12-08 18:34:08
@@ -0,0 +1 @@
+# Script
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep02 - The Lost Colony of Roanoke/Ep02 - The Lost Colony of Roanoke.mp4 dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep02 - The Lost Colony of Roanoke/Ep02 - The Lost Colony of Roanoke.mp4
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep02 - The Lost Colony of Roanoke/Ep02 - The Lost Colony of Roanoke.mp4	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep02 - The Lost Colony of Roanoke/Ep02 - The Lost Colony of Roanoke.mp4	2026-12-08 18:34:08
@@ -0,0 +1 @@
+newer
\ No newline at end of file
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep02 - The Lost Colony of Roanoke/Post copy.txt dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep02 - The Lost Colony of Roanoke/Post copy.txt
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep02 - The Lost Colony of Roanoke/Post copy.txt	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep02 - The Lost Colony of Roanoke/Post copy.txt	2026-12-08 18:34:08
@@ -0,0 +1,16 @@
+EP07 - THE EXAMPLE CASE
+
+=== YOUTUBE SHORTS ===
+Title:
+The Example Case Nobody Solved
+
+Description:
+A quiet town, one strange night, and a case that still has no answer.
+
+#Shorts #Mystery #ColdCase
+
+=== FACEBOOK REELS ===
+Post text:
+A quiet town, one strange night. Watch the full story.
+
+#Mystery #ColdCase #Reels
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep02 - The Lost Colony of Roanoke/old.mp4 dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep02 - The Lost Colony of Roanoke/old.mp4
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep02 - The Lost Colony of Roanoke/old.mp4	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep02 - The Lost Colony of Roanoke/old.mp4	2026-12-08 18:34:08
@@ -0,0 +1 @@
+old
\ No newline at end of file
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep03 - Folder Only/Script.md dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep03 - Folder Only/Script.md
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep03 - Folder Only/Script.md	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/output/Got Everything Covered/Still Unsolved/Season 1/Ep03 - Folder Only/Script.md	2026-12-08 18:34:08
@@ -0,0 +1 @@
+# Script
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Weird History/Longform/01 - Poyais/The Prince.mp4 dashboard/fixtures/repo/output/Got Everything Covered/Weird History/Longform/01 - Poyais/The Prince.mp4
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Weird History/Longform/01 - Poyais/The Prince.mp4	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/output/Got Everything Covered/Weird History/Longform/01 - Poyais/The Prince.mp4	2026-12-08 18:34:08
@@ -0,0 +1 @@
+prince
\ No newline at end of file
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Weird History/Longform/01 - Poyais/Thumbnail.png dashboard/fixtures/repo/output/Got Everything Covered/Weird History/Longform/01 - Poyais/Thumbnail.png
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Weird History/Longform/01 - Poyais/Thumbnail.png	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/output/Got Everything Covered/Weird History/Longform/01 - Poyais/Thumbnail.png	2026-12-08 18:34:08
@@ -0,0 +1 @@
+png
\ No newline at end of file
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Weird History/Longform/01 - Poyais/YouTube copy.txt dashboard/fixtures/repo/output/Got Everything Covered/Weird History/Longform/01 - Poyais/YouTube copy.txt
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/fixtures/repo/output/Got Everything Covered/Weird History/Longform/01 - Poyais/YouTube copy.txt	1970-01-01 08:00:00
+++ dashboard/fixtures/repo/output/Got Everything Covered/Weird History/Longform/01 - Poyais/YouTube copy.txt	2026-12-08 18:34:08
@@ -0,0 +1,34 @@
+LF01 - X (Weird History, longform)
+
+=== YOUTUBE ===
+Title:
+The Longform Example Title
+
+Alternate titles:
+1. First Alternate Title
+2. Second Alternate Title
+
+Description:
+Paragraph one of the longform description.
+
+Paragraph two of the longform description.
+
+Paragraph three of the longform description.
+
+Chapters:
+0:00 Intro
+1:30 The Story
+5:00 The End
+
+Sources: Example Book, 1999.
+Subscribe for more weird history.
+#WeirdHistory #History #Documentary
+
+Tags:
+weird history, history, example, documentary
+
+=== FACEBOOK ===
+Post text:
+A longform story is live on YouTube now.
+
+#WeirdHistory #History
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/lib/library.ts dashboard/lib/library.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/lib/library.ts	1970-01-01 08:00:00
+++ dashboard/lib/library.ts	2026-12-08 18:34:49
@@ -0,0 +1,173 @@
+import fs from 'node:fs/promises';
+import path from 'node:path';
+import { isRenderable, loadManifest } from './manifest';
+import { latestLedgerNote } from './parse/ledger';
+import { episodeId, seasonKey } from './parse/names';
+import { parsePostCopy } from './parse/postCopy';
+import { toAbs } from './paths';
+import { probeDuration } from './probe';
+import { scanNiche, type ScannedEpisode } from './scan';
+import { readStatus } from './statusStore';
+import type {
+  Ctx,
+  Episode,
+  EpisodeStatus,
+  Library,
+  ManifestEntry,
+  NicheConfig,
+  NicheView,
+  RenderOverlay,
+  SeasonView,
+  StatusFile,
+} from './types';
+
+export type { Episode, EpisodeStatus, Library, NicheView, RenderOverlay, SeasonView, VideoInfo } from './types';
+
+export function deriveStatus(i: {
+  hasVideo: boolean;
+  manifest: boolean;
+  renderable: boolean;
+  overlay?: 'queued' | 'running';
+}): EpisodeStatus {
+  if (i.overlay === 'queued') return 'queued';
+  if (i.overlay === 'running') return 'rendering';
+  if (i.hasVideo) return 'delivered';
+  if (i.manifest && i.renderable) return 'ready';
+  return 'in-production';
+}
+
+async function readText(abs: string): Promise<string | null> {
+  try {
+    return await fs.readFile(abs, 'utf8');
+  } catch {
+    return null;
+  }
+}
+
+async function buildEpisode(
+  ctx: Ctx,
+  niche: NicheConfig,
+  season: number | 'longform',
+  number: number,
+  scanned: ScannedEpisode | undefined,
+  entry: ManifestEntry | undefined,
+  status: StatusFile,
+  overlay: RenderOverlay,
+  probe: (abs: string) => Promise<number | null>,
+): Promise<Episode> {
+  const id = episodeId(niche.slug, season, number);
+  const renderable = entry ? await isRenderable(ctx, niche, entry) : false;
+  let video: Episode['video'] = null;
+  if (scanned?.video) {
+    video = {
+      ...scanned.video,
+      durationSec: await probe(path.join(scanned.folderAbs, scanned.video.name)),
+    };
+  }
+  let copy: Episode['copy'] = null;
+  if (scanned?.copyFile) {
+    const t = await readText(path.join(scanned.folderAbs, scanned.copyFile));
+    if (t !== null) copy = parsePostCopy(t);
+  }
+  let ledgerNote: string | null = null;
+  if (entry?.ledger && niche.project) {
+    const t = await readText(path.resolve(toAbs(ctx, niche.project), entry.ledger));
+    if (t !== null) ledgerNote = latestLedgerNote(t);
+  }
+  const ov = overlay[id];
+  const st = status[id];
+  return {
+    id,
+    niche: niche.slug,
+    season: seasonKey(season),
+    number,
+    title: entry?.title ?? scanned?.title ?? '',
+    folder: scanned?.folder ?? null,
+    files: scanned?.files ?? [],
+    video,
+    otherVideos: scanned?.otherVideos ?? [],
+    copy,
+    copyFile: scanned?.copyFile ?? null,
+    scriptFile: scanned?.scriptFile ?? null,
+    thumbnail: scanned?.thumbnail ?? null,
+    // Delivered comes only from a playable MP4 in the delivered folder, never from a ledger flag.
+    status: deriveStatus({ hasVideo: video !== null, manifest: !!entry, renderable, overlay: ov?.state }),
+    uploaded: { youtube: st?.youtube === true, facebook: st?.facebook === true },
+    manifest: entry ?? null,
+    renderable,
+    ledgerNote,
+    loudness: ov?.done ?? null,
+  };
+}
+
+async function buildNiche(
+  ctx: Ctx,
+  niche: NicheConfig,
+  status: StatusFile,
+  overlay: RenderOverlay,
+  probe: (abs: string) => Promise<number | null>,
+  warnings: string[],
+): Promise<NicheView> {
+  const scan = await scanNiche(ctx, niche);
+  const man = await loadManifest(ctx, niche);
+  warnings.push(...scan.warnings, ...man.warnings);
+
+  const folderById = new Map<string, ScannedEpisode>();
+  for (const e of scan.episodes) folderById.set(episodeId(niche.slug, e.season, e.number), e);
+  const entryById = new Map(man.entries.map((e) => [e.id, e]));
+
+  const seasons = new Set<number | 'longform'>(scan.seasons);
+  for (const e of man.entries) seasons.add(e.season);
+  const ordered = [...seasons].sort((a, b) => {
+    if (a === 'longform') return b === 'longform' ? 0 : 1;
+    if (b === 'longform') return -1;
+    return a - b;
+  });
+
+  const views: SeasonView[] = [];
+  for (const season of ordered) {
+    const nums = new Set<number>();
+    for (const e of scan.episodes) if (e.season === season) nums.add(e.number);
+    for (const e of man.entries) if (e.season === season) nums.add(e.number);
+    const episodes: Episode[] = [];
+    for (const n of [...nums].sort((a, b) => a - b)) {
+      const id = episodeId(niche.slug, season, n);
+      episodes.push(await buildEpisode(ctx, niche, season, n, folderById.get(id), entryById.get(id), status, overlay, probe));
+    }
+    views.push({ key: seasonKey(season), label: season === 'longform' ? 'Longform' : `Season ${season}`, episodes });
+  }
+
+  const numbered = views.filter((s) => s.key !== 'longform' && s.episodes.length > 0);
+  const longform = views.find((s) => s.key === 'longform' && s.episodes.length > 0);
+  const defaultSeason = numbered.length ? numbered[numbered.length - 1].key : longform ? longform.key : null;
+
+  return {
+    slug: niche.slug,
+    name: niche.name,
+    channel: niche.channel,
+    tagline: niche.tagline,
+    glyph: niche.glyph,
+    seasons: views,
+    defaultSeason,
+  };
+}
+
+export async function buildLibrary(
+  ctx: Ctx,
+  deps: { probe?: (abs: string) => Promise<number | null>; renders?: RenderOverlay } = {},
+): Promise<Library> {
+  const probe = deps.probe ?? probeDuration;
+  const overlay = deps.renders ?? {};
+  const warnings: string[] = [];
+  let status: StatusFile = {};
+  try {
+    status = await readStatus(ctx.root);
+  } catch (err) {
+    warnings.push(`status.json could not be read, upload flags are shown as unset: ${(err as Error).message}`);
+  }
+  const niches: NicheView[] = [];
+  for (const niche of ctx.config.niches) {
+    niches.push(await buildNiche(ctx, niche, status, overlay, probe, warnings));
+  }
+  return { niches, warnings, generatedAt: new Date().toISOString() };
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/lib/manifest.ts dashboard/lib/manifest.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/lib/manifest.ts	1970-01-01 08:00:00
+++ dashboard/lib/manifest.ts	2026-12-08 18:34:49
@@ -0,0 +1,108 @@
+import fs from 'node:fs/promises';
+import path from 'node:path';
+import { toAbs } from './paths';
+import { episodeId } from './parse/names';
+import type { Ctx, ManifestEntry, NicheConfig } from './types';
+
+export type { ManifestEntry, ManifestFile, MasteringOverrides } from './types';
+
+const REQUIRED = ['id', 'niche', 'title', 'composition', 'entry', 'rawOutput', 'deliveredFolder'] as const;
+const OPTIONAL = ['deliveredFile', 'previewOutput', 'timeline', 'ledger'] as const;
+
+function validateEntry(raw: unknown, niche: NicheConfig): ManifestEntry | string {
+  if (!raw || typeof raw !== 'object') return 'entry is not an object';
+  const e = raw as Record<string, unknown>;
+  for (const k of REQUIRED) {
+    if (typeof e[k] !== 'string' || (e[k] as string).trim() === '') return `missing or invalid "${k}"`;
+  }
+  for (const k of OPTIONAL) {
+    if (e[k] !== undefined && typeof e[k] !== 'string') return `invalid "${k}"`;
+  }
+  if (e.season !== 'longform' && !(typeof e.season === 'number' && Number.isInteger(e.season) && e.season >= 0)) {
+    return 'invalid "season"';
+  }
+  if (!(typeof e.number === 'number' && Number.isInteger(e.number) && e.number >= 0)) return 'invalid "number"';
+  if (e.niche !== niche.slug) return `niche "${String(e.niche)}" does not match "${niche.slug}"`;
+  const expected = episodeId(niche.slug, e.season as number | 'longform', e.number as number);
+  if (e.id !== expected) return `id "${String(e.id)}" does not match season/number (expected "${expected}")`;
+  return e as unknown as ManifestEntry;
+}
+
+export async function loadManifest(
+  ctx: Ctx,
+  niche: NicheConfig,
+): Promise<{ entries: ManifestEntry[]; warnings: string[] }> {
+  if (!niche.project) return { entries: [], warnings: [] };
+  const file = path.join(toAbs(ctx, niche.project), 'episodes.manifest.json');
+  let text: string;
+  try {
+    text = await fs.readFile(file, 'utf8');
+  } catch (err) {
+    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return { entries: [], warnings: [] };
+    return { entries: [], warnings: [`${niche.slug}: cannot read manifest (${(err as Error).message})`] };
+  }
+  let json: unknown;
+  try {
+    json = JSON.parse(text.replace(/^﻿/, ''));
+  } catch {
+    return { entries: [], warnings: [`${niche.slug}: episodes.manifest.json is not valid JSON`] };
+  }
+  const list = (json as { episodes?: unknown } | null)?.episodes;
+  if (!Array.isArray(list)) return { entries: [], warnings: [`${niche.slug}: manifest has no "episodes" array`] };
+  const entries: ManifestEntry[] = [];
+  const warnings: string[] = [];
+  const seen = new Set<string>();
+  list.forEach((raw, i) => {
+    const r = validateEntry(raw, niche);
+    if (typeof r === 'string') {
+      warnings.push(`${niche.slug}: manifest entry #${i + 1} skipped (${r})`);
+    } else if (seen.has(r.id)) {
+      warnings.push(`${niche.slug}: manifest entry #${i + 1} skipped (duplicate id ${r.id})`);
+    } else {
+      seen.add(r.id);
+      entries.push(r);
+    }
+  });
+  return { entries, warnings };
+}
+
+function escapeRegExp(s: string): string {
+  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
+}
+
+export async function compositionExists(projectAbs: string, entry: string, composition: string): Promise<boolean> {
+  const dir = path.dirname(path.resolve(projectAbs, entry));
+  let names: string[];
+  try {
+    names = await fs.readdir(dir);
+  } catch {
+    return false;
+  }
+  const re = new RegExp('\\bid=\\{?\\s*["\'`]' + escapeRegExp(composition) + '["\'`]');
+  for (const n of names) {
+    if (!/\.tsx?$/.test(n)) continue;
+    try {
+      if (re.test(await fs.readFile(path.join(dir, n), 'utf8'))) return true;
+    } catch {
+      /* unreadable or a directory: skip */
+    }
+  }
+  return false;
+}
+
+async function isFile(p: string): Promise<boolean> {
+  try {
+    return (await fs.stat(p)).isFile();
+  } catch {
+    return false;
+  }
+}
+
+export async function isRenderable(ctx: Ctx, niche: NicheConfig, e: ManifestEntry): Promise<boolean> {
+  if (!niche.project) return false;
+  const proj = toAbs(ctx, niche.project);
+  if (!(await isFile(path.resolve(proj, e.entry)))) return false;
+  if (!(await compositionExists(proj, e.entry, e.composition))) return false;
+  if (e.timeline && !(await isFile(path.resolve(proj, e.timeline)))) return false;
+  return true;
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/lib/probe.ts dashboard/lib/probe.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/lib/probe.ts	1970-01-01 08:00:00
+++ dashboard/lib/probe.ts	2026-12-08 18:34:49
@@ -0,0 +1,34 @@
+import { execFile } from 'node:child_process';
+import fs from 'node:fs/promises';
+
+const cache = new Map<string, number | null>();
+
+/** Video duration in seconds via ffprobe; null on any error (including ffprobe missing). */
+export async function probeDuration(abs: string): Promise<number | null> {
+  let key: string;
+  try {
+    const st = await fs.stat(abs);
+    key = `${abs}:${st.mtimeMs}:${st.size}`;
+  } catch {
+    return null;
+  }
+  if (cache.has(key)) return cache.get(key)!;
+  const result = await new Promise<number | null>((resolve) => {
+    try {
+      execFile(
+        'ffprobe',
+        ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', abs],
+        { timeout: 15000 },
+        (err, stdout) => {
+          if (err) return resolve(null);
+          const n = parseFloat(String(stdout).trim());
+          resolve(Number.isFinite(n) ? n : null);
+        },
+      );
+    } catch {
+      resolve(null);
+    }
+  });
+  cache.set(key, result);
+  return result;
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/lib/scan.ts dashboard/lib/scan.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/lib/scan.ts	1970-01-01 08:00:00
+++ dashboard/lib/scan.ts	2026-12-08 18:34:49
@@ -0,0 +1,122 @@
+import fs from 'node:fs/promises';
+import path from 'node:path';
+import { toAbs, toRel } from './paths';
+import { parseEpisodeFolder, parseSeasonFolder } from './parse/names';
+import type { Ctx, NicheConfig } from './types';
+
+export interface ScannedEpisode {
+  season: number | 'longform';
+  number: number;
+  title: string;
+  folderAbs: string;
+  folder: string; // repo-relative
+  files: string[];
+  video: { name: string; sizeBytes: number; mtimeMs: number } | null;
+  otherVideos: string[];
+  copyFile: string | null;
+  scriptFile: string | null;
+  thumbnail: string | null;
+}
+
+export interface ScannedNiche {
+  seasons: (number | 'longform')[]; // every season folder found, even empty
+  episodes: ScannedEpisode[];
+  warnings: string[];
+}
+
+export function isJunk(name: string): boolean {
+  return name.startsWith('.') || name.toLowerCase() === 'thumbs.db';
+}
+
+async function listDirs(abs: string): Promise<string[]> {
+  try {
+    const ents = await fs.readdir(abs, { withFileTypes: true });
+    const out: string[] = [];
+    for (const e of ents) {
+      if (isJunk(e.name)) continue;
+      if (e.isDirectory()) out.push(e.name);
+      else if (e.isSymbolicLink()) {
+        try {
+          if ((await fs.stat(path.join(abs, e.name))).isDirectory()) out.push(e.name);
+        } catch {
+          /* broken link */
+        }
+      }
+    }
+    return out.sort();
+  } catch {
+    return [];
+  }
+}
+
+async function scanEpisodeFolder(
+  folderAbs: string,
+): Promise<Pick<ScannedEpisode, 'files' | 'video' | 'otherVideos' | 'copyFile' | 'scriptFile' | 'thumbnail'>> {
+  let names: string[] = [];
+  try {
+    names = await fs.readdir(folderAbs);
+  } catch {
+    /* unreadable */
+  }
+  const files: string[] = [];
+  const videos: { name: string; sizeBytes: number; mtimeMs: number }[] = [];
+  for (const name of names.sort()) {
+    if (isJunk(name)) continue;
+    let st;
+    try {
+      st = await fs.stat(path.join(folderAbs, name));
+    } catch {
+      continue;
+    }
+    if (!st.isFile()) continue;
+    files.push(name);
+    if (/\.mp4$/i.test(name)) videos.push({ name, sizeBytes: st.size, mtimeMs: st.mtimeMs });
+  }
+  videos.sort((a, b) => b.mtimeMs - a.mtimeMs || a.name.localeCompare(b.name));
+  const txt = files.filter((f) => /\.txt$/i.test(f));
+  const copyFile =
+    txt.find((f) => f.toLowerCase() === 'post copy.txt') ??
+    txt.find((f) => f.toLowerCase() === 'youtube copy.txt') ??
+    txt.find((f) => /copy/i.test(f)) ??
+    null;
+  return {
+    files,
+    video: videos[0] ?? null,
+    otherVideos: videos.slice(1).map((v) => v.name),
+    copyFile,
+    scriptFile: files.find((f) => f.toLowerCase() === 'script.md') ?? null,
+    thumbnail: files.find((f) => /^thumbnail\.(png|jpe?g|webp)$/i.test(f)) ?? null,
+  };
+}
+
+export async function scanNiche(ctx: Ctx, niche: NicheConfig): Promise<ScannedNiche> {
+  const base = toAbs(ctx, niche.contentFolder);
+  const result: ScannedNiche = { seasons: [], episodes: [], warnings: [] };
+  const seenIds = new Set<string>();
+  for (const sName of await listDirs(base)) {
+    const season = parseSeasonFolder(sName);
+    if (season === null) continue;
+    if (!result.seasons.includes(season)) result.seasons.push(season);
+    const sAbs = path.join(base, sName);
+    for (const eName of await listDirs(sAbs)) {
+      const parsed = parseEpisodeFolder(eName, season === 'longform');
+      if (!parsed) continue;
+      const key = `${season}/${parsed.number}`;
+      if (seenIds.has(key)) {
+        result.warnings.push(`${niche.slug}: duplicate folder for ${sName} #${parsed.number} ("${eName}") ignored`);
+        continue;
+      }
+      seenIds.add(key);
+      const folderAbs = path.join(sAbs, eName);
+      result.episodes.push({
+        season,
+        number: parsed.number,
+        title: parsed.title,
+        folderAbs,
+        folder: toRel(ctx, folderAbs),
+        ...(await scanEpisodeFolder(folderAbs)),
+      });
+    }
+  }
+  return result;
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/lib/statusStore.ts dashboard/lib/statusStore.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/lib/statusStore.ts	1970-01-01 08:00:00
+++ dashboard/lib/statusStore.ts	2026-12-08 18:34:49
@@ -0,0 +1,90 @@
+import fs from 'node:fs/promises';
+import path from 'node:path';
+import type { StatusEntry, StatusFile } from './types';
+
+export type { StatusEntry, StatusFile } from './types';
+
+export class StatusFileCorruptError extends Error {
+  constructor(message = 'status.json is not valid JSON; refusing to touch it. Fix or restore it by hand.') {
+    super(message);
+    this.name = 'StatusFileCorruptError';
+  }
+}
+
+const file = (root: string) => path.join(root, 'status.json');
+
+export async function readStatus(root: string): Promise<StatusFile> {
+  let text: string;
+  try {
+    text = await fs.readFile(file(root), 'utf8');
+  } catch (err) {
+    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return {};
+    throw err;
+  }
+  let json: unknown;
+  try {
+    json = JSON.parse(text.replace(/^﻿/, ''));
+  } catch {
+    throw new StatusFileCorruptError();
+  }
+  if (!json || typeof json !== 'object' || Array.isArray(json)) throw new StatusFileCorruptError();
+  return json as StatusFile;
+}
+
+function sortKeys<T extends Record<string, unknown>>(o: T): T {
+  return Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]])) as T;
+}
+
+async function writeStatus(root: string, data: StatusFile): Promise<void> {
+  const sorted: Record<string, unknown> = {};
+  for (const k of Object.keys(data).sort()) {
+    const v = data[k] as unknown;
+    sorted[k] = v && typeof v === 'object' && !Array.isArray(v) ? sortKeys(v as Record<string, unknown>) : v;
+  }
+  const tmp = `${file(root)}.tmp-${process.pid}`;
+  await fs.writeFile(tmp, JSON.stringify(sorted, null, 2) + '\n', 'utf8');
+  try {
+    await fs.rename(tmp, file(root));
+  } catch (err) {
+    await fs.rm(tmp, { force: true });
+    throw err;
+  }
+}
+
+let chain: Promise<unknown> = Promise.resolve();
+function serialize<T>(fn: () => Promise<T>): Promise<T> {
+  const run = chain.then(fn, fn);
+  chain = run.catch(() => undefined);
+  return run;
+}
+
+export function setUploaded(
+  root: string,
+  id: string,
+  platform: 'youtube' | 'facebook',
+  value: boolean,
+): Promise<StatusEntry> {
+  return serialize(async () => {
+    const data = await readStatus(root);
+    const prev = (data[id] ?? {}) as Partial<StatusEntry>;
+    const entry: StatusEntry = {
+      ...prev,
+      youtube: prev.youtube === true,
+      facebook: prev.facebook === true,
+      [platform]: value,
+      updatedAt: new Date().toISOString(),
+    };
+    data[id] = entry;
+    await writeStatus(root, data);
+    return entry;
+  });
+}
+
+export function removeStatus(root: string, id: string): Promise<void> {
+  return serialize(async () => {
+    const data = await readStatus(root);
+    if (!Object.prototype.hasOwnProperty.call(data, id)) return;
+    delete data[id];
+    await writeStatus(root, data);
+  });
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/lib/types.ts dashboard/lib/types.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/lib/types.ts	2026-12-08 18:27:24
+++ dashboard/lib/types.ts	2026-12-08 18:34:49
@@ -16,3 +16,98 @@
   root: string;
   config: CreatorConfig;
 }
+
+export interface MasteringOverrides {
+  mode?: 'auto' | 'linear';
+  targetI?: number;
+  tp?: number;
+  limiterStart?: number | null;
+  accept?: [number, number];
+  preview?: 'small720' | 'phone480';
+  faststart?: boolean;
+}
+
+export interface ManifestEntry {
+  id: string;
+  niche: string;
+  season: number | 'longform';
+  number: number;
+  title: string;
+  composition: string;
+  entry: string;
+  rawOutput: string;
+  deliveredFolder: string;
+  deliveredFile?: string;
+  previewOutput?: string;
+  timeline?: string;
+  ledger?: string;
+  mastering?: MasteringOverrides;
+  renderOptions?: { concurrency?: number; timeoutMs?: number };
+}
+
+export interface ManifestFile {
+  version: 1;
+  project: string;
+  episodes: ManifestEntry[];
+}
+
+import type { SeasonKey } from './parse/names';
+import type { ParsedCopy } from './parse/postCopy';
+export type { SeasonKey, ParsedCopy };
+export type EpisodeStatus = 'in-production' | 'ready' | 'queued' | 'rendering' | 'delivered';
+
+export interface VideoInfo {
+  name: string;
+  sizeBytes: number;
+  mtimeMs: number;
+  durationSec: number | null;
+}
+
+export interface Episode {
+  id: string;
+  niche: string;
+  season: SeasonKey;
+  number: number;
+  title: string;
+  folder: string | null;
+  files: string[];
+  video: VideoInfo | null;
+  otherVideos: string[];
+  copy: ParsedCopy | null;
+  copyFile: string | null;
+  scriptFile: string | null;
+  thumbnail: string | null;
+  status: EpisodeStatus;
+  uploaded: { youtube: boolean; facebook: boolean };
+  manifest: ManifestEntry | null;
+  renderable: boolean;
+  ledgerNote: string | null;
+  loudness: { lufs: number; dbtp: number } | null;
+}
+
+export interface SeasonView {
+  key: SeasonKey;
+  label: string;
+  episodes: Episode[];
+}
+
+export interface NicheView {
+  slug: string;
+  name: string;
+  channel: string;
+  tagline: string;
+  glyph: string;
+  seasons: SeasonView[];
+  defaultSeason: SeasonKey | null;
+}
+
+export interface Library {
+  niches: NicheView[];
+  warnings: string[];
+  generatedAt: string;
+}
+
+export type RenderOverlay = Record<string, { state: 'queued' | 'running'; done?: { lufs: number; dbtp: number } }>;
+
+export type StatusEntry = { youtube: boolean; facebook: boolean; updatedAt: string };
+export type StatusFile = Record<string, StatusEntry>;
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/test/library.test.ts dashboard/test/library.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/test/library.test.ts	1970-01-01 08:00:00
+++ dashboard/test/library.test.ts	2026-12-08 18:35:24
@@ -0,0 +1,171 @@
+import { describe, expect, test, beforeEach, afterEach } from 'vitest';
+import fs from 'node:fs/promises';
+import os from 'node:os';
+import path from 'node:path';
+import { validateConfig } from '../lib/config';
+import { buildLibrary, deriveStatus } from '../lib/library';
+import { StatusFileCorruptError } from '../lib/statusStore';
+import type { Ctx, Episode, Library } from '../lib/types';
+
+const FIXTURE = path.resolve(__dirname, '../fixtures/repo');
+const probe = async () => 59;
+const SU = 'output/Got Everything Covered/Still Unsolved/Season 1';
+let tmp: string;
+let ctx: Ctx;
+
+beforeEach(async () => {
+  tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'lib-'));
+  await fs.cp(FIXTURE, tmp, { recursive: true });
+  const json = JSON.parse(await fs.readFile(path.join(tmp, 'creator.config.json'), 'utf8'));
+  ctx = { root: tmp, config: validateConfig(json) };
+});
+afterEach(() => fs.rm(tmp, { recursive: true, force: true }));
+
+function ep(lib: Library, id: string): Episode {
+  const [niche] = id.split('/');
+  const e = lib.niches.find((n) => n.slug === niche)!.seasons.flatMap((s) => s.episodes).find((x) => x.id === id);
+  if (!e) throw new Error('no episode ' + id);
+  return e;
+}
+
+describe('buildLibrary', () => {
+  test('lists niches in config order, ignores Channel Art and Cast and Voices', async () => {
+    const lib = await buildLibrary(ctx, { probe });
+    expect(lib.niches.map((n) => n.slug)).toEqual(['still-unsolved', 'weird-history', 'fern']);
+    expect(JSON.stringify(lib)).not.toMatch(/Channel Art|Cast and Voices/);
+  });
+
+  test('niche view carries channel from config', async () => {
+    const lib = await buildLibrary(ctx, { probe });
+    expect(lib.niches.map((n) => n.channel)).toEqual(Array(3).fill('Got Everything Covered'));
+  });
+
+  test('defaultSeason is the highest season with episodes; empty Season 2 listed', async () => {
+    const lib = await buildLibrary(ctx, { probe });
+    const su = lib.niches[0];
+    expect(su.seasons.map((s) => s.key)).toEqual(['s1', 's2']);
+    expect(su.seasons[1].episodes).toEqual([]);
+    expect(su.seasons[0].label).toBe('Season 1');
+    expect(su.defaultSeason).toBe('s1');
+  });
+
+  test('longform id and copy', async () => {
+    const lib = await buildLibrary(ctx, { probe });
+    const e = ep(lib, 'weird-history/longform/01');
+    expect(e.title).toBe('Poyais');
+    expect(e.copy?.ok).toBe(true);
+    expect(e.thumbnail).toBe('Thumbnail.png');
+    expect(e.video?.name).toBe('The Prince.mp4');
+    expect(lib.niches[1].defaultSeason).toBe('longform');
+    expect(lib.niches[1].seasons[0].label).toBe('Longform');
+  });
+
+  test('ignores AppleDouble and junk files', async () => {
+    const lib = await buildLibrary(ctx, { probe });
+    const e = ep(lib, 'still-unsolved/s1/01');
+    expect(e.video?.name).toBe('Ep01 - The Mary Celeste.mp4');
+    expect(e.video?.durationSec).toBe(59);
+    expect(e.files).not.toContain('._Ep01 - The Mary Celeste.mp4');
+    expect(e.files).not.toContain('.DS_Store');
+    expect(e.scriptFile).toBe('Script.md');
+    expect(e.copyFile).toBe('Post copy.txt');
+  });
+
+  test('several MP4s: newest wins, others listed', async () => {
+    const dir = path.join(tmp, SU, 'Ep02 - The Lost Colony of Roanoke');
+    const old = new Date(Date.now() - 86_400_000);
+    await fs.utimes(path.join(dir, 'old.mp4'), old, old);
+    const lib = await buildLibrary(ctx, { probe });
+    const e = ep(lib, 'still-unsolved/s1/02');
+    expect(e.video?.name).toBe('Ep02 - The Lost Colony of Roanoke.mp4');
+    expect(e.otherVideos).toEqual(['old.mp4']);
+  });
+
+  test('statuses', async () => {
+    const lib = await buildLibrary(ctx, { probe });
+    expect(ep(lib, 'still-unsolved/s1/01').status).toBe('delivered');
+    const e4 = ep(lib, 'still-unsolved/s1/04');
+    expect(e4.status).toBe('ready');
+    expect(e4.folder).toBeNull();
+    expect(e4.title).toBe('Manifest Title Four');
+    const e5 = ep(lib, 'still-unsolved/s1/05');
+    expect(e5.status).toBe('in-production');
+    expect(e5.ledgerNote).toMatch(/Task 3/);
+    expect(ep(lib, 'still-unsolved/s1/03').status).toBe('in-production');
+    expect(ep(lib, 'still-unsolved/s1/03').manifest).toBeNull();
+    expect(ep(lib, 'still-unsolved/s1/01').ledgerNote).toBeNull();
+  });
+
+  test('delivered comes only from an MP4, never from a ledger saying delivered', async () => {
+    const ledger = path.join(tmp, 'got-everything-covered/still-unsolved/docs/superpowers/sdd-ep05/progress.md');
+    await fs.writeFile(ledger, '# x\nEPISODE DELIVERED\n');
+    const lib = await buildLibrary(ctx, { probe });
+    expect(ep(lib, 'still-unsolved/s1/05').status).toBe('in-production');
+  });
+
+  test('delivered without any manifest or ledger flag (MP4 only)', async () => {
+    const lib = await buildLibrary(ctx, { probe });
+    expect(ep(lib, 'fern/s1/01').status).toBe('delivered');
+  });
+
+  test('empty youtubeDescription is not an error', async () => {
+    const f = path.join(tmp, 'output/Got Everything Covered/Fern/Season 1/Ep01 - Why Do Onions Make You Cry/Post copy.txt');
+    await fs.writeFile(f, '=== YOUTUBE SHORTS ===\nTitle:\nOnly A Title\n\nDescription:\n\n');
+    const lib = await buildLibrary(ctx, { probe });
+    const e = ep(lib, 'fern/s1/01');
+    expect(e.copy?.ok).toBe(true);
+    expect(e.status).toBe('delivered');
+    expect(lib.warnings.join()).not.toMatch(/Ep01 - Why/);
+  });
+
+  test('ffprobe unavailable gives durationSec null', async () => {
+    const lib = await buildLibrary(ctx, { probe: async () => null });
+    expect(ep(lib, 'still-unsolved/s1/01').video?.durationSec).toBeNull();
+  });
+
+  test('overlay wins over delivered', async () => {
+    const lib = await buildLibrary(ctx, {
+      probe,
+      renders: { 'still-unsolved/s1/01': { state: 'running' }, 'still-unsolved/s1/04': { state: 'queued', done: { lufs: -14, dbtp: -1.5 } } },
+    });
+    expect(ep(lib, 'still-unsolved/s1/01').status).toBe('rendering');
+    expect(ep(lib, 'still-unsolved/s1/04').status).toBe('queued');
+    expect(ep(lib, 'still-unsolved/s1/04').loudness).toEqual({ lufs: -14, dbtp: -1.5 });
+  });
+
+  test('invalid manifest entry becomes a warning, others survive', async () => {
+    const lib = await buildLibrary(ctx, { probe });
+    expect(lib.warnings.join('\n')).toMatch(/still-unsolved.*#5.*composition/);
+    expect(ep(lib, 'still-unsolved/s1/04').manifest).not.toBeNull();
+    expect(() => ep(lib, 'still-unsolved/s1/06')).toThrow();
+  });
+
+  test('uploaded flags come from status.json', async () => {
+    await fs.writeFile(
+      path.join(tmp, 'status.json'),
+      JSON.stringify({ 'still-unsolved/s1/01': { youtube: true, facebook: false, updatedAt: 'x' } }),
+    );
+    const lib = await buildLibrary(ctx, { probe });
+    expect(ep(lib, 'still-unsolved/s1/01').uploaded).toEqual({ youtube: true, facebook: false });
+    expect(ep(lib, 'still-unsolved/s1/02').uploaded).toEqual({ youtube: false, facebook: false });
+  });
+
+  test('corrupt status.json gives a warning and all flags false', async () => {
+    await fs.writeFile(path.join(tmp, 'status.json'), '<<<<<<< HEAD\n{}\n=======\n{}\n>>>>>>> x\n');
+    const lib = await buildLibrary(ctx, { probe });
+    expect(lib.warnings.join()).toMatch(/status\.json/);
+    expect(ep(lib, 'still-unsolved/s1/01').uploaded).toEqual({ youtube: false, facebook: false });
+  });
+
+  test('deriveStatus table', () => {
+    expect(deriveStatus({ hasVideo: true, manifest: true, renderable: true })).toBe('delivered');
+    expect(deriveStatus({ hasVideo: false, manifest: true, renderable: true })).toBe('ready');
+    expect(deriveStatus({ hasVideo: false, manifest: true, renderable: false })).toBe('in-production');
+    expect(deriveStatus({ hasVideo: true, manifest: true, renderable: true, overlay: 'queued' })).toBe('queued');
+    expect(deriveStatus({ hasVideo: true, manifest: false, renderable: false, overlay: 'running' })).toBe('rendering');
+    expect(deriveStatus({ hasVideo: false, manifest: false, renderable: false })).toBe('in-production');
+  });
+});
+
+// keep import used for the corrupt-store contract
+void StatusFileCorruptError;
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/test/statusStore.test.ts dashboard/test/statusStore.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base3/dashboard/test/statusStore.test.ts	1970-01-01 08:00:00
+++ dashboard/test/statusStore.test.ts	2026-12-08 18:35:17
@@ -0,0 +1,81 @@
+import { describe, expect, test, beforeEach, afterEach } from 'vitest';
+import fs from 'node:fs/promises';
+import os from 'node:os';
+import path from 'node:path';
+import { validateConfig } from '../lib/config';
+import { buildLibrary } from '../lib/library';
+import { readStatus, removeStatus, setUploaded, StatusFileCorruptError } from '../lib/statusStore';
+
+let tmp: string;
+let p: string;
+beforeEach(async () => {
+  tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'status-'));
+  p = path.join(tmp, 'status.json');
+});
+afterEach(() => fs.rm(tmp, { recursive: true, force: true }));
+
+describe('statusStore', () => {
+  test('setUploaded creates status.json with sorted keys and trailing newline', async () => {
+    await setUploaded(tmp, 'b/s1/01', 'youtube', true);
+    const e = await setUploaded(tmp, 'a/s1/01', 'facebook', true);
+    expect(e).toMatchObject({ youtube: false, facebook: true });
+    const text = await fs.readFile(p, 'utf8');
+    expect(text.endsWith('}\n')).toBe(true);
+    expect(text).toContain('\n  "a/s1/01": {');
+    expect(Object.keys(JSON.parse(text))).toEqual(['a/s1/01', 'b/s1/01']);
+    expect(Object.keys(JSON.parse(text)['a/s1/01'])).toEqual(['facebook', 'updatedAt', 'youtube']);
+    expect((await fs.readdir(tmp)).filter((f) => f.includes('.tmp-'))).toEqual([]);
+  });
+
+  test('parallel setUploaded on two ids keeps both', async () => {
+    await Promise.all([
+      setUploaded(tmp, 'a/s1/01', 'youtube', true),
+      setUploaded(tmp, 'b/s1/01', 'facebook', true),
+    ]);
+    expect(Object.keys(await readStatus(tmp))).toEqual(['a/s1/01', 'b/s1/01']);
+  });
+
+  test('unknown keys are preserved', async () => {
+    await fs.writeFile(p, JSON.stringify({ 'x/s1/01': { youtube: false, facebook: false, updatedAt: 't', note: 'keep' }, other: { a: 1 } }));
+    await setUploaded(tmp, 'x/s1/01', 'youtube', true);
+    const s = (await readStatus(tmp)) as Record<string, Record<string, unknown>>;
+    expect(s['x/s1/01'].note).toBe('keep');
+    expect(s.other).toEqual({ a: 1 });
+  });
+
+  test('corrupt status.json is never overwritten', async () => {
+    await fs.writeFile(p, '<<<<<<< HEAD\n{}\n=======\n{}\n>>>>>>> x\n');
+    await expect(setUploaded(tmp, 'a/s1/01', 'youtube', true)).rejects.toBeInstanceOf(StatusFileCorruptError);
+    expect(await fs.readFile(p, 'utf8')).toContain('<<<<<<<');
+    await expect(removeStatus(tmp, 'a/s1/01')).rejects.toBeInstanceOf(StatusFileCorruptError);
+    // the chain keeps working after a rejection
+    await fs.writeFile(p, '{}');
+    await expect(setUploaded(tmp, 'a/s1/01', 'youtube', true)).resolves.toBeTruthy();
+    // and the library warns
+    await fs.writeFile(p, '<<<<<<< HEAD\n');
+    const config = validateConfig({
+      niches: [{ slug: 'a', name: 'A', channel: 'C', tagline: 't', glyph: 'g', contentFolder: 'content' }],
+    });
+    const lib = await buildLibrary({ root: tmp, config }, { probe: async () => 59 });
+    expect(lib.warnings.join()).toMatch(/status\.json/);
+  });
+
+  test('removeStatus deletes only that id', async () => {
+    await setUploaded(tmp, 'a/s1/01', 'youtube', true);
+    await setUploaded(tmp, 'b/s1/01', 'youtube', true);
+    await removeStatus(tmp, 'a/s1/01');
+    expect(Object.keys(await readStatus(tmp))).toEqual(['b/s1/01']);
+  });
+
+  test('removeStatus on a missing status.json does not create it', async () => {
+    await removeStatus(tmp, 'a/s1/01');
+    await expect(fs.stat(p)).rejects.toThrow();
+  });
+
+  test('removeStatus for an absent id does not rewrite the file', async () => {
+    await setUploaded(tmp, 'a/s1/01', 'youtube', true);
+    const before = await fs.stat(p);
+    await removeStatus(tmp, 'zzz/s1/01');
+    expect((await fs.stat(p)).mtimeMs).toBe(before.mtimeMs);
+  });
+});
