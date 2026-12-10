import fs from 'node:fs/promises';
import path from 'node:path';
import { isRenderable, loadManifest, shortManifestEntry } from '../manifest';
import { parseJobId } from '../parse/names';
import { isInside, toAbs, toRel } from '../paths';
import type { Ctx, ManifestEntry, NicheConfig, ShortKind } from '../types';
import { previewArgs, probeFrames } from './ffmpeg';
import { masterEpisode } from './master';
import { remotionRenderCommand, type Runner } from './proc';
import { parseRemotionProgress } from './progress';
import { createStatusWriter, type RenderStatusFile, type RenderStep } from './status';

export type TrashFn = (paths: string[]) => Promise<void>;
export interface PipelineDeps {
  run: Runner;
  trash: TrashFn;
  isCancelled: () => Promise<boolean>;
  /** False once this worker no longer owns worker.lock; checked before every phase and the deliver swap. */
  owns?: () => Promise<boolean>;
  /** Told when each phase starts (the worker never exits during 'deliver'). */
  onStep?: (step: RenderStep) => void;
}
export type Loudness = NonNullable<RenderStatusFile['loudness']>;
export type PipelineResult =
  | { ok: true; delivered: string; loudness: Loudness }
  | { ok: false; error: string; cancelled?: boolean; lostLock?: boolean };

const PHONE_PREVIEW_WARN_BYTES = 28 * 1024 * 1024;
export const LOST_LOCK_ERROR = 'Worker lock was taken over by another worker; aborted without touching the delivered folder';

class Cancelled extends Error {}
class LostLock extends Error {}

const RETRY_CODES = new Set(['EPERM', 'EBUSY', 'EACCES']);
/** rename with a short backoff for Windows/AV/indexer locks on freshly written files. */
export async function renameRetry(from: string, to: string, attempts = 6): Promise<void> {
  for (let i = 0; ; i++) {
    try {
      await fs.rename(from, to);
      return;
    } catch (err) {
      if (i + 1 >= attempts || !RETRY_CODES.has((err as NodeJS.ErrnoException).code ?? '')) throw err;
      await new Promise((r) => setTimeout(r, 50 * 2 ** i));
    }
  }
}

async function freeName(base: string): Promise<string> {
  for (let i = 0; ; i++) {
    const p = i === 0 ? base : base.replace(/\.mp4$/i, `-${i}.mp4`);
    if ((await statKind(p)) === null) return p;
  }
}

async function statKind(p: string): Promise<'file' | 'dir' | null> {
  try {
    const s = await fs.stat(p);
    return s.isFile() ? 'file' : s.isDirectory() ? 'dir' : null;
  } catch {
    return null;
  }
}

export interface ResolvedJob {
  niche: NicheConfig;
  /** For a Short job, the episode entry with the Short's composition, outputs and mastering. */
  entry: ManifestEntry;
  /** The Short this job renders, or null for the episode itself. */
  short: ShortKind | null;
  projectAbs: string;
  rawAbs: string;
  finalAbs: string;
  previewAbs: string;
  deliveredFolderAbs: string;
  deliveredAbs: string;
  ledgerAbs: string | null;
}

/**
 * Looks the id (an episode id, or `<episode id>#<kind>` for a Short) up and resolves every path, refusing
 * any that escape the project or content folder.
 */
export async function resolveJob(ctx: Ctx, id: string): Promise<{ ok: true; job: ResolvedJob; renderable: boolean } | { ok: false; error: string }> {
  const parsed = parseJobId(id);
  const niche = parsed ? ctx.config.niches.find((n) => n.slug === parsed.niche) : undefined;
  if (!parsed || !niche || !niche.project) return { ok: false, error: `Unknown id: ${id}` };
  const { entries } = await loadManifest(ctx, niche);
  const epEntry = entries.find((e) => e.id === parsed.episodeId);
  if (!epEntry) return { ok: false, error: `Unknown id: ${id}` };
  let entry = epEntry;
  if (parsed.short) {
    const s = epEntry.shorts?.find((x) => x.kind === parsed.short);
    if (!s) return { ok: false, error: `Unknown id: ${id}` };
    entry = shortManifestEntry(epEntry, s);
  }
  const projectAbs = toAbs(ctx, niche.project);
  const contentAbs = toAbs(ctx, niche.contentFolder);
  const inProject = (rel: string, what: string) => {
    const abs = path.resolve(projectAbs, rel);
    if (!isInside(projectAbs, abs)) throw new Error(`${what} is outside the project: ${rel}`);
    return abs;
  };
  const outDir = path.join(projectAbs, 'out');
  const inOut = (rel: string, what: string) => {
    const abs = path.resolve(projectAbs, rel);
    if (!isInside(outDir, abs) || !/\.mp4$/i.test(abs)) throw new Error(`${what} must be an .mp4 inside the project's out/: ${rel}`);
    return abs;
  };
  try {
    const rawAbs = inOut(entry.rawOutput, 'rawOutput');
    const base = rawAbs.replace(/\.mp4$/i, '');
    const finalAbs = `${base}-final.mp4`;
    const previewAbs = entry.previewOutput ? inOut(entry.previewOutput, 'previewOutput') : `${base}-preview.mp4`;
    const ledgerAbs = entry.ledger ? inProject(entry.ledger, 'ledger') : null;
    const deliveredFolderAbs = toAbs(ctx, entry.deliveredFolder);
    if (!isInside(contentAbs, deliveredFolderAbs)) throw new Error(`deliveredFolder is outside ${niche.contentFolder}: ${entry.deliveredFolder}`);
    const fileName = entry.deliveredFile ?? `${path.basename(deliveredFolderAbs)}.mp4`;
    if (fileName !== path.basename(fileName) || fileName.includes('\\') || !/\.mp4$/i.test(fileName) || fileName.startsWith('.')) {
      throw new Error(`deliveredFile must be a plain .mp4 file name: ${fileName}`);
    }
    const deliveredAbs = path.join(deliveredFolderAbs, fileName);
    if (!isInside(contentAbs, deliveredAbs)) throw new Error(`delivered file is outside ${niche.contentFolder}`);
    const renderable = await isRenderable(ctx, niche, entry);
    return { ok: true, renderable, job: { niche, entry, short: parsed.short, projectAbs, rawAbs, finalAbs, previewAbs, deliveredFolderAbs, deliveredAbs, ledgerAbs } };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

const tail = (s: string, n: number) => s.split(/\r?\n/).filter((l) => l.trim() !== '').slice(-n).join('\n');

/**
 * render → master → preview → deliver for one manifest id. Writes only the project's out/ files,
 * .render-status/<id>.json, the delivered MP4 (old one trashed after the new one is in place) and one ledger line.
 */
export async function runPipeline(ctx: Ctx, id: string, o: { overwrite: boolean }, deps: PipelineDeps): Promise<PipelineResult> {
  if (!parseJobId(id)) return { ok: false, error: `Unknown id: ${id}` };
  const writer = createStatusWriter(ctx.root, id, { status: 'queued', step: null, pid: process.pid });
  const warnings: string[] = [];
  const finish = async (p: Partial<RenderStatusFile>) => {
    writer.update({ ...p, childPid: null, warnings, finishedAt: new Date().toISOString() });
    await writer.stop();
  };
  const fail = async (error: string): Promise<PipelineResult> => {
    await finish({ status: 'failed', error });
    return { ok: false, error };
  };
  const cancelled = async (): Promise<PipelineResult> => {
    await finish({ status: 'cancelled', error: 'Cancelled' });
    return { ok: false, error: 'Cancelled', cancelled: true };
  };
  const checkOwner = async () => {
    if (deps.owns && !(await deps.owns())) throw new LostLock();
  };
  const checkpoint = async () => {
    await checkOwner();
    if (await deps.isCancelled()) throw new Cancelled();
  };
  const step = (st: RenderStep, status: RenderStatusFile['status']) => {
    deps.onStep?.(st);
    writer.update({ status, step: st });
  };
  // Every child (Remotion, ffprobe, ffmpeg) is recorded as childPid so Cancel can kill it.
  const run: Runner = (cmd, args, opts = {}) =>
    deps.run(cmd, args, {
      ...opts,
      onSpawn: (pid) => {
        opts.onSpawn?.(pid);
        writer.update({ childPid: pid });
        void writer.flush();
      },
    }).finally(() => writer.update({ childPid: null }));

  try {
    // 1. Pre-checks: nothing has run yet.
    const r = await resolveJob(ctx, id);
    if (!r.ok) return await fail(r.error);
    if (!r.renderable) return await fail(`Not renderable: ${id}`);
    const { job } = r;
    const outRel = toRel(ctx, job.deliveredAbs);
    writer.update({ outputPath: outRel });
    if ((await statKind(job.deliveredFolderAbs)) !== 'dir') return await fail(`Delivered folder missing: ${job.entry.deliveredFolder}`);
    const replacing = (await statKind(job.deliveredAbs)) !== null;
    if (replacing && !o.overwrite) return await fail('Delivered file exists; confirm overwrite');
    writer.update({ replacing });
    const leftovers = (await fs.readdir(job.deliveredFolderAbs)).filter((n) => {
      const b = path.basename(job.deliveredAbs);
      return n === `${b}.partial` || n.startsWith(`${b.replace(/\.mp4$/i, '')}.old-`);
    });
    if (leftovers.length) warnings.push(`Leftover from an interrupted delivery (left in place): ${leftovers.join(', ')}`);
    await checkpoint();

    // 2. Render. Any earlier raw file is removed first, so only this job's output can be mastered.
    step('render', 'rendering');
    writer.update({ framesRendered: 0, totalFrames: 0, encodedFrames: 0 });
    await fs.mkdir(path.dirname(job.rawAbs), { recursive: true });
    await fs.rm(job.rawAbs, { force: true });
    const cmd = remotionRenderCommand(job.projectAbs, job.entry);
    let totalFrames = 0;
    const res = await run(cmd.cmd, cmd.args, {
      cwd: cmd.cwd,
      env: cmd.env,
      onLine: (line) => {
        const ev = parseRemotionProgress(line);
        if (!ev) return;
        if (ev.phase === 'rendering') {
          totalFrames = ev.total; // `--frames` ranges make this differ from the composition length
          writer.update({ status: 'rendering', framesRendered: ev.done, totalFrames: ev.total });
        } else if (ev.phase === 'encoding') {
          if (!totalFrames) totalFrames = ev.total;
          writer.update({ status: 'encoding', encodedFrames: ev.done, totalFrames });
        } else if (ev.phase === 'rendered' && totalFrames) {
          writer.update({ framesRendered: totalFrames });
        }
      },
    });
    await checkpoint();
    if (res.code !== 0) {
      const how = res.code === null ? `signal ${res.signal ?? 'unknown'}` : `exit ${res.code}`;
      return await fail(`Render failed (${how})\n${tail(res.stderr, 20)}`.trimEnd());
    }
    if ((await statKind(job.rawAbs)) !== 'file') return await fail(`Render finished but ${job.entry.rawOutput} is missing`);

    // 3. Master (into a temp file; renamed to -final.mp4 only on pass).
    step('master', 'mastering');
    const { frames, fps } = await probeFrames(job.rawAbs, run);
    await checkpoint();
    const m = await masterEpisode({ input: job.rawAbs, output: job.finalAbs, frames, fps, overrides: job.entry.mastering, run });
    await checkpoint();
    if (!m.ok) {
      const last = m.last ? ` (last: ${m.last.lufs.toFixed(1)} LUFS, ${m.last.dbtp.toFixed(1)} dBTP)` : '';
      return await fail(`Mastering failed: ${m.reason}${last}`);
    }
    const loudness: Loudness = { lufs: m.lufs, dbtp: m.dbtp, lra: m.lra, targetI: m.targetI, limiter: m.limiter };
    writer.update({ loudness });

    // 4. Preview.
    step('preview', 'previewing');
    const kind = job.entry.mastering?.preview ?? 'small720';
    await fs.mkdir(path.dirname(job.previewAbs), { recursive: true });
    const pv = await run('ffmpeg', previewArgs(job.finalAbs, job.previewAbs, kind));
    await checkpoint();
    if (pv.code !== 0) return await fail(`Preview encode failed\n${tail(pv.stderr, 20)}`.trimEnd());
    if (kind === 'phone480') {
      const size = (await fs.stat(job.previewAbs).catch(() => null))?.size ?? 0;
      if (size > PHONE_PREVIEW_WARN_BYTES) warnings.push(`Phone preview is ${(size / 1024 / 1024).toFixed(1)} MB (over 28 MB)`);
      writer.update({ warnings });
    }

    // 5. Deliver. The last cancel point is above; from here the swap runs to completion or rolls back.
    step('deliver', 'delivering');
    const swap = await deliverSwap(job, o.overwrite, deps, checkOwner);
    if (!swap.ok) return await fail(`Delivery failed: ${swap.error}`);
    warnings.push(...swap.warnings);

    if (job.ledgerAbs) {
      try {
        const prev = await fs.readFile(job.ledgerAbs, 'utf8');
        const line = `EPISODE DELIVERED (dashboard) — ${loudness.lufs.toFixed(1)} LUFS, ${loudness.dbtp.toFixed(1)} dBTP\n`;
        await fs.appendFile(job.ledgerAbs, (prev.length > 0 && !prev.endsWith('\n') ? '\n' : '') + line, 'utf8');
      } catch (e) {
        warnings.push(`Ledger not updated: ${(e as NodeJS.ErrnoException).code === 'ENOENT' ? `${job.entry.ledger} not found` : (e as Error).message}`);
      }
    }
    if (await deps.isCancelled().catch(() => false)) {
      warnings.push(`Cancel arrived while finishing delivery, which cannot be cancelled; the ${job.short ? 'Short' : 'episode'} was delivered`);
    }

    await finish({ status: 'done', loudness, error: null });
    return { ok: true, delivered: job.deliveredAbs, loudness };
  } catch (e) {
    if (e instanceof Cancelled) return cancelled();
    if (e instanceof LostLock) {
      // Another worker owns this id now and writes its status file; leave it alone.
      await writer.abandon();
      return { ok: false, error: LOST_LOCK_ERROR, lostLock: true };
    }
    return fail((e as Error).message);
  }
}

/**
 * The delivered-folder swap. The old MP4 never leaves the folder until the new one is in place:
 *   1. copy final → <name>.partial
 *   2. rename old → <base>.old-<timestamp>.mp4   (only when replacing; same folder)
 *   3. rename .partial → <name>           (retried on EPERM/EBUSY/EACCES)
 *   4. trash the set-aside old file
 * A failure at 1 removes the partial. A failure at 2 or 3 puts the old file back and keeps the
 * .partial for inspection. A failure at 4 leaves the .old beside the new file, with a warning.
 */
async function deliverSwap(
  job: ResolvedJob,
  overwrite: boolean,
  deps: PipelineDeps,
  checkOwner: () => Promise<void>,
): Promise<{ ok: true; warnings: string[] } | { ok: false; error: string }> {
  const name = path.basename(job.deliveredAbs);
  const rel = (p: string) => path.basename(p);
  if ((await statKind(job.deliveredFolderAbs)) !== 'dir') return { ok: false, error: `delivered folder missing: ${job.entry.deliveredFolder}` };
  const partial = `${job.deliveredAbs}.partial`;
  try {
    await fs.copyFile(job.finalAbs, partial);
  } catch (e) {
    await fs.rm(partial, { force: true });
    return { ok: false, error: `could not copy the mastered file: ${(e as Error).message}` };
  }
  try {
    await checkOwner(); // fence: never swap if another worker has taken over
  } catch {
    await fs.rm(partial, { force: true });
    throw new LostLock();
  }
  const existsNow = (await statKind(job.deliveredAbs)) !== null;
  if (existsNow && !overwrite) {
    await fs.rm(partial, { force: true });
    return { ok: false, error: 'delivered file appeared during the render; confirm overwrite' };
  }
  let old: string | null = null;
  if (existsNow) {
    // `<base>.old-<timestamp>.mp4`: still an .mp4, so "Put Back" from the Trash gives a playable file.
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    old = await freeName(job.deliveredAbs.replace(/\.mp4$/i, `.old-${stamp}.mp4`));
    try {
      await renameRetry(job.deliveredAbs, old);
    } catch (e) {
      return { ok: false, error: `could not move the old ${name} aside (${(e as Error).message}); it is untouched, new file kept as ${rel(partial)}` };
    }
  }
  try {
    await renameRetry(partial, job.deliveredAbs);
  } catch (e) {
    let restored = '';
    if (old) {
      try {
        await renameRetry(old, job.deliveredAbs);
        restored = `; the old ${name} was put back`;
      } catch (e2) {
        restored = `; the old file could not be put back and is at ${rel(old)} (${(e2 as Error).message})`;
      }
    }
    return { ok: false, error: `could not move ${rel(partial)} into place (${(e as Error).message})${restored}; new file kept as ${rel(partial)}` };
  }
  const warnings: string[] = [];
  if (old) {
    try {
      await deps.trash([old]); // spec call 10: the old MP4 goes to the Trash, never deleted outright
      if ((await statKind(old)) !== null) throw new Error('still present after moving it to the Trash');
    } catch (e) {
      warnings.push(`New file delivered, but the old one could not be moved to the Trash (${(e as Error).message}); it is kept as ${rel(old)}`);
    }
  }
  return { ok: true, warnings };
}
