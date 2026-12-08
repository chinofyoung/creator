export interface NicheConfig {
  slug: string;
  name: string;
  channel: string;
  tagline: string;
  glyph: string;
  contentFolder: string;
  project?: string;
}

export interface CreatorConfig {
  niches: NicheConfig[];
}

export interface Ctx {
  root: string;
  config: CreatorConfig;
}

export interface MasteringOverrides {
  mode?: 'auto' | 'linear';
  targetI?: number;
  tp?: number;
  limiterStart?: number | null;
  accept?: [number, number];
  preview?: 'small720' | 'phone480';
  faststart?: boolean;
}

export interface ManifestEntry {
  id: string;
  niche: string;
  season: number | 'longform';
  number: number;
  title: string;
  composition: string;
  entry: string;
  rawOutput: string;
  deliveredFolder: string;
  deliveredFile?: string;
  previewOutput?: string;
  timeline?: string;
  ledger?: string;
  mastering?: MasteringOverrides;
  renderOptions?: { concurrency?: number; timeoutMs?: number };
}

export interface ManifestFile {
  version: 1;
  project: string;
  episodes: ManifestEntry[];
}

import type { SeasonKey } from './parse/names';
import type { ParsedCopy } from './parse/postCopy';
export type { SeasonKey, ParsedCopy };
export type EpisodeStatus = 'in-production' | 'ready' | 'queued' | 'rendering' | 'delivered';

export interface VideoInfo {
  name: string;
  sizeBytes: number;
  mtimeMs: number;
  durationSec: number | null;
}

export interface Episode {
  id: string;
  niche: string;
  season: SeasonKey;
  number: number;
  title: string;
  folder: string | null;
  files: string[];
  video: VideoInfo | null;
  otherVideos: string[];
  copy: ParsedCopy | null;
  copyFile: string | null;
  scriptFile: string | null;
  thumbnail: string | null;
  status: EpisodeStatus;
  uploaded: { youtube: boolean; facebook: boolean };
  manifest: ManifestEntry | null;
  renderable: boolean;
  ledgerNote: string | null;
  loudness: { lufs: number; dbtp: number } | null;
}

export interface SeasonView {
  key: SeasonKey;
  label: string;
  episodes: Episode[];
}

export interface NicheView {
  slug: string;
  name: string;
  channel: string;
  tagline: string;
  glyph: string;
  seasons: SeasonView[];
  defaultSeason: SeasonKey | null;
}

export interface Library {
  niches: NicheView[];
  warnings: string[];
  generatedAt: string;
}

/** `state` is set while the id is in the render queue; `done` comes from its last finished render. */
export type RenderOverlay = Record<string, { state?: 'queued' | 'running'; done?: { lufs: number; dbtp: number } }>;

export type StatusEntry = { youtube: boolean; facebook: boolean; updatedAt: string };
export type StatusFile = Record<string, StatusEntry>;
