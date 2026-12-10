import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, test } from 'vitest';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { cancelRender, enqueueRender } from '@/lib/api/actions';
import { buildLibrary, deriveShortStatus } from '@/lib/library';
import { loadManifest } from '@/lib/manifest';
import { jobId, parseJobId } from '@/lib/parse/names';
import { resolveJob, runPipeline, type PipelineDeps } from '@/lib/render/pipeline';
import { enqueue, readQueue, renderOverlay } from '@/lib/render/queue';
import { readAllStatuses, readStatusFile, statusPath } from '@/lib/render/status';
import { runWorker } from '@/lib/render/worker';
import { setShortUploaded } from '@/lib/statusStore';
import type { Ctx, Episode, ManifestEntry, NicheSchedule } from '@/lib/types';
import { jobTitle } from '@/lib/view';
import { EP01_FOLDER, PROJECT, ep01, fakeRunner, makeRenderRoot } from './helpers/renderFixture';

const ID = 'still-unsolved/s1/01';
const SHORT1 = `${ID}#short1`;
const SCHEDULE: NicheSchedule = {
  cadence: 'weekly',
  slots: {
    episode: { weekday: 'sat', time: '21:00', dayOffset: 0 },
    short1: { weekday: 'mon', time: '07:00', dayOffset: 2, label: 'Teaser Short' },
    short2: { weekday: 'wed', time: '07:00', dayOffset: 4, label: '"Pip Asks" Short' },
  },
};
const MASTERING = { mode: 'linear', targetI: -16, tp: -1.5, limiterStart: null, accept: [-17, -15], preview: 'small720', faststart: true } as const;

let root: string;
let ctx: Ctx;
let setEntries: (e: Partial<ManifestEntry>[]) => Promise<void>;
const abs = (rel: string) => path.join(root, rel);

/** still-unsolved gets a cadence with Short 1 and Short 2, and the project registers Ep01Short. */
async function withShorts(r: Awaited<ReturnType<typeof makeRenderRoot>>) {
  const c: Ctx = { root: r.root, config: { niches: r.ctx.config.niches.map((n) => (n.slug === 'still-unsolved' ? { ...n, schedule: SCHEDULE } : n)) } };
  await fsp.appendFile(path.join(r.root, PROJECT, 'src/Root.tsx'), '\nexport const S = () => <Composition id="Ep01Short" />;\n');
  return c;
}

const short1 = (over: Record<string, unknown> = {}) => ({
  kind: 'short1', composition: 'Ep01Short', rawOutput: 'out/ep01-short1.mp4', deliveredFile: 'Short 1 - Who Made Everything.mp4', ...over,
});

beforeEach(async () => {
  const r = await makeRenderRoot();
  root = r.root;
  setEntries = r.setEntries;
  ctx = await withShorts(r);
});
afterEach(() => fsp.rm(root, { recursive: true, force: true }));

describe('job ids', () => {
  test('episode ids are their own job id; a Short job is <episodeId>#<kind>', () => {
    expect(jobId(ID)).toBe(ID);
    expect(jobId(ID, null)).toBe(ID);
    expect(jobId(ID, 'short1')).toBe(SHORT1);
    expect(parseJobId(ID)).toEqual({ episodeId: ID, niche: 'still-unsolved', season: 1, number: 1, short: null });
    expect(parseJobId(SHORT1)).toEqual({ episodeId: ID, niche: 'still-unsolved', season: 1, number: 1, short: 'short1' });
    for (const bad of [`${ID}#short4`, `${ID}#episode`, `${ID}#`, `${ID}#short1#short2`, '#short1', 'x/s1/1#short1']) {
      expect(parseJobId(bad)).toBeNull();
    }
  });

  test('the queue and status files accept Short job ids and reject unknown kinds', async () => {
    expect(await enqueue(root, SHORT1, { overwrite: false })).toEqual({ position: 1, already: false });
    expect(await enqueue(root, ID, { overwrite: false })).toEqual({ position: 2, already: false });
    expect((await readQueue(root)).items.map((i) => i.id)).toEqual([SHORT1, ID]);
    await expect(enqueue(root, `${ID}#short9`, { overwrite: false })).rejects.toThrow();
    expect(statusPath(root, SHORT1)).toBe(path.join(root, '.render-status', 'still-unsolved', 's1', '01#short1.json'));
    expect(() => statusPath(root, `${ID}#nope`)).toThrow();
    // The overlay keys Short jobs by their own id, so the episode's status is untouched.
    const ov = await renderOverlay(root);
    expect(ov[SHORT1]).toEqual({ state: 'queued' });
    expect(ov[ID]).toEqual({ state: 'queued' });
  });
});

describe('manifest shorts', () => {
  test('valid shorts are kept; optional fields pass through', async () => {
    await setEntries([ep01({ shorts: [short1({ mastering: MASTERING, previewOutput: 'out/ep01-short1-preview.mp4' })] } as never)]);
    const { entries, warnings } = await loadManifest(ctx, ctx.config.niches[0]);
    expect(warnings).toEqual([]);
    expect(entries[0].shorts).toEqual([short1({ mastering: MASTERING, previewOutput: 'out/ep01-short1-preview.mp4' })]);
  });

  test('bad shorts are dropped with a warning; the episode itself stays', async () => {
    await setEntries([
      ep01({
        shorts: [
          short1(),
          short1({ rawOutput: 'out/other.mp4', deliveredFile: 'Other.mp4' }), // duplicate kind
          short1({ kind: 'short3' }), // not in the niche's cadence
          short1({ kind: 'short2', composition: '' }),
          short1({ kind: 'short2', composition: 7 }),
          short1({ kind: 'nope' }),
          'junk',
        ],
      } as never),
    ]);
    const { entries, warnings } = await loadManifest(ctx, ctx.config.niches[0]);
    expect(entries).toHaveLength(1);
    expect(entries[0].shorts).toEqual([short1()]);
    expect(warnings).toHaveLength(6);
    expect(warnings.join('\n')).toMatch(/duplicate kind "short1"/);
    expect(warnings.join('\n')).toMatch(/"short3" is not a Short slot of still-unsolved/);
    expect(warnings.join('\n')).toMatch(/composition/);
  });

  test('a niche without Short slots allows no shorts; "shorts" must be an array', async () => {
    const plain: Ctx = { root, config: { niches: ctx.config.niches.map((n) => ({ ...n, schedule: undefined })) } };
    await setEntries([ep01({ shorts: [short1()] } as never)]);
    let r = await loadManifest(plain, plain.config.niches[0]);
    expect(r.entries[0].shorts).toEqual([]);
    expect(r.warnings).toHaveLength(1);
    await setEntries([ep01({ shorts: 'x' } as never)]);
    r = await loadManifest(ctx, ctx.config.niches[0]);
    expect(r.entries).toEqual([]);
    expect(r.warnings[0]).toMatch(/invalid "shorts"/);
  });

  test('a Short may not reuse the episode\'s raw output or delivered file name', async () => {
    await setEntries([
      ep01({
        deliveredFile: 'Ep01.mp4',
        shorts: [short1({ rawOutput: 'out/ep01.mp4' }), short1({ kind: 'short2', deliveredFile: 'Ep01.mp4', rawOutput: 'out/s2.mp4' })],
      } as never),
    ]);
    const { entries, warnings } = await loadManifest(ctx, ctx.config.niches[0]);
    expect(entries[0].shorts).toEqual([]);
    expect(warnings).toHaveLength(2);
  });
});

describe('Short render jobs', () => {
  const deps = (run: PipelineDeps['run']): PipelineDeps => ({ run, trash: async (p) => { for (const f of p) await fsp.rm(f); }, isCancelled: async () => false });

  test('resolveJob uses the Short composition and outputs, inheriting mastering and render options', async () => {
    await setEntries([ep01({ mastering: MASTERING, renderOptions: { concurrency: 4 }, ledger: 'docs/x.md', shorts: [short1()] } as never)]);
    const r = await resolveJob(ctx, SHORT1);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.renderable).toBe(true);
    expect(r.job.short).toBe('short1');
    expect(r.job.entry).toMatchObject({ composition: 'Ep01Short', rawOutput: 'out/ep01-short1.mp4', mastering: MASTERING, renderOptions: { concurrency: 4 } });
    expect(r.job.rawAbs).toBe(abs(`${PROJECT}/out/ep01-short1.mp4`));
    expect(r.job.finalAbs).toBe(abs(`${PROJECT}/out/ep01-short1-final.mp4`));
    expect(r.job.previewAbs).toBe(abs(`${PROJECT}/out/ep01-short1-preview.mp4`));
    expect(r.job.deliveredAbs).toBe(abs(`${EP01_FOLDER}/Short 1 - Who Made Everything.mp4`));
    expect(r.job.ledgerAbs).toBeNull(); // the episode ledger is not written for a Short
    // Unknown or unconfigured kinds
    expect(await resolveJob(ctx, `${ID}#short2`)).toEqual({ ok: false, error: `Unknown id: ${ID}#short2` });
    expect((await resolveJob(ctx, `${ID}#short7`)).ok).toBe(false);
  });

  test('a Short-owned mastering block wins over the episode\'s', async () => {
    await setEntries([ep01({ mastering: { targetI: -14 }, shorts: [short1({ mastering: MASTERING })] } as never)]);
    const r = await resolveJob(ctx, SHORT1);
    expect(r.ok && r.job.entry.mastering).toEqual(MASTERING);
  });

  test('the pipeline renders the Short composition and delivers the Short file name beside the episode', async () => {
    await setEntries([ep01({ shorts: [short1()] } as never)]);
    const before = fs.readFileSync(abs(`${EP01_FOLDER}/Ep01 - The Mary Celeste.mp4`));
    const { run, calls } = fakeRunner();
    const r = await runPipeline(ctx, SHORT1, { overwrite: false }, deps(run));
    expect(r).toMatchObject({ ok: true });
    const delivered = abs(`${EP01_FOLDER}/Short 1 - Who Made Everything.mp4`);
    expect(r.ok && r.delivered).toBe(delivered);
    expect(await fsp.readFile(delivered, 'utf8')).toBe('FINAL');
    expect(fs.readFileSync(abs(`${EP01_FOLDER}/Ep01 - The Mary Celeste.mp4`))).toEqual(before); // episode untouched
    const rc = calls.find((c) => c.args[0]?.endsWith('remotion-cli.js'))!;
    expect(rc.args.slice(1, 5)).toEqual(['render', 'src/index.ts', 'Ep01Short', 'out/ep01-short1.mp4']);
    expect(await readStatusFile(root, SHORT1)).toMatchObject({ id: SHORT1, status: 'done', outputPath: `${EP01_FOLDER}/Short 1 - Who Made Everything.mp4` });
    expect((await readAllStatuses(root)).map((s) => s.id)).toEqual([SHORT1]);
  });

  test('the Short asks to confirm an overwrite of its own delivered file only', async () => {
    await setEntries([ep01({ shorts: [short1()] } as never)]);
    // The episode MP4 exists, the Short's does not: no confirm.
    expect(await enqueueRender(ctx, SHORT1, false)).toEqual({ queued: true, position: 1 });
    await fsp.writeFile(abs(`${EP01_FOLDER}/Short 1 - Who Made Everything.mp4`), 'OLD');
    await setShortUploaded(root, ID, 'short1', true);
    expect(await enqueueRender(ctx, SHORT1, false)).toEqual({
      needsConfirm: true,
      deliveredFile: `${EP01_FOLDER}/Short 1 - Who Made Everything.mp4`,
      uploaded: { youtube: true, facebook: true },
    });
    expect(await enqueueRender(ctx, `${ID}#short2`, false)).toHaveProperty('error');
  });

  test('the worker runs a Short job with the Short composition, one at a time with episode jobs', async () => {
    await setEntries([ep01({ shorts: [short1()] } as never), ep01({ id: 'still-unsolved/s1/04', number: 4, composition: 'Ep04', rawOutput: 'out/ep04.mp4', deliveredFolder: `${EP01_FOLDER}`, deliveredFile: 'Four.mp4' })]);
    await enqueue(root, SHORT1, { overwrite: false });
    await enqueue(root, 'still-unsolved/s1/04', { overwrite: false });
    const { run, calls } = fakeRunner();
    await runWorker(ctx, { signals: null, kill: async () => true, deps: { run, trash: async () => {} } });
    const renders = calls.filter((c) => c.args[0]?.endsWith('remotion-cli.js')).map((c) => c.args.slice(3, 5));
    expect(renders).toEqual([['Ep01Short', 'out/ep01-short1.mp4'], ['Ep04', 'out/ep04.mp4']]);
    expect((await readQueue(root)).items).toEqual([]);
    expect(fs.existsSync(abs(`${EP01_FOLDER}/Short 1 - Who Made Everything.mp4`))).toBe(true);
    expect(fs.existsSync(abs(`${EP01_FOLDER}/Four.mp4`))).toBe(true);
  });

  test('cancel removes a waiting Short job', async () => {
    await enqueue(root, SHORT1, { overwrite: false });
    expect(await cancelRender(ctx, SHORT1)).toEqual({ ok: true });
    expect((await readQueue(root)).items).toEqual([]);
  });
});

describe('Short status', () => {
  test('deriveShortStatus', () => {
    expect(deriveShortStatus({ entry: false, renderable: false, hasVideo: false })).toBe('not-built');
    expect(deriveShortStatus({ entry: true, renderable: false, hasVideo: false })).toBe('in-production');
    expect(deriveShortStatus({ entry: true, renderable: true, hasVideo: false })).toBe('ready');
    expect(deriveShortStatus({ entry: true, renderable: true, hasVideo: false, overlay: 'queued' })).toBe('queued');
    expect(deriveShortStatus({ entry: true, renderable: true, hasVideo: true, overlay: 'running' })).toBe('rendering');
    expect(deriveShortStatus({ entry: true, renderable: true, hasVideo: true })).toBe('delivered');
    expect(deriveShortStatus({ entry: true, renderable: false, hasVideo: true })).toBe('delivered');
    expect(deriveShortStatus({ entry: false, renderable: false, hasVideo: false, uploaded: true })).toBe('delivered');
  });

  const shortsOf = async (renders = {}): Promise<Episode> => {
    const lib = await buildLibrary(ctx, { probe: async () => 59, renders });
    return lib.niches[0].seasons[0].episodes.find((e) => e.id === ID)!;
  };

  test('each Short row carries its copy from the episode copy file; Shorts without a section get none', async () => {
    await setEntries([ep01({ shorts: [short1()] } as never)]);
    await fsp.writeFile(
      abs(`${EP01_FOLDER}/Post copy.txt`),
      '=== YOUTUBE: EPISODE ===\n\nTitle:\nThe Mary Celeste\n\nDescription:\nEpisode text.\n\n' +
        '=== YOUTUBE SHORTS: SHORT 1 ===\n\nTitle:\nWho Made Everything? #Shorts\n\nDescription:\nShort text.\n\n#Shorts\n',
    );
    const e = await shortsOf();
    expect(e.copy?.ok && e.copy.youtubeTitle).toBe('The Mary Celeste');
    expect(e.shorts[0].copy).toEqual({ title: 'Who Made Everything? #Shorts', description: 'Short text.\n\n#Shorts' });
    expect(e.shorts[1].kind).toBe('short2');
    expect('copy' in e.shorts[1]).toBe(false);
  });

  test('the library lists one row per Short slot of the niche, with its status', async () => {
    await setEntries([ep01({ shorts: [short1()] } as never)]);
    let e = await shortsOf();
    expect(e.shorts.map((s) => [s.kind, s.label, s.jobId, s.status, s.deliveredFile])).toEqual([
      ['short1', 'Teaser Short', SHORT1, 'ready', 'Short 1 - Who Made Everything.mp4'],
      ['short2', '"Pip Asks" Short', `${ID}#short2`, 'not-built', null],
    ]);
    expect(e.status).toBe('delivered'); // the episode's own status is unchanged

    e = await shortsOf({ [SHORT1]: { state: 'running' } });
    expect(e.shorts[0].status).toBe('rendering');
    expect(e.status).toBe('delivered');

    // Delivered once the file is in the folder; it is never taken for the episode's video.
    await fsp.writeFile(abs(`${EP01_FOLDER}/Short 1 - Who Made Everything.mp4`), 'SHORT');
    const t = new Date(Date.now() + 60_000);
    await fsp.utimes(abs(`${EP01_FOLDER}/Short 1 - Who Made Everything.mp4`), t, t);
    e = await shortsOf();
    expect(e.shorts[0].status).toBe('delivered');
    expect(e.video?.name).toBe('Ep01 - The Mary Celeste.mp4');
    expect(e.otherVideos).toEqual([]);
    expect(e.files).toContain('Short 1 - Who Made Everything.mp4');
  });

  test('an episode in a niche without Short slots has no Short rows', async () => {
    const lib = await buildLibrary({ root, config: { niches: ctx.config.niches.map((n) => ({ ...n, schedule: undefined })) } }, { probe: async () => 59, renders: {} });
    expect(lib.niches[0].seasons[0].episodes[0].shorts).toEqual([]);
  });

  test('jobTitle names Short jobs for the render queue panel', () => {
    const ep = { season: 's1', number: 1, title: 'In the Beginning', shorts: [{ kind: 'short1', label: 'Teaser Short' }] } as unknown as Episode;
    expect(jobTitle(ID, ep)).toBe('Ep01 · In the Beginning');
    expect(jobTitle(SHORT1, ep)).toBe('Ep01 · Teaser Short');
    expect(jobTitle(`${ID}#short3`, ep)).toBe('Ep01 · Short 3');
    expect(jobTitle(SHORT1, undefined)).toBe(SHORT1);
  });
});

describe('render routes with a Short target', () => {
  const P = { host: '127.0.0.1:3333', origin: 'http://127.0.0.1:3333', 'content-type': 'application/json' };
  const url = (p: string) => `http://127.0.0.1:3333${p}`;
  const saved = { r: process.env.CREATOR_ROOT, c: process.env.CREATOR_CONFIG };
  let rroot: string;

  beforeAll(async () => {
    const r = await makeRenderRoot();
    rroot = r.root;
    await withShorts(r);
    const cfgFile = path.join(rroot, 'creator.config.json');
    const cfg = JSON.parse(await fsp.readFile(cfgFile, 'utf8'));
    cfg.niches[0].schedule = SCHEDULE;
    await fsp.writeFile(cfgFile, JSON.stringify(cfg));
    await r.setEntries([ep01({ shorts: [short1()] } as never)]);
    process.env.CREATOR_ROOT = rroot;
    process.env.CREATOR_CONFIG = 'creator.config.json';
  });
  afterAll(async () => {
    process.env.CREATOR_ROOT = saved.r;
    process.env.CREATOR_CONFIG = saved.c;
    if (saved.r === undefined) delete process.env.CREATOR_ROOT;
    if (saved.c === undefined) delete process.env.CREATOR_CONFIG;
    await fsp.rm(rroot, { recursive: true, force: true });
  });

  test('POST /api/renders queues a Short; rejects unknown and unconfigured kinds', async () => {
    const rn = await import('@/app/api/renders/route');
    const worker = await import('@/lib/render/worker');
    const post = (b: unknown) => rn.POST(new Request(url('/api/renders'), { method: 'POST', headers: P, body: JSON.stringify(b) }));
    // Not a real worker: ensureWorker would spawn one. Hold a live worker lock so it does nothing.
    await fsp.mkdir(path.join(rroot, '.render-status'), { recursive: true });
    await fsp.writeFile(path.join(rroot, '.render-status', 'worker.lock'), JSON.stringify({ pid: process.pid, updatedAt: new Date().toISOString() }));
    expect(worker.ensureWorker({ root: rroot, config: { niches: [] } }).started).toBe(false);

    for (const short of ['short9', 'episode', 7, 'short3']) {
      const r = await post({ id: ID, short });
      expect(r.status).toBe(400);
    }
    expect((await post({ id: ID, short: 'short2' })).status).toBe(400); // configured slot, but not built
    const ok = await post({ id: ID, short: 'short1' });
    expect(ok.status).toBe(200);
    expect(await ok.json()).toEqual({ queued: true, position: 1, jobId: SHORT1 });
    expect((await readQueue(rroot)).items.map((i) => i.id)).toEqual([SHORT1]);
    // A job id in "id" is not accepted: the kind goes in "short".
    expect((await post({ id: SHORT1 })).status).toBe(400);

    const cn = await import('@/app/api/renders/cancel/route');
    const cancel = (b: unknown) => cn.POST(new Request(url('/api/renders/cancel'), { method: 'POST', headers: P, body: JSON.stringify(b) }));
    expect((await cancel({ id: ID, short: 'short9' })).status).toBe(400);
    expect((await cancel({ id: ID, short: 'short1' })).status).toBe(200);
    expect((await readQueue(rroot)).items).toEqual([]);
    await fsp.rm(path.join(rroot, '.render-status', 'worker.lock'));
  });
});

describe('shortPill', () => {
  test('chip text per Short status and queue state', async () => {
    const { shortPill } = await import('@/lib/view');
    const row = { effective: 'rendering', status: 'rendering', framesRendered: 795, encodedFrames: 0, totalFrames: 1590, step: 'render' } as never;
    expect(shortPill({ status: 'not-built' }, undefined)).toEqual({ cls: 'p-prod', text: 'Not built yet' });
    expect(shortPill({ status: 'in-production' }, undefined)).toEqual({ cls: 'p-prod', text: 'Not renderable' });
    expect(shortPill({ status: 'ready' }, undefined)).toEqual({ cls: 'p-ready', text: 'Ready' });
    expect(shortPill({ status: 'queued' }, { position: 2, stalled: null, busy: false })).toEqual({ cls: 'p-run', text: 'Queued · #2' });
    expect(shortPill({ status: 'rendering' }, { row, position: null, stalled: null, busy: false })).toEqual({ cls: 'p-run', text: 'Rendering 50%' });
    expect(shortPill({ status: 'delivered' }, undefined)).toEqual({ cls: 'p-del', text: 'Delivered' });
    expect(shortPill({ status: 'rendering' }, { position: null, stalled: 'stale', busy: false })).toEqual({ cls: 'p-fail', text: 'Render stopped' });
  });
});
