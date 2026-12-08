import { describe, expect, test, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { validateConfig } from '../lib/config';
import { buildLibrary } from '../lib/library';
import { readStatus, removeStatus, setUploaded, StatusFileCorruptError } from '../lib/statusStore';

let tmp: string;
let p: string;
beforeEach(async () => {
  tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'status-'));
  p = path.join(tmp, 'status.json');
});
afterEach(() => fs.rm(tmp, { recursive: true, force: true }));

describe('statusStore', () => {
  test('setUploaded creates status.json with sorted keys and trailing newline', async () => {
    await setUploaded(tmp, 'b/s1/01', 'youtube', true);
    const e = await setUploaded(tmp, 'a/s1/01', 'facebook', true);
    expect(e).toMatchObject({ youtube: false, facebook: true });
    const text = await fs.readFile(p, 'utf8');
    expect(text.endsWith('}\n')).toBe(true);
    expect(text).toContain('\n  "a/s1/01": {');
    expect(Object.keys(JSON.parse(text))).toEqual(['a/s1/01', 'b/s1/01']);
    expect(Object.keys(JSON.parse(text)['a/s1/01'])).toEqual(['facebook', 'updatedAt', 'youtube']);
    expect((await fs.readdir(tmp)).filter((f) => f.includes('.tmp-'))).toEqual([]);
  });

  test('parallel setUploaded on two ids keeps both', async () => {
    await Promise.all([
      setUploaded(tmp, 'a/s1/01', 'youtube', true),
      setUploaded(tmp, 'b/s1/01', 'facebook', true),
    ]);
    expect(Object.keys(await readStatus(tmp))).toEqual(['a/s1/01', 'b/s1/01']);
  });

  test('unknown keys are preserved', async () => {
    await fs.writeFile(p, JSON.stringify({ 'x/s1/01': { youtube: false, facebook: false, updatedAt: 't', note: 'keep' }, other: { a: 1 } }));
    await setUploaded(tmp, 'x/s1/01', 'youtube', true);
    const s = (await readStatus(tmp)) as Record<string, Record<string, unknown>>;
    expect(s['x/s1/01'].note).toBe('keep');
    expect(s.other).toEqual({ a: 1 });
  });

  test('corrupt status.json is never overwritten', async () => {
    await fs.writeFile(p, '<<<<<<< HEAD\n{}\n=======\n{}\n>>>>>>> x\n');
    await expect(setUploaded(tmp, 'a/s1/01', 'youtube', true)).rejects.toBeInstanceOf(StatusFileCorruptError);
    expect(await fs.readFile(p, 'utf8')).toContain('<<<<<<<');
    await expect(removeStatus(tmp, 'a/s1/01')).rejects.toBeInstanceOf(StatusFileCorruptError);
    // the chain keeps working after a rejection
    await fs.writeFile(p, '{}');
    await expect(setUploaded(tmp, 'a/s1/01', 'youtube', true)).resolves.toBeTruthy();
    // and the library warns
    await fs.writeFile(p, '<<<<<<< HEAD\n');
    const config = validateConfig({
      niches: [{ slug: 'a', name: 'A', channel: 'C', tagline: 't', glyph: 'g', contentFolder: 'content' }],
    });
    const lib = await buildLibrary({ root: tmp, config }, { probe: async () => 59 });
    expect(lib.warnings.join()).toMatch(/status\.json/);
  });

  test('removeStatus deletes only that id', async () => {
    await setUploaded(tmp, 'a/s1/01', 'youtube', true);
    await setUploaded(tmp, 'b/s1/01', 'youtube', true);
    await removeStatus(tmp, 'a/s1/01');
    expect(Object.keys(await readStatus(tmp))).toEqual(['b/s1/01']);
  });

  test('removeStatus on a missing status.json does not create it', async () => {
    await removeStatus(tmp, 'a/s1/01');
    await expect(fs.stat(p)).rejects.toThrow();
  });

  test('removeStatus for an absent id does not rewrite the file', async () => {
    await setUploaded(tmp, 'a/s1/01', 'youtube', true);
    const before = await fs.stat(p);
    await removeStatus(tmp, 'zzz/s1/01');
    expect((await fs.stat(p)).mtimeMs).toBe(before.mtimeMs);
  });

  test('the write chain is shared across module instances (globalThis)', async () => {
    const mod2 = (await import(/* @vite-ignore */ '../lib/statusStore' + '?second')) as typeof import('../lib/statusStore');
    expect(mod2.setUploaded).not.toBe(setUploaded); // really a second module instance
    await Promise.all([
      setUploaded(tmp, 'a/s1/01', 'youtube', true),
      mod2.setUploaded(tmp, 'b/s1/01', 'youtube', true),
      setUploaded(tmp, 'c/s1/01', 'youtube', true),
      mod2.setUploaded(tmp, 'd/s1/01', 'facebook', true),
    ]);
    expect(Object.keys(await readStatus(tmp))).toEqual(['a/s1/01', 'b/s1/01', 'c/s1/01', 'd/s1/01']);
  });

  test('a __proto__ id stays a plain key and does not pollute', async () => {
    await fs.writeFile(p, '{"__proto__":{"youtube":true,"facebook":true,"updatedAt":"x","polluted":1}}');
    const s = await readStatus(tmp);
    expect(Object.keys(s)).toEqual(['__proto__']);
    expect(Object.getPrototypeOf(s)).toBeNull();
    await setUploaded(tmp, '__proto__', 'facebook', false);
    await setUploaded(tmp, 'a/s1/01', 'youtube', true);
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    expect(({} as Record<string, unknown>).youtube).toBeUndefined();
    const out = JSON.parse(await fs.readFile(p, 'utf8'));
    expect(Object.keys(out).sort()).toEqual(['__proto__', 'a/s1/01']);
  });
});
