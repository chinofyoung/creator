#!/usr/bin/env node
// Builds src/longform/dbc/words.json from episodes/lf01-db-cooper/alignment/<ID>.json:
// { "<beat ID>": [[word, startSec, endSec], ...] } (times relative to the trimmed VO wav).
// Words are the TTS words (numbers spelled out: "nineteen", "seventy-one", "eighteen").
// Re-run after any VO regeneration:  node scripts/build_lf01_words.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "episodes", "lf01-db-cooper", "alignment");
const r3 = (v) => Math.max(0, Math.round(v * 1000) / 1000);
const out = {};
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json")).sort()) {
  const a = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  out[a.id ?? f.replace(/\.json$/, "")] = a.words.map((w) => [w.word, r3(w.start), r3(w.end)]);
}
fs.writeFileSync(path.join(root, "src", "longform", "dbc", "words.json"), JSON.stringify(out));
console.log(`words.json: ${Object.keys(out).length} beats`);
