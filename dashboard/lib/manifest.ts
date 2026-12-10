import fs from 'node:fs/promises';
import path from 'node:path';
import { toAbs } from './paths';
import { episodeId } from './parse/names';
import { isShortKind, nicheSlotKinds } from './schedule';
import type { Ctx, ManifestEntry, NicheConfig, ShortManifestEntry } from './types';

export type { ManifestEntry, ManifestFile, MasteringOverrides, ShortManifestEntry } from './types';

const REQUIRED = ['id', 'niche', 'title', 'composition', 'entry', 'rawOutput', 'deliveredFolder'] as const;
const OPTIONAL = ['deliveredFile', 'previewOutput', 'timeline', 'ledger', 'playlist'] as const;

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const nonEmpty = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/** One Short of an entry: a string is the reason it is dropped. */
function validateShort(raw: unknown, ep: Record<string, unknown>, allowed: Set<string>, seen: Set<string>, used: { raw: Set<string>; file: Set<string> }): ShortManifestEntry | string {
  if (!isObj(raw)) return 'not an object';
  const kind = raw.kind;
  if (!isShortKind(kind)) return `unknown kind ${JSON.stringify(kind)}`;
  if (!allowed.has(kind)) return `"${kind}" is not a Short slot of ${String(ep.niche)}`;
  if (seen.has(kind)) return `duplicate kind "${kind}"`;
  for (const k of ['composition', 'rawOutput', 'deliveredFile'] as const) {
    if (!nonEmpty(raw[k])) return `${kind}: missing or invalid "${k}"`;
  }
  if (raw.previewOutput !== undefined && !nonEmpty(raw.previewOutput)) return `${kind}: invalid "previewOutput"`;
  if (raw.mastering !== undefined && !isObj(raw.mastering)) return `${kind}: invalid "mastering"`;
  if (raw.renderOptions !== undefined && !isObj(raw.renderOptions)) return `${kind}: invalid "renderOptions"`;
  const rawOut = raw.rawOutput as string;
  const file = raw.deliveredFile as string;
  if (used.raw.has(rawOut)) return `${kind}: rawOutput "${rawOut}" is already used by this episode`;
  if (used.file.has(file)) return `${kind}: deliveredFile "${file}" is already used by this episode`;
  seen.add(kind);
  used.raw.add(rawOut);
  used.file.add(file);
  const out: ShortManifestEntry = { kind, composition: raw.composition as string, rawOutput: rawOut, deliveredFile: file };
  if (raw.previewOutput !== undefined) out.previewOutput = raw.previewOutput as string;
  if (raw.mastering !== undefined) out.mastering = raw.mastering as ShortManifestEntry['mastering'];
  if (raw.renderOptions !== undefined) out.renderOptions = raw.renderOptions as ShortManifestEntry['renderOptions'];
  return out;
}

function validateEntry(raw: unknown, niche: NicheConfig, warnings: string[] = []): ManifestEntry | string {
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
  if (typeof e.playlist === 'string' && !(niche.playlists ?? []).some((p) => p.id === e.playlist)) {
    warnings.push(`${niche.slug}: manifest entry ${String(e.id)} has unknown playlist "${e.playlist}"`);
  }
  if (e.shorts !== undefined) {
    if (!Array.isArray(e.shorts)) return 'invalid "shorts" (must be an array)';
    // A bad Short is dropped on its own, so the episode itself stays renderable.
    const allowed = new Set<string>(nicheSlotKinds(niche).filter(isShortKind));
    const seen = new Set<string>();
    const used = { raw: new Set([e.rawOutput as string]), file: new Set(typeof e.deliveredFile === 'string' ? [e.deliveredFile] : []) };
    const shorts: ShortManifestEntry[] = [];
    e.shorts.forEach((s, i) => {
      const r = validateShort(s, e, allowed, seen, used);
      if (typeof r === 'string') warnings.push(`${niche.slug}: manifest entry ${String(e.id)} Short #${i + 1} skipped (${r})`);
      else shorts.push(r);
    });
    return { ...(e as unknown as ManifestEntry), shorts };
  }
  return e as unknown as ManifestEntry;
}

/** The episode entry as it renders one of its Shorts: the Short's composition and outputs, no ledger. */
export function shortManifestEntry(ep: ManifestEntry, s: ShortManifestEntry): ManifestEntry {
  const out: ManifestEntry = { ...ep, composition: s.composition, rawOutput: s.rawOutput, deliveredFile: s.deliveredFile };
  delete out.shorts;
  delete out.ledger;
  delete out.previewOutput;
  if (s.previewOutput !== undefined) out.previewOutput = s.previewOutput;
  const mastering = s.mastering ?? ep.mastering;
  const renderOptions = s.renderOptions ?? ep.renderOptions;
  if (mastering !== undefined) out.mastering = mastering;
  else delete out.mastering;
  if (renderOptions !== undefined) out.renderOptions = renderOptions;
  else delete out.renderOptions;
  return out;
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
    const shortWarnings: string[] = [];
    const r = validateEntry(raw, niche, shortWarnings);
    if (typeof r !== 'string') warnings.push(...shortWarnings);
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
