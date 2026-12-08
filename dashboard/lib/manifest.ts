import fs from 'node:fs/promises';
import path from 'node:path';
import { toAbs } from './paths';
import { episodeId } from './parse/names';
import type { Ctx, ManifestEntry, NicheConfig } from './types';

export type { ManifestEntry, ManifestFile, MasteringOverrides } from './types';

const REQUIRED = ['id', 'niche', 'title', 'composition', 'entry', 'rawOutput', 'deliveredFolder'] as const;
const OPTIONAL = ['deliveredFile', 'previewOutput', 'timeline', 'ledger'] as const;

function validateEntry(raw: unknown, niche: NicheConfig): ManifestEntry | string {
  if (!raw || typeof raw !== 'object') return 'entry is not an object';
  const e = raw as Record<string, unknown>;
  for (const k of REQUIRED) {
    if (typeof e[k] !== 'string' || (e[k] as string).trim() === '') return `missing or invalid "${k}"`;
  }
  for (const k of OPTIONAL) {
    if (e[k] !== undefined && typeof e[k] !== 'string') return `invalid "${k}"`;
  }
  if (e.season !== 'longform' && !(typeof e.season === 'number' && Number.isInteger(e.season) && e.season >= 0)) {
    return 'invalid "season"';
  }
  if (!(typeof e.number === 'number' && Number.isInteger(e.number) && e.number >= 0)) return 'invalid "number"';
  if (e.niche !== niche.slug) return `niche "${String(e.niche)}" does not match "${niche.slug}"`;
  const expected = episodeId(niche.slug, e.season as number | 'longform', e.number as number);
  if (e.id !== expected) return `id "${String(e.id)}" does not match season/number (expected "${expected}")`;
  return e as unknown as ManifestEntry;
}

export async function loadManifest(
  ctx: Ctx,
  niche: NicheConfig,
): Promise<{ entries: ManifestEntry[]; warnings: string[] }> {
  if (!niche.project) return { entries: [], warnings: [] };
  const file = path.join(toAbs(ctx, niche.project), 'episodes.manifest.json');
  let text: string;
  try {
    text = await fs.readFile(file, 'utf8');
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return { entries: [], warnings: [] };
    return { entries: [], warnings: [`${niche.slug}: cannot read manifest (${(err as Error).message})`] };
  }
  let json: unknown;
  try {
    json = JSON.parse(text.replace(/^﻿/, ''));
  } catch {
    return { entries: [], warnings: [`${niche.slug}: episodes.manifest.json is not valid JSON`] };
  }
  const list = (json as { episodes?: unknown } | null)?.episodes;
  if (!Array.isArray(list)) return { entries: [], warnings: [`${niche.slug}: manifest has no "episodes" array`] };
  const entries: ManifestEntry[] = [];
  const warnings: string[] = [];
  const seen = new Set<string>();
  list.forEach((raw, i) => {
    const r = validateEntry(raw, niche);
    if (typeof r === 'string') {
      warnings.push(`${niche.slug}: manifest entry #${i + 1} skipped (${r})`);
    } else if (seen.has(r.id)) {
      warnings.push(`${niche.slug}: manifest entry #${i + 1} skipped (duplicate id ${r.id})`);
    } else {
      seen.add(r.id);
      entries.push(r);
    }
  });
  return { entries, warnings };
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function compositionExists(projectAbs: string, entry: string, composition: string): Promise<boolean> {
  const dir = path.dirname(path.resolve(projectAbs, entry));
  let names: string[];
  try {
    names = await fs.readdir(dir);
  } catch {
    return false;
  }
  const re = new RegExp('\\bid=\\{?\\s*["\'`]' + escapeRegExp(composition) + '["\'`]');
  for (const n of names) {
    if (!/\.tsx?$/.test(n)) continue;
    try {
      if (re.test(await fs.readFile(path.join(dir, n), 'utf8'))) return true;
    } catch {
      /* unreadable or a directory: skip */
    }
  }
  return false;
}

async function isFile(p: string): Promise<boolean> {
  try {
    return (await fs.stat(p)).isFile();
  } catch {
    return false;
  }
}

export async function isRenderable(ctx: Ctx, niche: NicheConfig, e: ManifestEntry): Promise<boolean> {
  if (!niche.project) return false;
  const proj = toAbs(ctx, niche.project);
  if (!(await isFile(path.resolve(proj, e.entry)))) return false;
  if (!(await compositionExists(proj, e.entry, e.composition))) return false;
  if (e.timeline && !(await isFile(path.resolve(proj, e.timeline)))) return false;
  return true;
}
