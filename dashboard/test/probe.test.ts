import { describe, expect, test } from 'vitest';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { makeProbe } from '../lib/probe';

async function tmpFile() {
  const d = await fs.mkdtemp(path.join(os.tmpdir(), 'probe-'));
  const f = path.join(d, 'a.mp4');
  await fs.writeFile(f, 'x');
  return f;
}

describe('makeProbe', () => {
  test('does not cache failures or timeouts; retries next call', async () => {
    const f = await tmpFile();
    let calls = 0;
    const probe = makeProbe(async () => (++calls === 1 ? null : 42), 5);
    expect(await probe(f)).toBeNull();
    expect(await probe(f)).toBe(42);
    expect(await probe(f)).toBe(42); // success is cached
    expect(calls).toBe(2);
  });

  test('a throwing runner yields null and is not cached', async () => {
    const f = await tmpFile();
    let calls = 0;
    const probe = makeProbe(async () => {
      if (++calls === 1) throw new Error('boom');
      return 7;
    });
    expect(await probe(f)).toBeNull();
    expect(await probe(f)).toBe(7);
  });

  test('de-duplicates concurrent probes of the same file', async () => {
    const f = await tmpFile();
    let calls = 0;
    const probe = makeProbe(async () => {
      calls++;
      await new Promise((r) => setTimeout(r, 20));
      return 5;
    });
    expect(await Promise.all([probe(f), probe(f), probe(f)])).toEqual([5, 5, 5]);
    expect(calls).toBe(1);
  });

  test('missing file gives null without running ffprobe', async () => {
    let calls = 0;
    const probe = makeProbe(async () => (calls++, 1));
    expect(await probe('/nonexistent/x.mp4')).toBeNull();
    expect(calls).toBe(0);
  });
});
