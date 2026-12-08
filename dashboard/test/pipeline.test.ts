import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { runPipeline, type PipelineDeps } from '@/lib/render/pipeline';
import { readStatusFile, statusPath, type RenderStatusFile } from '@/lib/render/status';
import type { Ctx } from '@/lib/types';
import { EP01_FOLDER, EP01_MP4, PROJECT, ep01, fakeRunner, makeRenderRoot, snapshot } from './helpers/renderFixture';

const ID = 'still-unsolved/s1/01';
let root: string;
let ctx: Ctx;
let setEntries: Awaited<ReturnType<typeof makeRenderRoot>>['setEntries'];
let trashed: string[][];

beforeEach(async () => {
  ({ root, ctx, setEntries } = await makeRenderRoot());
  trashed = [];
});
afterEach(async () => { vi.restoreAllMocks(); await fsp.rm(root, { recursive: true, force: true }); });

const deps = (run: PipelineDeps['run'], over: Partial<PipelineDeps> = {}): PipelineDeps => ({
  run,
  trash: async (p) => {
    trashed.push(p);
    for (const f of p) await fsp.rm(f); // stands in for moving to the Trash
  },
  isCancelled: async () => false,
  ...over,
});
const abs = (rel: string) => path.join(root, rel);
const remotionCalls = (calls: { cmd: string; args: string[] }[]) => calls.filter((c) => c.args[0]?.endsWith('remotion-cli.js'));

/** Every status snapshot written to the id's file, in order. */
function captureStatuses(id: string) {
  const seen: RenderStatusFile[] = [];
  const real = fsp.rename.bind(fsp);
  vi.spyOn(fsp, 'rename').mockImplementation(async (from, to) => {
    if (to === statusPath(root, id)) seen.push(JSON.parse(fs.readFileSync(from, 'utf8')));
    return real(from, to);
  });
  return seen;
}

describe('runPipeline', () => {
  test('runs render → master → preview → deliver and ends done with loudness', async () => {
    await setEntries([ep01({ deliveredFile: 'Ep01 - New Cut.mp4' })]);
    const seen = captureStatuses(ID);
    const { run, calls } = fakeRunner();
    const r = await runPipeline(ctx, ID, { overwrite: false }, deps(run));
    expect(r).toMatchObject({ ok: true, loudness: { lufs: -13.6, dbtp: -1.2, targetI: -13, limiter: 0.8 } });
    const delivered = abs(`${EP01_FOLDER}/Ep01 - New Cut.mp4`);
    expect(r.ok && r.delivered).toBe(delivered);
    expect(await fsp.readFile(delivered, 'utf8')).toBe('FINAL');
    expect(fs.existsSync(abs(`${PROJECT}/out/ep01-final.mp4`))).toBe(true);
    expect(fs.existsSync(abs(`${PROJECT}/out/ep01-preview.mp4`))).toBe(true);
    const steps = seen.map((s) => s.step).filter((s, i, a) => s !== a[i - 1]);
    expect(steps).toEqual([null, 'render', 'master', 'preview', 'deliver']);
    expect(seen.some((s) => s.status === 'rendering' || s.status === 'encoding')).toBe(true);
    const final = await readStatusFile(root, ID);
    expect(final).toMatchObject({
      status: 'done', step: 'deliver', childPid: null, replacing: false, error: null,
      outputPath: `${EP01_FOLDER}/Ep01 - New Cut.mp4`, totalFrames: 20, framesRendered: 20, encodedFrames: 20,
      loudness: { lufs: -13.6, dbtp: -1.2, lra: 2.4, targetI: -13, limiter: 0.8 },
    });
    expect(final?.finishedAt).toBeTruthy();
    expect(trashed).toEqual([]);
    // render command: project's CLI via node, cwd = project
    const rc = remotionCalls(calls)[0];
    expect(rc.cmd).toBe(process.execPath);
    expect(rc.args.slice(1, 5)).toEqual(['render', 'src/index.ts', 'Ep01', 'out/ep01.mp4']);
  });

  test('refuses before rendering when delivered exists and overwrite=false', async () => {
    await setEntries([ep01()]);
    const { run, calls } = fakeRunner();
    const r = await runPipeline(ctx, ID, { overwrite: false }, deps(run));
    expect(r).toEqual({ ok: false, error: 'Delivered file exists; confirm overwrite' });
    expect(calls).toEqual([]);
    expect(await readStatusFile(root, ID)).toMatchObject({ status: 'failed', error: 'Delivered file exists; confirm overwrite' });
  });

  test('overwrite: copies to .partial, moves the old MP4 aside, renames into place, then trashes the old one', async () => {
    await setEntries([ep01()]);
    const order: string[] = [];
    const realRename = fsp.rename.bind(fsp);
    vi.spyOn(fsp, 'copyFile').mockImplementation(async (a, b) => { order.push(`copy→${path.basename(String(b))}`); await fs.promises.writeFile(b, await fs.promises.readFile(a)); });
    vi.spyOn(fsp, 'rename').mockImplementation(async (a, b) => {
      if (String(b).includes('Mary Celeste')) order.push(`rename ${path.basename(String(a))}→${path.basename(String(b))}`);
      return realRename(a, b);
    });
    const { run } = fakeRunner();
    const r = await runPipeline(ctx, ID, { overwrite: true }, deps(run, {
      trash: async (p) => { order.push(`trash ${p.map((x) => path.basename(x)).join(',')}`); trashed.push(p); for (const f of p) await fsp.rm(f); },
    }));
    expect(r.ok).toBe(true);
    const N = 'Ep01 - The Mary Celeste.mp4';
    const OLD = /^Ep01 - The Mary Celeste\.old-\d{4}-\d{2}-\d{2}T[\d-]+Z\.mp4$/;
    expect(order).toHaveLength(4);
    expect(order[0]).toBe(`copy→${N}.partial`);
    const aside = order[1].replace(`rename ${N}→`, '');
    expect(aside).toMatch(OLD); // still an .mp4, so Put Back from the Trash gives a playable file
    expect(order.slice(2)).toEqual([`rename ${N}.partial→${N}`, `trash ${aside}`]);
    expect(trashed).toEqual([[abs(`${EP01_FOLDER}/${aside}`)]]);
    expect(await fsp.readFile(abs(EP01_MP4), 'utf8')).toBe('FINAL');
    expect((await fsp.readdir(abs(EP01_FOLDER))).filter((n) => n.endsWith('.partial') || n.includes('.old-'))).toEqual([]);
    expect((await readStatusFile(root, ID))?.replacing).toBe(true);
  });

  describe('deliver swap failure points', () => {
    const N = 'Ep01 - The Mary Celeste.mp4';
    const oldBytes = async () => fsp.readFile(abs(EP01_MP4), 'base64');

    test('copy fails → old untouched, no .partial, nothing trashed', async () => {
      await setEntries([ep01()]);
      const before = await snapshot(abs(EP01_FOLDER));
      vi.spyOn(fsp, 'copyFile').mockRejectedValue(Object.assign(new Error('ENOSPC: no space'), { code: 'ENOSPC' }));
      const r = await runPipeline(ctx, ID, { overwrite: true }, deps(fakeRunner().run));
      expect(!r.ok && r.error).toMatch(/^Delivery failed: could not copy the mastered file: ENOSPC/);
      expect(await snapshot(abs(EP01_FOLDER))).toEqual(before);
      expect(trashed).toEqual([]);
    });

    test('moving the old file aside fails → old untouched, .partial kept for inspection', async () => {
      await setEntries([ep01()]);
      const was = await oldBytes();
      const realRename = fsp.rename.bind(fsp);
      vi.spyOn(fsp, 'rename').mockImplementation(async (a, b) => {
        if (/\.old-.*\.mp4$/.test(String(b))) throw Object.assign(new Error('EACCES: denied'), { code: 'EACCES' });
        return realRename(a, b);
      });
      const r = await runPipeline(ctx, ID, { overwrite: true }, deps(fakeRunner().run));
      expect(!r.ok && r.error).toMatch(/could not move the old .* aside .*new file kept as .*\.partial/);
      expect(await oldBytes()).toBe(was);
      expect(await fsp.readFile(abs(`${EP01_MP4}.partial`), 'utf8')).toBe('FINAL');
      expect(trashed).toEqual([]);
    });

    test('renaming .partial into place keeps failing → old restored, .partial kept, nothing trashed', async () => {
      await setEntries([ep01()]);
      const was = await oldBytes();
      const realRename = fsp.rename.bind(fsp);
      let tries = 0;
      vi.spyOn(fsp, 'rename').mockImplementation(async (a, b) => {
        if (String(a).endsWith('.partial')) { tries++; throw Object.assign(new Error('EPERM: locked'), { code: 'EPERM' }); }
        return realRename(a, b);
      });
      const r = await runPipeline(ctx, ID, { overwrite: true }, deps(fakeRunner().run));
      expect(!r.ok && r.error).toMatch(/could not move .*\.partial into place .*the old .* was put back; new file kept as .*\.partial/);
      expect(tries).toBeGreaterThan(1); // retried
      expect(await oldBytes()).toBe(was);
      expect((await fsp.readdir(abs(EP01_FOLDER))).filter((n) => n.includes('.old-'))).toEqual([]);
      expect(await fsp.readFile(abs(`${EP01_MP4}.partial`), 'utf8')).toBe('FINAL');
      expect(trashed).toEqual([]);
      expect(await readStatusFile(root, ID)).toMatchObject({ status: 'failed' });
    });

    test('a transient EBUSY on the final rename is retried and succeeds', async () => {
      await setEntries([ep01()]);
      const realRename = fsp.rename.bind(fsp);
      let failed = false;
      vi.spyOn(fsp, 'rename').mockImplementation(async (a, b) => {
        if (String(a).endsWith('.partial') && !failed) { failed = true; throw Object.assign(new Error('EBUSY'), { code: 'EBUSY' }); }
        return realRename(a, b);
      });
      const r = await runPipeline(ctx, ID, { overwrite: true }, deps(fakeRunner().run));
      expect(r.ok).toBe(true);
      expect(await fsp.readFile(abs(EP01_MP4), 'utf8')).toBe('FINAL');
    });

    test('trash fails after the swap → new file delivered, old kept as <base>.old-<ts>.mp4 with a warning', async () => {
      await setEntries([ep01()]);
      const was = await oldBytes();
      const r = await runPipeline(ctx, ID, { overwrite: true }, deps(fakeRunner().run, { trash: async () => { throw new Error('Trash unavailable'); } }));
      expect(r.ok).toBe(true);
      expect(await fsp.readFile(abs(EP01_MP4), 'utf8')).toBe('FINAL');
      const aside = (await fsp.readdir(abs(EP01_FOLDER))).filter((n) => n.includes('.old-'));
      expect(aside).toHaveLength(1);
      expect(aside[0]).toMatch(/^Ep01 - The Mary Celeste\.old-\d{4}-\d{2}-\d{2}T[\d-]+Z\.mp4$/);
      expect(await fsp.readFile(abs(`${EP01_FOLDER}/${aside[0]}`), 'base64')).toBe(was);
      expect((await readStatusFile(root, ID))?.warnings).toEqual([
        `New file delivered, but the old one could not be moved to the Trash (Trash unavailable); it is kept as ${aside[0]}`,
      ]);
      void N;
    });

    test('leftovers from an interrupted delivery are reported, not ignored', async () => {
      await setEntries([ep01({ deliveredFile: 'Ep01 - New Cut.mp4' })]);
      await fsp.writeFile(abs(`${EP01_FOLDER}/Ep01 - New Cut.old-2026-01-01T00-00-00-000Z.mp4`), 'x');
      expect((await runPipeline(ctx, ID, { overwrite: false }, deps(fakeRunner().run))).ok).toBe(true);
      expect((await readStatusFile(root, ID))?.warnings[0]).toMatch(/Leftover from an interrupted delivery .*New Cut\.old-2026/);
    });
  });

  describe('fencing (worker lock ownership)', () => {
    test('lost before the swap → aborts, delivered folder untouched, status file not taken over', async () => {
      await setEntries([ep01()]);
      const before = await snapshot(abs(EP01_FOLDER));
      let step = '';
      const r = await runPipeline(ctx, ID, { overwrite: true }, deps(fakeRunner().run, {
        onStep: (s) => { step = s; },
        owns: async () => step !== 'deliver',
      }));
      expect(r).toMatchObject({ ok: false, lostLock: true });
      expect(await snapshot(abs(EP01_FOLDER))).toEqual(before);
      expect(trashed).toEqual([]);
      expect((await readStatusFile(root, ID))?.status).not.toMatch(/failed|cancelled|done/);
    });

    test('lost before rendering → nothing runs', async () => {
      await setEntries([ep01()]);
      const { run, calls } = fakeRunner();
      const r = await runPipeline(ctx, ID, { overwrite: true }, deps(run, { owns: async () => false }));
      expect(r).toMatchObject({ ok: false, lostLock: true });
      expect(calls).toEqual([]);
    });
  });

  test('a stale raw file from an earlier run is never mastered', async () => {
    await setEntries([ep01({ deliveredFile: 'Ep01 - New Cut.mp4' })]);
    await fsp.mkdir(abs(`${PROJECT}/out`), { recursive: true });
    await fsp.writeFile(abs(`${PROJECT}/out/ep01.mp4`), 'OLD RAW');
    const { run, calls } = fakeRunner();
    // The CLI exits 0 but writes nothing; the earlier raw must not be picked up.
    const noOutput: typeof run = async (cmd, args, opts) => {
      if (args[0]?.endsWith('remotion-cli.js')) { calls.push({ cmd, args }); return { code: 0, signal: null, stdout: '', stderr: '' }; }
      return run(cmd, args, opts);
    };
    const r = await runPipeline(ctx, ID, { overwrite: false }, deps(noOutput));
    expect(r).toEqual({ ok: false, error: 'Render finished but out/ep01.mp4 is missing' });
    expect(calls.filter((c) => c.cmd === 'ffmpeg' || c.cmd === 'ffprobe')).toEqual([]);
  });

  test('a cancel that arrives during delivery is reported, not dropped', async () => {
    await setEntries([ep01({ deliveredFile: 'Ep01 - New Cut.mp4' })]);
    let step = '';
    const r = await runPipeline(ctx, ID, { overwrite: false }, deps(fakeRunner().run, {
      onStep: (s) => { step = s; },
      isCancelled: async () => step === 'deliver',
    }));
    expect(r.ok).toBe(true);
    expect((await readStatusFile(root, ID))?.warnings).toContain('Cancel arrived while finishing delivery, which cannot be cancelled; the episode was delivered');
  });

  test('appends the ledger line', async () => {
    const ledger = abs(`${PROJECT}/docs/superpowers/sdd-ep05/progress.md`);
    await fsp.writeFile(ledger, '# Ep01 ledger\n- Task 2 done'); // no trailing newline
    await setEntries([ep01({ deliveredFile: 'Ep01 - New Cut.mp4', ledger: 'docs/superpowers/sdd-ep05/progress.md' })]);
    const { run } = fakeRunner();
    expect((await runPipeline(ctx, ID, { overwrite: false }, deps(run))).ok).toBe(true);
    const text = await fsp.readFile(ledger, 'utf8');
    expect(text).toBe('# Ep01 ledger\n- Task 2 done\nEPISODE DELIVERED (dashboard) — -13.6 LUFS, -1.2 dBTP\n');
    expect(text.endsWith('EPISODE DELIVERED (dashboard) — -13.6 LUFS, -1.2 dBTP\n')).toBe(true);
  });

  test('no ledger in the manifest → no ledger written anywhere', async () => {
    await setEntries([ep01({ deliveredFile: 'Ep01 - New Cut.mp4' })]);
    const ledger = abs(`${PROJECT}/docs/superpowers/sdd-ep05/progress.md`);
    const before = await fsp.readFile(ledger, 'utf8');
    const { run } = fakeRunner();
    expect((await runPipeline(ctx, ID, { overwrite: false }, deps(run))).ok).toBe(true);
    expect(await fsp.readFile(ledger, 'utf8')).toBe(before);
  });

  test('fails early when deliveredFolder is missing', async () => {
    await setEntries([ep01({ deliveredFolder: 'output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - Nope' })]);
    const { run, calls } = fakeRunner();
    const r = await runPipeline(ctx, ID, { overwrite: false }, deps(run));
    expect(r).toEqual({ ok: false, error: 'Delivered folder missing: output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - Nope' });
    expect(calls).toEqual([]);
    expect(fs.existsSync(abs('output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - Nope'))).toBe(false);
  });

  test('refuses manifest paths that escape the project or content folder', async () => {
    const { run, calls } = fakeRunner();
    await setEntries([ep01({ deliveredFolder: 'got-everything-covered' })]);
    expect((await runPipeline(ctx, ID, { overwrite: true }, deps(run))).ok).toBe(false);
    await setEntries([ep01({ rawOutput: '../../status.mp4' })]);
    expect((await runPipeline(ctx, ID, { overwrite: true }, deps(run))).ok).toBe(false);
    await setEntries([ep01({ deliveredFile: '../x.mp4' })]);
    expect((await runPipeline(ctx, ID, { overwrite: true }, deps(run))).ok).toBe(false);
    await setEntries([ep01({ previewOutput: 'src/Root.tsx' })]);
    expect(await runPipeline(ctx, ID, { overwrite: true }, deps(run))).toMatchObject({ ok: false, error: expect.stringMatching(/previewOutput must be an \.mp4 inside the project's out\//) });
    await setEntries([ep01({ rawOutput: 'src/ep01.mp4' })]);
    expect((await runPipeline(ctx, ID, { overwrite: true }, deps(run))).ok).toBe(false);
    expect(calls).toEqual([]);
  });

  test('unknown and non-renderable ids fail without running anything', async () => {
    await setEntries([ep01(), ep01({ id: 'still-unsolved/s1/05', number: 5, composition: 'Ep05' })]);
    const { run, calls } = fakeRunner();
    expect(await runPipeline(ctx, 'still-unsolved/s1/99', { overwrite: false }, deps(run))).toEqual({ ok: false, error: 'Unknown id: still-unsolved/s1/99' });
    expect(await runPipeline(ctx, 'still-unsolved/s1/05', { overwrite: false }, deps(run))).toEqual({ ok: false, error: 'Not renderable: still-unsolved/s1/05' });
    expect(calls).toEqual([]);
  });

  test('mastering failure leaves the delivered folder byte-identical', async () => {
    await setEntries([ep01()]);
    const before = await snapshot(abs(EP01_FOLDER));
    const { run } = fakeRunner({ ebur: ['ebur128-hot.txt'] });
    const r = await runPipeline(ctx, ID, { overwrite: true }, deps(run));
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toMatch(/^Mastering failed: true peak above -1.0 dBTP after limiter steps/);
    expect(await snapshot(abs(EP01_FOLDER))).toEqual(before);
    expect(trashed).toEqual([]);
    expect(fs.existsSync(abs(`${PROJECT}/out/ep01-final.mp4`))).toBe(false);
    expect(await readStatusFile(root, ID)).toMatchObject({ status: 'failed', step: 'master' });
  });

  test('render failure reports the last 20 stderr lines', async () => {
    await setEntries([ep01({ deliveredFile: 'Ep01 - New Cut.mp4' })]);
    const stderr = Array.from({ length: 30 }, (_, i) => `err ${i + 1}`).join('\n');
    const { run } = fakeRunner({ onRender: ({ finish }) => finish({ code: 1, stderr }) });
    const r = await runPipeline(ctx, ID, { overwrite: false }, deps(run));
    expect(!r.ok && r.error.split('\n')).toEqual(['Render failed (exit 1)', ...Array.from({ length: 20 }, (_, i) => `err ${i + 11}`)]);
  });

  test('cancel during render → cancelled, delivered untouched', async () => {
    await setEntries([ep01()]);
    const before = await snapshot(abs(EP01_FOLDER));
    let cancel = false;
    let childPid = 0;
    const { run, calls } = fakeRunner({
      onRender: ({ pid, finish }) => {
        childPid = pid;
        setTimeout(async () => {
          // requestCancel would read childPid from the status file and kill it
          const s = await readStatusFile(root, ID);
          expect(s?.childPid).toBe(pid);
          cancel = true;
          finish({ code: null, signal: 'SIGTERM' });
        }, 30);
      },
    });
    const r = await runPipeline(ctx, ID, { overwrite: true }, deps(run, { isCancelled: async () => cancel }));
    expect(r).toEqual({ ok: false, error: 'Cancelled', cancelled: true });
    expect(childPid).toBeGreaterThan(0);
    expect(calls.filter((c) => c.cmd === 'ffmpeg' || c.cmd === 'ffprobe')).toEqual([]);
    expect(await snapshot(abs(EP01_FOLDER))).toEqual(before);
    expect(trashed).toEqual([]);
    expect(await readStatusFile(root, ID)).toMatchObject({ status: 'cancelled', childPid: null });
  });

  test('phone480 preview over 28 MB adds a warning', async () => {
    await setEntries([ep01({ deliveredFile: 'Ep01 - New Cut.mp4', mastering: { preview: 'phone480' } })]);
    const { run, calls } = fakeRunner({ previewBytes: 29 * 1024 * 1024 });
    const r = await runPipeline(ctx, ID, { overwrite: false }, deps(run));
    expect(r.ok).toBe(true);
    expect(calls.find((c) => c.args.includes('libx264'))?.args).toContain('scale=-2:480');
    expect((await readStatusFile(root, ID))?.warnings).toEqual(['Phone preview is 29.0 MB (over 28 MB)']);
  });
});
