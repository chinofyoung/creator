#!/usr/bin/env node
// Renders review stills for an episode: the middle frame of every beat and of the end card,
// with the safe-area guides on, to docs/screenshots/<ep>-beatNN.png (end card: <ep>-endcard.png).
//
//   node scripts/render_beat_stills.mjs ep01
//   node scripts/render_beat_stills.mjs ep01 --at 4:200 --at 3:110   # extra beat-local frames
//   node scripts/render_beat_stills.mjs ep01 --only 2,5              # just these beats
//
// Needs the sandbox off (Chrome). Uses the same headless-shell fallback as remotion.config.ts.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const ep = args[0];
if (!ep || !/^ep\d+$/.test(ep)) {
  console.error("usage: node scripts/render_beat_stills.mjs epNN [--at beat:frame]... [--only 1,2]");
  process.exit(1);
}
const extra = [];
let only = null;
for (let i = 1; i < args.length; i++) {
  if (args[i] === "--at") {
    const [b, f] = args[++i].split(":").map(Number);
    extra.push({ beat: b, local: f });
  } else if (args[i] === "--only") {
    only = new Set(args[++i].split(",").map(Number));
  }
}

const epDir = fs.readdirSync(path.join(root, "episodes")).find((d) => d.startsWith(`${ep}-`));
if (!epDir) throw new Error(`no episodes/${ep}-* folder`);
const timeline = JSON.parse(fs.readFileSync(path.join(root, "episodes", epDir, "timeline.json"), "utf8"));
const compId = ep.charAt(0).toUpperCase() + ep.slice(1); // ep01 -> Ep01
const outDir = path.join(root, "docs", "screenshots");
fs.mkdirSync(outDir, { recursive: true });

const pad = (n) => String(n).padStart(2, "0");
const jobs = [];
for (const b of timeline.beats) {
  if (only && !only.has(b.n)) continue;
  jobs.push({ frame: b.startFrame + Math.floor(b.durationInFrames / 2), out: `${ep}-beat${pad(b.n)}.png` });
}
if (!only && timeline.endCard) {
  const e = timeline.endCard;
  jobs.push({ frame: e.startFrame + Math.floor(e.durationInFrames / 2), out: `${ep}-endcard.png` });
}
for (const x of extra) {
  const b = timeline.beats.find((bb) => bb.n === x.beat);
  if (!b) throw new Error(`no beat ${x.beat}`);
  jobs.push({ frame: b.startFrame + x.local, out: `${ep}-beat${pad(b.n)}-f${x.local}.png` });
}

const localChrome = path.join(
  os.homedir(),
  ".cache/puppeteer/chrome-headless-shell/mac_arm-136.0.7103.92/chrome-headless-shell-mac-arm64/chrome-headless-shell",
);
const browserExecutable = fs.existsSync(localChrome) ? localChrome : null;

const serveUrl = await bundle({ entryPoint: path.join(root, "src", "index.ts") });
const inputProps = { guides: true };
const composition = await selectComposition({ serveUrl, id: compId, inputProps, browserExecutable });
for (const j of jobs) {
  const output = path.join(outDir, j.out);
  await renderStill({ serveUrl, composition, frame: j.frame, output, inputProps, browserExecutable, imageFormat: "png" });
  console.log(`frame ${j.frame} -> docs/screenshots/${j.out}`);
}
