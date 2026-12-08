#!/usr/bin/env node
// Builds src/longform/lf01/words.json from episodes/lf01-poyais/alignment/<ID>.json:
// { "<beat ID>": [[word, startSec], ...] } (word starts only; times relative to the trimmed VO wav).
// Re-run after any VO regeneration:  node scripts/build_lf01_words.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "episodes", "lf01-poyais", "alignment");
const out = {};
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json")).sort()) {
  const a = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  out[a.id ?? f.replace(/\.json$/, "")] = a.words.map((w) => [w.word, Math.max(0, Math.round(w.start * 1000) / 1000)]);
}
fs.writeFileSync(path.join(root, "src", "longform", "lf01", "words.json"), JSON.stringify(out));
console.log(`words.json: ${Object.keys(out).length} beats`);
