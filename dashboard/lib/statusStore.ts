import fs from 'node:fs/promises';
import path from 'node:path';
import type { StatusEntry, StatusFile } from './types';

export type { StatusEntry, StatusFile } from './types';

export class StatusFileCorruptError extends Error {
  constructor(message = 'status.json is not valid JSON; refusing to touch it. Fix or restore it by hand.') {
    super(message);
    this.name = 'StatusFileCorruptError';
  }
}

const file = (root: string) => path.join(root, 'status.json');

export async function readStatus(root: string): Promise<StatusFile> {
  let text: string;
  try {
    text = await fs.readFile(file(root), 'utf8');
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return {};
    throw err;
  }
  let json: unknown;
  try {
    json = JSON.parse(text.replace(/^﻿/, ''));
  } catch {
    throw new StatusFileCorruptError();
  }
  if (!json || typeof json !== 'object' || Array.isArray(json)) throw new StatusFileCorruptError();
  // Null-prototype copy: a "__proto__" key in the file must stay a plain own key.
  const out: StatusFile = Object.create(null);
  for (const k of Object.keys(json)) Object.defineProperty(out, k, { value: (json as StatusFile)[k], enumerable: true, writable: true, configurable: true });
  return out;
}

function sortKeys<T extends Record<string, unknown>>(o: T): T {
  return Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]])) as T;
}

async function writeStatus(root: string, data: StatusFile): Promise<void> {
  const sorted: Record<string, unknown> = Object.create(null);
  for (const k of Object.keys(data).sort()) {
    const v = data[k] as unknown;
    Object.defineProperty(sorted, k, { enumerable: true, writable: true, configurable: true, value: v && typeof v === 'object' && !Array.isArray(v) ? sortKeys(v as Record<string, unknown>) : v });
  }
  const tmp = `${file(root)}.tmp-${process.pid}`;
  await fs.writeFile(tmp, JSON.stringify(sorted, null, 2) + '\n', 'utf8');
  for (let attempt = 0; ; attempt++) {
    try {
      await fs.rename(tmp, file(root));
      return;
    } catch (err) {
      const code = (err as NodeJS.ErrnoException).code;
      if (attempt < 3 && (code === 'EPERM' || code === 'EBUSY' || code === 'EACCES')) {
        await new Promise((r) => setTimeout(r, 25 * (attempt + 1)));
        continue;
      }
      await fs.rm(tmp, { force: true });
      throw err;
    }
  }
}

// Next may load this module once per route bundle, so the chain lives on globalThis.
const CHAIN_KEY = Symbol.for('creator-dashboard.statusStore.chain');
type G = { [CHAIN_KEY]?: Promise<unknown> };
function serialize<T>(fn: () => Promise<T>): Promise<T> {
  const g = globalThis as unknown as G;
  const chain = g[CHAIN_KEY] ?? Promise.resolve();
  const run = chain.then(fn, fn);
  g[CHAIN_KEY] = run.catch(() => undefined);
  return run;
}

export function setUploaded(
  root: string,
  id: string,
  platform: 'youtube' | 'facebook',
  value: boolean,
): Promise<StatusEntry> {
  return serialize(async () => {
    const data = await readStatus(root);
    const prev = (Object.prototype.hasOwnProperty.call(data, id) ? data[id] : {}) as Partial<StatusEntry>;
    const entry: StatusEntry = {
      ...prev,
      youtube: prev.youtube === true,
      facebook: prev.facebook === true,
      [platform]: value,
      updatedAt: new Date().toISOString(),
    };
    Object.defineProperty(data, id, { value: entry, enumerable: true, writable: true, configurable: true });
    await writeStatus(root, data);
    return entry;
  });
}

export function removeStatus(root: string, id: string): Promise<void> {
  return serialize(async () => {
    const data = await readStatus(root);
    if (!Object.prototype.hasOwnProperty.call(data, id)) return;
    delete data[id];
    await writeStatus(root, data);
  });
}
