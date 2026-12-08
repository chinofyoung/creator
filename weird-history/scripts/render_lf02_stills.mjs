#!/usr/bin/env node
// LF02 review stills: the 15%, 50% and 85% frames of every segment (beats, title, chapter cards, end card) to
// docs/screenshots/lf02-beats/<ID>-{a,b,c}.png. The 15%/85% frames catch labels typing on and pans clipping.
//
//   node scripts/render_lf02_stills.mjs                 # everything
//   node scripts/render_lf02_stills.mjs C 1             # chapter filter: C (cold open + T), 1..4 (incl. chN card), E
//   node scripts/render_lf02_stills.mjs --only C.1,1.7  # just these IDs
//   node scripts/render_lf02_stills.mjs --mid C         # only the 50% frame (<ID>-b.png)
//   node scripts/render_lf02_stills.mjs --at 1.7:300 --at C.1:20   # extra beat-local frames -> <ID>-f<N>.png
//
// Needs the sandbox off (Chrome). Entry: src/longform/index.ts, composition LF02.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const chapters = new Set();
const extra = [];
let only = null;
let midOnly = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--at") {
    const s = args[++i];
    const k = s.lastIndexOf(":");
    extra.push({ id: s.slice(0, k), local: Number(s.slice(k + 1)) });
  } else if (args[i] === "--only") only = new Set(args[++i].split(","));
  else if (args[i] === "--mid") midOnly = true;
  else chapters.add(args[i]);
}

const timeline = JSON.parse(fs.readFileSync(path.join(root, "episodes", "lf02-moon-hoax", "timeline.json"), "utf8"));
const chapterOf = (s) => (s.kind === "title" ? "C" : s.kind === "end" ? "E" : s.chapter);
const outDir = path.join(root, "docs", "screenshots", "lf02-beats");
fs.mkdirSync(outDir, { recursive: true });

const POINTS = midOnly ? [["b", 0.5]] : [["a", 0.15], ["b", 0.5], ["c", 0.85]];
const jobs = [];
if (!(extra.length && !only && chapters.size === 0)) {
  for (const s of timeline) {
    if (only && !only.has(s.id)) continue;
    if (chapters.size && !chapters.has(chapterOf(s))) continue;
    for (const [tag, p] of POINTS) jobs.push({ frame: s.startFrame + Math.floor(s.durationFrames * p), out: `${s.id}-${tag}.png` });
  }
}
for (const x of extra) {
  const s = timeline.find((t) => t.id === x.id);
  if (!s) throw new Error(`no segment ${x.id}`);
  jobs.push({ frame: s.startFrame + x.local, out: `${s.id}-f${x.local}.png` });
}

const localChrome = path.join(
  os.homedir(),
  ".cache/puppeteer/chrome-headless-shell/mac_arm-136.0.7103.92/chrome-headless-shell-mac-arm64/chrome-headless-shell",
);
const browserExecutable = fs.existsSync(localChrome) ? localChrome : null;

const serveUrl = await bundle({ entryPoint: path.join(root, "src", "longform", "index.ts") });
const composition = await selectComposition({ serveUrl, id: "LF02", inputProps: {}, browserExecutable });
for (const j of jobs) {
  const output = path.join(outDir, j.out);
  await renderStill({ serveUrl, composition, frame: j.frame, output, inputProps: {}, browserExecutable, imageFormat: "png" });
  console.log(`frame ${j.frame} -> docs/screenshots/lf02-beats/${j.out}`);
}
