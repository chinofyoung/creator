export type Platform = 'youtube' | 'facebook';
export type SlotKind = 'episode' | 'short1' | 'short2' | 'short3';
export type ShortKind = Exclude<SlotKind, 'episode'>;
export type Weekday = 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat';

/** One slot of a weekly cadence, in Philippine time (Asia/Manila, UTC+8). */
export interface SlotCadence {
  weekday: Weekday;
  /** `HH:MM`, 24 h, PHT. */
  time: string;
  /** Days after the episode's own upload day (0 for the episode itself). Must agree with `weekday`. */
  dayOffset: number;
  label?: string;
}

export interface NicheSchedule {
  cadence: 'weekly';
  /** `YYYY-MM-DD` (PHT) of the first episode. Unset: the first date is picked in the dashboard. */
  startDate?: string;
  slots: { episode: SlotCadence } & Partial<Record<ShortKind, SlotCadence>>;
}

/** A YouTube playlist the niche's episodes go into, shown on the dashboard so it can be created in Studio. */
export interface PlaylistConfig {
  /** Kebab-case; episodes point at it with the manifest's `playlist` field. */
  id: string;
  name: string;
  description: string;
  /** Cover image, relative to the repo root. */
  cover?: string;
}

export interface NicheConfig {
  slug: string;
  name: string;
  channel: string;
  tagline: string;
  glyph: string;
  contentFolder: string;
  project?: string;
  /** Where episodes go up. Default: YouTube and Facebook. */
  platforms?: Platform[];
  /** Optional weekly upload cadence; without one, each episode is scheduled by hand. */
  schedule?: NicheSchedule;
  /** Optional YouTube playlists of this niche. */
  playlists?: PlaylistConfig[];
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
  /** Id of one of the niche's `playlists`. */
  playlist?: string;
  /** The episode's Shorts, rendered as their own queue jobs (`<id>#<kind>`) into the same deliveredFolder. */
  shorts?: ShortManifestEntry[];
}

/** One Short of an episode. Mastering and render options fall back to the episode's when absent. */
export interface ShortManifestEntry {
  kind: ShortKind;
  composition: string;
  rawOutput: string;
  /** Plain file name, delivered into the episode's deliveredFolder. */
  deliveredFile: string;
  /** Default: `<rawOutput base>-preview.mp4` (never the episode's preview). */
  previewOutput?: string;
  mastering?: MasteringOverrides;
  renderOptions?: { concurrency?: number; timeoutMs?: number };
}

export interface ManifestFile {
  version: 1;
  project: string;
  episodes: ManifestEntry[];
}

import type { SeasonKey } from './parse/names';
import type { ParsedCopy, ShortCopy } from './parse/postCopy';
export type { SeasonKey, ParsedCopy, ShortCopy };
export type EpisodeStatus = 'in-production' | 'ready' | 'queued' | 'rendering' | 'delivered';
/** `not-built`: the manifest has no entry for this Short yet. */
export type ShortStatus = 'not-built' | EpisodeStatus;

/** One Short slot of an episode, as the card shows it. */
export interface ShortInfo {
  kind: ShortKind;
  label: string;
  /** Render queue / status id: `<episode id>#<kind>`. */
  jobId: string;
  status: ShortStatus;
  renderable: boolean;
  /** File name in the episode's delivered folder, or null when the Short is not in the manifest. */
  deliveredFile: string | null;
  /** The delivered MP4 is in the folder. */
  hasVideo: boolean;
  loudness: { lufs: number; dbtp: number } | null;
  /** Title and description from the episode's copy file, when it has a section for this Short. */
  copy?: ShortCopy;
}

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
  /** Upload slots in display order: the episode, then any Shorts the niche's cadence defines. */
  plan: UploadSlot[];
  uploadedShorts: Partial<Record<ShortKind, boolean>>;
  /** One row per Short slot of the niche's cadence (empty without one). */
  shorts: ShortInfo[];
  /** The niche playlist this episode belongs to (manifest `playlist`), or null. */
  playlist: { id: string; name: string } | null;
}

/** A planned upload. `at` is ISO 8601 with a `+08:00` offset. */
export interface UploadSlot {
  kind: SlotKind;
  label: string;
  at: string | null;
  /** `scheduled`: saved in status.json. `suggested`: computed from the cadence, not saved. */
  source: 'scheduled' | 'suggested' | null;
  platforms: Platform[];
  uploaded: boolean;
}

export interface SeasonView {
  key: SeasonKey;
  label: string;
  episodes: Episode[];
}

/** A niche playlist as the Playlists panel shows it. */
export interface PlaylistView {
  id: string;
  name: string;
  description: string;
  /** The configured cover file exists (served by /api/playlist-cover). */
  hasCover: boolean;
  episodeCount: number;
}

export interface NicheView {
  slug: string;
  name: string;
  channel: string;
  tagline: string;
  glyph: string;
  /** Where this niche's episodes go up (the upload toggles shown on its cards). */
  platforms: Platform[];
  /** The niche has an upload schedule: its cards put the episode's controls on the Upload plan's Episode row. */
  scheduled: boolean;
  seasons: SeasonView[];
  playlists: PlaylistView[];
  defaultSeason: SeasonKey | null;
}

export interface Library {
  niches: NicheView[];
  warnings: string[];
  generatedAt: string;
}

/** `state` is set while the id is in the render queue; `done` comes from its last finished render. */
export type RenderOverlay = Record<string, { state?: 'queued' | 'running'; done?: { lufs: number; dbtp: number } }>;

export type StatusEntry = {
  youtube: boolean;
  facebook: boolean;
  updatedAt: string;
  /** Upload times the user set or confirmed, ISO 8601 with a +08:00 offset. */
  schedule?: Partial<Record<SlotKind, string>>;
  uploadedShorts?: Partial<Record<ShortKind, boolean>>;
};
export type StatusFile = Record<string, StatusEntry>;
