import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { resolvePlaylistCover } from '@/lib/api/files';
import { BadRequest } from '@/lib/api/guard';
import { buildLibrary } from '@/lib/library';
import { loadManifest } from '@/lib/manifest';
import type { Ctx, Episode } from '@/lib/types';
import { ep01, makeRenderRoot } from './helpers/renderFixture';

const ID = 'still-unsolved/s1/01';
const PL = { id: 'in-the-beginning', name: 'In the Beginning', description: 'The first stories.', cover: 'output/Got Everything Covered/Channel Art/cover.png' };
const probe = async () => 59;

let root: string;
let ctx: Ctx;
let setEntries: (e: Partial<ManifestEntry>[]) => Promise<void>;
type ManifestEntry = import('@/lib/types').ManifestEntry;

beforeEach(async () => {
  const r = await makeRenderRoot();
  root = r.root;
  setEntries = r.setEntries;
  ctx = { root, config: { niches: r.ctx.config.niches.map((n) => (n.slug === 'still-unsolved' ? { ...n, playlists: [PL] } : n)) } };
});
afterEach(() => fsp.rm(root, { recursive: true, force: true }));

describe('manifest playlist', () => {
  test('a known playlist id is kept, no warning', async () => {
    await setEntries([ep01({ playlist: 'in-the-beginning' } as never)]);
    const { entries, warnings } = await loadManifest(ctx, ctx.config.niches[0]);
    expect(warnings).toEqual([]);
    expect(entries[0].playlist).toBe('in-the-beginning');
  });

  test('an unknown id warns but keeps the episode', async () => {
    await setEntries([ep01({ playlist: 'nope' } as never)]);
    const { entries, warnings } = await loadManifest(ctx, ctx.config.niches[0]);
    expect(entries).toHaveLength(1);
    expect(warnings).toHaveLength(1);
    expect(warnings[0]).toMatch(/unknown playlist "nope"/);
  });

  test('an unknown id on a niche with no playlists warns too', async () => {
    const plain: Ctx = { root, config: { niches: ctx.config.niches.map((n) => ({ ...n, playlists: undefined })) } };
    await setEntries([ep01({ playlist: 'in-the-beginning' } as never)]);
    const { entries, warnings } = await loadManifest(plain, plain.config.niches[0]);
    expect(entries).toHaveLength(1);
    expect(warnings[0]).toMatch(/unknown playlist/);
  });

  test('a non-string playlist drops the entry with a warning', async () => {
    await setEntries([ep01({ playlist: 5 } as never)]);
    const { entries, warnings } = await loadManifest(ctx, ctx.config.niches[0]);
    expect(entries).toEqual([]);
    expect(warnings[0]).toMatch(/invalid "playlist"/);
  });

  test('no playlist field: no warning', async () => {
    await setEntries([ep01()]);
    expect((await loadManifest(ctx, ctx.config.niches[0])).warnings).toEqual([]);
  });
});

describe('library playlists', () => {
  const find = (lib: Awaited<ReturnType<typeof buildLibrary>>): Episode =>
    lib.niches[0].seasons.flatMap((s) => s.episodes).find((e) => e.id === ID)!;

  test('episode exposes its playlist; niche lists playlists with episode count and cover presence', async () => {
    await setEntries([ep01({ playlist: 'in-the-beginning' } as never)]);
    let lib = await buildLibrary(ctx, { probe });
    expect(find(lib).playlist).toEqual({ id: 'in-the-beginning', name: 'In the Beginning' });
    expect(lib.niches[0].playlists).toEqual([{ id: 'in-the-beginning', name: 'In the Beginning', description: 'The first stories.', hasCover: false, episodeCount: 1 }]);
    await fsp.mkdir(path.dirname(path.join(root, PL.cover)), { recursive: true });
    await fsp.writeFile(path.join(root, PL.cover), 'png');
    lib = await buildLibrary(ctx, { probe });
    expect(lib.niches[0].playlists[0].hasCover).toBe(true);
  });

  test('an unknown playlist id leaves the episode with no playlist; niches without playlists have an empty list', async () => {
    await setEntries([ep01({ playlist: 'nope' } as never)]);
    const lib = await buildLibrary(ctx, { probe });
    expect(find(lib).playlist).toBeNull();
    expect(lib.niches[0].playlists[0].episodeCount).toBe(0);
    expect(lib.niches[1].playlists).toEqual([]);
  });
});

describe('resolvePlaylistCover', () => {
  const cover = () => path.join(root, PL.cover);
  const put = async (p = cover()) => {
    await fsp.mkdir(path.dirname(p), { recursive: true });
    await fsp.writeFile(p, 'png');
  };

  test('resolves the configured cover; rejects unknown niche, playlist, missing file', async () => {
    await put();
    expect(await resolvePlaylistCover(ctx, 'still-unsolved', 'in-the-beginning')).toBe(cover());
    await expect(resolvePlaylistCover(ctx, 'nope', 'in-the-beginning')).rejects.toBeInstanceOf(BadRequest);
    await expect(resolvePlaylistCover(ctx, 'still-unsolved', 'other')).rejects.toBeInstanceOf(BadRequest);
    await fsp.rm(cover());
    await expect(resolvePlaylistCover(ctx, 'still-unsolved', 'in-the-beginning')).rejects.toBeInstanceOf(BadRequest);
  });

  test('a cover symlinked outside the repo root is refused', async () => {
    const outside = path.join(path.dirname(root), `outside-${path.basename(root)}.png`);
    await fsp.writeFile(outside, 'secret');
    await fsp.mkdir(path.dirname(cover()), { recursive: true });
    await fsp.symlink(outside, cover());
    try {
      await expect(resolvePlaylistCover(ctx, 'still-unsolved', 'in-the-beginning')).rejects.toBeInstanceOf(BadRequest);
    } finally {
      await fsp.rm(outside, { force: true });
    }
  });
});
