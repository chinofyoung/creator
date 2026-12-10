import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, test } from 'vitest';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { cancelRender, enqueueRender, openEpisodeFolder, openFolderCommand, trashEpisode, TrashFollowUpError } from '@/lib/api/actions';
import { resolveEpisode, resolveEpisodeFile, validateId } from '@/lib/api/files';
import { checkRequest } from '@/lib/api/guard';
import { parseRange } from '@/lib/api/range';
import { enqueue, readQueue } from '@/lib/render/queue';
import { blankStatus, statusPath, writeJsonAtomic } from '@/lib/render/status';
import { setSchedule, setShortUploaded, setUploaded } from '@/lib/statusStore';
import { EP01_FOLDER, makeRenderRoot } from './helpers/renderFixture';
import type { Ctx } from '@/lib/types';

const ID = 'still-unsolved/s1/01';
const MP4 = 'Ep01 - The Mary Celeste.mp4';
let root: string;
let ctx: Ctx;
let epDir: string;
const trashed: string[][] = [];
const fakeTrash = async (p: string[]) => { trashed.push(p); };

beforeEach(async () => {
  trashed.length = 0;
  ({ root, ctx } = await makeRenderRoot());
  epDir = path.join(root, EP01_FOLDER);
});
afterEach(() => fsp.rm(root, { recursive: true, force: true }));

const req = (method: string, h: Record<string, string>) => ({ method, headers: new Headers(h) });

describe('parseRange', () => {
  test('cases', () => {
    expect(parseRange('bytes=0-99', 1000)).toEqual({ start: 0, end: 99 });
    expect(parseRange('bytes=500-', 1000)).toEqual({ start: 500, end: 999 });
    expect(parseRange('bytes=-100', 1000)).toEqual({ start: 900, end: 999 });
    expect(parseRange('bytes=-5000', 1000)).toEqual({ start: 0, end: 999 });
    expect(parseRange('bytes=0-5000', 1000)).toEqual({ start: 0, end: 999 });
    expect(parseRange('bytes=2000-', 1000)).toBe('unsatisfiable');
    expect(parseRange('bytes=1000-', 1000)).toBe('unsatisfiable');
    expect(parseRange('bytes=50-10', 1000)).toBe('unsatisfiable');
    expect(parseRange('bytes=-0', 1000)).toBe('unsatisfiable');
    expect(parseRange('bytes=-', 1000)).toBe('unsatisfiable');
    expect(parseRange('bytes=0-1,5-6', 1000)).toBe('unsatisfiable');
    expect(parseRange('bytes=abc', 1000)).toBe('unsatisfiable');
    expect(parseRange('bytes=0-', 0)).toBe('unsatisfiable');
    expect(parseRange('items=0-5', 1000)).toBeNull();
    expect(parseRange(null, 1000)).toBeNull();
  });
});

describe('checkRequest', () => {
  test('Origin and Host', () => {
    expect(checkRequest(req('POST', { host: '127.0.0.1:3333' })).ok).toBe(false); // no Origin
    expect(checkRequest(req('POST', { host: '127.0.0.1:3333', origin: 'http://evil.com' })).ok).toBe(false);
    expect(checkRequest(req('POST', { host: '127.0.0.1:3333', origin: 'http://127.0.0.1:3334' })).ok).toBe(false);
    expect(checkRequest(req('GET', { host: 'evil.com:3333' })).ok).toBe(false); // rebinding
    expect(checkRequest(req('GET', {})).ok).toBe(false); // no Host
    expect(checkRequest(req('POST', { host: 'evil.com', origin: 'http://localhost:3333' })).ok).toBe(false);
    expect(checkRequest(req('POST', { host: 'localhost:3333', origin: 'http://localhost:3333' })).ok).toBe(true);
    expect(checkRequest(req('GET', { host: '127.0.0.1:3333' })).ok).toBe(true);
    expect(checkRequest(req('GET', { host: 'x:1' }), ['x:1']).ok).toBe(true);
  });
});

describe('ids and files', () => {
  test('validateId requires canonical form', () => {
    expect(validateId(ID).number).toBe(1);
    for (const bad of ['still-unsolved/s01/01', 'still-unsolved/s1/001', '../../x/s1/01', 'still-unsolved/s1/../../01', '', 5, null, 'a/s1/01\n'])
      expect(() => validateId(bad)).toThrow();
  });

  test('resolveEpisode rejects ids that do not parse, point outside, or are unknown', async () => {
    for (const bad of ['../../x/s1/01', 'still-unsolved/s1/../../01', 'still-unsolved/s01/01', 'nope/s1/01', 'still-unsolved/s1/99'])
      await expect(resolveEpisode(ctx, bad)).rejects.toThrow();
    const r = await resolveEpisode(ctx, ID);
    expect(r.folderAbs).toBe(epDir);
  });

  test('resolveEpisode rejects a folder that is a symlink out of the content root', async () => {
    const outside = path.join(root, 'outside');
    await fsp.mkdir(outside);
    const link = path.join(path.dirname(epDir), 'Ep09 - Linked');
    await fsp.symlink(outside, link);
    await expect(resolveEpisode(ctx, 'still-unsolved/s1/09')).rejects.toThrow(/outside/);
  });

  test('resolveEpisodeFile rejects traversal and symlink escape', async () => {
    for (const n of ['../Script.md', '/etc/passwd', 'a/b.txt', '.DS_Store', '', 'a\\b.txt', '._x.txt'])
      await expect(resolveEpisodeFile(ctx, ID, n, ['.md', '.txt'])).rejects.toThrow();
    await fsp.writeFile(path.join(root, 'status.json'), '{}');
    await fsp.symlink(path.join(root, 'status.json'), path.join(epDir, 'evil.txt'));
    await expect(resolveEpisodeFile(ctx, ID, 'evil.txt', ['.txt'])).rejects.toThrow(/outside/);
    await expect(resolveEpisodeFile(ctx, ID, MP4, ['.txt'])).rejects.toThrow(/type/);
    expect(await resolveEpisodeFile(ctx, ID, 'Script.md', ['.md'])).toBe(path.join(epDir, 'Script.md'));
    expect(await resolveEpisodeFile(ctx, ID, 'SCRIPT.MD'.replace('SCRIPT', 'Script'), ['.md'])).toBeTruthy();
  });
});

describe('trashEpisode', () => {
  test('folder: trashes exactly the folder and removes a status entry with nothing uploaded or scheduled', async () => {
    await setUploaded(root, ID, 'youtube', false);
    await setUploaded(root, 'still-unsolved/s1/02', 'youtube', true);
    const r = await trashEpisode(ctx, ID, null, fakeTrash);
    expect(trashed).toEqual([[epDir]]);
    expect(r.trashed).toEqual([EP01_FOLDER]);
    const st = JSON.parse(await fsp.readFile(path.join(root, 'status.json'), 'utf8'));
    expect(Object.keys(st)).toEqual(['still-unsolved/s1/02']);
  });

  test('folder: keeps the status entry (flags and schedule) while anything is uploaded or scheduled', async () => {
    const read = async () => JSON.parse(await fsp.readFile(path.join(root, 'status.json'), 'utf8'));
    // uploaded on all platforms, with a schedule
    await setUploaded(root, ID, 'youtube', true);
    await setUploaded(root, ID, 'facebook', true);
    await setSchedule(root, ID, 'episode', '2027-01-09T21:00:00+08:00');
    await trashEpisode(ctx, ID, null, fakeTrash);
    expect((await read())[ID]).toMatchObject({ youtube: true, facebook: true, schedule: { episode: '2027-01-09T21:00:00+08:00' } });
    // nothing uploaded, but scheduled
    await fsp.rm(path.join(root, 'status.json'));
    await setSchedule(root, ID, 'episode', '2027-01-16T21:00:00+08:00');
    await trashEpisode(ctx, ID, null, fakeTrash);
    expect((await read())[ID].schedule).toEqual({ episode: '2027-01-16T21:00:00+08:00' });
    // only a Short uploaded
    await fsp.rm(path.join(root, 'status.json'));
    await setShortUploaded(root, ID, 'short1', true);
    await trashEpisode(ctx, ID, null, fakeTrash);
    expect((await read())[ID].uploadedShorts).toEqual({ short1: true });
    // everything cleared: dropped
    await setShortUploaded(root, ID, 'short1', false);
    await trashEpisode(ctx, ID, null, fakeTrash);
    expect(Object.keys(await read())).toEqual([]);
  });

  test('file: trashes only that file, status kept', async () => {
    await setUploaded(root, ID, 'facebook', true);
    const r = await trashEpisode(ctx, ID, 'Script.md', fakeTrash);
    expect(trashed).toEqual([[path.join(epDir, 'Script.md')]]);
    expect(r.trashed).toEqual([`${EP01_FOLDER}/Script.md`]);
    expect(Object.keys(JSON.parse(await fsp.readFile(path.join(root, 'status.json'), 'utf8')))).toEqual([ID]);
  });

  test('file: refuses traversal, junk and symlinks', async () => {
    await fsp.symlink(path.join(epDir, 'Script.md'), path.join(epDir, 'link.md'));
    for (const n of ['../Script.md', '.DS_Store', 'link.md', '/etc/hosts'])
      await expect(trashEpisode(ctx, ID, n, fakeTrash)).rejects.toThrow();
    expect(trashed).toEqual([]);
  });

  test('refuses while rendering (running queue item, or a live active status)', async () => {
    await enqueue(root, ID, { overwrite: false });
    await trashEpisode(ctx, ID, null, fakeTrash); // only waiting: allowed
    expect(trashed).toHaveLength(1);
    trashed.length = 0;
    const q = path.join(root, '.render-status', 'queue.json');
    const j = JSON.parse(await fsp.readFile(q, 'utf8'));
    j.items[0].state = 'running';
    await fsp.writeFile(q, JSON.stringify(j));
    await expect(trashEpisode(ctx, ID, null, fakeTrash)).rejects.toThrow(/rendering/);
    await expect(trashEpisode(ctx, ID, 'Script.md', fakeTrash)).rejects.toThrow(/rendering/);
    expect(trashed).toEqual([]);
  });

  test('a corrupt status.json blocks the folder trash and is left untouched', async () => {
    const bad = '<<<<<<< HEAD\n{}\n';
    await fsp.writeFile(path.join(root, 'status.json'), bad);
    await expect(trashEpisode(ctx, ID, null, fakeTrash)).rejects.toThrow(/status\.json/);
    expect(trashed).toEqual([]);
    expect(await fsp.readFile(path.join(root, 'status.json'), 'utf8')).toBe(bad);
  });

  test('a failing status write is reported with what was trashed', async () => {
    await setUploaded(root, ID, 'youtube', false); // nothing uploaded: the entry is removed, so a write happens
    // make the atomic write fail: a directory where the tmp file would go
    await fsp.mkdir(path.join(root, `status.json.tmp-${process.pid}`));
    const p = trashEpisode(ctx, ID, null, fakeTrash);
    await expect(p).rejects.toBeInstanceOf(TrashFollowUpError);
    await p.catch((e: TrashFollowUpError) => expect(e.trashed).toEqual([EP01_FOLDER]));
    expect(trashed).toHaveLength(1);
  });
});

describe('open folder', () => {
  test('openFolderCommand per platform', () => {
    expect(openFolderCommand('darwin', '/a b')).toEqual(['open', ['/a b']]);
    expect(openFolderCommand('win32', 'C:\\a')).toEqual(['explorer', ['C:\\a']]);
    expect(openFolderCommand('linux', '/a')).toEqual(['xdg-open', ['/a']]);
  });
  test('resolves the folder from the id and spawns an argument array', async () => {
    const calls: unknown[][] = [];
    const spawn = ((cmd: string, args: string[], opts: unknown) => {
      calls.push([cmd, args, opts]);
      return { on() {}, unref() {} };
    }) as never;
    await openEpisodeFolder(ctx, ID, { spawn, platform: 'darwin' });
    expect(calls).toEqual([['open', [epDir], { detached: true, stdio: 'ignore', windowsHide: false }]]);
    await expect(openEpisodeFolder(ctx, '../../etc/s1/01', { spawn })).rejects.toThrow();
    expect(calls).toHaveLength(1);
  });
});

describe('enqueueRender', () => {
  test('asks to confirm when delivered exists, reporting uploaded flags', async () => {
    await setUploaded(root, ID, 'youtube', true);
    const r = await enqueueRender(ctx, ID, false);
    expect(r).toEqual({ needsConfirm: true, deliveredFile: `${EP01_FOLDER}/${MP4}`, uploaded: { youtube: true, facebook: false } });
    expect((await readQueue(root)).items).toEqual([]);
    expect(await enqueueRender(ctx, ID, true)).toEqual({ queued: true, position: 1 });
    expect((await readQueue(root)).items[0].overwrite).toBe(true);
  });
  test('queues a not-yet-delivered renderable episode', async () => {
    expect(await enqueueRender(ctx, 'still-unsolved/s1/04', false)).toEqual({ queued: true, position: 1 });
  });
  test('rejects non-renderable and unknown ids', async () => {
    for (const id of ['still-unsolved/s1/05', 'still-unsolved/s1/06', 'still-unsolved/s1/77', 'fern/s1/01', 'x/s1/01']) {
      expect(await enqueueRender(ctx, id, true)).toHaveProperty('error');
    }
    expect((await readQueue(root)).items).toEqual([]);
  });
  test('a corrupt status.json surfaces instead of being treated as unset', async () => {
    await fsp.writeFile(path.join(root, 'status.json'), 'nope');
    await expect(enqueueRender(ctx, ID, false)).rejects.toThrow();
  });
});

describe('cancelRender', () => {
  const live = (id: string, status: string) =>
    writeJsonAtomic(statusPath(root, id), { ...blankStatus(id), status, pid: process.pid, childPid: 4242 });
  test('removes a waiting item', async () => {
    await enqueue(root, ID, { overwrite: false });
    expect(await cancelRender(ctx, ID)).toEqual({ ok: true });
    expect((await readQueue(root)).items).toEqual([]);
  });
  test('flags and kills a running item', async () => {
    await enqueue(root, ID, { overwrite: false });
    const q = path.join(root, '.render-status', 'queue.json');
    const j = JSON.parse(await fsp.readFile(q, 'utf8'));
    j.items[0].state = 'running';
    await fsp.writeFile(q, JSON.stringify(j));
    await live(ID, 'rendering');
    await fsp.writeFile(path.join(root, '.render-status', 'worker.lock'), JSON.stringify({ pid: process.pid, updatedAt: new Date().toISOString() }));
    const killed: number[] = [];
    expect(await cancelRender(ctx, ID, { kill: async (p) => { killed.push(p); }, alive: () => true })).toEqual({ ok: true });
    expect(killed).toEqual([4242]);
    expect((await readQueue(root)).items[0].cancelRequested).toBe(true);
  });
  test('Remove on a running item whose worker died (kill -9) drops it from the queue', async () => {
    await enqueue(root, ID, { overwrite: false });
    const q = path.join(root, '.render-status', 'queue.json');
    const j = JSON.parse(await fsp.readFile(q, 'utf8'));
    j.items[0].state = 'running';
    await fsp.writeFile(q, JSON.stringify(j));
    await writeJsonAtomic(statusPath(root, ID), { ...blankStatus(ID), status: 'rendering', pid: 999_999_9, childPid: 4242 });
    await fsp.writeFile(path.join(root, '.render-status', 'worker.lock'), JSON.stringify({ pid: 999_999_9, updatedAt: new Date().toISOString() }));
    const killed: number[] = [];
    expect(await cancelRender(ctx, ID, { kill: async (p) => { killed.push(p); } })).toEqual({ ok: true });
    expect((await readQueue(root)).items).toEqual([]);
    expect(killed).toEqual([]);
  });
  test('delivering: 409 "can\'t cancel", nothing flagged or killed', async () => {
    await enqueue(root, ID, { overwrite: false });
    await live(ID, 'delivering');
    const killed: number[] = [];
    const r = await cancelRender(ctx, ID, { kill: async (p) => { killed.push(p); }, alive: () => true });
    expect(r).toMatchObject({ ok: false, status: 409 });
    expect((r as { error: string }).error).toMatch(/can't cancel/i);
    expect(killed).toEqual([]);
    expect((await readQueue(root)).items[0].cancelRequested).toBeUndefined();
  });
  test('nothing to cancel: 404; stale status alone: 404', async () => {
    expect(await cancelRender(ctx, ID)).toMatchObject({ ok: false, status: 404 });
    await live(ID, 'rendering');
    expect(await cancelRender(ctx, ID, { alive: () => false })).toMatchObject({ ok: false, status: 404 });
  });
});

// ---- route handlers, against a temp repo, with no real trash/open/spawn reached ----
describe('route handlers', () => {
  let rroot: string;
  const H = { host: '127.0.0.1:3333' };
  const P = { host: '127.0.0.1:3333', origin: 'http://127.0.0.1:3333', 'content-type': 'application/json' };
  const url = (p: string) => `http://127.0.0.1:3333${p}`;
  const q = (id: string, name: string) => `?id=${encodeURIComponent(id)}&name=${encodeURIComponent(name)}`;
  const BIG = 'Ep01 - The Mary Celeste.mp4';
  const saved = { r: process.env.CREATOR_ROOT, c: process.env.CREATOR_CONFIG };

  beforeAll(async () => {
    ({ root: rroot } = await makeRenderRoot());
    process.env.CREATOR_ROOT = rroot;
    process.env.CREATOR_CONFIG = 'creator.config.json';
    const f = path.join(rroot, EP01_FOLDER, BIG);
    await fsp.writeFile(f, Buffer.from(Array.from({ length: 1000 }, (_, i) => i % 256)));
    await fsp.writeFile(path.join(rroot, EP01_FOLDER, 'Big.txt'), 'x'.repeat(1_048_577));
    // Give weird-history a weekly cadence with Shorts, so the schedule routes have a niche with all slot kinds.
    const cfgFile = path.join(rroot, 'creator.config.json');
    const cfg = JSON.parse(await fsp.readFile(cfgFile, 'utf8'));
    cfg.niches[1].platforms = ['youtube'];
    cfg.niches[1].schedule = {
      cadence: 'weekly',
      slots: {
        episode: { weekday: 'sat', time: '21:00', dayOffset: 0 },
        short1: { weekday: 'mon', time: '07:00', dayOffset: 2 },
      },
    };
    await fsp.writeFile(cfgFile, JSON.stringify(cfg));
  });
  afterAll(async () => {
    process.env.CREATOR_ROOT = saved.r;
    process.env.CREATOR_CONFIG = saved.c;
    if (saved.r === undefined) delete process.env.CREATOR_ROOT;
    if (saved.c === undefined) delete process.env.CREATOR_CONFIG;
    await fsp.rm(rroot, { recursive: true, force: true });
  });

  test('media: 200, 206 slice, open-ended, suffix, 416', async () => {
    const { GET } = await import('@/app/api/media/route');
    const get = (range?: string, id = ID, name = BIG) =>
      GET(new Request(url(`/api/media${q(id, name)}`), { headers: { ...H, ...(range ? { range } : {}) } }));
    let r = await get();
    expect(r.status).toBe(200);
    expect(r.headers.get('accept-ranges')).toBe('bytes');
    expect(r.headers.get('content-type')).toBe('video/mp4');
    expect((await r.arrayBuffer()).byteLength).toBe(1000);
    r = await get('bytes=10-19');
    expect(r.status).toBe(206);
    expect(r.headers.get('content-range')).toBe('bytes 10-19/1000');
    expect([...new Uint8Array(await r.arrayBuffer())]).toEqual([10, 11, 12, 13, 14, 15, 16, 17, 18, 19]);
    r = await get('bytes=990-');
    expect(r.headers.get('content-range')).toBe('bytes 990-999/1000');
    expect((await r.arrayBuffer()).byteLength).toBe(10);
    r = await get('bytes=-4');
    expect(r.status).toBe(206);
    expect([...new Uint8Array(await r.arrayBuffer())]).toEqual([(996) % 256, (997) % 256, (998) % 256, (999) % 256]);
    r = await get('bytes=1000-');
    expect(r.status).toBe(416);
    expect(r.headers.get('content-range')).toBe('bytes */1000');
    expect((await get('bytes=zzz')).status).toBe(416);
  });

  test('media and text: bad ids, names, hosts', async () => {
    const m = await import('@/app/api/media/route');
    const t = await import('@/app/api/text/route');
    expect((await m.GET(new Request(url(`/api/media${q(ID, BIG)}`), { headers: { host: 'evil.com:3333' } }))).status).toBe(403);
    expect((await m.GET(new Request(url(`/api/media${q('../../x/s1/01', BIG)}`), { headers: H }))).status).toBe(400);
    expect((await m.GET(new Request(url(`/api/media${q(ID, '../status.json')}`), { headers: H }))).status).toBe(400);
    expect((await m.GET(new Request(url(`/api/media${q(ID, 'Script.md')}`), { headers: H }))).status).toBe(400);
    const ok = await t.GET(new Request(url(`/api/text${q(ID, 'Script.md')}`), { headers: H }));
    expect(ok.status).toBe(200);
    expect(ok.headers.get('content-type')).toBe('text/plain; charset=utf-8');
    expect((await t.GET(new Request(url(`/api/text${q(ID, 'Big.txt')}`), { headers: H }))).status).toBe(413);
    expect((await t.GET(new Request(url(`/api/text${q(ID, BIG)}`), { headers: H }))).status).toBe(400);
    expect((await t.GET(new Request(url(`/api/text${q(ID, '.DS_Store')}`), { headers: H }))).status).toBe(400);
  });

  test('every route rejects a bad Origin/Host before doing anything', async () => {
    const mods = {
      library: await import('@/app/api/library/route'),
      upload: await import('@/app/api/upload/route'),
      open: await import('@/app/api/open/route'),
      trash: await import('@/app/api/trash/route'),
      renders: await import('@/app/api/renders/route'),
      cancel: await import('@/app/api/renders/cancel/route'),
      resume: await import('@/app/api/renders/resume/route'),
      schedule: await import('@/app/api/schedule/route'),
      uploadShort: await import('@/app/api/upload-short/route'),
    };
    const body = JSON.stringify({ id: ID, confirm: true, platform: 'youtube', value: true });
    const post = (p: string, h: Record<string, string>) => new Request(url(p), { method: 'POST', headers: h, body });
    const bads: Record<string, string>[] = [{ host: '127.0.0.1:3333' }, { host: '127.0.0.1:3333', origin: 'http://evil.com' }, { host: 'evil.com', origin: 'http://127.0.0.1:3333' }];
    for (const h of bads) {
      expect((await mods.upload.POST(post('/api/upload', h))).status).toBe(403);
      expect((await mods.schedule.POST(post('/api/schedule', h))).status).toBe(403);
      expect((await mods.uploadShort.POST(post('/api/upload-short', h))).status).toBe(403);
      expect((await mods.open.POST(post('/api/open', h))).status).toBe(403);
      expect((await mods.trash.POST(post('/api/trash', h))).status).toBe(403);
      expect((await mods.renders.POST(post('/api/renders', h))).status).toBe(403);
      expect((await mods.cancel.POST(post('/api/renders/cancel', h))).status).toBe(403);
      expect((await mods.resume.POST(post('/api/renders/resume', h))).status).toBe(403);
    }
    expect((await mods.library.GET(new Request(url('/api/library'), { headers: { host: 'evil.com:3333' } }))).status).toBe(403);
    expect((await mods.renders.GET(new Request(url('/api/renders'), { headers: { host: 'evil.com:3333' } }))).status).toBe(403);
    // trash needs confirm: true even from a good origin (and never reaches the real Trash here)
    const noConfirm = new Request(url('/api/trash'), { method: 'POST', headers: P, body: JSON.stringify({ id: ID }) });
    expect((await mods.trash.POST(noConfirm)).status).toBe(400);
    await fsp.access(path.join(rroot, EP01_FOLDER));
  });

  test('upload: toggles, validates, and 409s on a corrupt status.json', async () => {
    const { POST } = await import('@/app/api/upload/route');
    const call = (b: unknown) => POST(new Request(url('/api/upload'), { method: 'POST', headers: P, body: JSON.stringify(b) }));
    const ok = await call({ id: ID, platform: 'youtube', value: true });
    expect(ok.status).toBe(200);
    expect(await ok.json()).toMatchObject({ youtube: true, facebook: false });
    expect((await call({ id: ID, platform: 'tiktok', value: true })).status).toBe(400);
    expect((await call({ id: ID, platform: 'youtube', value: 'yes' })).status).toBe(400);
    expect((await call({ id: 'still-unsolved/s01/01', platform: 'youtube', value: true })).status).toBe(400);
    expect((await call({ id: 'still-unsolved/s1/99', platform: 'youtube', value: true })).status).toBe(400);
    const bad = '<<<<<<< HEAD\n';
    await fsp.writeFile(path.join(rroot, 'status.json'), bad);
    const r = await call({ id: ID, platform: 'youtube', value: false });
    expect(r.status).toBe(409);
    expect((await r.json()).error).toMatch(/status\.json is corrupt/);
    expect(await fsp.readFile(path.join(rroot, 'status.json'), 'utf8')).toBe(bad);
    await fsp.rm(path.join(rroot, 'status.json'));
  });

  test('schedule: sets, normalizes, clears, and validates id / kind / ISO', async () => {
    const { POST } = await import('@/app/api/schedule/route');
    const call = (b: unknown) => POST(new Request(url('/api/schedule'), { method: 'POST', headers: P, body: JSON.stringify(b) }));
    const ok = await call({ id: ID, kind: 'episode', at: '2027-01-09T13:00:00Z' });
    expect(ok.status).toBe(200);
    expect(await ok.json()).toMatchObject({ schedule: { episode: '2027-01-09T21:00:00+08:00' } });
    const st = JSON.parse(await fsp.readFile(path.join(rroot, 'status.json'), 'utf8'));
    expect(st[ID].schedule).toEqual({ episode: '2027-01-09T21:00:00+08:00' });
    // bad ISO: no offset, impossible date, not a string
    expect((await call({ id: ID, kind: 'episode', at: '2027-01-09T21:00:00' })).status).toBe(400);
    expect((await call({ id: ID, kind: 'episode', at: '2027-02-30T21:00:00+08:00' })).status).toBe(400);
    expect((await call({ id: ID, kind: 'episode', at: 12 })).status).toBe(400);
    expect((await call({ id: ID, kind: 'episode' })).status).toBe(400); // at must be given (null to clear)
    // unknown kind, and a kind this niche has no slot for
    expect((await call({ id: ID, kind: 'short9', at: null })).status).toBe(400);
    expect((await call({ id: ID, kind: 'short1', at: '2027-01-11T07:00:00+08:00' })).status).toBe(400);
    // unknown / malformed id
    expect((await call({ id: 'still-unsolved/s1/99', kind: 'episode', at: null })).status).toBe(400);
    expect((await call({ id: '../x/s1/01', kind: 'episode', at: null })).status).toBe(400);
    expect((await call({ id: 'nope/s1/01', kind: 'episode', at: null })).status).toBe(400);
    // Shorts on a niche that has them
    const wh = await call({ id: 'weird-history/longform/01', kind: 'short1', at: '2027-01-11T07:00:00+08:00' });
    expect(wh.status).toBe(200);
    // clear
    const cleared = await call({ id: ID, kind: 'episode', at: null });
    expect(cleared.status).toBe(200);
    expect((await cleared.json()).schedule).toBeUndefined();
    await fsp.rm(path.join(rroot, 'status.json'));
  });

  test('upload-short: toggles a Short flag; rejects bad kinds, values and ids', async () => {
    const { POST } = await import('@/app/api/upload-short/route');
    const call = (b: unknown) => POST(new Request(url('/api/upload-short'), { method: 'POST', headers: P, body: JSON.stringify(b) }));
    const ok = await call({ id: 'weird-history/longform/01', kind: 'short1', value: true });
    expect(ok.status).toBe(200);
    expect(await ok.json()).toMatchObject({ uploadedShorts: { short1: true } });
    expect((await call({ id: 'weird-history/longform/01', kind: 'episode', value: true })).status).toBe(400);
    expect((await call({ id: 'weird-history/longform/01', kind: 'short2', value: true })).status).toBe(400); // not configured
    expect((await call({ id: 'weird-history/longform/01', kind: 'short1', value: 'yes' })).status).toBe(400);
    expect((await call({ id: ID, kind: 'short1', value: true })).status).toBe(400); // still-unsolved has no Shorts slots
    expect((await call({ id: 'weird-history/longform/99', kind: 'short1', value: true })).status).toBe(400);
    const lib = await (await import('@/app/api/library/route')).GET(new Request(url('/api/library'), { headers: H }));
    const body = await lib.json();
    const e = body.niches[1].seasons.flatMap((s: { episodes: unknown[] }) => s.episodes).find((x: { id: string }) => x.id === 'weird-history/longform/01');
    expect(e.plan.map((s: { kind: string; uploaded: boolean }) => [s.kind, s.uploaded])).toEqual([['episode', false], ['short1', true]]);
    await fsp.rm(path.join(rroot, 'status.json'));
  });

  test('library, renders status and POST renders (needsConfirm / not renderable)', async () => {
    const lib = await import('@/app/api/library/route');
    const rn = await import('@/app/api/renders/route');
    const l = await lib.GET(new Request(url('/api/library'), { headers: H }));
    expect(l.status).toBe(200);
    expect(Object.keys(await l.json())).toContain('niches');
    const s = await rn.GET(new Request(url('/api/renders'), { headers: H }));
    expect(await s.json()).toMatchObject({ workerAlive: false, paused: false, queue: [], statuses: [] });
    const post = (b: unknown) => rn.POST(new Request(url('/api/renders'), { method: 'POST', headers: P, body: JSON.stringify(b) }));
    const c = await post({ id: ID });
    expect(c.status).toBe(409);
    expect(await c.json()).toMatchObject({ needsConfirm: true });
    expect((await post({ id: 'still-unsolved/s1/05' })).status).toBe(400);
    expect((await post({ id: '../x/s1/01' })).status).toBe(400);
    expect((await post('not an object' as never)).status).toBe(400);
  });
});

describe('streamFile', () => {
  test('cancel mid-stream destroys the file stream; no uncaught errors; full read works', async () => {
    const { streamFile } = await import('@/lib/api/actions');
    const { createReadStream } = await import('node:fs');
    const f = path.join(os.tmpdir(), `stream-${process.pid}.bin`);
    await fsp.writeFile(f, Buffer.alloc(4 * 1024 * 1024, 7));
    const errs: unknown[] = [];
    const onU = (e: unknown) => errs.push(e);
    process.on('uncaughtException', onU);
    process.on('unhandledRejection', onU);
    try {
      let src!: ReturnType<typeof createReadStream>;
      const open = (p: string, o: { start: number; end: number }) => (src = createReadStream(p, { ...o, highWaterMark: 16 * 1024 }));
      const reader = streamFile(f, 10, 4 * 1024 * 1024 - 1, open).getReader();
      expect((await reader.read()).value!.byteLength).toBeGreaterThan(0);
      await reader.cancel();
      await new Promise((r) => setTimeout(r, 100));
      expect(src.destroyed).toBe(true);
      // a read stream that errors closes the body quietly
      const bad = streamFile(path.join(os.tmpdir(), 'nope-missing.bin'), 0, 9).getReader();
      expect((await bad.read()).done).toBe(true);
      // complete read
      const r2 = streamFile(f, 0, 99).getReader();
      let n = 0;
      for (;;) { const x = await r2.read(); if (x.done) break; n += x.value.byteLength; }
      expect(n).toBe(100);
      await new Promise((r) => setTimeout(r, 50));
      expect(errs).toEqual([]);
    } finally {
      process.off('uncaughtException', onU);
      process.off('unhandledRejection', onU);
      await fsp.rm(f, { force: true });
    }
  });
});
