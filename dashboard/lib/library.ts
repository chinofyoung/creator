import fs from 'node:fs/promises';
import path from 'node:path';
import { isRenderable, loadManifest } from './manifest';
import { latestLedgerNote } from './parse/ledger';
import { episodeId, seasonKey } from './parse/names';
import { parsePostCopy } from './parse/postCopy';
import { toAbs } from './paths';
import { probeDuration } from './probe';
import { renderOverlay } from './render/queue';
import { scanNiche, type ScannedEpisode } from './scan';
import { readStatus } from './statusStore';
import type {
  Ctx,
  Episode,
  EpisodeStatus,
  Library,
  ManifestEntry,
  NicheConfig,
  NicheView,
  RenderOverlay,
  SeasonView,
  StatusFile,
} from './types';

export type { Episode, EpisodeStatus, Library, NicheView, RenderOverlay, SeasonView, VideoInfo } from './types';

export function deriveStatus(i: {
  hasVideo: boolean;
  manifest: boolean;
  renderable: boolean;
  overlay?: 'queued' | 'running';
}): EpisodeStatus {
  if (i.overlay === 'queued') return 'queued';
  if (i.overlay === 'running') return 'rendering';
  if (i.hasVideo) return 'delivered';
  if (i.manifest && i.renderable) return 'ready';
  return 'in-production';
}

async function readText(abs: string): Promise<string | null> {
  try {
    return await fs.readFile(abs, 'utf8');
  } catch {
    return null;
  }
}

async function buildEpisode(
  ctx: Ctx,
  niche: NicheConfig,
  season: number | 'longform',
  number: number,
  scanned: ScannedEpisode | undefined,
  entry: ManifestEntry | undefined,
  status: StatusFile,
  overlay: RenderOverlay,
  probe: (abs: string) => Promise<number | null>,
  warnings: string[],
): Promise<Episode> {
  const id = episodeId(niche.slug, season, number);
  let renderable = false;
  if (entry) {
    try {
      renderable = await isRenderable(ctx, niche, entry);
    } catch (err) {
      warnings.push(`${id}: could not check renderability (${(err as Error).message})`);
    }
  }
  let video: Episode['video'] = null;
  if (scanned?.video) {
    let durationSec: number | null = null;
    try {
      durationSec = await probe(path.join(scanned.folderAbs, scanned.video.name));
    } catch (err) {
      warnings.push(`${id}: could not read video duration (${(err as Error).message})`);
    }
    video = { ...scanned.video, durationSec };
  }
  let copy: Episode['copy'] = null;
  if (scanned?.copyFile) {
    try {
      const t = await readText(path.join(scanned.folderAbs, scanned.copyFile));
      if (t !== null) copy = parsePostCopy(t);
    } catch (err) {
      warnings.push(`${id}: could not parse copy (${(err as Error).message})`);
    }
  }
  let ledgerNote: string | null = null;
  if (entry?.ledger && niche.project) {
    const t = await readText(path.resolve(toAbs(ctx, niche.project), entry.ledger));
    if (t !== null) ledgerNote = latestLedgerNote(t);
  }
  const ov = overlay[id];
  const st = status[id];
  return {
    id,
    niche: niche.slug,
    season: seasonKey(season),
    number,
    title: entry?.title ?? scanned?.title ?? '',
    folder: scanned?.folder ?? null,
    files: scanned?.files ?? [],
    video,
    otherVideos: scanned?.otherVideos ?? [],
    copy,
    copyFile: scanned?.copyFile ?? null,
    scriptFile: scanned?.scriptFile ?? null,
    thumbnail: scanned?.thumbnail ?? null,
    // Delivered comes only from a playable MP4 in the delivered folder, never from a ledger flag.
    status: deriveStatus({ hasVideo: video !== null, manifest: !!entry, renderable, overlay: ov?.state }),
    uploaded: { youtube: st?.youtube === true, facebook: st?.facebook === true },
    manifest: entry ?? null,
    renderable,
    ledgerNote,
    loudness: ov?.done ?? null,
  };
}

function fallbackEpisode(
  niche: NicheConfig,
  season: number | 'longform',
  number: number,
  scanned: ScannedEpisode | undefined,
  entry: ManifestEntry | undefined,
): Episode {
  return {
    id: episodeId(niche.slug, season, number),
    niche: niche.slug,
    season: seasonKey(season),
    number,
    title: entry?.title ?? scanned?.title ?? '',
    folder: scanned?.folder ?? null,
    files: scanned?.files ?? [],
    video: null,
    otherVideos: [],
    copy: null,
    copyFile: null,
    scriptFile: null,
    thumbnail: null,
    status: 'in-production',
    uploaded: { youtube: false, facebook: false },
    manifest: entry ?? null,
    renderable: false,
    ledgerNote: null,
    loudness: null,
  };
}

/** Runs at most `n` tasks at once. */
function limiter(n: number) {
  let active = 0;
  const waiting: (() => void)[] = [];
  return async <T>(fn: () => Promise<T>): Promise<T> => {
    if (active >= n) await new Promise<void>((r) => waiting.push(r));
    active++;
    try {
      return await fn();
    } finally {
      active--;
      waiting.shift()?.();
    }
  };
}

async function buildNiche(
  ctx: Ctx,
  niche: NicheConfig,
  status: StatusFile,
  overlay: RenderOverlay,
  probe: (abs: string) => Promise<number | null>,
  warnings: string[],
): Promise<NicheView> {
  const scan = await scanNiche(ctx, niche);
  const man = await loadManifest(ctx, niche);
  warnings.push(...scan.warnings, ...man.warnings);

  const folderById = new Map<string, ScannedEpisode>();
  for (const e of scan.episodes) folderById.set(episodeId(niche.slug, e.season, e.number), e);
  const entryById = new Map(man.entries.map((e) => [e.id, e]));

  const seasons = new Set<number | 'longform'>(scan.seasons);
  for (const e of man.entries) seasons.add(e.season);
  const ordered = [...seasons].sort((a, b) => {
    if (a === 'longform') return b === 'longform' ? 0 : 1;
    if (b === 'longform') return -1;
    return a - b;
  });

  const views: SeasonView[] = [];
  for (const season of ordered) {
    const nums = new Set<number>();
    for (const e of scan.episodes) if (e.season === season) nums.add(e.number);
    for (const e of man.entries) if (e.season === season) nums.add(e.number);
    const episodes: Episode[] = await Promise.all(
      [...nums]
        .sort((a, b) => a - b)
        .map(async (n) => {
          const id = episodeId(niche.slug, season, n);
          const scanned = folderById.get(id);
          const entry = entryById.get(id);
          try {
            return await buildEpisode(ctx, niche, season, n, scanned, entry, status, overlay, probe, warnings);
          } catch (err) {
            warnings.push(`${id}: episode could not be fully loaded (${(err as Error).message})`);
            return fallbackEpisode(niche, season, n, scanned, entry);
          }
        }),
    );
    views.push({ key: seasonKey(season), label: season === 'longform' ? 'Longform' : `Season ${season}`, episodes });
  }

  const numbered = views.filter((s) => s.key !== 'longform' && s.episodes.length > 0);
  const longform = views.find((s) => s.key === 'longform' && s.episodes.length > 0);
  const defaultSeason = numbered.length ? numbered[numbered.length - 1].key : longform ? longform.key : null;

  return {
    slug: niche.slug,
    name: niche.name,
    channel: niche.channel,
    tagline: niche.tagline,
    glyph: niche.glyph,
    seasons: views,
    defaultSeason,
  };
}

export async function buildLibrary(
  ctx: Ctx,
  deps: { probe?: (abs: string) => Promise<number | null>; renders?: RenderOverlay; probeTimeoutMs?: number } = {},
): Promise<Library> {
  const rawProbe = deps.probe ?? probeDuration;
  const limit = limiter(4);
  const timeoutMs = deps.probeTimeoutMs ?? 8000;
  // Bounded concurrency plus an overall per-file cap, so one hung probe cannot stall the page.
  const probe = (abs: string) =>
    limit(() => {
      let timer: ReturnType<typeof setTimeout>;
      const timeout = new Promise<null>((r) => (timer = setTimeout(() => r(null), timeoutMs)));
      return Promise.race([rawProbe(abs), timeout]).finally(() => clearTimeout(timer));
    });
  const warnings: string[] = [];
  let overlay: RenderOverlay = deps.renders ?? {};
  if (!deps.renders) {
    try {
      overlay = await renderOverlay(ctx.root);
    } catch (err) {
      warnings.push(`render queue could not be read: ${(err as Error).message}`);
    }
  }
  let status: StatusFile = {};
  try {
    status = await readStatus(ctx.root);
  } catch (err) {
    warnings.push(`status.json could not be read, upload flags are shown as unset: ${(err as Error).message}`);
  }
  const niches: NicheView[] = [];
  for (const niche of ctx.config.niches) {
    try {
      niches.push(await buildNiche(ctx, niche, status, overlay, probe, warnings));
    } catch (err) {
      warnings.push(`${niche.slug}: niche could not be loaded (${(err as Error).message})`);
      niches.push({ slug: niche.slug, name: niche.name, channel: niche.channel, tagline: niche.tagline, glyph: niche.glyph, seasons: [], defaultSeason: null });
    }
  }
  return { niches, warnings, generatedAt: new Date().toISOString() };
}
