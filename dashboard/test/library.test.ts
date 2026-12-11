import { describe, expect, test, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { validateConfig } from '../lib/config';
import { buildLibrary, deriveStatus } from '../lib/library';
import { StatusFileCorruptError } from '../lib/statusStore';
import { enqueue } from '../lib/render/queue';
import { blankStatus, statusPath, writeJsonAtomic } from '../lib/render/status';
import type { Ctx, Episode, Library } from '../lib/types';

const FIXTURE = path.resolve(__dirname, '../fixtures/repo');
const probe = async () => 59;
const SU = 'output/Got Everything Covered/Still Unsolved/Season 1';
let tmp: string;
let ctx: Ctx;

beforeEach(async () => {
  tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'lib-'));
  await fs.cp(FIXTURE, tmp, { recursive: true });
  const json = JSON.parse(await fs.readFile(path.join(tmp, 'creator.config.json'), 'utf8'));
  ctx = { root: tmp, config: validateConfig(json) };
});
afterEach(() => fs.rm(tmp, { recursive: true, force: true }));

function ep(lib: Library, id: string): Episode {
  const [niche] = id.split('/');
  const e = lib.niches.find((n) => n.slug === niche)!.seasons.flatMap((s) => s.episodes).find((x) => x.id === id);
  if (!e) throw new Error('no episode ' + id);
  return e;
}

describe('buildLibrary', () => {
  test('lists niches in config order, ignores Channel Art and Cast and Voices', async () => {
    const lib = await buildLibrary(ctx, { probe });
    expect(lib.niches.map((n) => n.slug)).toEqual(['still-unsolved', 'weird-history', 'fern']);
    expect(JSON.stringify(lib)).not.toMatch(/Channel Art|Cast and Voices/);
  });

  test('niche view carries channel from config', async () => {
    const lib = await buildLibrary(ctx, { probe });
    expect(lib.niches.map((n) => n.channel)).toEqual(Array(3).fill('Got Everything Covered'));
  });

  test('niche view carries its upload platforms (the card toggles): both by default, or as configured', async () => {
    expect((await buildLibrary(ctx, { probe })).niches.map((n) => n.platforms)).toEqual(Array(3).fill(['youtube', 'facebook']));
    const yt = { root: tmp, config: validateConfig({ niches: ctx.config.niches.map((n) => (n.slug === 'fern' ? { ...n, platforms: ['youtube'] } : n)) }) };
    expect((await buildLibrary(yt, { probe })).niches.map((n) => n.platforms)).toEqual([['youtube', 'facebook'], ['youtube', 'facebook'], ['youtube']]);
  });

  test('defaultSeason is the highest season with episodes; empty Season 2 listed', async () => {
    const lib = await buildLibrary(ctx, { probe });
    const su = lib.niches[0];
    expect(su.seasons.map((s) => s.key)).toEqual(['s1', 's2']);
    expect(su.seasons[1].episodes).toEqual([]);
    expect(su.seasons[0].label).toBe('Season 1');
    expect(su.defaultSeason).toBe('s1');
  });

  test('longform id and copy', async () => {
    const lib = await buildLibrary(ctx, { probe });
    const e = ep(lib, 'weird-history/longform/01');
    expect(e.title).toBe('Poyais');
    expect(e.copy?.ok).toBe(true);
    expect(e.thumbnail).toBe('Thumbnail.png');
    expect(e.video?.name).toBe('The Prince.mp4');
    expect(lib.niches[1].defaultSeason).toBe('longform');
    expect(lib.niches[1].seasons[0].label).toBe('Longform');
  });

  test('ignores AppleDouble and junk files', async () => {
    const lib = await buildLibrary(ctx, { probe });
    const e = ep(lib, 'still-unsolved/s1/01');
    expect(e.video?.name).toBe('Ep01 - The Mary Celeste.mp4');
    expect(e.video?.durationSec).toBe(59);
    expect(e.files).not.toContain('._Ep01 - The Mary Celeste.mp4');
    expect(e.files).not.toContain('.DS_Store');
    expect(e.scriptFile).toBe('Script.md');
    expect(e.copyFile).toBe('Post copy.txt');
  });

  test('several MP4s: newest wins, others listed', async () => {
    const dir = path.join(tmp, SU, 'Ep02 - The Lost Colony of Roanoke');
    const old = new Date(Date.now() - 86_400_000);
    await fs.utimes(path.join(dir, 'old.mp4'), old, old);
    const lib = await buildLibrary(ctx, { probe });
    const e = ep(lib, 'still-unsolved/s1/02');
    expect(e.video?.name).toBe('Ep02 - The Lost Colony of Roanoke.mp4');
    expect(e.otherVideos).toEqual(['old.mp4']);
  });

  test('statuses', async () => {
    const lib = await buildLibrary(ctx, { probe });
    expect(ep(lib, 'still-unsolved/s1/01').status).toBe('delivered');
    const e4 = ep(lib, 'still-unsolved/s1/04');
    expect(e4.status).toBe('ready');
    expect(e4.folder).toBeNull();
    expect(e4.title).toBe('Manifest Title Four');
    const e5 = ep(lib, 'still-unsolved/s1/05');
    expect(e5.status).toBe('in-production');
    expect(e5.ledgerNote).toMatch(/Task 3/);
    expect(ep(lib, 'still-unsolved/s1/03').status).toBe('in-production');
    expect(ep(lib, 'still-unsolved/s1/03').manifest).toBeNull();
    expect(ep(lib, 'still-unsolved/s1/01').ledgerNote).toBeNull();
  });

  test('delivered comes only from an MP4, never from a ledger saying delivered', async () => {
    const ledger = path.join(tmp, 'got-everything-covered/still-unsolved/docs/superpowers/sdd-ep05/progress.md');
    await fs.writeFile(ledger, '# x\nEPISODE DELIVERED\n');
    const lib = await buildLibrary(ctx, { probe });
    expect(ep(lib, 'still-unsolved/s1/05').status).toBe('in-production');
  });

  test('delivered without any manifest or ledger flag (MP4 only)', async () => {
    const lib = await buildLibrary(ctx, { probe });
    expect(ep(lib, 'fern/s1/01').status).toBe('delivered');
  });

  test('empty youtubeDescription is not an error', async () => {
    const f = path.join(tmp, 'output/Got Everything Covered/Fern/Season 1/Ep01 - Why Do Onions Make You Cry/Post copy.txt');
    await fs.writeFile(f, '=== YOUTUBE SHORTS ===\nTitle:\nOnly A Title\n\nDescription:\n\n');
    const lib = await buildLibrary(ctx, { probe });
    const e = ep(lib, 'fern/s1/01');
    expect(e.copy?.ok).toBe(true);
    expect(e.status).toBe('delivered');
    expect(lib.warnings.join()).not.toMatch(/Ep01 - Why/);
  });

  test('ffprobe unavailable gives durationSec null', async () => {
    const lib = await buildLibrary(ctx, { probe: async () => null });
    expect(ep(lib, 'still-unsolved/s1/01').video?.durationSec).toBeNull();
  });

  test('overlay wins over delivered', async () => {
    const lib = await buildLibrary(ctx, {
      probe,
      renders: { 'still-unsolved/s1/01': { state: 'running' }, 'still-unsolved/s1/04': { state: 'queued', done: { lufs: -14, dbtp: -1.5 } } },
    });
    expect(ep(lib, 'still-unsolved/s1/01').status).toBe('rendering');
    expect(ep(lib, 'still-unsolved/s1/04').status).toBe('queued');
    expect(ep(lib, 'still-unsolved/s1/04').loudness).toEqual({ lufs: -14, dbtp: -1.5 });
  });

  test('without deps.renders the overlay comes from .render-status (queue + last done)', async () => {
    await enqueue(tmp, 'still-unsolved/s1/04', { overwrite: false });
    const id = 'still-unsolved/s1/01';
    await writeJsonAtomic(statusPath(tmp, id), {
      ...blankStatus(id), status: 'done', loudness: { lufs: -13.6, dbtp: -1.2, lra: 2.4, targetI: -13, limiter: 0.8 },
    });
    const lib = await buildLibrary(ctx, { probe });
    expect(ep(lib, 'still-unsolved/s1/04').status).toBe('queued');
    expect(ep(lib, id).status).toBe('delivered');
    expect(ep(lib, id).loudness).toEqual({ lufs: -13.6, dbtp: -1.2 });
  });

  test('invalid manifest entry becomes a warning, others survive', async () => {
    const lib = await buildLibrary(ctx, { probe });
    expect(lib.warnings.join('\n')).toMatch(/still-unsolved.*#5.*composition/);
    expect(ep(lib, 'still-unsolved/s1/04').manifest).not.toBeNull();
    expect(() => ep(lib, 'still-unsolved/s1/06')).toThrow();
  });

  test('uploaded flags come from status.json', async () => {
    await fs.writeFile(
      path.join(tmp, 'status.json'),
      JSON.stringify({ 'still-unsolved/s1/01': { youtube: true, facebook: false, updatedAt: 'x' } }),
    );
    const lib = await buildLibrary(ctx, { probe });
    expect(ep(lib, 'still-unsolved/s1/01').uploaded).toEqual({ youtube: true, facebook: false });
    expect(ep(lib, 'still-unsolved/s1/02').uploaded).toEqual({ youtube: false, facebook: false });
  });

  test('corrupt status.json gives a warning and all flags false', async () => {
    await fs.writeFile(path.join(tmp, 'status.json'), '<<<<<<< HEAD\n{}\n=======\n{}\n>>>>>>> x\n');
    const lib = await buildLibrary(ctx, { probe });
    expect(lib.warnings.join()).toMatch(/status\.json/);
    expect(ep(lib, 'still-unsolved/s1/01').uploaded).toEqual({ youtube: false, facebook: false });
  });

  test('probing runs at most 4 at a time', async () => {
    let active = 0;
    let peak = 0;
    const slow = async () => {
      active++;
      peak = Math.max(peak, active);
      await new Promise((r) => setTimeout(r, 15));
      active--;
      return 1;
    };
    await buildLibrary(ctx, { probe: slow });
    expect(peak).toBeGreaterThan(1);
    expect(peak).toBeLessThanOrEqual(4);
  });

  test('a hung probe does not stall the library (timeout gives null duration)', async () => {
    const hang = () => new Promise<number | null>(() => {});
    const t0 = Date.now();
    const lib = await buildLibrary(ctx, { probe: hang, probeTimeoutMs: 30 });
    expect(Date.now() - t0).toBeLessThan(3000);
    expect(ep(lib, 'still-unsolved/s1/01').video?.durationSec).toBeNull();
    expect(ep(lib, 'still-unsolved/s1/01').status).toBe('delivered');
  });

  test('a throwing probe or overlay for one episode warns and the library still loads', async () => {
    const lib = await buildLibrary(ctx, {
      probe: async (abs) => {
        if (abs.includes('Ep01')) throw new Error('probe boom');
        return 59;
      },
    });
    expect(lib.warnings.join('\n')).toMatch(/still-unsolved\/s1\/01.*probe boom/);
    expect(ep(lib, 'still-unsolved/s1/01').status).toBe('delivered');
    expect(ep(lib, 'still-unsolved/s1/02').video?.durationSec).toBe(59);

    const renders = new Proxy({} as Record<string, never>, {
      get(_t, k) {
        if (k === 'still-unsolved/s1/02') throw new Error('overlay boom');
        return undefined;
      },
    });
    const lib2 = await buildLibrary(ctx, { probe, renders });
    expect(lib2.warnings.join('\n')).toMatch(/s1\/02.*overlay boom/);
    expect(ep(lib2, 'still-unsolved/s1/02').status).toBe('in-production');
    expect(ep(lib2, 'still-unsolved/s1/01').status).toBe('delivered');
    expect(lib2.niches).toHaveLength(3);
  });

  test('a 0-byte MP4 is not playable, so the episode is not delivered', async () => {
    const dir = path.join(tmp, SU, 'Ep01 - The Mary Celeste');
    await fs.writeFile(path.join(dir, 'Ep01 - The Mary Celeste.mp4'), '');
    const lib = await buildLibrary(ctx, { probe });
    const e = ep(lib, 'still-unsolved/s1/01');
    expect(e.video).toBeNull();
    expect(e.status).toBe('ready');
  });

  test('desktop.ini and Thumbs.db are ignored', async () => {
    const dir = path.join(tmp, SU, 'Ep03 - Folder Only');
    await fs.writeFile(path.join(dir, 'desktop.ini'), 'x');
    await fs.writeFile(path.join(dir, 'Thumbs.db'), 'x');
    const lib = await buildLibrary(ctx, { probe });
    expect(ep(lib, 'still-unsolved/s1/03').files).toEqual(['Script.md']);
  });

  test('a manifest entry delivered outside the Season/EpNN naming (a special) reads its deliveredFolder', async () => {
    const manifest = path.join(tmp, 'got-everything-covered/still-unsolved/episodes.manifest.json');
    const json = JSON.parse(await fs.readFile(manifest, 'utf8'));
    const special = 'output/Got Everything Covered/Still Unsolved/Specials/The Christmas Case';
    json.episodes.push(
      { id: 'still-unsolved/s0/01', niche: 'still-unsolved', season: 0, number: 1, title: 'The Christmas Case', composition: 'Sp01', entry: 'src/index.ts', rawOutput: 'out/sp01.mp4', deliveredFolder: special },
      // outside the niche's content folder: never read
      { id: 'still-unsolved/s0/02', niche: 'still-unsolved', season: 0, number: 2, title: 'Elsewhere', composition: 'Sp02', entry: 'src/index.ts', rawOutput: 'out/sp02.mp4', deliveredFolder: 'output/Got Everything Covered/Fern/Season 1' },
    );
    await fs.writeFile(manifest, JSON.stringify(json));
    const dir = path.join(tmp, special);
    await fs.mkdir(dir, { recursive: true });
    for (const f of ['Thumbnail.png', 'Script.md', 'YouTube copy.txt']) await fs.writeFile(path.join(dir, f), 'x');
    await fs.writeFile(path.join(dir, 'The Christmas Case.mp4'), 'mp4');
    const lib = await buildLibrary(ctx, { probe });
    const e = ep(lib, 'still-unsolved/s0/01');
    expect(e.folder).toBe(special);
    expect(e.title).toBe('The Christmas Case');
    expect(e.thumbnail).toBe('Thumbnail.png');
    expect(e.scriptFile).toBe('Script.md');
    expect(e.copyFile).toBe('YouTube copy.txt');
    expect(e.video?.name).toBe('The Christmas Case.mp4');
    expect(e.status).toBe('delivered');
    const outside = ep(lib, 'still-unsolved/s0/02');
    expect(outside.folder).toBeNull();
    expect(outside.files).toEqual([]);
    // the numbered seasons are unchanged
    expect(ep(lib, 'still-unsolved/s1/01').folder).toBe(`${SU}/Ep01 - The Mary Celeste`);
  });

  test('deriveStatus table', () => {
    expect(deriveStatus({ hasVideo: true, manifest: true, renderable: true })).toBe('delivered');
    expect(deriveStatus({ hasVideo: false, manifest: true, renderable: true })).toBe('ready');
    expect(deriveStatus({ hasVideo: false, manifest: true, renderable: false })).toBe('in-production');
    expect(deriveStatus({ hasVideo: true, manifest: true, renderable: true, overlay: 'queued' })).toBe('queued');
    expect(deriveStatus({ hasVideo: true, manifest: false, renderable: false, overlay: 'running' })).toBe('rendering');
    expect(deriveStatus({ hasVideo: false, manifest: false, renderable: false })).toBe('in-production');
    // the local MP4 was cleaned up after uploading on every platform of the niche: still delivered
    expect(deriveStatus({ hasVideo: false, manifest: true, renderable: true, uploadedAll: true })).toBe('delivered');
    expect(deriveStatus({ hasVideo: false, manifest: false, renderable: false, uploadedAll: true })).toBe('delivered');
    expect(deriveStatus({ hasVideo: false, manifest: true, renderable: true, uploadedAll: false })).toBe('ready');
    expect(deriveStatus({ hasVideo: false, manifest: true, renderable: true, uploadedAll: true, overlay: 'queued' })).toBe('queued');
  });

  test('an uploaded episode whose MP4 was cleaned up stays delivered (all of the niche platforms required)', async () => {
    // Ep02 is renderable-by-manifest; remove its MP4s to simulate the clean-up.
    const dir = path.join(tmp, SU, 'Ep02 - The Lost Colony of Roanoke');
    for (const f of await fs.readdir(dir)) if (f.endsWith('.mp4')) await fs.rm(path.join(dir, f));
    await fs.writeFile(path.join(tmp, 'status.json'), JSON.stringify({ 'still-unsolved/s1/02': { youtube: true, facebook: false, updatedAt: 't' } }));
    let e = ep(await buildLibrary(ctx, { probe }), 'still-unsolved/s1/02');
    expect(e.video).toBeNull();
    expect(e.status).not.toBe('delivered'); // YouTube alone is not enough on a two-platform niche
    await fs.writeFile(path.join(tmp, 'status.json'), JSON.stringify({ 'still-unsolved/s1/02': { youtube: true, facebook: true, updatedAt: 't' } }));
    e = ep(await buildLibrary(ctx, { probe }), 'still-unsolved/s1/02');
    expect(e.status).toBe('delivered');
    // a YouTube-only niche needs just YouTube
    const yt = { root: tmp, config: validateConfig({ niches: ctx.config.niches.map((n) => (n.slug === 'still-unsolved' ? { ...n, platforms: ['youtube'] } : n)) }) };
    await fs.writeFile(path.join(tmp, 'status.json'), JSON.stringify({ 'still-unsolved/s1/02': { youtube: true, facebook: false, updatedAt: 't' } }));
    expect(ep(await buildLibrary(yt, { probe }), 'still-unsolved/s1/02').status).toBe('delivered');
  });

  test('episodes carry an upload plan; status.json schedule entries are read defensively', async () => {
    await fs.writeFile(
      path.join(tmp, 'status.json'),
      JSON.stringify({
        'still-unsolved/s1/01': { youtube: true, facebook: true, updatedAt: 't', schedule: { episode: '2027-01-09T21:00:00+08:00', short1: '2027-01-11T07:00:00+08:00' } },
        'still-unsolved/s1/02': { youtube: false, facebook: false, updatedAt: 't', schedule: { episode: 'garbage' } },
      }),
    );
    const lib = await buildLibrary(ctx, { probe });
    const e1 = ep(lib, 'still-unsolved/s1/01');
    // no cadence: one manual episode slot; a stray short1 key is ignored for this niche
    expect(e1.plan).toEqual([{ kind: 'episode', label: 'Episode', at: '2027-01-09T21:00:00+08:00', source: 'scheduled', platforms: ['youtube', 'facebook'], uploaded: true }]);
    expect(e1.uploadedShorts).toEqual({});
    expect(ep(lib, 'still-unsolved/s1/02').plan[0]).toMatchObject({ at: null, source: null });
  });

  test('a niche cadence suggests dates from its startDate', async () => {
    const cfg = validateConfig({
      niches: ctx.config.niches.map((n) =>
        n.slug === 'still-unsolved'
          ? { ...n, platforms: ['youtube'], schedule: { cadence: 'weekly', startDate: '2027-01-09', slots: { episode: { weekday: 'sat', time: '21:00', dayOffset: 0 }, short1: { weekday: 'mon', time: '07:00', dayOffset: 2 } } } }
          : n,
      ),
    });
    const lib = await buildLibrary({ root: tmp, config: cfg }, { probe });
    // only the niche with a schedule is flagged, so only its cards put the episode controls on the plan row
    expect(lib.niches.map((n) => [n.slug, n.scheduled])).toEqual(lib.niches.map((n) => [n.slug, n.slug === 'still-unsolved']));
    const e2 = ep(lib, 'still-unsolved/s1/02');
    expect(e2.plan.map((s) => [s.kind, s.at, s.source])).toEqual([
      ['episode', '2027-01-16T21:00:00+08:00', 'suggested'],
      ['short1', '2027-01-18T07:00:00+08:00', 'suggested'],
    ]);
  });
});

// keep import used for the corrupt-store contract
void StatusFileCorruptError;
