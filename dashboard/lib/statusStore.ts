import fs from 'node:fs/promises';
import path from 'node:path';
import type { ShortKind, SlotKind, StatusEntry, StatusFile } from './types';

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

const isPlain = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);

/** Sorts an entry's keys, and those of its nested maps (`schedule`, `uploadedShorts`). */
function sortKeys<T extends Record<string, unknown>>(o: T, depth = 1): T {
  return Object.fromEntries(
    Object.keys(o).sort().map((k) => [k, depth > 0 && isPlain(o[k]) ? sortKeys(o[k] as Record<string, unknown>, depth - 1) : o[k]]),
  ) as T;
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

/**
 * Read-modify-write of one id's entry under the shared chain. `fn` gets the previous entry with the upload
 * flags normalized (other keys kept). With `skipIfAbsent`, an id with no entry is left alone (no write).
 */
function updateEntry(root: string, id: string, fn: (prev: StatusEntry) => StatusEntry, skipIfAbsent = false): Promise<StatusEntry> {
  return serialize(async () => {
    const data = await readStatus(root);
    const has = Object.prototype.hasOwnProperty.call(data, id);
    const raw = (has && isPlain(data[id]) ? data[id] : {}) as Partial<StatusEntry>;
    const prev: StatusEntry = { ...raw, youtube: raw.youtube === true, facebook: raw.facebook === true, updatedAt: raw.updatedAt ?? '' };
    if (!has && skipIfAbsent) return prev;
    const entry: StatusEntry = { ...fn(prev), updatedAt: new Date().toISOString() };
    Object.defineProperty(data, id, { value: entry, enumerable: true, writable: true, configurable: true });
    await writeStatus(root, data);
    return entry;
  });
}

export function setUploaded(
  root: string,
  id: string,
  platform: 'youtube' | 'facebook',
  value: boolean,
): Promise<StatusEntry> {
  return updateEntry(root, id, (prev) => ({ ...prev, [platform]: value }));
}

/** Saves (`at`: ISO with +08:00) or clears (`null`) one upload slot. An emptied map is dropped. */
export function setSchedule(root: string, id: string, kind: SlotKind, at: string | null): Promise<StatusEntry> {
  return updateEntry(
    root,
    id,
    (prev) => {
      const schedule: Partial<Record<SlotKind, string>> = { ...(isPlain(prev.schedule) ? prev.schedule : {}) };
      if (at === null) delete schedule[kind];
      else schedule[kind] = at;
      const { schedule: _old, ...rest } = prev;
      return Object.keys(schedule).length ? { ...rest, schedule } : rest;
    },
    at === null,
  );
}

/** Marks a Short as uploaded (or not). */
export function setShortUploaded(root: string, id: string, kind: ShortKind, value: boolean): Promise<StatusEntry> {
  return updateEntry(root, id, (prev) => ({
    ...prev,
    uploadedShorts: { ...(isPlain(prev.uploadedShorts) ? prev.uploadedShorts : {}), [kind]: value },
  }));
}

/**
 * After an episode's whole folder goes to the Trash: drops the id's entry only when nothing is uploaded
 * (YouTube, Facebook or any Short) and nothing is scheduled. Otherwise the entry stays as it is, so an
 * episode that is live online keeps its flags and its upload plan.
 */
export function releaseStatus(root: string, id: string): Promise<'removed' | 'kept' | 'absent'> {
  return serialize(async () => {
    const data = await readStatus(root);
    if (!Object.prototype.hasOwnProperty.call(data, id)) return 'absent';
    const e = (isPlain(data[id]) ? data[id] : {}) as Partial<StatusEntry>;
    const shorts = isPlain(e.uploadedShorts) ? Object.values(e.uploadedShorts) : [];
    const uploaded = e.youtube === true || e.facebook === true || shorts.some((v) => v === true);
    const scheduled = isPlain(e.schedule) && Object.keys(e.schedule).length > 0;
    if (uploaded || scheduled) return 'kept';
    delete data[id];
    await writeStatus(root, data);
    return 'removed';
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
