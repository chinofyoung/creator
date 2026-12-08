#!/usr/bin/env node
// LF01 review stills: the 15%, 50% and 85% frames of every segment (beats, title, chapter cards, end card) to
// docs/screenshots/lf01-beats/<ID>-{a,b,c}.png, then contact sheets (rows = segments in timeline order,
// columns = 15/50/85%) via an ffmpeg tile to docs/screenshots/lf01-sheet-<chapter>[a|b|...].png, 6 rows each.
//
//   node scripts/render_lf01_stills.mjs                    # everything
//   node scripts/render_lf01_stills.mjs C 1                # chapter filter: C (cold open + T), 1..5 (incl. chN card), E
//   node scripts/render_lf01_stills.mjs --only C.1,1.7     # just these IDs (no sheets)
//   node scripts/render_lf01_stills.mjs --mid C            # only the 50% frame (<ID>-b.png, no sheets)
//   node scripts/render_lf01_stills.mjs --at 1.7:236 --at C.1:20   # extra beat-local frames -> <ID>-f<N>.png
//   node scripts/render_lf01_stills.mjs --bundle <dir> C   # reuse a bundle from `npx remotion bundle src/longform/index.ts --out-dir <dir>`
//   node scripts/render_lf01_stills.mjs --sheets-only C 1  # rebuild the contact sheets from existing stills
//
// Needs the sandbox off (Chrome). Entry: src/longform/index.ts, composition DBC. Node 22.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const chapters = new Set();
const extra = [];
let only = null;
let midOnly = false;
let bundleDir = null;
let sheetsOnly = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--at") {
    const s = args[++i];
    const k = s.lastIndexOf(":");
    extra.push({ id: s.slice(0, k), local: Number(s.slice(k + 1)) });
  } else if (args[i] === "--only") only = new Set(args[++i].split(","));
  else if (args[i] === "--mid") midOnly = true;
  else if (args[i] === "--bundle") bundleDir = path.resolve(args[++i]);
  else if (args[i] === "--sheets-only") sheetsOnly = true;
  else chapters.add(args[i]);
}

const timeline = JSON.parse(fs.readFileSync(path.join(root, "episodes", "lf01-db-cooper", "timeline.json"), "utf8"));
const chapterOf = (s) => (s.kind === "title" ? "C" : s.kind === "end" ? "E" : s.chapter);
const shotsDir = path.join(root, "docs", "screenshots");
const outDir = path.join(shotsDir, "lf01-beats");
fs.mkdirSync(outDir, { recursive: true });

const POINTS = midOnly ? [["b", 0.5]] : [["a", 0.15], ["b", 0.5], ["c", 0.85]];
const segs = timeline.filter((s) => (!only || only.has(s.id)) && (chapters.size === 0 || chapters.has(chapterOf(s))));
const jobs = [];
if (!sheetsOnly && !(extra.length && !only && chapters.size === 0)) {
  for (const s of segs) for (const [tag, p] of POINTS) jobs.push({ frame: s.startFrame + Math.floor(s.durationFrames * p), out: `${s.id}-${tag}.png` });
}
for (const x of extra) {
  const s = timeline.find((t) => t.id === x.id);
  if (!s) throw new Error(`no segment ${x.id}`);
  jobs.push({ frame: s.startFrame + x.local, out: `${s.id}-f${x.local}.png` });
}

if (jobs.length) {
  const { bundle } = await import("@remotion/bundler");
  const { renderStill, selectComposition } = await import("@remotion/renderer");
  const localChrome = path.join(
    os.homedir(),
    ".cache/puppeteer/chrome-headless-shell/mac_arm-136.0.7103.92/chrome-headless-shell-mac-arm64/chrome-headless-shell",
  );
  const browserExecutable = fs.existsSync(localChrome) ? localChrome : null;
  const serveUrl = bundleDir ?? (await bundle({ entryPoint: path.join(root, "src", "longform", "index.ts") }));
  const composition = await selectComposition({ serveUrl, id: "DBC", inputProps: {}, browserExecutable });
  for (const j of jobs) {
    const output = path.join(outDir, j.out);
    await renderStill({ serveUrl, composition, frame: j.frame, output, inputProps: {}, browserExecutable, imageFormat: "png" });
    console.log(`frame ${j.frame} -> docs/screenshots/lf01-beats/${j.out}`);
  }
}

// ---- contact sheets: one per chapter (split every 6 rows), 3 columns (15/50/85%), each cell 640x360 + ID strip
if (!only && !midOnly && !(extra.length && chapters.size === 0 && !sheetsOnly)) {
  const fontCandidates = ["/System/Library/Fonts/Supplemental/Courier New Bold.ttf", "/System/Library/Fonts/Supplemental/Courier New.ttf", "/System/Library/Fonts/Menlo.ttc"];
  // ID labels need ffmpeg's drawtext (libfreetype); without it the sheets are unlabelled (rows = timeline order).
  const hasDrawtext = execFileSync("ffmpeg", ["-hide_banner", "-filters"]).toString().includes(" drawtext ");
  const font = hasDrawtext ? fontCandidates.find((p) => fs.existsSync(p)) : undefined;
  const byChapter = new Map();
  for (const s of segs) {
    const c = chapterOf(s);
    if (!byChapter.has(c)) byChapter.set(c, []);
    byChapter.get(c).push(s);
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "lf01sheet-"));
  for (const [c, list] of byChapter) {
    const groups = [];
    for (let i = 0; i < list.length; i += 6) groups.push(list.slice(i, i + 6));
    groups.forEach((g, gi) => {
      const dir = fs.mkdtempSync(path.join(tmp, `${c}-`));
      let n = 0;
      for (const s of g)
        for (const tag of ["a", "b", "c"]) {
          const src = path.join(outDir, `${s.id}-${tag}.png`);
          const dst = path.join(dir, `${String(n++).padStart(3, "0")}.png`);
          if (fs.existsSync(src)) fs.copyFileSync(src, dst);
          else execFileSync("ffmpeg", ["-v", "error", "-f", "lavfi", "-i", "color=c=black:s=1920x1080", "-frames:v", "1", dst]);
          if (font) {
            const lab = path.join(dir, "lab.png");
            const text = `${s.id} ${tag === "a" ? "15%" : tag === "b" ? "50%" : "85%"}`.replace(/:/g, "\\:");
            execFileSync("ffmpeg", ["-v", "error", "-y", "-i", dst, "-vf", `drawtext=fontfile='${font}':text='${text}':x=24:y=24:fontsize=64:fontcolor=white:box=1:boxcolor=black@0.7:boxborderw=12`, lab]);
            fs.renameSync(lab, dst);
          }
        }
      const suffix = groups.length > 1 ? String.fromCharCode(97 + gi) : "";
      const out = path.join(shotsDir, `lf01-sheet-${c === "C" ? "cold" : c === "E" ? "end" : `ch${c}`}${suffix}.png`);
      execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", "1", "-i", path.join(dir, "%03d.png"), "-vf", `scale=640:360,tile=3x${g.length}:padding=6:color=0x222222`, "-frames:v", "1", out]);
      console.log(`sheet -> ${path.relative(root, out)}`);
    });
  }
  fs.rmSync(tmp, { recursive: true, force: true });
}
