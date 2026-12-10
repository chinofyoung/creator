#!/usr/bin/env node
// Review stills for an episode: the 15 %, 50 % and 85 % frames of every timeline segment, to
// <repo>/docs/screenshots/<ep>-<id>-<pct>.png (e.g. ep01-2.3-50.png).
//
//   node scripts/render_beat_stills.mjs ep01            # every segment
//   node scripts/render_beat_stills.mjs ep01 2          # beat 2 only (segments 2.1, 2.2, ...)
//   node scripts/render_beat_stills.mjs ep01 0,T,1      # several beats / segment ids
//   node scripts/render_beat_stills.mjs ep01 4.3 --pct 5,25,45,65,85   # other percentages
//   node scripts/render_beat_stills.mjs ep01 1 --guides # draw the title-safe box
//   node scripts/render_beat_stills.mjs ep01 --out /some/scratch/dir   # write elsewhere (sanity runs)
//
// Needs Chrome (sandbox off). Uses the same browser as remotion.config.ts (scripts/browser.mjs).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { browserExecutable as localBrowser } from "./browser.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = path.resolve(root, "..", "..");
const args = process.argv.slice(2);
const ep = args[0];
if (!ep || !/^(ep|sp)\d+$/.test(ep)) {
  console.error("usage: node scripts/render_beat_stills.mjs epNN|spNN [beat|id[,..]] [--pct 15,50,85] [--guides]");
  process.exit(1);
}
let filter = null;
let pcts = [15, 50, 85];
let guides = false;
let outArg = null;
for (let i = 1; i < args.length; i++) {
  if (args[i] === "--pct") pcts = args[++i].split(",").map(Number);
  else if (args[i] === "--guides") guides = true;
  else if (args[i] === "--out") outArg = path.resolve(args[++i]);
  else filter = args[i].split(",");
}

const epDir = fs.readdirSync(path.join(root, "episodes")).find((d) => d.startsWith(`${ep}-`));
if (!epDir) throw new Error(`no episodes/${ep}-* folder`);
const segments = JSON.parse(fs.readFileSync(path.join(root, "episodes", epDir, "timeline.json"), "utf8"));
const compId = ep.charAt(0).toUpperCase() + ep.slice(1); // ep01 -> Ep01, sp01 -> Sp01
const outDir = outArg ?? path.join(repoRoot, "docs", "screenshots");
fs.mkdirSync(outDir, { recursive: true });

const keep = (s) => !filter || filter.some((p) => s.beat === p || s.id === p);
const jobs = [];
for (const s of segments.filter(keep)) {
  for (const p of pcts) {
    const frame = s.startFrame + Math.min(s.durationFrames - 1, Math.floor((s.durationFrames * p) / 100));
    jobs.push({ frame, out: `${ep}-${s.id}-${p}.png` });
  }
}
if (!jobs.length) throw new Error(`no segments match ${filter}`);

const browserExecutable = localBrowser();

const serveUrl = await bundle({ entryPoint: path.join(root, "src", "index.ts") });
const inputProps = { guides, muteVo: true };
const composition = await selectComposition({ serveUrl, id: compId, inputProps, browserExecutable });
for (const j of jobs) {
  const output = path.join(outDir, j.out);
  await renderStill({ serveUrl, composition, frame: j.frame, output, inputProps, browserExecutable, imageFormat: "png" });
  console.log(`frame ${j.frame} -> ${path.relative(repoRoot, output)}`);
}
console.log(`${jobs.length} stills`);
