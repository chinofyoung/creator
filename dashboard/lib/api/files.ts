import fs from 'node:fs/promises';
import path from 'node:path';
import { loadManifest } from '../manifest';
import { episodeId, jobId, parseEpisodeId } from '../parse/names';
import { isShortKind, nicheSlotKinds } from '../schedule';
import { isInside, toAbs } from '../paths';
import { scanNiche, isJunk } from '../scan';
import type { Ctx, ManifestEntry, NicheConfig } from '../types';
import { BadRequest } from './guard';

/** Parses an id and requires it to round-trip, because parseEpisodeId accepts forms like `a/s01/01`. */
export function validateId(id: unknown): { niche: string; season: number | 'longform'; number: number } {
  if (typeof id !== 'string') throw new BadRequest('Invalid episode id');
  const p = parseEpisodeId(id);
  if (!p || episodeId(p.niche, p.season, p.number) !== id) throw new BadRequest('Invalid episode id');
  return p;
}

/**
 * The render job a request targets: `{ id }` is the episode, `{ id, short: 'short1' }` one of its Shorts.
 * The kind must be a Short slot of the episode's niche. Returns the job id.
 */
export function validateRenderTarget(ctx: Ctx, b: Record<string, unknown>): string {
  const p = validateId(b.id);
  if (b.short === undefined || b.short === null) return b.id as string;
  if (!isShortKind(b.short)) throw new BadRequest('Unknown Short kind');
  const niche = ctx.config.niches.find((n) => n.slug === p.niche);
  if (!niche || !nicheSlotKinds(niche).includes(b.short)) throw new BadRequest(`"${b.short}" is not a Short slot of this channel`);
  return jobId(b.id as string, b.short);
}

export interface Located {
  niche: NicheConfig;
  entry: ManifestEntry | null;
  /** Absolute folder found by scanning, or the manifest's deliveredFolder; never client-supplied. */
  folderAbs: string | null;
}

/** Looks the id up in the library scan and the manifest. Throws BadRequest for unknown niches only. */
export async function locateEpisode(ctx: Ctx, id: string): Promise<Located> {
  const p = validateId(id);
  const niche = ctx.config.niches.find((n) => n.slug === p.niche);
  if (!niche) throw new BadRequest('Unknown episode');
  const scan = await scanNiche(ctx, niche);
  const hit = scan.episodes.find((e) => e.season === p.season && e.number === p.number);
  let entry: ManifestEntry | null = null;
  try {
    entry = (await loadManifest(ctx, niche)).entries.find((e) => e.id === id) ?? null;
  } catch {
    entry = null;
  }
  const folderAbs = hit ? hit.folderAbs : entry ? toAbs(ctx, entry.deliveredFolder) : null;
  return { niche, entry, folderAbs };
}

export async function resolveEpisode(ctx: Ctx, id: string): Promise<{ folderAbs: string; nicheRootAbs: string }> {
  const { niche, folderAbs } = await locateEpisode(ctx, id);
  if (!folderAbs) throw new BadRequest('Episode folder not found');
  const nicheRootAbs = toAbs(ctx, niche.contentFolder);
  let st;
  try {
    st = await fs.stat(folderAbs);
  } catch {
    throw new BadRequest('Episode folder not found');
  }
  if (!st.isDirectory()) throw new BadRequest('Episode folder not found');
  if (!isInside(nicheRootAbs, folderAbs)) throw new BadRequest('Episode folder is outside the content folder');
  return { folderAbs, nicheRootAbs };
}

/**
 * A plain file name inside the episode folder. Rejects separators, leading dots, wrong extensions, and any
 * entry whose realpath leaves the folder (symlink escape). An empty allowExt accepts any extension.
 */
export async function resolveEpisodeFile(ctx: Ctx, id: string, name: string, allowExt: string[]): Promise<string> {
  const { folderAbs } = await resolveEpisode(ctx, id);
  if (
    typeof name !== 'string' || name === '' || name !== path.basename(name) || name.includes('\\') || name.includes('\0') ||
    name.startsWith('.') || isJunk(name)
  ) throw new BadRequest('Invalid file name');
  if (allowExt.length && !allowExt.some((e) => name.toLowerCase().endsWith(e.toLowerCase()))) throw new BadRequest('File type not allowed');
  const abs = path.join(folderAbs, name);
  let real: string;
  try {
    real = await fs.realpath(abs);
  } catch {
    throw new BadRequest('File not found');
  }
  const folderReal = await fs.realpath(folderAbs);
  if (!isInside(folderReal, real)) throw new BadRequest('File is outside the episode folder');
  if (!(await fs.stat(real)).isFile()) throw new BadRequest('Not a file');
  return abs;
}

/**
 * The cover image of a configured playlist. Looked up by niche slug and playlist id, never by a client path;
 * the configured file must be an image whose realpath stays inside the repo root (no symlink escape).
 */
export async function resolvePlaylistCover(ctx: Ctx, nicheSlug: unknown, playlistId: unknown): Promise<string> {
  const niche = ctx.config.niches.find((n) => n.slug === nicheSlug);
  const playlist = niche?.playlists?.find((p) => p.id === playlistId);
  if (!playlist?.cover) throw new BadRequest('Unknown playlist cover');
  if (!/\.(png|jpe?g|webp)$/i.test(playlist.cover)) throw new BadRequest('File type not allowed');
  const abs = toAbs(ctx, playlist.cover);
  let real: string;
  try {
    real = await fs.realpath(abs);
  } catch {
    throw new BadRequest('File not found');
  }
  if (!isInside(await fs.realpath(ctx.root), real)) throw new BadRequest('File is outside the repo');
  if (!(await fs.stat(real)).isFile()) throw new BadRequest('Not a file');
  return abs;
}
