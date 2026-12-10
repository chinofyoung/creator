import { spawn } from 'node:child_process';
import { createReadStream, type ReadStream } from 'node:fs';
import fs from 'node:fs/promises';
import { enqueue, readQueue, removeOrphaned, removeQueued, requestCancel } from '../render/queue';
import type { TrashFn } from '../render/pipeline';
import { resolveJob } from '../render/pipeline';
import { isAlive } from '../render/proc';
import { ACTIVE_STATES, effectiveState, readStatusFile } from '../render/status';
import { jobId, parseJobId } from '../parse/names';
import { SHORT_KINDS } from '../schedule';
import { readStatus, releaseStatus } from '../statusStore';
import { isInside, toRel } from '../paths';
import type { Ctx } from '../types';
import { resolveEpisode, resolveEpisodeFile } from './files';
import { BadRequest, Conflict } from './guard';

export type { TrashFn };

/**
 * True while the episode, or one of its Shorts (which deliver into the same folder), is running in the
 * worker. Cheap checks only: queue state and a plain pid probe.
 */
async function renderIsRunning(ctx: Ctx, id: string): Promise<boolean> {
  const ids = [id, ...SHORT_KINDS.map((k) => jobId(id, k))];
  if ((await readQueue(ctx.root)).items.some((i) => ids.includes(i.id) && i.state === 'running')) return true;
  for (const j of ids) {
    const s = await readStatusFile(ctx.root, j);
    if (!s) continue;
    const eff = effectiveState(s, Date.now(), isAlive);
    if (eff !== 'stale' && ACTIVE_STATES.has(eff) && eff !== 'queued') return true;
  }
  return false;
}

export class TrashFollowUpError extends Error {
  constructor(message: string, readonly trashed: string[]) {
    super(message);
    this.name = 'TrashFollowUpError';
  }
}

/**
 * Moves the episode folder (or one file in it) to the Trash. The target is resolved from the library or
 * manifest by id, never from a client path, and must lie inside the niche's content folder.
 */
export async function trashEpisode(ctx: Ctx, id: string, name: string | null, trash: TrashFn): Promise<{ trashed: string[] }> {
  if (name !== null && typeof name !== 'string') throw new BadRequest('Invalid file name');
  if (await renderIsRunning(ctx, id)) throw new Conflict('This episode is rendering; cancel the render first');
  if (name !== null) {
    const abs = await resolveEpisodeFile(ctx, id, name, []);
    if ((await fs.lstat(abs)).isSymbolicLink()) throw new BadRequest('Refusing to trash a symlink');
    await trash([abs]);
    return { trashed: [toRel(ctx, abs)] };
  }
  const { folderAbs, nicheRootAbs } = await resolveEpisode(ctx, id);
  if (!isInside(nicheRootAbs, folderAbs)) throw new BadRequest('Episode folder is outside the content folder');
  // A corrupt status.json must surface before anything is trashed (and is never overwritten).
  await readStatus(ctx.root);
  await trash([folderAbs]);
  const trashed = [toRel(ctx, folderAbs)];
  try {
    // Keeps the entry while anything is uploaded or scheduled (the online video still exists).
    await releaseStatus(ctx.root, id);
  } catch (err) {
    throw new TrashFollowUpError(
      `The folder was moved to the Trash, but its status.json entry could not be removed: ${(err as Error).message}`,
      trashed,
    );
  }
  return { trashed };
}

export function openFolderCommand(platform: NodeJS.Platform, abs: string): [string, string[]] {
  if (platform === 'darwin') return ['open', [abs]];
  if (platform === 'win32') return ['explorer', [abs]];
  return ['xdg-open', [abs]];
}

export async function openEpisodeFolder(
  ctx: Ctx,
  id: string,
  deps: { spawn?: typeof spawn; platform?: NodeJS.Platform } = {},
): Promise<void> {
  const { folderAbs } = await resolveEpisode(ctx, id);
  const [cmd, args] = openFolderCommand(deps.platform ?? process.platform, folderAbs);
  const child = (deps.spawn ?? spawn)(/* turbopackIgnore: true */ cmd, args, { detached: true, stdio: 'ignore', windowsHide: false });
  child.on('error', () => {});
  child.unref();
}

export type EnqueueResult =
  | { queued: true; position: number }
  | { needsConfirm: true; deliveredFile: string; uploaded: { youtube: boolean; facebook: boolean } }
  | { error: string };

/** `id` is a render job id: the episode id, or `<episode id>#<kind>` for one of its Shorts. */
export async function enqueueRender(ctx: Ctx, id: string, overwrite: boolean): Promise<EnqueueResult> {
  const r = await resolveJob(ctx, id);
  if (!r.ok) return { error: r.error };
  if (!r.renderable) {
    return { error: `This ${r.job.short ? 'Short' : 'episode'} is not renderable (its composition or timeline is missing)` };
  }
  const exists = await fs.stat(r.job.deliveredAbs).then((s) => s.isFile(), () => false);
  if (exists && !overwrite) {
    const st = await readStatus(ctx.root);
    const epId = parseJobId(id)?.episodeId ?? id;
    const e = Object.prototype.hasOwnProperty.call(st, epId) ? st[epId] : undefined;
    // A Short has one uploaded flag for all its platforms; the UI filters by the niche's platforms.
    const shortUp = r.job.short ? e?.uploadedShorts?.[r.job.short] === true : false;
    return {
      needsConfirm: true,
      deliveredFile: toRel(ctx, r.job.deliveredAbs),
      uploaded: r.job.short ? { youtube: shortUp, facebook: shortUp } : { youtube: e?.youtube === true, facebook: e?.facebook === true },
    };
  }
  const { position } = await enqueue(ctx.root, id, { overwrite });
  return { queued: true, position };
}

export type CancelResult = { ok: true } | { ok: false; status: 404 | 409; error: string };

/**
 * Removes a waiting item, or flags and kills a running one. While the pipeline is delivering (the
 * copy/trash/rename swap) nothing is touched and the caller gets 409.
 */
export async function cancelRender(
  ctx: Ctx,
  id: string,
  deps: { kill?: (pid: number) => Promise<unknown>; alive?: (pid: number) => boolean } = {},
): Promise<CancelResult> {
  const alive = deps.alive ?? isAlive;
  const [q, s] = await Promise.all([readQueue(ctx.root), readStatusFile(ctx.root, id)]);
  const item = q.items.find((i) => i.id === id);
  const eff = s ? effectiveState(s, Date.now(), alive) : null;
  if (eff === 'delivering') {
    const what = parseJobId(id)?.short ? 'Short' : 'episode';
    return { ok: false, status: 409, error: `Finishing delivery, can't cancel. The ${what} will be delivered in a moment.` };
  }
  if (item?.state === 'queued' && (await removeQueued(ctx.root, id))) return { ok: true };
  // A running item whose worker died is never finished by anyone: drop it.
  if (item?.state === 'running' && (await removeOrphaned(ctx.root, id, alive))) return { ok: true };
  const active = !!item || (eff !== null && eff !== 'stale' && ACTIVE_STATES.has(eff));
  if (!active) return { ok: false, status: 404, error: `Nothing to cancel for this ${parseJobId(id)?.short ? 'Short' : 'episode'}` };
  await requestCancel(ctx.root, id, { alive, kill: deps.kill });
  return { ok: true };
}

/**
 * Web stream over a byte range of a file. Pull-based, so backpressure applies; nothing is enqueued after
 * close or cancel, cancel destroys the node stream, and node stream errors close the web stream quietly.
 */
export function streamFile(
  abs: string,
  start: number,
  end: number,
  open: (p: string, o: { start: number; end: number }) => ReadStream = createReadStream,
): ReadableStream<Uint8Array> {
  const src = open(abs, { start, end });
  let done = false;
  let ctl!: ReadableStreamDefaultController<Uint8Array>;
  let wake: (() => void) | null = null;
  const finish = () => {
    if (done) return;
    done = true;
    try { ctl.close(); } catch { /* already closed */ }
    wake?.();
  };
  src.on('error', finish);
  src.on('end', finish);
  src.on('close', finish);
  return new ReadableStream<Uint8Array>({
    start(c) { ctl = c; },
    pull(c) {
      if (done) return;
      return new Promise<void>((resolve) => {
        const settle = () => { src.off('readable', onReadable); wake = null; resolve(); };
        const onReadable = () => {
          if (done) return settle();
          const chunk = src.read() as Buffer | null;
          if (chunk === null) return; // keep waiting; 'end' calls finish
          if (!done) { try { c.enqueue(new Uint8Array(chunk)); } catch { done = true; src.destroy(); } }
          settle();
        };
        wake = settle;
        src.on('readable', onReadable);
        onReadable();
      });
    },
    cancel() {
      done = true;
      wake?.();
      src.destroy();
    },
  });
}
