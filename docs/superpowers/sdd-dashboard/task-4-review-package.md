diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base4/dashboard/scripts/check-manifests.ts dashboard/scripts/check-manifests.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base4/dashboard/scripts/check-manifests.ts	1970-01-01 08:00:00
+++ dashboard/scripts/check-manifests.ts	2026-12-08 18:40:16
@@ -0,0 +1,83 @@
+import fs from 'node:fs';
+import path from 'node:path';
+import { loadConfig } from '../lib/config';
+import { resolveRoot } from '../lib/root';
+import { loadManifest, isRenderable } from '../lib/manifest';
+import { episodeId } from '../lib/parse/names';
+import { toAbs } from '../lib/paths';
+import type { Ctx } from '../lib/types';
+
+// Read-only: validates the real per-project manifests and prints a table.
+const PENDING = new Set<string>(['still-unsolved/longform/01']);
+
+function exists(p: string, dir = false): boolean {
+  try {
+    const s = fs.statSync(p);
+    return dir ? s.isDirectory() : s.isFile();
+  } catch {
+    return false;
+  }
+}
+
+function renderScriptOutput(projAbs: string, n: number): string | null {
+  try {
+    const pkg = JSON.parse(fs.readFileSync(path.join(projAbs, 'package.json'), 'utf8'));
+    const s = pkg.scripts?.[`render:ep${String(n).padStart(2, '0')}`];
+    return typeof s === 'string' ? (/(out\/\S+\.mp4)/.exec(s)?.[1] ?? null) : null;
+  } catch {
+    return null;
+  }
+}
+
+async function main() {
+  const ctx: Ctx = { root: resolveRoot(), config: loadConfig() };
+  let problems = 0;
+  const rows: string[][] = [['id', 'composition', 'renderable', 'deliveredFolder exists', 'rawOutput']];
+  for (const niche of ctx.config.niches) {
+    if (!niche.project) continue;
+    const { entries, warnings } = await loadManifest(ctx, niche);
+    for (const w of warnings) {
+      console.error(`WARN ${w}`);
+      problems++;
+    }
+    if (entries.length === 0 && warnings.length === 0) {
+      console.error(`WARN ${niche.slug}: no manifest entries`);
+      problems++;
+    }
+    const proj = toAbs(ctx, niche.project);
+    for (const e of entries) {
+      const notes: string[] = [];
+      if (e.id !== episodeId(niche.slug, e.season, e.number)) notes.push('id mismatch');
+      const renderable = await isRenderable(ctx, niche, e);
+      if (!renderable) notes.push('not renderable');
+      const folderAbs = toAbs(ctx, e.deliveredFolder);
+      const folderOk = exists(folderAbs, true);
+      let folderCol = folderOk ? 'yes' : 'NO';
+      if (!folderOk) {
+        if (PENDING.has(e.id)) folderCol = 'pending (being delivered by another session)';
+        else notes.push('delivered folder missing');
+      } else if (e.deliveredFile && !exists(path.join(folderAbs, e.deliveredFile))) {
+        notes.push(`deliveredFile missing: ${e.deliveredFile}`);
+      }
+      if (e.ledger && !exists(path.resolve(proj, e.ledger))) notes.push(`ledger missing: ${e.ledger}`);
+      if (typeof e.season === 'number') {
+        const expected = renderScriptOutput(proj, e.number);
+        if (expected && expected !== e.rawOutput) notes.push(`rawOutput differs from package.json (${expected})`);
+      }
+      rows.push([e.id, e.composition, renderable ? 'yes' : 'NO', folderCol, e.rawOutput]);
+      for (const n of notes) {
+        console.error(`PROBLEM ${e.id}: ${n}`);
+        problems++;
+      }
+    }
+  }
+  const widths = rows[0].map((_, c) => Math.max(...rows.map((r) => r[c].length)));
+  for (const r of rows) console.log(r.map((v, c) => v.padEnd(widths[c])).join(' | '));
+  console.log(`\n${rows.length - 1} entries, ${problems} problem(s)`);
+  if (problems > 0) process.exit(1);
+}
+
+main().catch((err) => {
+  console.error(err);
+  process.exit(1);
+});
=== NEW got-everything-covered/still-unsolved/episodes.manifest.json
{
  "version": 1,
  "project": "got-everything-covered/still-unsolved",
  "episodes": [
    {
      "id": "still-unsolved/s1/01",
      "niche": "still-unsolved",
      "season": 1,
      "number": 1,
      "title": "The Mary Celeste",
      "composition": "Ep01",
      "entry": "src/index.ts",
      "rawOutput": "out/ep01-mary-celeste.mp4",
      "deliveredFolder": "output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste",
      "deliveredFile": "Ep01 - The Mary Celeste.mp4",
      "timeline": "episodes/ep01-mary-celeste/timeline.json",
      "previewOutput": "out/ep01-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep01/progress.md"
    },
    {
      "id": "still-unsolved/s1/02",
      "niche": "still-unsolved",
      "season": 1,
      "number": 2,
      "title": "The Lost Colony of Roanoke",
      "composition": "Ep02",
      "entry": "src/index.ts",
      "rawOutput": "out/ep02-roanoke.mp4",
      "deliveredFolder": "output/Got Everything Covered/Still Unsolved/Season 1/Ep02 - The Lost Colony of Roanoke",
      "deliveredFile": "Ep02 - The Lost Colony of Roanoke.mp4",
      "timeline": "episodes/ep02-roanoke/timeline.json",
      "previewOutput": "out/ep02-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep02/progress.md"
    },
    {
      "id": "still-unsolved/s1/03",
      "niche": "still-unsolved",
      "season": 1,
      "number": 3,
      "title": "The Voynich Manuscript",
      "composition": "Ep03",
      "entry": "src/index.ts",
      "rawOutput": "out/ep03-voynich.mp4",
      "deliveredFolder": "output/Got Everything Covered/Still Unsolved/Season 1/Ep03 - The Voynich Manuscript",
      "deliveredFile": "Ep03 - The Voynich Manuscript.mp4",
      "timeline": "episodes/ep03-voynich/timeline.json",
      "previewOutput": "out/ep03-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep03/progress.md"
    },
    {
      "id": "still-unsolved/s1/04",
      "niche": "still-unsolved",
      "season": 1,
      "number": 4,
      "title": "The Flannan Isles Lighthouse",
      "composition": "Ep04",
      "entry": "src/index.ts",
      "rawOutput": "out/ep04-flannan-isles.mp4",
      "deliveredFolder": "output/Got Everything Covered/Still Unsolved/Season 1/Ep04 - The Flannan Isles Lighthouse",
      "deliveredFile": "Ep04 - The Flannan Isles Lighthouse.mp4",
      "timeline": "episodes/ep04-flannan-isles/timeline.json",
      "previewOutput": "out/ep04-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep04/progress.md"
    },
    {
      "id": "still-unsolved/s1/05",
      "niche": "still-unsolved",
      "season": 1,
      "number": 5,
      "title": "D.B. Cooper",
      "composition": "Ep05",
      "entry": "src/index.ts",
      "rawOutput": "out/ep05-db-cooper.mp4",
      "deliveredFolder": "output/Got Everything Covered/Still Unsolved/Season 1/Ep05 - D.B. Cooper",
      "deliveredFile": "Ep05 - D.B. Cooper.mp4",
      "timeline": "episodes/ep05-db-cooper/timeline.json",
      "previewOutput": "out/ep05-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep05/progress.md"
    },
    {
      "id": "still-unsolved/s1/06",
      "niche": "still-unsolved",
      "season": 1,
      "number": 6,
      "title": "The Wow! Signal",
      "composition": "Ep06",
      "entry": "src/index.ts",
      "rawOutput": "out/ep06-wow-signal.mp4",
      "deliveredFolder": "output/Got Everything Covered/Still Unsolved/Season 1/Ep06 - The Wow! Signal",
      "deliveredFile": "Ep06 - The Wow! Signal.mp4",
      "timeline": "episodes/ep06-wow-signal/timeline.json",
      "previewOutput": "out/ep06-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep06/progress.md"
    },
    {
      "id": "still-unsolved/s1/07",
      "niche": "still-unsolved",
      "season": 1,
      "number": 7,
      "title": "Amelia Earhart",
      "composition": "Ep07",
      "entry": "src/index.ts",
      "rawOutput": "out/ep07-amelia-earhart.mp4",
      "deliveredFolder": "output/Got Everything Covered/Still Unsolved/Season 1/Ep07 - Amelia Earhart",
      "deliveredFile": "Ep07 - Amelia Earhart.mp4",
      "timeline": "episodes/ep07-amelia-earhart/timeline.json",
      "previewOutput": "out/ep07-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep07/progress.md"
    },
    {
      "id": "still-unsolved/s1/08",
      "niche": "still-unsolved",
      "season": 1,
      "number": 8,
      "title": "The Max Headroom Broadcast Intrusion",
      "composition": "Ep08",
      "entry": "src/index.ts",
      "rawOutput": "out/ep08-max-headroom.mp4",
      "deliveredFolder": "output/Got Everything Covered/Still Unsolved/Season 1/Ep08 - The Max Headroom Broadcast Intrusion",
      "deliveredFile": "Ep08 - The Max Headroom Broadcast Intrusion.mp4",
      "timeline": "episodes/ep08-max-headroom/timeline.json",
      "previewOutput": "out/ep08-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep08/progress.md"
    },
    {
      "id": "still-unsolved/s1/09",
      "niche": "still-unsolved",
      "season": 1,
      "number": 9,
      "title": "Kryptos",
      "composition": "Ep09",
      "entry": "src/index.ts",
      "rawOutput": "out/ep09-kryptos.mp4",
      "deliveredFolder": "output/Got Everything Covered/Still Unsolved/Season 1/Ep09 - Kryptos",
      "deliveredFile": "Ep09 - Kryptos.mp4",
      "timeline": "episodes/ep09-kryptos/timeline.json",
      "previewOutput": "out/ep09-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep09/progress.md"
    },
    {
      "id": "still-unsolved/s1/10",
      "niche": "still-unsolved",
      "season": 1,
      "number": 10,
      "title": "Oak Island",
      "composition": "Ep10",
      "entry": "src/index.ts",
      "rawOutput": "out/ep10-oak-island.mp4",
      "deliveredFolder": "output/Got Everything Covered/Still Unsolved/Season 1/Ep10 - Oak Island",
      "deliveredFile": "Ep10 - Oak Island.mp4",
      "timeline": "episodes/ep10-oak-island/timeline.json",
      "previewOutput": "out/ep10-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep10/progress.md"
    }
  ]
}
=== NEW got-everything-covered/weird-history/episodes.manifest.json
{
  "version": 1,
  "project": "got-everything-covered/weird-history",
  "episodes": [
    {
      "id": "weird-history/s1/01",
      "niche": "weird-history",
      "season": 1,
      "number": 1,
      "title": "The Great Emu War",
      "composition": "Ep01",
      "entry": "src/index.ts",
      "rawOutput": "out/ep01-great-emu-war.mp4",
      "deliveredFolder": "output/Got Everything Covered/Weird History/Season 1/Ep01 - The Great Emu War",
      "deliveredFile": "Ep01 - The Great Emu War.mp4",
      "timeline": "episodes/ep01-emu-war/timeline.json",
      "previewOutput": "out/ep01-preview-small.mp4",
      "ledger": "docs/superpowers/sdd/progress.md"
    },
    {
      "id": "weird-history/s1/02",
      "niche": "weird-history",
      "season": 1,
      "number": 2,
      "title": "The Man Who Sold the Eiffel Tower",
      "composition": "Ep02",
      "entry": "src/index.ts",
      "rawOutput": "out/ep02-eiffel-tower-con.mp4",
      "deliveredFolder": "output/Got Everything Covered/Weird History/Season 1/Ep02 - The Man Who Sold the Eiffel Tower",
      "deliveredFile": "Ep02 - The Man Who Sold the Eiffel Tower.mp4",
      "timeline": "episodes/ep02-eiffel-tower/timeline.json",
      "previewOutput": "out/ep02-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep02/progress.md"
    },
    {
      "id": "weird-history/s1/03",
      "niche": "weird-history",
      "season": 1,
      "number": 3,
      "title": "The Dancing Plague of 1518",
      "composition": "Ep03",
      "entry": "src/index.ts",
      "rawOutput": "out/ep03-dancing-plague.mp4",
      "deliveredFolder": "output/Got Everything Covered/Weird History/Season 1/Ep03 - The Dancing Plague of 1518",
      "deliveredFile": "Ep03 - The Dancing Plague of 1518.mp4",
      "timeline": "episodes/ep03-dancing-plague/timeline.json",
      "previewOutput": "out/ep03-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep03/progress.md"
    },
    {
      "id": "weird-history/s1/04",
      "niche": "weird-history",
      "season": 1,
      "number": 4,
      "title": "The Boston Molasses Flood",
      "composition": "Ep04",
      "entry": "src/index.ts",
      "rawOutput": "out/ep04-molasses-flood.mp4",
      "deliveredFolder": "output/Got Everything Covered/Weird History/Season 1/Ep04 - The Boston Molasses Flood",
      "deliveredFile": "Ep04 - The Boston Molasses Flood.mp4",
      "timeline": "episodes/ep04-molasses-flood/timeline.json",
      "previewOutput": "out/ep04-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep04/progress.md"
    },
    {
      "id": "weird-history/s1/05",
      "niche": "weird-history",
      "season": 1,
      "number": 5,
      "title": "The War of the Bucket",
      "composition": "Ep05",
      "entry": "src/index.ts",
      "rawOutput": "out/ep05-war-of-the-bucket.mp4",
      "deliveredFolder": "output/Got Everything Covered/Weird History/Season 1/Ep05 - The War of the Bucket",
      "deliveredFile": "Ep05 - The War of the Bucket.mp4",
      "timeline": "episodes/ep05-war-of-the-bucket/timeline.json",
      "previewOutput": "out/ep05-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep05/progress.md"
    },
    {
      "id": "weird-history/s1/06",
      "niche": "weird-history",
      "season": 1,
      "number": 6,
      "title": "Napoleon's Rabbit Attack",
      "composition": "Ep06",
      "entry": "src/index.ts",
      "rawOutput": "out/ep06-napoleon-rabbits.mp4",
      "deliveredFolder": "output/Got Everything Covered/Weird History/Season 1/Ep06 - Napoleon's Rabbit Attack",
      "deliveredFile": "Ep06 - Napoleon's Rabbit Attack.mp4",
      "timeline": "episodes/ep06-napoleon-rabbits/timeline.json",
      "previewOutput": "out/ep06-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep06/progress.md"
    },
    {
      "id": "weird-history/s1/07",
      "niche": "weird-history",
      "season": 1,
      "number": 7,
      "title": "The London Beer Flood",
      "composition": "Ep07",
      "entry": "src/index.ts",
      "rawOutput": "out/ep07-london-beer-flood.mp4",
      "deliveredFolder": "output/Got Everything Covered/Weird History/Season 1/Ep07 - The London Beer Flood",
      "deliveredFile": "Ep07 - The London Beer Flood.mp4",
      "timeline": "episodes/ep07-london-beer-flood/timeline.json",
      "previewOutput": "out/ep07-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep07/progress.md"
    },
    {
      "id": "weird-history/s1/08",
      "niche": "weird-history",
      "season": 1,
      "number": 8,
      "title": "The Pig War",
      "composition": "Ep08",
      "entry": "src/index.ts",
      "rawOutput": "out/ep08-pig-war.mp4",
      "deliveredFolder": "output/Got Everything Covered/Weird History/Season 1/Ep08 - The Pig War",
      "deliveredFile": "Ep08 - The Pig War.mp4",
      "timeline": "episodes/ep08-pig-war/timeline.json",
      "previewOutput": "out/ep08-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep08/progress.md"
    },
    {
      "id": "weird-history/s1/09",
      "niche": "weird-history",
      "season": 1,
      "number": 9,
      "title": "The Soldier Who Kept Fighting",
      "composition": "Ep09",
      "entry": "src/index.ts",
      "rawOutput": "out/ep09-hiroo-onoda.mp4",
      "deliveredFolder": "output/Got Everything Covered/Weird History/Season 1/Ep09 - The Soldier Who Kept Fighting",
      "deliveredFile": "Ep09 - The Soldier Who Kept Fighting.mp4",
      "timeline": "episodes/ep09-hiroo-onoda/timeline.json",
      "previewOutput": "out/ep09-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep09/progress.md"
    },
    {
      "id": "weird-history/s1/10",
      "niche": "weird-history",
      "season": 1,
      "number": 10,
      "title": "The Great Stink",
      "composition": "Ep10",
      "entry": "src/index.ts",
      "rawOutput": "out/ep10-great-stink.mp4",
      "deliveredFolder": "output/Got Everything Covered/Weird History/Season 1/Ep10 - The Great Stink",
      "deliveredFile": "Ep10 - The Great Stink.mp4",
      "timeline": "episodes/ep10-great-stink/timeline.json",
      "previewOutput": "out/ep10-preview-small.mp4",
      "ledger": "docs/superpowers/sdd-ep10/progress.md"
    },
    {
      "id": "weird-history/longform/01",
      "niche": "weird-history",
      "season": "longform",
      "number": 1,
      "title": "The Prince of a Country That Didn't Exist",
      "composition": "LF01",
      "entry": "src/longform/index.ts",
      "rawOutput": "out/lf01-poyais.mp4",
      "deliveredFolder": "output/Got Everything Covered/Weird History/Longform/01 - Poyais",
      "deliveredFile": "The Prince of a Country That Didn't Exist.mp4",
      "previewOutput": "out/lf01-preview-phone.mp4",
      "timeline": "episodes/lf01-poyais/timeline.json",
      "ledger": "docs/superpowers/sdd-lf01/progress.md",
      "mastering": {
        "mode": "linear",
        "targetI": -13,
        "tp": -2.3,
        "limiterStart": null,
        "accept": [
          -14.5,
          -13.5
        ],
        "preview": "phone480",
        "faststart": true
      },
      "renderOptions": {
        "concurrency": 4,
        "timeoutMs": 120000
      }
    },
    {
      "id": "weird-history/longform/02",
      "niche": "weird-history",
      "season": "longform",
      "number": 2,
      "title": "The Newspaper That Found Life on the Moon",
      "composition": "LF02",
      "entry": "src/longform/index.ts",
      "rawOutput": "out/lf02-moon-hoax.mp4",
      "deliveredFolder": "output/Got Everything Covered/Weird History/Longform/02 - Moon Hoax",
      "deliveredFile": "The Newspaper That Found Life on the Moon.mp4",
      "previewOutput": "out/lf02-preview-phone.mp4",
      "timeline": "episodes/lf02-moon-hoax/timeline.json",
      "ledger": "docs/superpowers/sdd-lf02/progress.md",
      "mastering": {
        "mode": "linear",
        "targetI": -13.5,
        "tp": -2,
        "limiterStart": null,
        "accept": [
          -14.5,
          -13.5
        ],
        "preview": "phone480",
        "faststart": true
      },
      "renderOptions": {
        "concurrency": 4,
        "timeoutMs": 120000
      }
    }
  ]
}
=== NEW got-everything-covered/fern/episodes.manifest.json
{
  "version": 1,
  "project": "got-everything-covered/fern",
  "episodes": [
    {
      "id": "fern/s1/01",
      "niche": "fern",
      "season": 1,
      "number": 1,
      "title": "Why Do Onions Make You Cry",
      "composition": "Ep01Onions",
      "entry": "src/index.ts",
      "rawOutput": "out/ep01-onions.mp4",
      "deliveredFolder": "output/Got Everything Covered/Fern/Season 1/Ep01 - Why Do Onions Make You Cry",
      "deliveredFile": "Ep01 - Why Do Onions Make You Cry.mp4",
      "timeline": "episodes/ep01-onions/timeline.json",
      "previewOutput": "out/ep01-preview-small.mp4"
    },
    {
      "id": "fern/s1/02",
      "niche": "fern",
      "season": 1,
      "number": 2,
      "title": "Why Does Your Voice Sound Weird on Recordings",
      "composition": "Ep02RecordedVoice",
      "entry": "src/index.ts",
      "rawOutput": "out/ep02-recorded-voice.mp4",
      "deliveredFolder": "output/Got Everything Covered/Fern/Season 1/Ep02 - Why Does Your Voice Sound Weird on Recordings",
      "deliveredFile": "Ep02 - Why Does Your Voice Sound Weird on Recordings.mp4",
      "timeline": "episodes/ep02-recorded-voice/timeline.json",
      "previewOutput": "out/ep02-preview-small.mp4"
    },
    {
      "id": "fern/s1/03",
      "niche": "fern",
      "season": 1,
      "number": 3,
      "title": "Why Does Ice Cream Give You Brain Freeze",
      "composition": "Ep03BrainFreeze",
      "entry": "src/index.ts",
      "rawOutput": "out/ep03-brain-freeze.mp4",
      "deliveredFolder": "output/Got Everything Covered/Fern/Season 1/Ep03 - Why Does Ice Cream Give You Brain Freeze",
      "deliveredFile": "Ep03 - Why Does Ice Cream Give You Brain Freeze.mp4",
      "timeline": "episodes/ep03-brain-freeze/timeline.json",
      "previewOutput": "out/ep03-preview-small.mp4"
    },
    {
      "id": "fern/s1/04",
      "niche": "fern",
      "season": 1,
      "number": 4,
      "title": "Why Do Your Fingers Wrinkle in Water",
      "composition": "Ep04WrinklyFingers",
      "entry": "src/index.ts",
      "rawOutput": "out/ep04-wrinkly-fingers.mp4",
      "deliveredFolder": "output/Got Everything Covered/Fern/Season 1/Ep04 - Why Do Your Fingers Wrinkle in Water",
      "deliveredFile": "Ep04 - Why Do Your Fingers Wrinkle in Water.mp4",
      "timeline": "episodes/ep04-wrinkly-fingers/timeline.json",
      "previewOutput": "out/ep04-preview-small.mp4"
    },
    {
      "id": "fern/s1/05",
      "niche": "fern",
      "season": 1,
      "number": 5,
      "title": "Why Do Cats Knock Things Off Tables",
      "composition": "Ep05Cats",
      "entry": "src/index.ts",
      "rawOutput": "out/ep05-cats.mp4",
      "deliveredFolder": "output/Got Everything Covered/Fern/Season 1/Ep05 - Why Do Cats Knock Things Off Tables",
      "deliveredFile": "Ep05 - Why Do Cats Knock Things Off Tables.mp4",
      "timeline": "episodes/ep05-cats/timeline.json",
      "previewOutput": "out/ep05-preview-small.mp4"
    }
  ]
}
