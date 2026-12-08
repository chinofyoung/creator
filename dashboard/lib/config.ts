import fs from 'node:fs';
import path from 'node:path';
import defaultConfig from '../creator.config';
import { resolveRoot } from './root';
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
