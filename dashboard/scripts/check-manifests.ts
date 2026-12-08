import fs from 'node:fs';
import path from 'node:path';
import { loadConfig } from '../lib/config';
import { resolveRoot } from '../lib/root';
import { loadManifest, isRenderable } from '../lib/manifest';
import { episodeId } from '../lib/parse/names';
import { toAbs } from '../lib/paths';
import type { Ctx } from '../lib/types';

// Read-only: validates the real per-project manifests and prints a table.
function exists(p: string, dir = false): boolean {
  try {
    const s = fs.statSync(p);
    return dir ? s.isDirectory() : s.isFile();
  } catch {
    return false;
  }
}

function renderScriptOutput(projAbs: string, n: number): string | null {
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(projAbs, 'package.json'), 'utf8'));
    const s = pkg.scripts?.[`render:ep${String(n).padStart(2, '0')}`];
    return typeof s === 'string' ? (/(out\/\S+\.mp4)/.exec(s)?.[1] ?? null) : null;
  } catch {
    return null;
  }
}

async function main() {
  const ctx: Ctx = { root: resolveRoot(), config: loadConfig() };
  let problems = 0;
  const rows: string[][] = [['id', 'composition', 'renderable', 'deliveredFolder exists', 'rawOutput']];
  for (const niche of ctx.config.niches) {
    if (!niche.project) continue;
    const { entries, warnings } = await loadManifest(ctx, niche);
    for (const w of warnings) {
      console.error(`WARN ${w}`);
      problems++;
    }
    if (entries.length === 0 && warnings.length === 0) {
      console.error(`WARN ${niche.slug}: no manifest entries`);
      problems++;
    }
    const proj = toAbs(ctx, niche.project);
    for (const e of entries) {
      const notes: string[] = [];
      if (e.id !== episodeId(niche.slug, e.season, e.number)) notes.push('id mismatch');
      const renderable = await isRenderable(ctx, niche, e);
      if (!renderable) notes.push('not renderable');
      const folderAbs = toAbs(ctx, e.deliveredFolder);
      const folderOk = exists(folderAbs, true);
      const folderCol = folderOk ? 'yes' : 'NO';
      if (!folderOk) {
        notes.push('delivered folder missing');
      } else if (e.deliveredFile && !exists(path.join(folderAbs, e.deliveredFile))) {
        notes.push(`deliveredFile missing: ${e.deliveredFile}`);
      }
      if (e.ledger && !exists(path.resolve(proj, e.ledger))) notes.push(`ledger missing: ${e.ledger}`);
      if (typeof e.season === 'number') {
        const expected = renderScriptOutput(proj, e.number);
        if (expected && expected !== e.rawOutput) notes.push(`rawOutput differs from package.json (${expected})`);
      }
      rows.push([e.id, e.composition, renderable ? 'yes' : 'NO', folderCol, e.rawOutput]);
      for (const n of notes) {
        console.error(`PROBLEM ${e.id}: ${n}`);
        problems++;
      }
    }
  }
  const widths = rows[0].map((_, c) => Math.max(...rows.map((r) => r[c].length)));
  for (const r of rows) console.log(r.map((v, c) => v.padEnd(widths[c])).join(' | '));
  console.log(`\n${rows.length - 1} entries, ${problems} problem(s)`);
  if (problems > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
