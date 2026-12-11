import fs from 'node:fs/promises';
import path from 'node:path';
import { isInside, toAbs, toRel } from './paths';
import { parseEpisodeFolder, parseSeasonFolder } from './parse/names';
import type { Ctx, NicheConfig } from './types';

export interface ScannedEpisode {
  season: number | 'longform';
  number: number;
  title: string;
  folderAbs: string;
  folder: string; // repo-relative
  files: string[];
  video: { name: string; sizeBytes: number; mtimeMs: number } | null;
  otherVideos: string[];
  /** Every playable MP4, newest first (`video` is the first, `otherVideos` the rest). */
  videos: { name: string; sizeBytes: number; mtimeMs: number }[];
  copyFile: string | null;
  scriptFile: string | null;
  thumbnail: string | null;
}

export interface ScannedNiche {
  seasons: (number | 'longform')[]; // every season folder found, even empty
  episodes: ScannedEpisode[];
  warnings: string[];
}

export function isJunk(name: string): boolean {
  const l = name.toLowerCase();
  return name.startsWith('.') || l === 'thumbs.db' || l === 'desktop.ini';
}

async function listDirs(abs: string): Promise<string[]> {
  try {
    const ents = await fs.readdir(abs, { withFileTypes: true });
    const out: string[] = [];
    for (const e of ents) {
      if (isJunk(e.name)) continue;
      if (e.isDirectory()) out.push(e.name);
      else if (e.isSymbolicLink()) {
        try {
          if ((await fs.stat(path.join(abs, e.name))).isDirectory()) out.push(e.name);
        } catch {
          /* broken link */
        }
      }
    }
    return out.sort();
  } catch {
    return [];
  }
}

async function scanEpisodeFolder(
  folderAbs: string,
): Promise<Pick<ScannedEpisode, 'files' | 'video' | 'otherVideos' | 'videos' | 'copyFile' | 'scriptFile' | 'thumbnail'>> {
  let names: string[] = [];
  try {
    names = await fs.readdir(folderAbs);
  } catch {
    /* unreadable */
  }
  const files: string[] = [];
  const videos: { name: string; sizeBytes: number; mtimeMs: number }[] = [];
  for (const name of names.sort()) {
    if (isJunk(name)) continue;
    let st;
    try {
      st = await fs.stat(path.join(folderAbs, name));
    } catch {
      continue;
    }
    if (!st.isFile()) continue;
    files.push(name);
    if (/\.mp4$/i.test(name) && st.size > 0) videos.push({ name, sizeBytes: st.size, mtimeMs: st.mtimeMs });
  }
  videos.sort((a, b) => b.mtimeMs - a.mtimeMs || a.name.localeCompare(b.name));
  const txt = files.filter((f) => /\.txt$/i.test(f));
  const copyFile =
    txt.find((f) => f.toLowerCase() === 'post copy.txt') ??
    txt.find((f) => f.toLowerCase() === 'youtube copy.txt') ??
    txt.find((f) => /copy/i.test(f)) ??
    null;
  return {
    files,
    video: videos[0] ?? null,
    otherVideos: videos.slice(1).map((v) => v.name),
    videos,
    copyFile,
    scriptFile: files.find((f) => f.toLowerCase() === 'script.md') ?? null,
    thumbnail: files.find((f) => /^thumbnail\.(png|jpe?g|webp)$/i.test(f)) ?? null,
  };
}

export async function scanNiche(ctx: Ctx, niche: NicheConfig): Promise<ScannedNiche> {
  const base = toAbs(ctx, niche.contentFolder);
  const result: ScannedNiche = { seasons: [], episodes: [], warnings: [] };
  const seenIds = new Set<string>();
  for (const sName of await listDirs(base)) {
    const season = parseSeasonFolder(sName);
    if (season === null) continue;
    if (!result.seasons.includes(season)) result.seasons.push(season);
    const sAbs = path.join(base, sName);
    for (const eName of await listDirs(sAbs)) {
      const parsed = parseEpisodeFolder(eName, season === 'longform');
      if (!parsed) continue;
      const key = `${season}/${parsed.number}`;
      if (seenIds.has(key)) {
        result.warnings.push(`${niche.slug}: duplicate folder for ${sName} #${parsed.number} ("${eName}") ignored`);
        continue;
      }
      seenIds.add(key);
      const folderAbs = path.join(sAbs, eName);
      result.episodes.push({
        season,
        number: parsed.number,
        title: parsed.title,
        folderAbs,
        folder: toRel(ctx, folderAbs),
        ...(await scanEpisodeFolder(folderAbs)),
      });
    }
  }
  return result;
}

/**
 * A manifest entry's deliveredFolder, scanned like an episode folder. For delivered folders the
 * `Season N/EpNN - Title` naming does not match (a special under `Specials/`). Null unless it is an
 * existing directory inside the niche's content folder.
 */
export async function scanDeliveredFolder(
  ctx: Ctx,
  niche: NicheConfig,
  e: { season: number | 'longform'; number: number; title: string; deliveredFolder: string },
): Promise<ScannedEpisode | null> {
  const folderAbs = toAbs(ctx, e.deliveredFolder);
  try {
    if (!(await fs.stat(folderAbs)).isDirectory()) return null;
  } catch {
    return null;
  }
  if (!isInside(toAbs(ctx, niche.contentFolder), folderAbs)) return null;
  return {
    season: e.season,
    number: e.number,
    title: e.title,
    folderAbs,
    folder: toRel(ctx, folderAbs),
    ...(await scanEpisodeFolder(folderAbs)),
  };
}
