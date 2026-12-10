import fs from 'node:fs';
import path from 'node:path';
import defaultConfig from '../creator.config';
import { resolveRoot } from './root';
import { isValidYmd, parseHHMM, PLATFORMS, SLOT_KINDS, WEEKDAYS, ymdWeekday } from './schedule';
import type { CreatorConfig, NicheConfig } from './types';

export type { CreatorConfig, NicheConfig } from './types';

export class ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ConfigError';
  }
}

const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function isBadRelPath(p: string): boolean {
  if (p.startsWith('/') || p.startsWith('\\') || /^[A-Za-z]:/.test(p)) return true;
  const parts = p.split(/[\\/]+/);
  if (parts.includes('..')) return true;
  return parts.every((x) => x === '' || x === '.'); // empty or normalizes to '.'
}

const IMAGE_EXT = /\.(png|jpe?g|webp)$/i;

function validatePlaylists(slug: string, raw: unknown): void {
  const bad = (msg: string) => new ConfigError(`niche "${slug}": playlists ${msg}`);
  if (!Array.isArray(raw)) throw bad('must be an array');
  const seen = new Set<string>();
  for (const p of raw as Record<string, unknown>[]) {
    if (!p || typeof p !== 'object' || Array.isArray(p)) throw bad('entries must be objects');
    if (typeof p.id !== 'string' || !KEBAB.test(p.id)) throw bad('id must be kebab-case');
    if (seen.has(p.id)) throw bad(`has a duplicate id "${p.id}"`);
    seen.add(p.id);
    if (typeof p.name !== 'string' || p.name.trim() === '') throw bad(`"${p.id}": name must be a non-empty string`);
    if (typeof p.description !== 'string') throw bad(`"${p.id}": description must be a string`);
    if (p.cover !== undefined && (typeof p.cover !== 'string' || p.cover === '' || isBadRelPath(p.cover) || !IMAGE_EXT.test(p.cover))) {
      throw bad(`"${p.id}": cover must be a relative image path (png, jpg, webp) inside the repo`);
    }
  }
}

function validateSchedule(slug: string, raw: unknown): void {
  const bad = (msg: string) => new ConfigError(`niche "${slug}": schedule ${msg}`);
  const s = raw as Record<string, unknown> | null;
  if (!s || typeof s !== 'object' || Array.isArray(s)) throw bad('must be an object');
  if (s.cadence !== 'weekly') throw bad('cadence must be "weekly"');
  const slots = s.slots as Record<string, Record<string, unknown>> | null;
  if (!slots || typeof slots !== 'object' || Array.isArray(slots)) throw bad('slots must be an object');
  for (const k of Object.keys(slots)) if (!(SLOT_KINDS as readonly string[]).includes(k)) throw bad(`has an unknown slot "${k}"`);
  if (!slots.episode) throw bad('needs an "episode" slot');
  for (const [k, c] of Object.entries(slots)) {
    if (!c || typeof c !== 'object') throw bad(`slot "${k}" must be an object`);
    if (!(WEEKDAYS as readonly unknown[]).includes(c.weekday)) throw bad(`slot "${k}": weekday must be one of ${WEEKDAYS.join(', ')}`);
    if (parseHHMM(c.time) === null) throw bad(`slot "${k}": time must be "HH:MM" (24 h, PHT)`);
    if (!Number.isInteger(c.dayOffset) || (c.dayOffset as number) < 0 || (c.dayOffset as number) > 6) throw bad(`slot "${k}": dayOffset must be a whole number of days, 0 to 6`);
    if (c.label !== undefined && typeof c.label !== 'string') throw bad(`slot "${k}": label must be a string`);
  }
  if (slots.episode.dayOffset !== 0) throw bad('episode slot must have dayOffset 0');
  const epDay = WEEKDAYS.indexOf(slots.episode.weekday as (typeof WEEKDAYS)[number]);
  for (const [k, c] of Object.entries(slots)) {
    if ((epDay + (c.dayOffset as number)) % 7 !== WEEKDAYS.indexOf(c.weekday as (typeof WEEKDAYS)[number])) {
      throw bad(`slot "${k}": weekday ${String(c.weekday)} is not ${String(c.dayOffset)} days after the episode's ${String(slots.episode.weekday)}`);
    }
  }
  if (s.startDate !== undefined) {
    if (!isValidYmd(s.startDate)) throw bad('startDate must be a real YYYY-MM-DD date');
    if (ymdWeekday(s.startDate) !== epDay) throw bad(`startDate ${s.startDate} is not a ${String(slots.episode.weekday)}`);
  }
}

export function validateConfig(c: unknown): CreatorConfig {
  const niches = (c as { niches?: unknown } | null)?.niches;
  if (!Array.isArray(niches) || niches.length === 0) throw new ConfigError('config.niches must be a non-empty array');
  const seen = new Set<string>();
  const out: NicheConfig[] = [];
  for (const raw of niches) {
    const n = raw as Record<string, unknown>;
    if (!n || typeof n !== 'object') throw new ConfigError('niche must be an object');
    for (const k of ['slug', 'name', 'tagline', 'glyph', 'contentFolder'] as const) {
      if (typeof n[k] !== 'string') throw new ConfigError(`niche.${k} must be a string`);
    }
    if (typeof n.channel !== 'string' || n.channel.trim() === '') {
      throw new ConfigError(`niche "${String(n.slug)}": channel must be a non-empty string`);
    }
    const slug = n.slug as string;
    if (!KEBAB.test(slug)) throw new ConfigError(`niche slug "${slug}" must be kebab-case`);
    if (seen.has(slug)) throw new ConfigError(`duplicate niche slug "${slug}"`);
    seen.add(slug);
    const contentFolder = n.contentFolder as string;
    if (contentFolder === '' || isBadRelPath(contentFolder)) {
      throw new ConfigError(`niche "${slug}": contentFolder must be a relative path inside the repo`);
    }
    if (n.project !== undefined) {
      if (typeof n.project !== 'string' || n.project === '' || isBadRelPath(n.project)) {
        throw new ConfigError(`niche "${slug}": project must be a relative path inside the repo`);
      }
    }
    if (n.platforms !== undefined) {
      const p = n.platforms;
      if (!Array.isArray(p) || p.length === 0 || p.some((x) => !(PLATFORMS as readonly unknown[]).includes(x)) || new Set(p).size !== p.length) {
        throw new ConfigError(`niche "${slug}": platforms must be a non-empty list of "youtube" / "facebook"`);
      }
    }
    if (n.schedule !== undefined) validateSchedule(slug, n.schedule);
    if (n.playlists !== undefined) validatePlaylists(slug, n.playlists);
    out.push(n as unknown as NicheConfig);
  }
  return { niches: out };
}

export function loadConfig(): CreatorConfig {
  const file = process.env.CREATOR_CONFIG;
  if (file) {
    const abs = path.resolve(resolveRoot(), file);
    return validateConfig(JSON.parse(fs.readFileSync(abs, 'utf8')));
  }
  return validateConfig(defaultConfig);
}
