#!/usr/bin/env node
// Render chosen frames of any composition to PNG (one bundle for all frames).
//
//   node scripts/render_frames.mjs Ep01Short 0,195,795,1500 --out <dir> [--prefix ep01-short1] [--pct 15,50,85]
//
// Frames are absolute composition frames; --pct adds percentages of the composition's length.
// Writes <dir>/<prefix>-<frame>.png (or -<pct>pct.png). Uses the same browser as remotion.config.ts (scripts/browser.mjs).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { browserExecutable as localBrowser } from "./browser.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const compId = args[0];
let frames = [];
let pcts = [];
let outDir = null;
let prefix = null;
let props = {};
for (let i = 1; i < args.length; i++) {
  if (args[i] === "--out") outDir = path.resolve(args[++i]);
  else if (args[i] === "--prefix") prefix = args[++i];
  else if (args[i] === "--pct") pcts = args[++i].split(",").map(Number);
  else if (args[i] === "--props") props = JSON.parse(args[++i]);
  else frames = args[i].split(",").filter(Boolean).map(Number);
}
if (!compId || !outDir || (!frames.length && !pcts.length)) {
  console.error("usage: node scripts/render_frames.mjs <Comp> <f1,f2,..> --out DIR [--pct 15,50] [--prefix p] [--props json]");
  process.exit(1);
}
prefix = prefix ?? compId.toLowerCase();
fs.mkdirSync(outDir, { recursive: true });

const browserExecutable = localBrowser();

const serveUrl = await bundle({ entryPoint: path.join(root, "src", "index.ts") });
const composition = await selectComposition({ serveUrl, id: compId, inputProps: props, browserExecutable });
const jobs = [
  ...frames.map((f) => ({ frame: f, name: `${prefix}-${f}.png` })),
  ...pcts.map((p) => ({
    frame: Math.min(composition.durationInFrames - 1, Math.floor((composition.durationInFrames * p) / 100)),
    name: `${prefix}-${p}pct.png`,
  })),
];
for (const j of jobs) {
  const output = path.join(outDir, j.name);
  await renderStill({ serveUrl, composition, frame: j.frame, output, inputProps: props, browserExecutable, imageFormat: "png" });
  console.log(`frame ${j.frame} -> ${output}`);
}
