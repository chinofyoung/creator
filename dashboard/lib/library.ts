import fs from 'node:fs/promises';
import path from 'node:path';
import { isRenderable, loadManifest, shortManifestEntry } from './manifest';
import { latestLedgerNote } from './parse/ledger';
import { episodeId, jobId, seasonKey } from './parse/names';
import { parsePostCopy } from './parse/postCopy';
import { toAbs } from './paths';
import { probeDuration } from './probe';
import { renderOverlay } from './render/queue';
import { scanDeliveredFolder, scanNiche, type ScannedEpisode } from './scan';
import { isShortKind, isSlotKind, nichePlatforms, nicheSlotKinds, normalizeIso, planNiche, slotLabel } from './schedule';
import { readStatus } from './statusStore';
import type {
  Ctx,
  Episode,
  EpisodeStatus,
  Library,
  ManifestEntry,
  NicheConfig,
  NicheView,
  PlaylistView,
  RenderOverlay,
  SeasonView,
  ShortInfo,
  ShortKind,
  ShortStatus,
  SlotKind,
  StatusEntry,
  StatusFile,
} from './types';

export type { Episode, EpisodeStatus, Library, NicheView, RenderOverlay, SeasonView, VideoInfo } from './types';

export function deriveStatus(i: {
  hasVideo: boolean;
  manifest: boolean;
  renderable: boolean;
  overlay?: 'queued' | 'running';
  /** Marked uploaded on every platform of its niche: still delivered after the local MP4 is cleaned up. */
  uploadedAll?: boolean;
}): EpisodeStatus {
  if (i.overlay === 'queued') return 'queued';
  if (i.overlay === 'running') return 'rendering';
  if (i.hasVideo || i.uploadedAll) return 'delivered';
  if (i.manifest && i.renderable) return 'ready';
  return 'in-production';
}

/** A Short's status: as an episode's, with `not-built` while the manifest has no entry for it. */
export function deriveShortStatus(i: {
  entry: boolean;
  renderable: boolean;
  hasVideo: boolean;
  overlay?: 'queued' | 'running';
  /** Marked uploaded: still delivered after the local MP4 is cleaned up. */
  uploaded?: boolean;
}): ShortStatus {
  const s = deriveStatus({ hasVideo: i.hasVideo, manifest: i.entry, renderable: i.renderable, overlay: i.overlay, uploadedAll: i.uploaded });
  return s === 'in-production' && !i.entry ? 'not-built' : s;
}

async function isNonEmptyFile(abs: string): Promise<boolean> {
  try {
    const st = await fs.stat(abs);
    return st.isFile() && st.size > 0;
  } catch {
    return false;
  }
}

/** One row per Short slot of the niche's cadence. */
async function buildShorts(
  ctx: Ctx,
  niche: NicheConfig,
  id: string,
  entry: ManifestEntry | undefined,
  overlay: RenderOverlay,
  uploadedShorts: Partial<Record<ShortKind, boolean>>,
  warnings: string[],
  copy: Episode['copy'] = null,
): Promise<ShortInfo[]> {
  const kinds = nicheSlotKinds(niche).filter(isShortKind);
  return Promise.all(
    kinds.map(async (kind): Promise<ShortInfo> => {
      const jid = jobId(id, kind);
      const spec = entry?.shorts?.find((s) => s.kind === kind);
      let renderable = false;
      let hasVideo = false;
      if (entry && spec) {
        try {
          renderable = await isRenderable(ctx, niche, shortManifestEntry(entry, spec));
        } catch (err) {
          warnings.push(`${jid}: could not check renderability (${(err as Error).message})`);
        }
        hasVideo = await isNonEmptyFile(path.join(toAbs(ctx, entry.deliveredFolder), spec.deliveredFile));
      }
      const ov = overlay[jid];
      return {
        kind,
        label: slotLabel(kind, niche.schedule),
        jobId: jid,
        status: deriveShortStatus({ entry: !!spec, renderable, hasVideo, overlay: ov?.state, uploaded: uploadedShorts[kind] === true }),
        renderable,
        deliveredFile: spec?.deliveredFile ?? null,
        hasVideo,
        loudness: ov?.done ?? null,
        ...(copy?.ok && copy.shorts?.[kind] ? { copy: copy.shorts[kind] } : {}),
      };
    }),
  );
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
  // Delivered Shorts share the episode's folder: they are never the episode's video, nor "other videos".
  const shortFiles = new Set((entry?.shorts ?? []).map((s) => s.deliveredFile));
  const videos = (scanned?.videos ?? []).filter((v) => !shortFiles.has(v.name));
  let video: Episode['video'] = null;
  if (scanned && videos[0]) {
    let durationSec: number | null = null;
    try {
      durationSec = await probe(path.join(scanned.folderAbs, videos[0].name));
    } catch (err) {
      warnings.push(`${id}: could not read video duration (${(err as Error).message})`);
    }
    video = { ...videos[0], durationSec };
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
  const st = statusEntry(status, id);
  const uploaded = { youtube: st?.youtube === true, facebook: st?.facebook === true };
  const uploadedAll = nichePlatforms(niche).every((p) => uploaded[p]);
  const uploadedShorts = shortFlags(st);
  const shorts = await buildShorts(ctx, niche, id, entry, overlay, uploadedShorts, warnings, copy);
  return {
    id,
    niche: niche.slug,
    season: seasonKey(season),
    number,
    title: entry?.title ?? scanned?.title ?? '',
    folder: scanned?.folder ?? null,
    files: scanned?.files ?? [],
    video,
    otherVideos: videos.slice(1).map((v) => v.name),
    copy,
    copyFile: scanned?.copyFile ?? null,
    scriptFile: scanned?.scriptFile ?? null,
    thumbnail: scanned?.thumbnail ?? null,
    // Delivered comes from a playable MP4 in the delivered folder (or, once that file is cleaned up, from
    // being marked uploaded on all the niche's platforms), never from a ledger flag.
    status: deriveStatus({ hasVideo: video !== null, manifest: !!entry, renderable, overlay: ov?.state, uploadedAll }),
    uploaded,
    manifest: entry ?? null,
    renderable,
    ledgerNote,
    loudness: ov?.done ?? null,
    plan: [],
    uploadedShorts,
    shorts,
    playlist: playlistOf(niche, entry),
  };
}

function statusEntry(status: StatusFile, id: string): Partial<StatusEntry> | undefined {
  if (!Object.prototype.hasOwnProperty.call(status, id)) return undefined;
  const v = status[id] as unknown;
  return v && typeof v === 'object' && !Array.isArray(v) ? (v as Partial<StatusEntry>) : undefined;
}

/** Saved slots from status.json; hand-edited junk (unknown kinds, bad times) is dropped. */
function savedSchedule(st: Partial<StatusEntry> | undefined): Partial<Record<SlotKind, string>> {
  const out: Partial<Record<SlotKind, string>> = {};
  const raw = st?.schedule as unknown;
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  for (const [k, v] of Object.entries(raw)) {
    const iso = normalizeIso(v);
    if (isSlotKind(k) && iso) out[k] = iso;
  }
  return out;
}

function shortFlags(st: Partial<StatusEntry> | undefined): Partial<Record<ShortKind, boolean>> {
  const out: Partial<Record<ShortKind, boolean>> = {};
  const raw = st?.uploadedShorts as unknown;
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  for (const [k, v] of Object.entries(raw)) if (isShortKind(k) && typeof v === 'boolean') out[k] = v;
  return out;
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
    plan: [],
    uploadedShorts: {},
    shorts: [],
    playlist: playlistOf(niche, entry),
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

/** The niche playlist an entry points at; an unknown id (already warned about by the manifest) is none. */
function playlistOf(niche: NicheConfig, entry: ManifestEntry | undefined): Episode['playlist'] {
  const p = entry?.playlist ? (niche.playlists ?? []).find((x) => x.id === entry.playlist) : undefined;
  return p ? { id: p.id, name: p.name } : null;
}

async function playlistViews(ctx: Ctx, niche: NicheConfig, episodes: Episode[]): Promise<PlaylistView[]> {
  return Promise.all(
    (niche.playlists ?? []).map(async (p) => {
      let hasCover = false;
      if (p.cover) {
        try {
          hasCover = (await fs.stat(toAbs(ctx, p.cover))).isFile();
        } catch {
          hasCover = false;
        }
      }
      return { id: p.id, name: p.name, description: p.description, hasCover, episodeCount: episodes.filter((e) => e.playlist?.id === p.id).length };
    }),
  );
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
  // A manifest entry whose deliveredFolder the season/episode naming does not match (a special under
  // `Specials/`): read that folder directly, so its video, copy and thumbnail still show.
  const scannedAbs = new Set(scan.episodes.map((e) => e.folderAbs));
  for (const e of man.entries) {
    if (folderById.has(e.id)) continue;
    const s = await scanDeliveredFolder(ctx, niche, e);
    if (s && !scannedAbs.has(s.folderAbs)) folderById.set(e.id, s);
  }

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

  // Upload plan across the whole niche, in release order (seasons as listed, then episode number).
  const flat = views.flatMap((v) => v.episodes);
  const plans = planNiche({
    schedule: niche.schedule,
    platforms: nichePlatforms(niche),
    episodes: flat.map((e) => ({ id: e.id, uploaded: e.uploaded, uploadedShorts: e.uploadedShorts, schedule: savedSchedule(statusEntry(status, e.id)) })),
  });
  for (const e of flat) e.plan = plans.get(e.id) ?? [];

  const numbered = views.filter((s) => s.key !== 'longform' && s.episodes.length > 0);
  const longform = views.find((s) => s.key === 'longform' && s.episodes.length > 0);
  const defaultSeason = numbered.length ? numbered[numbered.length - 1].key : longform ? longform.key : null;

  return {
    slug: niche.slug,
    name: niche.name,
    channel: niche.channel,
    tagline: niche.tagline,
    glyph: niche.glyph,
    platforms: nichePlatforms(niche),
    scheduled: !!niche.schedule,
    seasons: views,
    playlists: await playlistViews(ctx, niche, flat),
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
      niches.push({ slug: niche.slug, name: niche.name, channel: niche.channel, tagline: niche.tagline, glyph: niche.glyph, platforms: nichePlatforms(niche), scheduled: !!niche.schedule, seasons: [], playlists: [], defaultSeason: null });
    }
  }
  return { niches, warnings, generatedAt: new Date().toISOString() };
}
