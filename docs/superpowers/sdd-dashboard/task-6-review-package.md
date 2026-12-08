diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/lib/library.ts dashboard/lib/library.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/lib/library.ts	2026-12-08 18:37:55
+++ dashboard/lib/library.ts	2026-12-08 18:51:26
@@ -6,6 +6,7 @@
 import { parsePostCopy } from './parse/postCopy';
 import { toAbs } from './paths';
 import { probeDuration } from './probe';
+import { renderOverlay } from './render/queue';
 import { scanNiche, type ScannedEpisode } from './scan';
 import { readStatus } from './statusStore';
 import type {
@@ -237,8 +238,15 @@
       const timeout = new Promise<null>((r) => (timer = setTimeout(() => r(null), timeoutMs)));
       return Promise.race([rawProbe(abs), timeout]).finally(() => clearTimeout(timer));
     });
-  const overlay = deps.renders ?? {};
   const warnings: string[] = [];
+  let overlay: RenderOverlay = deps.renders ?? {};
+  if (!deps.renders) {
+    try {
+      overlay = await renderOverlay(ctx.root);
+    } catch (err) {
+      warnings.push(`render queue could not be read: ${(err as Error).message}`);
+    }
+  }
   let status: StatusFile = {};
   try {
     status = await readStatus(ctx.root);
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/lib/render/pipeline.ts dashboard/lib/render/pipeline.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/lib/render/pipeline.ts	1970-01-01 08:00:00
+++ dashboard/lib/render/pipeline.ts	2026-12-08 18:52:01
@@ -0,0 +1,222 @@
+import fs from 'node:fs/promises';
+import path from 'node:path';
+import { isRenderable, loadManifest } from '../manifest';
+import { parseEpisodeId } from '../parse/names';
+import { isInside, toAbs, toRel } from '../paths';
+import type { Ctx, ManifestEntry, NicheConfig } from '../types';
+import { previewArgs, probeFrames } from './ffmpeg';
+import { masterEpisode } from './master';
+import { remotionRenderCommand, type Runner } from './proc';
+import { parseRemotionProgress } from './progress';
+import { createStatusWriter, type RenderStatusFile } from './status';
+
+export type TrashFn = (paths: string[]) => Promise<void>;
+export interface PipelineDeps {
+  run: Runner;
+  trash: TrashFn;
+  isCancelled: () => Promise<boolean>;
+}
+export type Loudness = NonNullable<RenderStatusFile['loudness']>;
+export type PipelineResult =
+  | { ok: true; delivered: string; loudness: Loudness }
+  | { ok: false; error: string; cancelled?: boolean };
+
+const PHONE_PREVIEW_WARN_BYTES = 28 * 1024 * 1024;
+
+class Cancelled extends Error {}
+
+async function statKind(p: string): Promise<'file' | 'dir' | null> {
+  try {
+    const s = await fs.stat(p);
+    return s.isFile() ? 'file' : s.isDirectory() ? 'dir' : null;
+  } catch {
+    return null;
+  }
+}
+
+export interface ResolvedJob {
+  niche: NicheConfig;
+  entry: ManifestEntry;
+  projectAbs: string;
+  rawAbs: string;
+  finalAbs: string;
+  previewAbs: string;
+  deliveredFolderAbs: string;
+  deliveredAbs: string;
+  ledgerAbs: string | null;
+}
+
+/** Looks the id up and resolves every path, refusing any that escape the project or content folder. */
+export async function resolveJob(ctx: Ctx, id: string): Promise<{ ok: true; job: ResolvedJob; renderable: boolean } | { ok: false; error: string }> {
+  const parsed = parseEpisodeId(id);
+  const niche = parsed ? ctx.config.niches.find((n) => n.slug === parsed.niche) : undefined;
+  if (!parsed || !niche || !niche.project) return { ok: false, error: `Unknown id: ${id}` };
+  const { entries } = await loadManifest(ctx, niche);
+  const entry = entries.find((e) => e.id === id);
+  if (!entry) return { ok: false, error: `Unknown id: ${id}` };
+  const projectAbs = toAbs(ctx, niche.project);
+  const contentAbs = toAbs(ctx, niche.contentFolder);
+  const inProject = (rel: string, what: string) => {
+    const abs = path.resolve(projectAbs, rel);
+    if (!isInside(projectAbs, abs)) throw new Error(`${what} is outside the project: ${rel}`);
+    return abs;
+  };
+  try {
+    const rawAbs = inProject(entry.rawOutput, 'rawOutput');
+    const base = rawAbs.replace(/\.mp4$/i, '');
+    const finalAbs = `${base}-final.mp4`;
+    const previewAbs = entry.previewOutput ? inProject(entry.previewOutput, 'previewOutput') : `${base}-preview.mp4`;
+    const ledgerAbs = entry.ledger ? inProject(entry.ledger, 'ledger') : null;
+    const deliveredFolderAbs = toAbs(ctx, entry.deliveredFolder);
+    if (!isInside(contentAbs, deliveredFolderAbs)) throw new Error(`deliveredFolder is outside ${niche.contentFolder}: ${entry.deliveredFolder}`);
+    const fileName = entry.deliveredFile ?? `${path.basename(deliveredFolderAbs)}.mp4`;
+    if (fileName !== path.basename(fileName) || fileName.includes('\\') || !/\.mp4$/i.test(fileName) || fileName.startsWith('.')) {
+      throw new Error(`deliveredFile must be a plain .mp4 file name: ${fileName}`);
+    }
+    const deliveredAbs = path.join(deliveredFolderAbs, fileName);
+    if (!isInside(contentAbs, deliveredAbs)) throw new Error(`delivered file is outside ${niche.contentFolder}`);
+    const renderable = await isRenderable(ctx, niche, entry);
+    return { ok: true, renderable, job: { niche, entry, projectAbs, rawAbs, finalAbs, previewAbs, deliveredFolderAbs, deliveredAbs, ledgerAbs } };
+  } catch (e) {
+    return { ok: false, error: (e as Error).message };
+  }
+}
+
+const tail = (s: string, n: number) => s.split(/\r?\n/).filter((l) => l.trim() !== '').slice(-n).join('\n');
+
+/**
+ * render → master → preview → deliver for one manifest id. Writes only the project's out/ files,
+ * .render-status/<id>.json, the delivered MP4 (old one trashed first) and one ledger line.
+ */
+export async function runPipeline(ctx: Ctx, id: string, o: { overwrite: boolean }, deps: PipelineDeps): Promise<PipelineResult> {
+  if (!parseEpisodeId(id)) return { ok: false, error: `Unknown id: ${id}` };
+  const writer = createStatusWriter(ctx.root, id, { status: 'queued', step: null, pid: process.pid });
+  const warnings: string[] = [];
+  const finish = async (p: Partial<RenderStatusFile>) => {
+    writer.update({ ...p, childPid: null, warnings, finishedAt: new Date().toISOString() });
+    await writer.stop();
+  };
+  const fail = async (error: string): Promise<PipelineResult> => {
+    await finish({ status: 'failed', error });
+    return { ok: false, error };
+  };
+  const cancelled = async (): Promise<PipelineResult> => {
+    await finish({ status: 'cancelled', error: 'Cancelled' });
+    return { ok: false, error: 'Cancelled', cancelled: true };
+  };
+  const checkCancel = async () => {
+    if (await deps.isCancelled()) throw new Cancelled();
+  };
+  // Every child (Remotion, ffprobe, ffmpeg) is recorded as childPid so Cancel can kill it.
+  const run: Runner = (cmd, args, opts = {}) =>
+    deps.run(cmd, args, {
+      ...opts,
+      onSpawn: (pid) => {
+        opts.onSpawn?.(pid);
+        writer.update({ childPid: pid });
+        void writer.flush();
+      },
+    }).finally(() => writer.update({ childPid: null }));
+
+  try {
+    // 1. Pre-checks: nothing has run yet.
+    const r = await resolveJob(ctx, id);
+    if (!r.ok) return await fail(r.error);
+    if (!r.renderable) return await fail(`Not renderable: ${id}`);
+    const { job } = r;
+    const outRel = toRel(ctx, job.deliveredAbs);
+    writer.update({ outputPath: outRel });
+    if ((await statKind(job.deliveredFolderAbs)) !== 'dir') return await fail(`Delivered folder missing: ${job.entry.deliveredFolder}`);
+    const replacing = (await statKind(job.deliveredAbs)) !== null;
+    if (replacing && !o.overwrite) return await fail('Delivered file exists; confirm overwrite');
+    writer.update({ replacing });
+    await checkCancel();
+
+    // 2. Render.
+    writer.update({ status: 'rendering', step: 'render', framesRendered: 0, totalFrames: 0, encodedFrames: 0 });
+    await fs.mkdir(path.dirname(job.rawAbs), { recursive: true });
+    const cmd = remotionRenderCommand(job.projectAbs, job.entry);
+    let totalFrames = 0;
+    const res = await run(cmd.cmd, cmd.args, {
+      cwd: cmd.cwd,
+      env: cmd.env,
+      onLine: (line) => {
+        const ev = parseRemotionProgress(line);
+        if (!ev) return;
+        if (ev.phase === 'rendering') {
+          totalFrames = ev.total; // `--frames` ranges make this differ from the composition length
+          writer.update({ status: 'rendering', framesRendered: ev.done, totalFrames: ev.total });
+        } else if (ev.phase === 'encoding') {
+          if (!totalFrames) totalFrames = ev.total;
+          writer.update({ status: 'encoding', encodedFrames: ev.done, totalFrames });
+        } else if (ev.phase === 'rendered' && totalFrames) {
+          writer.update({ framesRendered: totalFrames });
+        }
+      },
+    });
+    await checkCancel();
+    if (res.code !== 0) {
+      const how = res.code === null ? `signal ${res.signal ?? 'unknown'}` : `exit ${res.code}`;
+      return await fail(`Render failed (${how})\n${tail(res.stderr, 20)}`.trimEnd());
+    }
+    if ((await statKind(job.rawAbs)) !== 'file') return await fail(`Render finished but ${job.entry.rawOutput} is missing`);
+
+    // 3. Master (into a temp file; renamed to -final.mp4 only on pass).
+    writer.update({ status: 'mastering', step: 'master' });
+    const { frames, fps } = await probeFrames(job.rawAbs, run);
+    await checkCancel();
+    const m = await masterEpisode({ input: job.rawAbs, output: job.finalAbs, frames, fps, overrides: job.entry.mastering, run });
+    await checkCancel();
+    if (!m.ok) {
+      const last = m.last ? ` (last: ${m.last.lufs.toFixed(1)} LUFS, ${m.last.dbtp.toFixed(1)} dBTP)` : '';
+      return await fail(`Mastering failed: ${m.reason}${last}`);
+    }
+    const loudness: Loudness = { lufs: m.lufs, dbtp: m.dbtp, lra: m.lra, targetI: m.targetI, limiter: m.limiter };
+    writer.update({ loudness });
+
+    // 4. Preview.
+    writer.update({ status: 'previewing', step: 'preview' });
+    const kind = job.entry.mastering?.preview ?? 'small720';
+    await fs.mkdir(path.dirname(job.previewAbs), { recursive: true });
+    const pv = await run('ffmpeg', previewArgs(job.finalAbs, job.previewAbs, kind));
+    await checkCancel();
+    if (pv.code !== 0) return await fail(`Preview encode failed\n${tail(pv.stderr, 20)}`.trimEnd());
+    if (kind === 'phone480') {
+      const size = (await fs.stat(job.previewAbs).catch(() => null))?.size ?? 0;
+      if (size > PHONE_PREVIEW_WARN_BYTES) warnings.push(`Phone preview is ${(size / 1024 / 1024).toFixed(1)} MB (over 28 MB)`);
+      writer.update({ warnings });
+    }
+
+    // 5. Deliver. Last cancel point is above; from here the swap runs to completion.
+    writer.update({ status: 'delivering', step: 'deliver' });
+    if ((await statKind(job.deliveredFolderAbs)) !== 'dir') return await fail(`Delivered folder missing: ${job.entry.deliveredFolder}`);
+    const partial = `${job.deliveredAbs}.partial`;
+    await fs.copyFile(job.finalAbs, partial);
+    try {
+      const existsNow = (await statKind(job.deliveredAbs)) !== null;
+      if (existsNow && !o.overwrite) throw new Error('Delivered file appeared during the render; confirm overwrite');
+      if (existsNow) await deps.trash([job.deliveredAbs]); // spec call 10: the old MP4 goes to the Trash first
+      if ((await statKind(job.deliveredAbs)) !== null) throw new Error('Old delivered file is still in place after moving it to the Trash');
+      await fs.rename(partial, job.deliveredAbs);
+    } catch (e) {
+      await fs.rm(partial, { force: true });
+      return await fail(`Delivery failed: ${(e as Error).message}`);
+    }
+
+    if (job.ledgerAbs) {
+      try {
+        const prev = await fs.readFile(job.ledgerAbs, 'utf8');
+        const line = `EPISODE DELIVERED (dashboard) — ${loudness.lufs.toFixed(1)} LUFS, ${loudness.dbtp.toFixed(1)} dBTP\n`;
+        await fs.appendFile(job.ledgerAbs, (prev.length > 0 && !prev.endsWith('\n') ? '\n' : '') + line, 'utf8');
+      } catch (e) {
+        warnings.push(`Ledger not updated: ${(e as NodeJS.ErrnoException).code === 'ENOENT' ? `${job.entry.ledger} not found` : (e as Error).message}`);
+      }
+    }
+
+    await finish({ status: 'done', loudness, error: null });
+    return { ok: true, delivered: job.deliveredAbs, loudness };
+  } catch (e) {
+    if (e instanceof Cancelled) return cancelled();
+    return fail((e as Error).message);
+  }
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/lib/render/queue.ts dashboard/lib/render/queue.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/lib/render/queue.ts	1970-01-01 08:00:00
+++ dashboard/lib/render/queue.ts	2026-12-08 18:51:26
@@ -0,0 +1,226 @@
+import fsSync from 'node:fs';
+import fs from 'node:fs/promises';
+import path from 'node:path';
+import { parseEpisodeId } from '../parse/names';
+import type { RenderOverlay } from '../types';
+import { isAlive, killTree } from './proc';
+import {
+  ACTIVE_STATES, effectiveState, estimateRemainingMs, readAllStatuses, readStatusFile, renderStatusDir, writeJsonAtomic,
+  type RenderState, type RenderStatusFile,
+} from './status';
+
+export interface QueueItem {
+  id: string;
+  enqueuedAt: string;
+  overwrite: boolean;
+  state: 'queued' | 'running';
+  cancelRequested?: boolean;
+}
+export interface QueueFile {
+  items: QueueItem[];
+}
+
+const queueFile = (root: string) => path.join(renderStatusDir(root), 'queue.json');
+const lockDir = (root: string) => path.join(renderStatusDir(root), 'queue.lock');
+export const workerLockPath = (root: string) => path.join(renderStatusDir(root), 'worker.lock');
+
+const LOCK_RETRY_MS = 50;
+const LOCK_TIMEOUT_MS = 5000;
+const LOCK_STALE_MS = 10_000;
+const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
+
+/** Cross-process mutex: `mkdir` of .render-status/queue.lock is atomic. A lock older than 10 s is stale. */
+export async function withQueueLock<T>(root: string, fn: () => Promise<T>): Promise<T> {
+  await fs.mkdir(renderStatusDir(root), { recursive: true });
+  const dir = lockDir(root);
+  const deadline = Date.now() + LOCK_TIMEOUT_MS;
+  for (;;) {
+    try {
+      await fs.mkdir(dir);
+      break;
+    } catch (err) {
+      if ((err as NodeJS.ErrnoException).code !== 'EEXIST') throw err;
+      try {
+        const st = await fs.stat(dir);
+        if (Date.now() - st.mtimeMs > LOCK_STALE_MS) {
+          await fs.rm(dir, { recursive: true, force: true });
+          continue;
+        }
+      } catch {
+        continue; // vanished between mkdir and stat: retry at once
+      }
+      if (Date.now() >= deadline) throw new Error('Timed out waiting for the render queue lock');
+      await sleep(LOCK_RETRY_MS);
+    }
+  }
+  try {
+    return await fn();
+  } finally {
+    await fs.rm(dir, { recursive: true, force: true });
+  }
+}
+
+function validItem(x: unknown): x is QueueItem {
+  if (!x || typeof x !== 'object') return false;
+  const i = x as Record<string, unknown>;
+  return typeof i.id === 'string' && parseEpisodeId(i.id) !== null && typeof i.enqueuedAt === 'string' &&
+    typeof i.overwrite === 'boolean' && (i.state === 'queued' || i.state === 'running');
+}
+
+/** A missing or unreadable queue reads as empty (it is a git-ignored, per-machine file). */
+export async function readQueue(root: string): Promise<QueueFile> {
+  try {
+    const j = JSON.parse(await fs.readFile(queueFile(root), 'utf8')) as { items?: unknown };
+    const items = Array.isArray(j?.items) ? j.items.filter(validItem) : [];
+    const seen = new Set<string>();
+    return { items: items.filter((i) => (seen.has(i.id) ? false : (seen.add(i.id), true))) };
+  } catch {
+    return { items: [] };
+  }
+}
+
+const writeQueue = (root: string, q: QueueFile) => writeJsonAtomic(queueFile(root), q);
+
+export async function enqueue(root: string, id: string, o: { overwrite: boolean }): Promise<{ position: number; already: boolean }> {
+  if (!parseEpisodeId(id)) throw new Error(`Invalid episode id: ${JSON.stringify(id)}`);
+  return withQueueLock(root, async () => {
+    const q = await readQueue(root);
+    const i = q.items.findIndex((x) => x.id === id);
+    if (i >= 0) {
+      const item = q.items[i];
+      // A confirmed overwrite upgrades a still-waiting item; a running one keeps what it started with.
+      if (item.state === 'queued' && o.overwrite && !item.overwrite) {
+        item.overwrite = true;
+        await writeQueue(root, q);
+      }
+      return { position: i + 1, already: true };
+    }
+    q.items.push({ id, enqueuedAt: new Date().toISOString(), overwrite: o.overwrite, state: 'queued' });
+    await writeQueue(root, q);
+    return { position: q.items.length, already: false };
+  });
+}
+
+/** Removes a waiting item. False when the item is running or not queued at all. */
+export async function removeQueued(root: string, id: string): Promise<boolean> {
+  return withQueueLock(root, async () => {
+    const q = await readQueue(root);
+    const item = q.items.find((x) => x.id === id);
+    if (!item || item.state === 'running') return false;
+    q.items = q.items.filter((x) => x !== item);
+    await writeQueue(root, q);
+    return true;
+  });
+}
+
+/**
+ * Flags the item as cancelled and kills the current child process, if the status file shows a live
+ * worker on an active job (a dead worker's childPid may since have been reused by another process).
+ */
+export async function requestCancel(
+  root: string,
+  id: string,
+  deps: { kill?: (pid: number) => Promise<unknown>; alive?: (pid: number) => boolean } = {},
+): Promise<void> {
+  await withQueueLock(root, async () => {
+    const q = await readQueue(root);
+    const item = q.items.find((x) => x.id === id);
+    if (item && !item.cancelRequested) {
+      item.cancelRequested = true;
+      await writeQueue(root, q);
+    }
+  });
+  const s = await readStatusFile(root, id);
+  if (!s || s.childPid == null) return;
+  const alive = deps.alive ?? isAlive;
+  const eff = effectiveState(s, Date.now(), alive);
+  if (eff === 'stale' || !ACTIVE_STATES.has(eff)) return;
+  await (deps.kill ?? killTree)(s.childPid);
+}
+
+/** Marks the first waiting item running and returns it; drops waiting items whose cancel was requested. */
+export async function claimNext(root: string): Promise<QueueItem | null> {
+  return withQueueLock(root, async () => {
+    const q = await readQueue(root);
+    const before = q.items.length;
+    q.items = q.items.filter((x) => !(x.state === 'queued' && x.cancelRequested));
+    const next = q.items.find((x) => x.state === 'queued') ?? null;
+    if (next) next.state = 'running';
+    if (next || q.items.length !== before) await writeQueue(root, q);
+    return next ? { ...next } : null;
+  });
+}
+
+export async function finishItem(root: string, id: string): Promise<void> {
+  await withQueueLock(root, async () => {
+    const q = await readQueue(root);
+    const n = q.items.length;
+    q.items = q.items.filter((x) => x.id !== id);
+    if (q.items.length !== n) await writeQueue(root, q);
+  });
+}
+
+/** After a crash: running items go back to waiting (cancelled ones are dropped). */
+export async function resetRunning(root: string): Promise<void> {
+  await withQueueLock(root, async () => {
+    const q = await readQueue(root);
+    let changed = false;
+    q.items = q.items.filter((x) => {
+      if (x.state !== 'running') return true;
+      changed = true;
+      if (x.cancelRequested) return false;
+      x.state = 'queued';
+      return true;
+    });
+    if (changed) await writeQueue(root, q);
+  });
+}
+
+export function readWorkerLock(root: string): { pid: number; updatedAt: string } | null {
+  try {
+    const j = JSON.parse(fsSync.readFileSync(workerLockPath(root), 'utf8')) as { pid?: unknown; updatedAt?: unknown };
+    if (typeof j.pid !== 'number' || typeof j.updatedAt !== 'string') return null;
+    return { pid: j.pid, updatedAt: j.updatedAt };
+  } catch {
+    return null;
+  }
+}
+
+export function workerAlive(root: string, alive: (pid: number) => boolean = isAlive, now = Date.now()): boolean {
+  const l = readWorkerLock(root);
+  if (!l || !Number.isInteger(l.pid) || l.pid <= 1) return false;
+  const t = Date.parse(l.updatedAt);
+  return Number.isFinite(t) && now - t < 60_000 && alive(l.pid);
+}
+
+export interface RendersView {
+  workerAlive: boolean;
+  paused: boolean;
+  queue: QueueItem[];
+  statuses: (RenderStatusFile & { effective: RenderState | 'stale'; etaMs: number | null })[];
+}
+
+export async function rendersView(root: string, now = Date.now()): Promise<RendersView> {
+  const [q, statuses] = await Promise.all([readQueue(root), readAllStatuses(root)]);
+  const wa = workerAlive(root, isAlive, now);
+  return {
+    workerAlive: wa,
+    paused: q.items.length > 0 && !wa,
+    queue: q.items,
+    statuses: statuses.map((s) => {
+      const effective = effectiveState(s, now);
+      return { ...s, effective, etaMs: effective === s.status && s.status === 'rendering' ? estimateRemainingMs(s, now) : null };
+    }),
+  };
+}
+
+/** Per-episode overlay for the library: queue state, plus loudness from the last `done` run. */
+export async function renderOverlay(root: string): Promise<RenderOverlay> {
+  const [q, statuses] = await Promise.all([readQueue(root), readAllStatuses(root)]);
+  const out: RenderOverlay = Object.create(null);
+  for (const s of statuses) {
+    if (s.status === 'done' && s.loudness) out[s.id] = { done: { lufs: s.loudness.lufs, dbtp: s.loudness.dbtp } };
+  }
+  for (const i of q.items) out[i.id] = { ...out[i.id], state: i.state };
+  return out;
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/lib/render/status.ts dashboard/lib/render/status.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/lib/render/status.ts	1970-01-01 08:00:00
+++ dashboard/lib/render/status.ts	2026-12-08 18:50:51
@@ -0,0 +1,236 @@
+import fs from 'node:fs/promises';
+import path from 'node:path';
+import { parseEpisodeId } from '../parse/names';
+import { isAlive } from './proc';
+
+export type RenderState =
+  | 'queued'
+  | 'rendering'
+  | 'encoding'
+  | 'mastering'
+  | 'previewing'
+  | 'delivering'
+  | 'done'
+  | 'failed'
+  | 'cancelled';
+export type RenderStep = 'render' | 'master' | 'preview' | 'deliver';
+
+export interface RenderStatusFile {
+  id: string;
+  status: RenderState;
+  step: RenderStep | null;
+  framesRendered: number;
+  totalFrames: number;
+  encodedFrames: number;
+  startedAt: string;
+  updatedAt: string;
+  finishedAt: string | null;
+  outputPath: string;
+  pid: number;
+  childPid: number | null;
+  replacing: boolean;
+  loudness: { lufs: number; dbtp: number; lra: number | null; targetI: number; limiter: number | null } | null;
+  warnings: string[];
+  error: string | null;
+}
+
+export const ACTIVE_STATES: ReadonlySet<RenderState> = new Set([
+  'queued', 'rendering', 'encoding', 'mastering', 'previewing', 'delivering',
+]);
+export const TERMINAL_STATES: ReadonlySet<RenderState> = new Set(['done', 'failed', 'cancelled']);
+const ALL_STATES: ReadonlySet<string> = new Set([...ACTIVE_STATES, ...TERMINAL_STATES]);
+
+/** Files and folders at the top of .render-status/ that are not status files. */
+const RESERVED = new Set(['queue.json', 'worker.lock', 'queue.lock', 'worker.log']);
+
+export const renderStatusDir = (root: string) => path.join(root, '.render-status');
+
+/** `<root>/.render-status/<id>.json`. Throws for anything that is not a canonical episode id. */
+export function statusPath(root: string, id: string): string {
+  if (!parseEpisodeId(id)) throw new Error(`Invalid episode id: ${JSON.stringify(id)}`);
+  return path.join(renderStatusDir(root), ...id.split('/')) + '.json';
+}
+
+let tmpCounter = 0;
+/** Write JSON via a temp file in the same folder, then rename over the target. */
+export async function writeJsonAtomic(file: string, data: unknown): Promise<void> {
+  await fs.mkdir(path.dirname(file), { recursive: true });
+  const tmp = `${file}.tmp-${process.pid}-${++tmpCounter}`;
+  await fs.writeFile(tmp, JSON.stringify(data, null, 2) + '\n', 'utf8');
+  for (let attempt = 0; ; attempt++) {
+    try {
+      await fs.rename(tmp, file);
+      return;
+    } catch (err) {
+      const code = (err as NodeJS.ErrnoException).code;
+      if (attempt < 3 && (code === 'EPERM' || code === 'EBUSY' || code === 'EACCES')) {
+        await new Promise((r) => setTimeout(r, 25 * (attempt + 1)));
+        continue;
+      }
+      await fs.rm(tmp, { force: true });
+      throw err;
+    }
+  }
+}
+
+export function blankStatus(id: string, now = new Date()): RenderStatusFile {
+  const iso = now.toISOString();
+  return {
+    id,
+    status: 'queued',
+    step: null,
+    framesRendered: 0,
+    totalFrames: 0,
+    encodedFrames: 0,
+    startedAt: iso,
+    updatedAt: iso,
+    finishedAt: null,
+    outputPath: '',
+    pid: process.pid,
+    childPid: null,
+    replacing: false,
+    loudness: null,
+    warnings: [],
+    error: null,
+  };
+}
+
+/**
+ * Throttled, atomic status writer. The first state is written at once; later updates are coalesced
+ * so the file is rewritten at most once per `minIntervalMs`. A heartbeat refreshes `updatedAt`.
+ */
+export function createStatusWriter(
+  root: string,
+  id: string,
+  init: Partial<RenderStatusFile>,
+  o: { minIntervalMs?: number; heartbeatMs?: number } = {},
+): { update(p: Partial<RenderStatusFile>): void; flush(): Promise<void>; stop(): Promise<void>; current(): RenderStatusFile } {
+  const file = statusPath(root, id);
+  const minInterval = o.minIntervalMs ?? 500;
+  const heartbeatMs = o.heartbeatMs ?? 5000;
+  const state: RenderStatusFile = { ...blankStatus(id), ...init, id };
+  let lastWrite = 0;
+  let timer: ReturnType<typeof setTimeout> | null = null;
+  let chain: Promise<void> = Promise.resolve();
+  let stopped = false;
+
+  const write = () => {
+    if (timer) {
+      clearTimeout(timer);
+      timer = null;
+    }
+    lastWrite = Date.now();
+    const snapshot = JSON.parse(JSON.stringify(state)) as RenderStatusFile;
+    chain = chain.then(() => writeJsonAtomic(file, snapshot)).catch(() => {
+      /* a failed status write must never break the pipeline; the next write retries */
+    });
+    return chain;
+  };
+  const schedule = () => {
+    if (stopped || timer) return;
+    const wait = minInterval - (Date.now() - lastWrite);
+    if (wait <= 0) {
+      void write();
+      return;
+    }
+    timer = setTimeout(() => {
+      timer = null;
+      void write();
+    }, wait);
+    timer.unref?.();
+  };
+
+  void write();
+  const heartbeat = setInterval(() => {
+    state.updatedAt = new Date().toISOString();
+    schedule();
+  }, heartbeatMs);
+  heartbeat.unref?.();
+
+  return {
+    update(p) {
+      if (stopped) return;
+      Object.assign(state, p, { id, updatedAt: new Date().toISOString() });
+      schedule();
+    },
+    flush() {
+      return write();
+    },
+    async stop() {
+      stopped = true;
+      clearInterval(heartbeat);
+      await write();
+    },
+    current() {
+      return JSON.parse(JSON.stringify(state)) as RenderStatusFile;
+    },
+  };
+}
+
+function isStatusShape(j: unknown): j is RenderStatusFile {
+  if (!j || typeof j !== 'object' || Array.isArray(j)) return false;
+  const s = j as Record<string, unknown>;
+  return typeof s.id === 'string' && parseEpisodeId(s.id) !== null && typeof s.status === 'string' && ALL_STATES.has(s.status);
+}
+
+export async function readStatusFile(root: string, id: string): Promise<RenderStatusFile | null> {
+  try {
+    const j = JSON.parse(await fs.readFile(statusPath(root, id), 'utf8')) as unknown;
+    return isStatusShape(j) && j.id === id ? j : null;
+  } catch {
+    return null;
+  }
+}
+
+/** Every status file below .render-status/, skipping the queue, locks, logs and temp files. */
+export async function readAllStatuses(root: string): Promise<RenderStatusFile[]> {
+  const out: RenderStatusFile[] = [];
+  const walk = async (dir: string, top: boolean) => {
+    let ents: import('node:fs').Dirent[];
+    try {
+      ents = await fs.readdir(dir, { withFileTypes: true });
+    } catch {
+      return;
+    }
+    for (const e of ents) {
+      if (top && RESERVED.has(e.name)) continue;
+      const abs = path.join(dir, e.name);
+      if (e.isDirectory()) {
+        await walk(abs, false);
+      } else if (e.isFile() && e.name.endsWith('.json')) {
+        try {
+          const j = JSON.parse(await fs.readFile(abs, 'utf8')) as unknown;
+          // The file must sit at its own id's path, so a stray copy cannot shadow another episode.
+          if (isStatusShape(j) && statusPath(root, j.id) === abs) out.push(j);
+        } catch {
+          /* half-written or hand-broken: skip */
+        }
+      }
+    }
+  };
+  await walk(renderStatusDir(root), true);
+  return out.sort((a, b) => a.id.localeCompare(b.id));
+}
+
+/** An active state whose worker is dead, or that has not been refreshed for 60 s, is stale. */
+export function effectiveState(
+  s: RenderStatusFile,
+  now: number,
+  alive: (pid: number) => boolean = isAlive,
+): RenderState | 'stale' {
+  if (!ACTIVE_STATES.has(s.status)) return s.status;
+  const updated = Date.parse(s.updatedAt);
+  if (!Number.isFinite(updated) || now - updated > 60_000) return 'stale';
+  if (!Number.isInteger(s.pid) || s.pid <= 1 || !alive(s.pid)) return 'stale';
+  return s.status;
+}
+
+/** elapsed × (total − done) / done, from rendered frames; null before the first frame. */
+export function estimateRemainingMs(s: RenderStatusFile, now: number): number | null {
+  const done = s.framesRendered;
+  const total = s.totalFrames;
+  const started = Date.parse(s.startedAt);
+  if (!(done > 0) || !(total > 0) || !Number.isFinite(started)) return null;
+  const elapsed = Math.max(0, now - started);
+  return Math.max(0, Math.round((elapsed * (total - done)) / done));
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/lib/render/worker.ts dashboard/lib/render/worker.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/lib/render/worker.ts	1970-01-01 08:00:00
+++ dashboard/lib/render/worker.ts	2026-12-08 18:55:58
@@ -0,0 +1,231 @@
+import { spawn } from 'node:child_process';
+import fsSync from 'node:fs';
+import fs from 'node:fs/promises';
+import path from 'node:path';
+import { dashboardDir } from '../root';
+import type { Ctx } from '../types';
+import { runPipeline, type PipelineDeps, type TrashFn } from './pipeline';
+import { isAlive, killTree, runProcess, type Runner } from './proc';
+import {
+  claimNext, finishItem, readQueue, readWorkerLock, resetRunning, withQueueLock, workerAlive, workerLockPath,
+} from './queue';
+import { readStatusFile, renderStatusDir, statusPath, writeJsonAtomic } from './status';
+
+const HEARTBEAT_MS = 5000;
+const CANCEL_POLL_MS = 1000;
+
+export const defaultTrash: TrashFn = async (paths) => {
+  const { default: trash } = await import('trash');
+  await trash(paths, { glob: false });
+};
+
+export function defaultIsCancelled(root: string, id: string): () => Promise<boolean> {
+  return async () => (await readQueue(root)).items.some((i) => i.id === id && i.cancelRequested === true);
+}
+
+type SignalTarget = Pick<NodeJS.Process, 'on' | 'off'>;
+export const CANCEL_SIGNALS: NodeJS.Signals[] =
+  process.platform === 'win32' ? ['SIGINT', 'SIGTERM', 'SIGHUP', 'SIGBREAK'] : ['SIGINT', 'SIGTERM', 'SIGHUP'];
+const EXIT_CODE: Partial<Record<NodeJS.Signals, number>> = { SIGHUP: 129, SIGINT: 130, SIGTERM: 143, SIGBREAK: 149 };
+
+export interface RunWorkerOptions {
+  deps?: Partial<PipelineDeps>;
+  log?: (s: string) => void;
+  pipeline?: typeof runPipeline;
+  /** Kills a child process tree (default `killTree`). */
+  kill?: (pid: number) => Promise<unknown>;
+  /** Called after a signal has been handled (default `process.exit`). */
+  exit?: (code: number) => void;
+  /** Where signal handlers are installed (default `process`); `null` installs none. */
+  signals?: SignalTarget | null;
+  /** How long a signal waits for the pipeline to record `cancelled` before forcing it (default 10 s). */
+  signalGraceMs?: number;
+  heartbeatMs?: number;
+}
+
+/** Takes worker.lock (or a dead worker's), under the queue lock so two starters cannot both win. */
+async function acquireWorkerLock(root: string): Promise<boolean> {
+  return withQueueLock(root, async () => {
+    const file = workerLockPath(root);
+    const body = () => JSON.stringify({ pid: process.pid, updatedAt: new Date().toISOString() }) + '\n';
+    try {
+      await fs.writeFile(file, body(), { flag: 'wx' });
+      return true;
+    } catch (err) {
+      if ((err as NodeJS.ErrnoException).code !== 'EEXIST') throw err;
+    }
+    if (workerAlive(root)) return false;
+    await fs.rm(file, { force: true });
+    await fs.writeFile(file, body(), { flag: 'wx' });
+    return true;
+  });
+}
+
+async function releaseWorkerLock(root: string): Promise<void> {
+  if (readWorkerLock(root)?.pid === process.pid) await fs.rm(workerLockPath(root), { force: true });
+}
+
+/**
+ * Runs queued jobs one at a time until the queue is empty. Leftover `running` items from a crashed
+ * worker are reset to waiting first, so they run before anything newer.
+ */
+export async function runWorker(ctx: Ctx, o: RunWorkerOptions = {}): Promise<void> {
+  const root = ctx.root;
+  const log = o.log ?? (() => {});
+  const pipeline = o.pipeline ?? runPipeline;
+  const kill = o.kill ?? killTree;
+  const exit = o.exit ?? ((code: number) => process.exit(code));
+  const signals = o.signals === undefined ? process : o.signals;
+  const graceMs = o.signalGraceMs ?? 10_000;
+
+  if (!(await acquireWorkerLock(root))) {
+    log('[worker] another worker is running; exiting');
+    return;
+  }
+  const heartbeat = setInterval(() => {
+    if (readWorkerLock(root)?.pid !== process.pid) return;
+    void writeJsonAtomic(workerLockPath(root), { pid: process.pid, updatedAt: new Date().toISOString() }).catch(() => {});
+  }, o.heartbeatMs ?? HEARTBEAT_MS);
+  heartbeat.unref?.();
+
+  let current: { id: string; promise: Promise<unknown> } | null = null;
+  const children = new Set<number>();
+  let stopping = false;
+  let markStopped: () => void = () => {};
+  const stopped = new Promise<null>((r) => (markStopped = () => r(null)));
+
+  // Track every child the pipeline spawns, so a signal or a cancel can kill it.
+  const baseRun: Runner = o.deps?.run ?? runProcess;
+  const trackedRun: Runner = (cmd, args, opts = {}) => {
+    let pid: number | null = null;
+    return baseRun(cmd, args, {
+      ...opts,
+      onSpawn: (p) => {
+        pid = p;
+        children.add(p);
+        if (stopping) void kill(p);
+        opts.onSpawn?.(p);
+      },
+    }).finally(() => {
+      if (pid !== null) children.delete(pid);
+    });
+  };
+  const killChildren = () => Promise.all([...children].map((p) => kill(p).catch(() => false)));
+
+  const onSignal = async (sig: NodeJS.Signals) => {
+    if (stopping) {
+      // Second signal: kill again and leave at once.
+      await killChildren();
+      exit(1);
+      return;
+    }
+    stopping = true;
+    log(`[worker] ${sig}: cancelling${current ? ` ${current.id}` : ''}`);
+    const job = current;
+    if (job) {
+      await withQueueLock(root, async () => {
+        const q = await readQueue(root);
+        const it = q.items.find((i) => i.id === job.id);
+        if (it) {
+          it.cancelRequested = true;
+          await writeJsonAtomic(path.join(renderStatusDir(root), 'queue.json'), q);
+        }
+      }).catch(() => {});
+    }
+    await killChildren();
+    if (job) {
+      let timer: ReturnType<typeof setTimeout> | undefined;
+      const settled = await Promise.race([
+        job.promise.then(() => true, () => true),
+        new Promise<boolean>((r) => (timer = setTimeout(() => r(false), graceMs))),
+      ]);
+      clearTimeout(timer);
+      const s = await readStatusFile(root, job.id);
+      if (!settled || (s && s.status !== 'cancelled' && s.status !== 'done' && s.status !== 'failed')) {
+        // The pipeline did not get to record it: mark it cancelled ourselves.
+        const now = new Date().toISOString();
+        await writeJsonAtomic(statusPath(root, job.id), {
+          ...(s ?? {}), id: job.id, status: 'cancelled', childPid: null, error: `Cancelled (${sig})`, updatedAt: now, finishedAt: now,
+        }).catch(() => {});
+      }
+      await finishItem(root, job.id).catch(() => {});
+    }
+    clearInterval(heartbeat);
+    await releaseWorkerLock(root).catch(() => {});
+    uninstall();
+    markStopped();
+    exit(EXIT_CODE[sig] ?? 1);
+  };
+  let signalDone: Promise<void> | null = null;
+  const handlers = new Map<NodeJS.Signals, () => void>();
+  for (const sig of CANCEL_SIGNALS) {
+    const h = () => {
+      const p = onSignal(sig);
+      signalDone ??= p;
+    };
+    handlers.set(sig, h);
+    signals?.on(sig, h);
+  }
+  const uninstall = () => {
+    for (const [sig, h] of handlers) signals?.off(sig, h);
+    handlers.clear();
+  };
+
+  try {
+    await resetRunning(root);
+    log('[worker] started');
+    while (!stopping) {
+      const item = await claimNext(root);
+      if (!item || stopping) break;
+      log(`[worker] ${item.id}: start${item.overwrite ? ' (overwrite)' : ''}`);
+      const isCancelled = o.deps?.isCancelled ?? defaultIsCancelled(root, item.id);
+      const deps: PipelineDeps = { run: trackedRun, trash: o.deps?.trash ?? defaultTrash, isCancelled };
+      // A UI cancel flags the queue item; kill the running child as soon as we see it.
+      const poll = setInterval(() => {
+        void isCancelled().then((c) => (c ? killChildren() : undefined)).catch(() => {});
+      }, CANCEL_POLL_MS);
+      poll.unref?.();
+      const promise = pipeline(ctx, item.id, { overwrite: item.overwrite }, deps)
+        .catch((e: unknown) => ({ ok: false as const, error: (e as Error).message }));
+      current = { id: item.id, promise };
+      // A signal handler that gave up waiting on a hung child must not leave us stuck here.
+      const result = await Promise.race([promise, stopped]);
+      clearInterval(poll);
+      current = null;
+      if (stopping || !result) break; // the signal handler finishes the item and exits
+      log(`[worker] ${item.id}: ${result.ok ? `done (${result.loudness.lufs.toFixed(1)} LUFS, ${result.loudness.dbtp.toFixed(1)} dBTP)` : result.error.split('\n')[0]}`);
+      await finishItem(root, item.id);
+    }
+  } finally {
+    if (stopping) {
+      await signalDone;
+    } else {
+      clearInterval(heartbeat);
+      uninstall();
+      await releaseWorkerLock(root).catch(() => {});
+      log('[worker] queue empty; exiting');
+    }
+  }
+}
+
+/** Starts the detached worker unless one is alive. Its output is appended to .render-status/worker.log. */
+export function ensureWorker(ctx: Ctx): { started: boolean } {
+  if (workerAlive(ctx.root, isAlive)) return { started: false };
+  const dir = dashboardDir();
+  fsSync.mkdirSync(renderStatusDir(ctx.root), { recursive: true });
+  const fd = fsSync.openSync(path.join(renderStatusDir(ctx.root), 'worker.log'), 'a');
+  try {
+    const child = spawn(process.execPath, ['--import', 'tsx', path.join(dir, 'scripts', 'worker.ts')], {
+      cwd: dir,
+      detached: true,
+      stdio: ['ignore', fd, fd],
+      env: { ...process.env, CREATOR_ROOT: ctx.root },
+      windowsHide: true,
+    });
+    child.on('error', () => {});
+    child.unref();
+  } finally {
+    fsSync.closeSync(fd);
+  }
+  return { started: true };
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/lib/types.ts dashboard/lib/types.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/lib/types.ts	2026-12-08 18:34:49
+++ dashboard/lib/types.ts	2026-12-08 18:51:26
@@ -107,7 +107,8 @@
   generatedAt: string;
 }
 
-export type RenderOverlay = Record<string, { state: 'queued' | 'running'; done?: { lufs: number; dbtp: number } }>;
+/** `state` is set while the id is in the render queue; `done` comes from its last finished render. */
+export type RenderOverlay = Record<string, { state?: 'queued' | 'running'; done?: { lufs: number; dbtp: number } }>;
 
 export type StatusEntry = { youtube: boolean; facebook: boolean; updatedAt: string };
 export type StatusFile = Record<string, StatusEntry>;
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/scripts/deliver.ts dashboard/scripts/deliver.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/scripts/deliver.ts	1970-01-01 08:00:00
+++ dashboard/scripts/deliver.ts	2026-12-08 18:53:09
@@ -0,0 +1,141 @@
+import fs from 'node:fs';
+import { getCtx } from '../lib/ctx';
+import { resolveJob } from '../lib/render/pipeline';
+import { enqueue, readQueue, requestCancel, workerAlive } from '../lib/render/queue';
+import { readStatusFile, TERMINAL_STATES, type RenderStatusFile } from '../lib/render/status';
+import { runWorker } from '../lib/render/worker';
+import { readStatus } from '../lib/statusStore';
+
+// npm run deliver -- <id> [--overwrite]
+// Exit codes: 0 done, 1 failed or cancelled, 2 refused before queueing.
+
+const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
+
+function clock(ms: number): string {
+  const s = Math.max(0, Math.round(ms / 1000));
+  const h = Math.floor(s / 3600);
+  const m = Math.floor((s % 3600) / 60);
+  const ss = String(s % 60).padStart(2, '0');
+  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
+}
+
+export function progressLine(s: RenderStatusFile, now: number): string {
+  const pct = (d: number, t: number) => (t > 0 ? `${Math.floor((d / t) * 100)}%` : '');
+  switch (s.status) {
+    case 'rendering': {
+      const started = Date.parse(s.startedAt);
+      const eta = s.framesRendered > 0 && s.totalFrames > 0
+        ? ` · ${clock(((now - started) * (s.totalFrames - s.framesRendered)) / s.framesRendered)} left` : '';
+      return `[render] ${s.framesRendered}/${s.totalFrames} ${pct(s.framesRendered, s.totalFrames)}${eta}`;
+    }
+    case 'encoding': return `[encode] ${s.encodedFrames}/${s.totalFrames} ${pct(s.encodedFrames, s.totalFrames)}`;
+    case 'mastering': return '[master] mastering loudness…';
+    case 'previewing': return '[preview] encoding phone preview…';
+    case 'delivering': return '[deliver] copying into the delivered folder…';
+    case 'queued': return '[queue] starting…';
+    case 'done': return `done — ${s.loudness ? `${s.loudness.lufs.toFixed(1)} LUFS, ${s.loudness.dbtp.toFixed(1)} dBTP` : ''} → ${s.outputPath}`;
+    case 'cancelled': return 'cancelled';
+    case 'failed': return `failed: ${s.error ?? 'unknown error'}`;
+  }
+}
+
+async function main(): Promise<number> {
+  const args = process.argv.slice(2);
+  const overwrite = args.includes('--overwrite');
+  const ids = args.filter((a) => !a.startsWith('--'));
+  if (ids.length !== 1) {
+    console.error('usage: npm run deliver -- <niche>/<s1|longform>/<NN> [--overwrite]');
+    return 2;
+  }
+  const id = ids[0];
+  const ctx = getCtx();
+  const root = ctx.root;
+
+  const r = await resolveJob(ctx, id);
+  if (!r.ok) {
+    console.error(r.error.startsWith('Unknown id') ? `unknown id: ${id}` : `${id}: ${r.error}`);
+    return 2;
+  }
+  if (!r.renderable) {
+    console.error(`${id} is not renderable (missing entry file, composition or timeline)`);
+    return 2;
+  }
+  if (!fs.existsSync(r.job.deliveredFolderAbs)) {
+    console.error(`Delivered folder missing: ${r.job.entry.deliveredFolder}`);
+    return 2;
+  }
+  if (fs.existsSync(r.job.deliveredAbs) && !overwrite) {
+    let uploaded = 'upload flags unknown (status.json unreadable)';
+    try {
+      const st = await readStatus(root);
+      const e = Object.hasOwn(st, id) ? st[id] : undefined;
+      const on = [e?.youtube && 'YouTube', e?.facebook && 'Facebook'].filter(Boolean);
+      uploaded = on.length ? `it is marked uploaded to ${on.join(' and ')}` : 'it is not marked uploaded';
+    } catch { /* keep "unknown" */ }
+    console.error(`${id} is already delivered (${r.job.entry.deliveredFolder}); ${uploaded}.`);
+    console.error('Re-run with --overwrite to replace it (the old MP4 goes to the Trash).');
+    return 2;
+  }
+
+  const q = await enqueue(root, id, { overwrite });
+  const inQueue = async () => (await readQueue(root)).items.some((i) => i.id === id);
+  const startedAt = Date.now();
+
+  // Prints status changes until the item has left the queue and its status is terminal.
+  let last = '';
+  const show = (s: RenderStatusFile | null) => {
+    if (!s || Date.parse(s.updatedAt) < startedAt - 1000) return;
+    const line = progressLine(s, Date.now());
+    if (line !== last) console.log(line);
+    last = line;
+  };
+  const follow = async (): Promise<RenderStatusFile | null> => {
+    for (;;) {
+      const s = await readStatusFile(root, id);
+      show(s);
+      if (!(await inQueue()) && s && TERMINAL_STATES.has(s.status)) return s;
+      if (!(await inQueue()) && !workerAlive(root)) return s; // worker died; nothing more will happen
+      await sleep(1000);
+    }
+  };
+
+  if (!workerAlive(root)) {
+    console.log(`queued ${id}${q.already ? ' (already queued)' : ''}; running the worker here (Ctrl-C cancels)`);
+    const ticker = setInterval(() => void readStatusFile(root, id).then(show), 1000);
+    try {
+      await runWorker(ctx, { log: (s) => { if (!s.includes(id)) console.log(s); } });
+    } finally {
+      clearInterval(ticker);
+    }
+    if (await inQueue()) {
+      // Another worker took the lock between our check and runWorker.
+      console.log('another worker picked up the queue; following it');
+    } else {
+      const s = await readStatusFile(root, id);
+      show(s);
+      return s?.status === 'done' ? 0 : 1;
+    }
+  } else {
+    console.log(`queued ${id} at position ${q.position}${q.already ? ' (already queued)' : ''}; a worker is running, following its progress (Ctrl-C cancels)`);
+  }
+
+  let cancelling = false;
+  const onSig = () => {
+    if (cancelling) process.exit(1);
+    cancelling = true;
+    console.log(`cancelling ${id}…`);
+    void requestCancel(root, id).catch((e: unknown) => console.error(`cancel failed: ${(e as Error).message}`));
+  };
+  for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP'] as const) process.on(sig, onSig);
+  if (process.platform === 'win32') process.on('SIGBREAK', onSig);
+  const s = await follow();
+  return s?.status === 'done' ? 0 : 1;
+}
+
+main().then(
+  (code) => process.exit(code),
+  (err: unknown) => {
+    console.error((err as Error).message);
+    process.exit(1);
+  },
+);
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/scripts/worker.ts dashboard/scripts/worker.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/scripts/worker.ts	1970-01-01 08:00:00
+++ dashboard/scripts/worker.ts	2026-12-08 18:53:09
@@ -0,0 +1,11 @@
+import { getCtx } from '../lib/ctx';
+import { runWorker } from '../lib/render/worker';
+
+// Detached queue worker started by ensureWorker (or `npm run worker`). Logs go to .render-status/worker.log.
+const stamp = () => new Date().toISOString();
+runWorker(getCtx(), { log: (s) => console.log(`${stamp()} ${s}`) })
+  .then(() => process.exit(0))
+  .catch((err: unknown) => {
+    console.error(`${stamp()} [worker] crashed: ${(err as Error).stack ?? String(err)}`);
+    process.exit(1);
+  });
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/test/helpers/renderFixture.ts dashboard/test/helpers/renderFixture.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/test/helpers/renderFixture.ts	1970-01-01 08:00:00
+++ dashboard/test/helpers/renderFixture.ts	2026-12-08 18:56:14
@@ -0,0 +1,100 @@
+import fs from 'node:fs';
+import fsp from 'node:fs/promises';
+import os from 'node:os';
+import path from 'node:path';
+import { validateConfig } from '../../lib/config';
+import type { RunResult, Runner } from '../../lib/render/proc';
+import type { Ctx, ManifestEntry } from '../../lib/types';
+
+const FIXTURE = path.resolve(__dirname, '../../fixtures/repo');
+export const fx = (n: string) => fs.readFileSync(path.resolve(__dirname, '../../fixtures/ffmpeg', n), 'utf8');
+
+export const PROJECT = 'got-everything-covered/still-unsolved';
+export const SU1 = 'output/Got Everything Covered/Still Unsolved/Season 1';
+export const EP01_FOLDER = `${SU1}/Ep01 - The Mary Celeste`;
+export const EP01_MP4 = `${EP01_FOLDER}/Ep01 - The Mary Celeste.mp4`;
+
+/** Temp copy of fixtures/repo with a stub Remotion CLI (never executed) and an editable manifest. */
+export async function makeRenderRoot(): Promise<{ root: string; ctx: Ctx; setEntries: (e: Partial<ManifestEntry>[]) => Promise<void> }> {
+  const root = await fsp.mkdtemp(path.join(os.tmpdir(), 'render-'));
+  await fsp.cp(FIXTURE, root, { recursive: true });
+  const cli = path.join(root, 'node_modules/@remotion/cli/remotion-cli.js');
+  await fsp.mkdir(path.dirname(cli), { recursive: true });
+  await fsp.writeFile(cli, 'throw new Error("stub: tests must never execute the CLI")\n');
+  const json = JSON.parse(await fsp.readFile(path.join(root, 'creator.config.json'), 'utf8'));
+  const ctx: Ctx = { root, config: validateConfig(json) };
+  const setEntries = async (entries: Partial<ManifestEntry>[]) => {
+    const file = path.join(root, PROJECT, 'episodes.manifest.json');
+    await fsp.writeFile(file, JSON.stringify({ version: 1, project: 'still-unsolved', episodes: entries }, null, 2));
+  };
+  return { root, ctx, setEntries };
+}
+
+export const ep01 = (over: Partial<ManifestEntry> = {}): Partial<ManifestEntry> => ({
+  id: 'still-unsolved/s1/01', niche: 'still-unsolved', season: 1, number: 1, title: 'The Mary Celeste',
+  composition: 'Ep01', entry: 'src/index.ts', rawOutput: 'out/ep01.mp4', deliveredFolder: EP01_FOLDER, ...over,
+});
+
+export interface FakeRunOpts {
+  /** Called when the render "starts"; resolve the returned promise to finish it. */
+  onRender?: (ctl: { pid: number; finish: (r?: Partial<RunResult>) => void }) => void;
+  ebur?: string[];
+  renderCode?: number;
+  previewBytes?: number;
+}
+
+/** Fake Runner: render writes the raw file, ffprobe answers 20 frames @ 30 fps, ffmpeg writes outputs. */
+export function fakeRunner(o: FakeRunOpts = {}) {
+  const calls: { cmd: string; args: string[] }[] = [];
+  let eb = 0;
+  let nextPid = 900_001;
+  const ok = (p: Partial<RunResult> = {}): RunResult => ({ code: 0, signal: null, stdout: '', stderr: '', ...p });
+  const run: Runner = async (cmd, args, opts = {}) => {
+    calls.push({ cmd, args });
+    const pid = nextPid++;
+    opts.onSpawn?.(pid);
+    if (args[0]?.endsWith('remotion-cli.js')) {
+      for (const l of ['Bundling 100%', 'Rendered 10/20, time remaining: 1s', 'Rendered 20/20, time remaining: 0s', 'Encoded 20/20']) {
+        opts.onLine?.(l, 'stderr');
+      }
+      const finishWith = async (r: Partial<RunResult> = {}) => {
+        const res = ok({ code: o.renderCode ?? 0, stderr: 'line a\nline b\n', ...r });
+        if (res.code === 0) {
+          const raw = path.resolve(opts.cwd!, args[4]);
+          await fsp.mkdir(path.dirname(raw), { recursive: true });
+          await fsp.writeFile(raw, 'RAW');
+        }
+        return res;
+      };
+      if (o.onRender) {
+        return new Promise<RunResult>((resolve) => o.onRender!({ pid, finish: (r) => void finishWith(r).then(resolve) }));
+      }
+      return finishWith();
+    }
+    if (cmd === 'ffprobe') return ok({ stdout: JSON.stringify({ streams: [{ nb_frames: '20', r_frame_rate: '30/1' }] }) });
+    const af = args.includes('-af') ? args[args.indexOf('-af') + 1] : '';
+    if (af.startsWith('ebur128')) {
+      const list = o.ebur ?? ['ebur128-ok.txt'];
+      return ok({ stderr: fx(list[Math.min(eb++, list.length - 1)]) });
+    }
+    if (af.includes('print_format=json')) {
+      return ok({ stderr: fx(af.includes('measured_I') ? 'loudnorm-pass2-dynamic.txt' : 'loudnorm-pass1.txt') });
+    }
+    const out = args[args.length - 1];
+    const isPreview = args.includes('libx264');
+    await fsp.writeFile(out, isPreview ? Buffer.alloc(o.previewBytes ?? 3) : 'FINAL');
+    return ok();
+  };
+  return { run, calls };
+}
+
+/** sha-free snapshot of a folder: name → content. */
+export async function snapshot(dir: string): Promise<Record<string, string>> {
+  const out: Record<string, string> = {};
+  for (const n of (await fsp.readdir(dir)).sort()) {
+    const abs = path.join(dir, n);
+    const st = await fsp.stat(abs);
+    out[n] = st.isFile() ? `${st.size}:${st.mtimeMs}:${await fsp.readFile(abs, 'base64')}` : 'dir';
+  }
+  return out;
+}
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/test/library.test.ts dashboard/test/library.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/test/library.test.ts	2026-12-08 18:37:55
+++ dashboard/test/library.test.ts	2026-12-08 18:56:31
@@ -5,6 +5,8 @@
 import { validateConfig } from '../lib/config';
 import { buildLibrary, deriveStatus } from '../lib/library';
 import { StatusFileCorruptError } from '../lib/statusStore';
+import { enqueue } from '../lib/render/queue';
+import { blankStatus, statusPath, writeJsonAtomic } from '../lib/render/status';
 import type { Ctx, Episode, Library } from '../lib/types';
 
 const FIXTURE = path.resolve(__dirname, '../fixtures/repo');
@@ -131,6 +133,18 @@
     expect(ep(lib, 'still-unsolved/s1/01').status).toBe('rendering');
     expect(ep(lib, 'still-unsolved/s1/04').status).toBe('queued');
     expect(ep(lib, 'still-unsolved/s1/04').loudness).toEqual({ lufs: -14, dbtp: -1.5 });
+  });
+
+  test('without deps.renders the overlay comes from .render-status (queue + last done)', async () => {
+    await enqueue(tmp, 'still-unsolved/s1/04', { overwrite: false });
+    const id = 'still-unsolved/s1/01';
+    await writeJsonAtomic(statusPath(tmp, id), {
+      ...blankStatus(id), status: 'done', loudness: { lufs: -13.6, dbtp: -1.2, lra: 2.4, targetI: -13, limiter: 0.8 },
+    });
+    const lib = await buildLibrary(ctx, { probe });
+    expect(ep(lib, 'still-unsolved/s1/04').status).toBe('queued');
+    expect(ep(lib, id).status).toBe('delivered');
+    expect(ep(lib, id).loudness).toEqual({ lufs: -13.6, dbtp: -1.2 });
   });
 
   test('invalid manifest entry becomes a warning, others survive', async () => {
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/test/pipeline.test.ts dashboard/test/pipeline.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/test/pipeline.test.ts	1970-01-01 08:00:00
+++ dashboard/test/pipeline.test.ts	2026-12-08 18:56:05
@@ -0,0 +1,213 @@
+import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
+import fs from 'node:fs';
+import fsp from 'node:fs/promises';
+import path from 'node:path';
+import { runPipeline, type PipelineDeps } from '@/lib/render/pipeline';
+import { readStatusFile, statusPath, type RenderStatusFile } from '@/lib/render/status';
+import type { Ctx } from '@/lib/types';
+import { EP01_FOLDER, EP01_MP4, PROJECT, ep01, fakeRunner, makeRenderRoot, snapshot } from './helpers/renderFixture';
+
+const ID = 'still-unsolved/s1/01';
+let root: string;
+let ctx: Ctx;
+let setEntries: Awaited<ReturnType<typeof makeRenderRoot>>['setEntries'];
+let trashed: string[][];
+
+beforeEach(async () => {
+  ({ root, ctx, setEntries } = await makeRenderRoot());
+  trashed = [];
+});
+afterEach(async () => { vi.restoreAllMocks(); await fsp.rm(root, { recursive: true, force: true }); });
+
+const deps = (run: PipelineDeps['run'], over: Partial<PipelineDeps> = {}): PipelineDeps => ({
+  run,
+  trash: async (p) => {
+    trashed.push(p);
+    for (const f of p) await fsp.rm(f); // stands in for moving to the Trash
+  },
+  isCancelled: async () => false,
+  ...over,
+});
+const abs = (rel: string) => path.join(root, rel);
+const remotionCalls = (calls: { cmd: string; args: string[] }[]) => calls.filter((c) => c.args[0]?.endsWith('remotion-cli.js'));
+
+/** Every status snapshot written to the id's file, in order. */
+function captureStatuses(id: string) {
+  const seen: RenderStatusFile[] = [];
+  const real = fsp.rename.bind(fsp);
+  vi.spyOn(fsp, 'rename').mockImplementation(async (from, to) => {
+    if (to === statusPath(root, id)) seen.push(JSON.parse(fs.readFileSync(from, 'utf8')));
+    return real(from, to);
+  });
+  return seen;
+}
+
+describe('runPipeline', () => {
+  test('runs render → master → preview → deliver and ends done with loudness', async () => {
+    await setEntries([ep01({ deliveredFile: 'Ep01 - New Cut.mp4' })]);
+    const seen = captureStatuses(ID);
+    const { run, calls } = fakeRunner();
+    const r = await runPipeline(ctx, ID, { overwrite: false }, deps(run));
+    expect(r).toMatchObject({ ok: true, loudness: { lufs: -13.6, dbtp: -1.2, targetI: -13, limiter: 0.8 } });
+    const delivered = abs(`${EP01_FOLDER}/Ep01 - New Cut.mp4`);
+    expect(r.ok && r.delivered).toBe(delivered);
+    expect(await fsp.readFile(delivered, 'utf8')).toBe('FINAL');
+    expect(fs.existsSync(abs(`${PROJECT}/out/ep01-final.mp4`))).toBe(true);
+    expect(fs.existsSync(abs(`${PROJECT}/out/ep01-preview.mp4`))).toBe(true);
+    const steps = seen.map((s) => s.step).filter((s, i, a) => s !== a[i - 1]);
+    expect(steps).toEqual([null, 'render', 'master', 'preview', 'deliver']);
+    expect(seen.some((s) => s.status === 'rendering' || s.status === 'encoding')).toBe(true);
+    const final = await readStatusFile(root, ID);
+    expect(final).toMatchObject({
+      status: 'done', step: 'deliver', childPid: null, replacing: false, error: null,
+      outputPath: `${EP01_FOLDER}/Ep01 - New Cut.mp4`, totalFrames: 20, framesRendered: 20, encodedFrames: 20,
+      loudness: { lufs: -13.6, dbtp: -1.2, lra: 2.4, targetI: -13, limiter: 0.8 },
+    });
+    expect(final?.finishedAt).toBeTruthy();
+    expect(trashed).toEqual([]);
+    // render command: project's CLI via node, cwd = project
+    const rc = remotionCalls(calls)[0];
+    expect(rc.cmd).toBe(process.execPath);
+    expect(rc.args.slice(1, 5)).toEqual(['render', 'src/index.ts', 'Ep01', 'out/ep01.mp4']);
+  });
+
+  test('refuses before rendering when delivered exists and overwrite=false', async () => {
+    await setEntries([ep01()]);
+    const { run, calls } = fakeRunner();
+    const r = await runPipeline(ctx, ID, { overwrite: false }, deps(run));
+    expect(r).toEqual({ ok: false, error: 'Delivered file exists; confirm overwrite' });
+    expect(calls).toEqual([]);
+    expect(await readStatusFile(root, ID)).toMatchObject({ status: 'failed', error: 'Delivered file exists; confirm overwrite' });
+  });
+
+  test('overwrite: copies, trashes the old MP4, then renames', async () => {
+    await setEntries([ep01()]);
+    const order: string[] = [];
+    const realRename = fsp.rename.bind(fsp);
+    vi.spyOn(fsp, 'copyFile').mockImplementation(async (a, b) => { order.push(`copy:${path.basename(String(b))}`); await fs.promises.writeFile(b, await fs.promises.readFile(a)); });
+    vi.spyOn(fsp, 'rename').mockImplementation(async (a, b) => { if (String(b).endsWith('.mp4') && String(b).includes('Mary Celeste')) order.push(`rename:${path.basename(String(b))}`); return realRename(a, b); });
+    const { run } = fakeRunner();
+    const r = await runPipeline(ctx, ID, { overwrite: true }, deps(run, {
+      trash: async (p) => { order.push('trash'); trashed.push(p); for (const f of p) await fsp.rm(f); },
+    }));
+    expect(r.ok).toBe(true);
+    expect(trashed).toEqual([[abs(EP01_MP4)]]);
+    expect(order).toEqual(['copy:Ep01 - The Mary Celeste.mp4.partial', 'trash', 'rename:Ep01 - The Mary Celeste.mp4']);
+    expect(await fsp.readFile(abs(EP01_MP4), 'utf8')).toBe('FINAL');
+    expect((await fsp.readdir(abs(EP01_FOLDER))).filter((n) => n.endsWith('.partial'))).toEqual([]);
+    expect((await readStatusFile(root, ID))?.replacing).toBe(true);
+  });
+
+  test('a failing trash leaves the old MP4 and no .partial', async () => {
+    await setEntries([ep01()]);
+    const before = await snapshot(abs(EP01_FOLDER));
+    const { run } = fakeRunner();
+    const r = await runPipeline(ctx, ID, { overwrite: true }, deps(run, { trash: async () => { throw new Error('Trash unavailable'); } }));
+    expect(r).toEqual({ ok: false, error: 'Delivery failed: Trash unavailable' });
+    expect(await snapshot(abs(EP01_FOLDER))).toEqual(before);
+  });
+
+  test('appends the ledger line', async () => {
+    const ledger = abs(`${PROJECT}/docs/superpowers/sdd-ep05/progress.md`);
+    await fsp.writeFile(ledger, '# Ep01 ledger\n- Task 2 done'); // no trailing newline
+    await setEntries([ep01({ deliveredFile: 'Ep01 - New Cut.mp4', ledger: 'docs/superpowers/sdd-ep05/progress.md' })]);
+    const { run } = fakeRunner();
+    expect((await runPipeline(ctx, ID, { overwrite: false }, deps(run))).ok).toBe(true);
+    const text = await fsp.readFile(ledger, 'utf8');
+    expect(text).toBe('# Ep01 ledger\n- Task 2 done\nEPISODE DELIVERED (dashboard) — -13.6 LUFS, -1.2 dBTP\n');
+    expect(text.endsWith('EPISODE DELIVERED (dashboard) — -13.6 LUFS, -1.2 dBTP\n')).toBe(true);
+  });
+
+  test('no ledger in the manifest → no ledger written anywhere', async () => {
+    await setEntries([ep01({ deliveredFile: 'Ep01 - New Cut.mp4' })]);
+    const ledger = abs(`${PROJECT}/docs/superpowers/sdd-ep05/progress.md`);
+    const before = await fsp.readFile(ledger, 'utf8');
+    const { run } = fakeRunner();
+    expect((await runPipeline(ctx, ID, { overwrite: false }, deps(run))).ok).toBe(true);
+    expect(await fsp.readFile(ledger, 'utf8')).toBe(before);
+  });
+
+  test('fails early when deliveredFolder is missing', async () => {
+    await setEntries([ep01({ deliveredFolder: 'output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - Nope' })]);
+    const { run, calls } = fakeRunner();
+    const r = await runPipeline(ctx, ID, { overwrite: false }, deps(run));
+    expect(r).toEqual({ ok: false, error: 'Delivered folder missing: output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - Nope' });
+    expect(calls).toEqual([]);
+    expect(fs.existsSync(abs('output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - Nope'))).toBe(false);
+  });
+
+  test('refuses manifest paths that escape the project or content folder', async () => {
+    const { run, calls } = fakeRunner();
+    await setEntries([ep01({ deliveredFolder: 'got-everything-covered' })]);
+    expect((await runPipeline(ctx, ID, { overwrite: true }, deps(run))).ok).toBe(false);
+    await setEntries([ep01({ rawOutput: '../../status.mp4' })]);
+    expect((await runPipeline(ctx, ID, { overwrite: true }, deps(run))).ok).toBe(false);
+    await setEntries([ep01({ deliveredFile: '../x.mp4' })]);
+    expect((await runPipeline(ctx, ID, { overwrite: true }, deps(run))).ok).toBe(false);
+    expect(calls).toEqual([]);
+  });
+
+  test('unknown and non-renderable ids fail without running anything', async () => {
+    await setEntries([ep01(), ep01({ id: 'still-unsolved/s1/05', number: 5, composition: 'Ep05' })]);
+    const { run, calls } = fakeRunner();
+    expect(await runPipeline(ctx, 'still-unsolved/s1/99', { overwrite: false }, deps(run))).toEqual({ ok: false, error: 'Unknown id: still-unsolved/s1/99' });
+    expect(await runPipeline(ctx, 'still-unsolved/s1/05', { overwrite: false }, deps(run))).toEqual({ ok: false, error: 'Not renderable: still-unsolved/s1/05' });
+    expect(calls).toEqual([]);
+  });
+
+  test('mastering failure leaves the delivered folder byte-identical', async () => {
+    await setEntries([ep01()]);
+    const before = await snapshot(abs(EP01_FOLDER));
+    const { run } = fakeRunner({ ebur: ['ebur128-hot.txt'] });
+    const r = await runPipeline(ctx, ID, { overwrite: true }, deps(run));
+    expect(r.ok).toBe(false);
+    expect(!r.ok && r.error).toMatch(/^Mastering failed: true peak above -1.0 dBTP after limiter steps/);
+    expect(await snapshot(abs(EP01_FOLDER))).toEqual(before);
+    expect(trashed).toEqual([]);
+    expect(fs.existsSync(abs(`${PROJECT}/out/ep01-final.mp4`))).toBe(false);
+    expect(await readStatusFile(root, ID)).toMatchObject({ status: 'failed', step: 'master' });
+  });
+
+  test('render failure reports the last 20 stderr lines', async () => {
+    await setEntries([ep01({ deliveredFile: 'Ep01 - New Cut.mp4' })]);
+    const stderr = Array.from({ length: 30 }, (_, i) => `err ${i + 1}`).join('\n');
+    const { run } = fakeRunner({ onRender: ({ finish }) => finish({ code: 1, stderr }) });
+    const r = await runPipeline(ctx, ID, { overwrite: false }, deps(run));
+    expect(!r.ok && r.error.split('\n')).toEqual(['Render failed (exit 1)', ...Array.from({ length: 20 }, (_, i) => `err ${i + 11}`)]);
+  });
+
+  test('cancel during render → cancelled, delivered untouched', async () => {
+    await setEntries([ep01()]);
+    const before = await snapshot(abs(EP01_FOLDER));
+    let cancel = false;
+    let childPid = 0;
+    const { run, calls } = fakeRunner({
+      onRender: ({ pid, finish }) => {
+        childPid = pid;
+        setTimeout(async () => {
+          // requestCancel would read childPid from the status file and kill it
+          const s = await readStatusFile(root, ID);
+          expect(s?.childPid).toBe(pid);
+          cancel = true;
+          finish({ code: null, signal: 'SIGTERM' });
+        }, 30);
+      },
+    });
+    const r = await runPipeline(ctx, ID, { overwrite: true }, deps(run, { isCancelled: async () => cancel }));
+    expect(r).toEqual({ ok: false, error: 'Cancelled', cancelled: true });
+    expect(childPid).toBeGreaterThan(0);
+    expect(calls.filter((c) => c.cmd === 'ffmpeg' || c.cmd === 'ffprobe')).toEqual([]);
+    expect(await snapshot(abs(EP01_FOLDER))).toEqual(before);
+    expect(trashed).toEqual([]);
+    expect(await readStatusFile(root, ID)).toMatchObject({ status: 'cancelled', childPid: null });
+  });
+
+  test('phone480 preview over 28 MB adds a warning', async () => {
+    await setEntries([ep01({ deliveredFile: 'Ep01 - New Cut.mp4', mastering: { preview: 'phone480' } })]);
+    const { run, calls } = fakeRunner({ previewBytes: 29 * 1024 * 1024 });
+    const r = await runPipeline(ctx, ID, { overwrite: false }, deps(run));
+    expect(r.ok).toBe(true);
+    expect(calls.find((c) => c.args.includes('libx264'))?.args).toContain('scale=-2:480');
+    expect((await readStatusFile(root, ID))?.warnings).toEqual(['Phone preview is 29.0 MB (over 28 MB)']);
+  });
+});
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/test/queue.test.ts dashboard/test/queue.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/test/queue.test.ts	1970-01-01 08:00:00
+++ dashboard/test/queue.test.ts	2026-12-08 18:54:33
@@ -0,0 +1,173 @@
+import { afterEach, beforeEach, describe, expect, test } from 'vitest';
+import fsp from 'node:fs/promises';
+import os from 'node:os';
+import path from 'node:path';
+import {
+  claimNext, enqueue, finishItem, readQueue, removeQueued, renderOverlay, rendersView, requestCancel, resetRunning,
+  withQueueLock, workerAlive,
+} from '@/lib/render/queue';
+import { blankStatus, statusPath, writeJsonAtomic } from '@/lib/render/status';
+
+let tmp: string;
+beforeEach(async () => { tmp = await fsp.mkdtemp(path.join(os.tmpdir(), 'queue-')); });
+afterEach(() => fsp.rm(tmp, { recursive: true, force: true }));
+
+const lockFile = () => path.join(tmp, '.render-status', 'worker.lock');
+
+describe('queue', () => {
+  test('enqueue twice → one item, already:true', async () => {
+    expect(await enqueue(tmp, 'x/s1/01', { overwrite: false })).toEqual({ position: 1, already: false });
+    expect(await enqueue(tmp, 'x/s1/01', { overwrite: false })).toEqual({ position: 1, already: true });
+    expect((await readQueue(tmp)).items).toHaveLength(1);
+  });
+
+  test('a confirmed overwrite upgrades a waiting item', async () => {
+    await enqueue(tmp, 'x/s1/01', { overwrite: false });
+    await enqueue(tmp, 'x/s1/01', { overwrite: true });
+    expect((await readQueue(tmp)).items[0].overwrite).toBe(true);
+  });
+
+  test('rejects malformed ids', async () => {
+    await expect(enqueue(tmp, '../status', { overwrite: false })).rejects.toThrow(/Invalid episode id/);
+  });
+
+  test('10 parallel enqueues of distinct ids → 10 items (lock works)', async () => {
+    const ids = Array.from({ length: 10 }, (_, i) => `x/s1/${String(i + 1).padStart(2, '0')}`);
+    const res = await Promise.all(ids.map((id) => enqueue(tmp, id, { overwrite: false })));
+    expect((await readQueue(tmp)).items.map((i) => i.id).sort()).toEqual(ids);
+    expect(res.map((r) => r.position).sort((a, b) => a - b)).toEqual(ids.map((_, i) => i + 1));
+  });
+
+  test('claimNext marks first queued running; removeQueued refuses running', async () => {
+    await enqueue(tmp, 'x/s1/01', { overwrite: false });
+    await enqueue(tmp, 'x/s1/02', { overwrite: true });
+    const c = await claimNext(tmp);
+    expect(c).toMatchObject({ id: 'x/s1/01', state: 'running' });
+    expect(await removeQueued(tmp, 'x/s1/01')).toBe(false);
+    expect(await removeQueued(tmp, 'x/s1/02')).toBe(true);
+    expect(await removeQueued(tmp, 'x/s1/99')).toBe(false);
+    expect((await readQueue(tmp)).items.map((i) => i.id)).toEqual(['x/s1/01']);
+    await finishItem(tmp, 'x/s1/01');
+    expect((await readQueue(tmp)).items).toEqual([]);
+    expect(await claimNext(tmp)).toBeNull();
+  });
+
+  test('claimNext drops waiting items whose cancel was requested', async () => {
+    await enqueue(tmp, 'x/s1/01', { overwrite: false });
+    await enqueue(tmp, 'x/s1/02', { overwrite: false });
+    await requestCancel(tmp, 'x/s1/01', { kill: async () => { throw new Error('nothing to kill'); } });
+    expect((await claimNext(tmp))?.id).toBe('x/s1/02');
+  });
+
+  test('resetRunning puts a running item back to queued, dropping cancelled ones', async () => {
+    await enqueue(tmp, 'x/s1/01', { overwrite: false });
+    await claimNext(tmp);
+    await resetRunning(tmp);
+    expect((await readQueue(tmp)).items[0].state).toBe('queued');
+    await claimNext(tmp);
+    await requestCancel(tmp, 'x/s1/01', { kill: async () => {} });
+    await resetRunning(tmp);
+    expect((await readQueue(tmp)).items).toEqual([]);
+  });
+
+  test('a hand-broken queue.json reads as empty', async () => {
+    await fsp.mkdir(path.join(tmp, '.render-status'), { recursive: true });
+    await fsp.writeFile(path.join(tmp, '.render-status', 'queue.json'), '<<<<<<< HEAD\n{');
+    expect(await readQueue(tmp)).toEqual({ items: [] });
+  });
+});
+
+describe('withQueueLock', () => {
+  test('serializes critical sections', async () => {
+    let active = 0;
+    let max = 0;
+    await Promise.all(Array.from({ length: 5 }, () => withQueueLock(tmp, async () => {
+      active++;
+      max = Math.max(max, active);
+      await new Promise((r) => setTimeout(r, 20));
+      active--;
+    })));
+    expect(max).toBe(1);
+  });
+  test('a lock older than 10 s is taken over', async () => {
+    const dir = path.join(tmp, '.render-status', 'queue.lock');
+    await fsp.mkdir(dir, { recursive: true });
+    const old = new Date(Date.now() - 20_000);
+    await fsp.utimes(dir, old, old);
+    expect(await withQueueLock(tmp, async () => 'ran')).toBe('ran');
+  });
+  test('releases the lock when fn throws', async () => {
+    await expect(withQueueLock(tmp, async () => { throw new Error('boom'); })).rejects.toThrow('boom');
+    expect(await withQueueLock(tmp, async () => 'again')).toBe('again');
+  });
+});
+
+describe('requestCancel', () => {
+  test('kills childPid only for an active status with a live worker', async () => {
+    const id = 'x/s1/01';
+    await enqueue(tmp, id, { overwrite: false });
+    await claimNext(tmp);
+    const killed: number[] = [];
+    const kill = async (p: number) => { killed.push(p); };
+    await writeJsonAtomic(statusPath(tmp, id), { ...blankStatus(id), status: 'rendering', pid: 4242, childPid: 777 });
+    await requestCancel(tmp, id, { kill, alive: () => true });
+    expect(killed).toEqual([777]);
+    expect((await readQueue(tmp)).items[0].cancelRequested).toBe(true);
+    // Dead worker: the childPid may have been reused, so nothing is killed.
+    await requestCancel(tmp, id, { kill, alive: () => false });
+    await writeJsonAtomic(statusPath(tmp, id), { ...blankStatus(id), status: 'failed', pid: 4242, childPid: 778 });
+    await requestCancel(tmp, id, { kill, alive: () => true });
+    expect(killed).toEqual([777]);
+  });
+});
+
+describe('workerAlive / rendersView / renderOverlay', () => {
+  test('paused when items exist and no live worker', async () => {
+    await enqueue(tmp, 'x/s1/01', { overwrite: false });
+    expect((await rendersView(tmp)).paused).toBe(true);
+  });
+
+  test('not paused with a fresh lock from a live pid; stale lock → paused', async () => {
+    await enqueue(tmp, 'x/s1/01', { overwrite: false });
+    await fsp.writeFile(lockFile(), JSON.stringify({ pid: process.pid, updatedAt: new Date().toISOString() }));
+    expect(workerAlive(tmp)).toBe(true);
+    const v = await rendersView(tmp);
+    expect(v).toMatchObject({ workerAlive: true, paused: false });
+    await fsp.writeFile(lockFile(), JSON.stringify({ pid: process.pid, updatedAt: new Date(Date.now() - 61_000).toISOString() }));
+    expect(workerAlive(tmp)).toBe(false);
+    await fsp.writeFile(lockFile(), JSON.stringify({ pid: 1, updatedAt: new Date().toISOString() }));
+    expect(workerAlive(tmp)).toBe(false);
+  });
+
+  test('statuses carry effective state and eta', async () => {
+    const now = Date.now();
+    const id = 'x/s1/02';
+    await writeJsonAtomic(statusPath(tmp, id), {
+      ...blankStatus(id), status: 'rendering', pid: 999_999_9, framesRendered: 500, totalFrames: 2000,
+      startedAt: new Date(now - 60_000).toISOString(), updatedAt: new Date(now).toISOString(),
+    });
+    const v = await rendersView(tmp, now);
+    expect(v.statuses[0]).toMatchObject({ id, effective: 'stale', etaMs: null });
+    await writeJsonAtomic(statusPath(tmp, id), {
+      ...blankStatus(id), status: 'rendering', pid: process.pid, framesRendered: 500, totalFrames: 2000,
+      startedAt: new Date(now - 60_000).toISOString(), updatedAt: new Date(now).toISOString(),
+    });
+    expect((await rendersView(tmp, now)).statuses[0]).toMatchObject({ effective: 'rendering', etaMs: 180_000 });
+  });
+
+  test('renderOverlay maps queue state and last done loudness', async () => {
+    await enqueue(tmp, 'x/s1/01', { overwrite: false });
+    await enqueue(tmp, 'x/s1/02', { overwrite: false });
+    await claimNext(tmp);
+    const loud = { lufs: -13.6, dbtp: -1.2, lra: 2.4, targetI: -13, limiter: 0.8 };
+    await writeJsonAtomic(statusPath(tmp, 'x/s1/03'), { ...blankStatus('x/s1/03'), status: 'done', loudness: loud });
+    await writeJsonAtomic(statusPath(tmp, 'x/s1/02'), { ...blankStatus('x/s1/02'), status: 'done', loudness: loud });
+    await writeJsonAtomic(statusPath(tmp, 'x/s1/04'), { ...blankStatus('x/s1/04'), status: 'failed', loudness: loud });
+    const o = await renderOverlay(tmp);
+    expect({ ...o }).toEqual({
+      'x/s1/01': { state: 'running' },
+      'x/s1/02': { state: 'queued', done: { lufs: -13.6, dbtp: -1.2 } },
+      'x/s1/03': { done: { lufs: -13.6, dbtp: -1.2 } },
+    });
+  });
+});
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/test/renderStatus.test.ts dashboard/test/renderStatus.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/test/renderStatus.test.ts	1970-01-01 08:00:00
+++ dashboard/test/renderStatus.test.ts	2026-12-08 18:54:39
@@ -0,0 +1,109 @@
+import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
+import fsp from 'node:fs/promises';
+import os from 'node:os';
+import path from 'node:path';
+import {
+  blankStatus, createStatusWriter, effectiveState, estimateRemainingMs, readAllStatuses, statusPath, writeJsonAtomic,
+  type RenderStatusFile,
+} from '@/lib/render/status';
+
+let tmp: string;
+beforeEach(async () => { tmp = await fsp.mkdtemp(path.join(os.tmpdir(), 'rstatus-')); });
+afterEach(async () => { vi.restoreAllMocks(); await fsp.rm(tmp, { recursive: true, force: true }); });
+
+const iso = (ms: number) => new Date(ms).toISOString();
+const s: RenderStatusFile = { ...blankStatus('still-unsolved/s1/07'), pid: process.pid };
+const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
+
+describe('statusPath', () => {
+  test('nests the id under .render-status', () => {
+    expect(statusPath('/r', 'still-unsolved/s1/07')).toBe(path.join('/r', '.render-status', 'still-unsolved', 's1', '07.json'));
+  });
+  test.each(['../status', 'still-unsolved/s1/../../x', '/abs/s1/01', 'a/s1/1', ''])('rejects %j', (id) => {
+    expect(() => statusPath('/r', id)).toThrow(/Invalid episode id/);
+  });
+});
+
+describe('createStatusWriter', () => {
+  test('writer throttles to ≤2 writes/s', async () => {
+    const spy = vi.spyOn(fsp, 'rename');
+    const id = 'still-unsolved/s1/07';
+    const w = createStatusWriter(tmp, id, { status: 'rendering' });
+    const t0 = Date.now();
+    for (let i = 1; i <= 20; i++) {
+      w.update({ framesRendered: i });
+      await sleep(5);
+    }
+    expect(Date.now() - t0).toBeLessThan(500);
+    await sleep(700);
+    const writes = spy.mock.calls.filter(([, to]) => to === statusPath(tmp, id)).length;
+    expect(writes).toBe(2); // the initial state, then one coalesced write
+    const file = JSON.parse(await fsp.readFile(statusPath(tmp, id), 'utf8')) as RenderStatusFile;
+    expect(file.framesRendered).toBe(20);
+    await w.stop();
+  });
+
+  test('heartbeat refreshes updatedAt; stop flushes the last state', async () => {
+    const id = 'still-unsolved/s1/08';
+    const w = createStatusWriter(tmp, id, { status: 'rendering' }, { minIntervalMs: 10, heartbeatMs: 30 });
+    await w.flush();
+    const first = JSON.parse(await fsp.readFile(statusPath(tmp, id), 'utf8')).updatedAt;
+    await sleep(120);
+    const later = JSON.parse(await fsp.readFile(statusPath(tmp, id), 'utf8')).updatedAt;
+    expect(Date.parse(later)).toBeGreaterThan(Date.parse(first));
+    w.update({ status: 'done' });
+    await w.stop();
+    expect(JSON.parse(await fsp.readFile(statusPath(tmp, id), 'utf8')).status).toBe('done');
+    const names = await fsp.readdir(path.join(tmp, '.render-status/still-unsolved/s1'));
+    expect(names.filter((n) => n.includes('.tmp-'))).toEqual([]);
+  });
+});
+
+describe('effectiveState', () => {
+  test('active state with dead pid → stale', () => {
+    expect(effectiveState({ ...s, status: 'rendering', pid: 999999, updatedAt: iso(Date.now()) }, Date.now(), () => false)).toBe('stale');
+  });
+  test('updatedAt 61 s old → stale; done stays done', () => {
+    const now = Date.now();
+    expect(effectiveState({ ...s, status: 'encoding', updatedAt: iso(now - 61_000) }, now, () => true)).toBe('stale');
+    expect(effectiveState({ ...s, status: 'done', updatedAt: iso(now - 600_000) }, now, () => false)).toBe('done');
+    expect(effectiveState({ ...s, status: 'mastering', updatedAt: iso(now - 1000) }, now, () => true)).toBe('mastering');
+  });
+  test('corrupt pid values never count as alive', () => {
+    const now = Date.now();
+    for (const pid of [0, 1, -3, NaN]) {
+      expect(effectiveState({ ...s, status: 'rendering', pid, updatedAt: iso(now) }, now, () => true)).toBe('stale');
+    }
+  });
+});
+
+describe('estimateRemainingMs', () => {
+  test('eta from frames', () => {
+    const now = Date.now();
+    expect(estimateRemainingMs({ ...s, framesRendered: 500, totalFrames: 2000, startedAt: iso(now - 60_000) }, now)).toBe(180_000);
+  });
+  test('null before the first frame', () => {
+    expect(estimateRemainingMs({ ...s, framesRendered: 0, totalFrames: 2000 }, Date.now())).toBeNull();
+  });
+});
+
+describe('readAllStatuses', () => {
+  test('walks nested ids and skips queue, locks, logs, temp and misplaced files', async () => {
+    const a = { ...s, id: 'still-unsolved/s1/07' };
+    const b = { ...s, id: 'weird-history/longform/01', status: 'done' as const };
+    await writeJsonAtomic(statusPath(tmp, a.id), a);
+    await writeJsonAtomic(statusPath(tmp, b.id), b);
+    const dir = path.join(tmp, '.render-status');
+    await fsp.writeFile(path.join(dir, 'queue.json'), JSON.stringify({ items: [] }));
+    await fsp.writeFile(path.join(dir, 'worker.lock'), JSON.stringify({ pid: 1, updatedAt: iso(0) }));
+    await fsp.mkdir(path.join(dir, 'queue.lock'));
+    await fsp.writeFile(path.join(dir, 'worker.log'), 'x');
+    await fsp.writeFile(path.join(dir, 'still-unsolved/s1/08.json'), '{"half');
+    await fsp.writeFile(path.join(dir, 'still-unsolved/s1/09.json'), JSON.stringify({ ...s, id: 'still-unsolved/s1/07' }));
+    const all = await readAllStatuses(tmp);
+    expect(all.map((x) => x.id)).toEqual(['still-unsolved/s1/07', 'weird-history/longform/01']);
+  });
+  test('missing folder → []', async () => {
+    expect(await readAllStatuses(tmp)).toEqual([]);
+  });
+});
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/test/worker.test.ts dashboard/test/worker.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/base6/dashboard/test/worker.test.ts	1970-01-01 08:00:00
+++ dashboard/test/worker.test.ts	2026-12-08 18:55:47
@@ -0,0 +1,196 @@
+import { afterEach, beforeEach, describe, expect, test } from 'vitest';
+import { EventEmitter } from 'node:events';
+import fs from 'node:fs';
+import fsp from 'node:fs/promises';
+import path from 'node:path';
+import type { runPipeline } from '@/lib/render/pipeline';
+import { claimNext, enqueue, readQueue, workerAlive } from '@/lib/render/queue';
+import { readStatusFile } from '@/lib/render/status';
+import { CANCEL_SIGNALS, runWorker } from '@/lib/render/worker';
+import type { Ctx } from '@/lib/types';
+import { EP01_FOLDER, ep01, fakeRunner, makeRenderRoot, snapshot } from './helpers/renderFixture';
+
+let root: string;
+let ctx: Ctx;
+let setEntries: Awaited<ReturnType<typeof makeRenderRoot>>['setEntries'];
+beforeEach(async () => { ({ root, ctx, setEntries } = await makeRenderRoot()); });
+afterEach(() => fsp.rm(root, { recursive: true, force: true }));
+
+const lockFile = () => path.join(root, '.render-status', 'worker.lock');
+const noSignals = { signals: null, kill: async () => true };
+
+function fakePipeline(order: string[], track: { active: number; max: number }, delay = 15): typeof runPipeline {
+  return async (_ctx, id) => {
+    track.active++;
+    track.max = Math.max(track.max, track.active);
+    order.push(id);
+    await new Promise((r) => setTimeout(r, delay));
+    track.active--;
+    return { ok: true, delivered: id, loudness: { lufs: -13.6, dbtp: -1.2, lra: null, targetI: -13, limiter: 0.8 } };
+  };
+}
+
+describe('runWorker', () => {
+  test('processes items one at a time, in order', async () => {
+    for (const id of ['x/s1/01', 'x/s1/02', 'x/s1/03']) await enqueue(root, id, { overwrite: false });
+    const order: string[] = [];
+    const track = { active: 0, max: 0 };
+    await runWorker(ctx, { ...noSignals, pipeline: fakePipeline(order, track) });
+    expect(order).toEqual(['x/s1/01', 'x/s1/02', 'x/s1/03']);
+    expect(track.max).toBe(1);
+    expect((await readQueue(root)).items).toEqual([]);
+    expect(fs.existsSync(lockFile())).toBe(false);
+  });
+
+  test('picks up items enqueued while it runs', async () => {
+    await enqueue(root, 'x/s1/01', { overwrite: false });
+    const order: string[] = [];
+    const base = fakePipeline(order, { active: 0, max: 0 });
+    let added = false;
+    await runWorker(ctx, {
+      ...noSignals,
+      pipeline: async (...a) => {
+        if (!added) { added = true; await enqueue(root, 'x/s1/02', { overwrite: false }); }
+        return base(...a);
+      },
+    });
+    expect(order).toEqual(['x/s1/01', 'x/s1/02']);
+  });
+
+  test('worker resets leftover running item to queued and runs it', async () => {
+    await enqueue(root, 'x/s1/01', { overwrite: true });
+    await enqueue(root, 'x/s1/02', { overwrite: false });
+    await claimNext(root); // a crashed worker left x/s1/01 running
+    await fsp.writeFile(lockFile(), JSON.stringify({ pid: 999_999_9, updatedAt: new Date().toISOString() })); // dead pid
+    expect(workerAlive(root)).toBe(false);
+    const seen: [string, boolean][] = [];
+    await runWorker(ctx, {
+      ...noSignals,
+      pipeline: async (_c, id, o) => { seen.push([id, o.overwrite]); return { ok: false, error: 'x' }; },
+    });
+    expect(seen).toEqual([['x/s1/01', true], ['x/s1/02', false]]);
+    expect(fs.existsSync(lockFile())).toBe(false);
+  });
+
+  test('second runWorker exits while lock is alive', async () => {
+    await enqueue(root, 'x/s1/01', { overwrite: false });
+    const lock = JSON.stringify({ pid: process.pid, updatedAt: new Date().toISOString() });
+    await fsp.writeFile(lockFile(), lock);
+    let ran = false;
+    const logs: string[] = [];
+    await runWorker(ctx, { ...noSignals, log: (s) => logs.push(s), pipeline: async () => { ran = true; return { ok: false, error: 'x' }; } });
+    expect(ran).toBe(false);
+    expect(logs.join('\n')).toMatch(/another worker is running/);
+    expect(await fsp.readFile(lockFile(), 'utf8')).toBe(lock); // untouched
+    expect((await readQueue(root)).items).toHaveLength(1);
+  });
+
+  test('two workers started together: only one runs the jobs', async () => {
+    for (const id of ['x/s1/01', 'x/s1/02']) await enqueue(root, id, { overwrite: false });
+    const order: string[] = [];
+    const track = { active: 0, max: 0 };
+    const p = fakePipeline(order, track, 30);
+    await Promise.all([runWorker(ctx, { ...noSignals, pipeline: p }), runWorker(ctx, { ...noSignals, pipeline: p })]);
+    expect(order).toEqual(['x/s1/01', 'x/s1/02']);
+    expect(track.max).toBe(1);
+  });
+
+  test('heartbeats the lock while running', async () => {
+    await enqueue(root, 'x/s1/01', { overwrite: false });
+    const stamps: string[] = [];
+    await runWorker(ctx, {
+      ...noSignals,
+      heartbeatMs: 20,
+      pipeline: async () => {
+        for (let i = 0; i < 4; i++) {
+          await new Promise((r) => setTimeout(r, 30));
+          stamps.push(JSON.parse(await fsp.readFile(lockFile(), 'utf8')).updatedAt);
+        }
+        return { ok: false, error: 'x' };
+      },
+    });
+    expect(new Set(stamps).size).toBeGreaterThan(1);
+  });
+
+  test('a UI cancel (queue flag) kills the running child via the poll', async () => {
+    await setEntries([ep01()]);
+    await enqueue(root, 'still-unsolved/s1/01', { overwrite: true });
+    const killed: number[] = [];
+    let finishRender: ((r: { code: null; signal: string }) => void) | null = null;
+    let renderPid = 0;
+    const { run } = fakeRunner({ onRender: ({ pid, finish }) => { renderPid = pid; finishRender = finish; } });
+    const done = runWorker(ctx, {
+      signals: null,
+      deps: { run, trash: async () => { throw new Error('must not trash'); } },
+      kill: async (pid) => { killed.push(pid); finishRender?.({ code: null, signal: 'SIGTERM' }); },
+    });
+    while (!renderPid) await new Promise((r) => setTimeout(r, 10));
+    const { requestCancel } = await import('@/lib/render/queue');
+    await requestCancel(root, 'still-unsolved/s1/01', { kill: async () => {} }); // flag only; worker poll kills
+    await done;
+    expect(killed).toContain(renderPid);
+    expect(await readStatusFile(root, 'still-unsolved/s1/01')).toMatchObject({ status: 'cancelled' });
+    expect((await readQueue(root)).items).toEqual([]);
+  });
+});
+
+describe('signal handling', () => {
+  test.each(CANCEL_SIGNALS)('%s kills the running child, marks the job cancelled, keeps the rest queued, exits', async (sig) => {
+    await setEntries([ep01()]);
+    await enqueue(root, 'still-unsolved/s1/01', { overwrite: true });
+    await enqueue(root, 'still-unsolved/s1/02', { overwrite: false });
+    const before = await snapshot(path.join(root, EP01_FOLDER));
+    const target = new EventEmitter();
+    const killed: number[] = [];
+    const exits: number[] = [];
+    let renderPid = 0;
+    let finishRender: ((r: { code: null; signal: string }) => void) | null = null;
+    const { run } = fakeRunner({ onRender: ({ pid, finish }) => { renderPid = pid; finishRender = finish; } });
+    const done = runWorker(ctx, {
+      signals: target as unknown as NodeJS.Process,
+      deps: { run, trash: async () => { throw new Error('must not trash'); } },
+      kill: async (pid) => { killed.push(pid); finishRender?.({ code: null, signal: 'SIGTERM' }); },
+      exit: (c) => { exits.push(c); },
+    });
+    while (!renderPid) await new Promise((r) => setTimeout(r, 10));
+    expect(target.listenerCount(sig)).toBe(1);
+    target.emit(sig);
+    await done;
+    expect(killed).toEqual([renderPid]);
+    expect(exits).toEqual([{ SIGINT: 130, SIGTERM: 143, SIGHUP: 129, SIGBREAK: 149 }[sig as string]]);
+    expect(await readStatusFile(root, 'still-unsolved/s1/01')).toMatchObject({ status: 'cancelled', childPid: null });
+    // The cancelled job leaves the queue; the next one waits (paused) for Resume.
+    expect((await readQueue(root)).items.map((i) => [i.id, i.state])).toEqual([['still-unsolved/s1/02', 'queued']]);
+    expect(fs.existsSync(lockFile())).toBe(false);
+    expect(await snapshot(path.join(root, EP01_FOLDER))).toEqual(before);
+    for (const s of CANCEL_SIGNALS) expect(target.listenerCount(s)).toBe(0);
+  });
+
+  test('a child that ignores SIGTERM: status is forced to cancelled after the grace period', async () => {
+    await setEntries([ep01()]);
+    await enqueue(root, 'still-unsolved/s1/01', { overwrite: true });
+    const target = new EventEmitter();
+    const exits: number[] = [];
+    let renderPid = 0;
+    const { run } = fakeRunner({ onRender: ({ pid }) => { renderPid = pid; } }); // never finishes
+    const done = runWorker(ctx, {
+      signals: target as unknown as NodeJS.Process,
+      deps: { run },
+      kill: async () => {},
+      exit: (c) => { exits.push(c); },
+      signalGraceMs: 50,
+    });
+    while (!renderPid) await new Promise((r) => setTimeout(r, 10));
+    target.emit('SIGINT');
+    await done;
+    expect(exits).toEqual([130]);
+    expect(await readStatusFile(root, 'still-unsolved/s1/01')).toMatchObject({ status: 'cancelled', error: 'Cancelled (SIGINT)' });
+    expect((await readQueue(root)).items).toEqual([]);
+  });
+
+  test('handlers are removed when the queue drains normally', async () => {
+    const target = new EventEmitter();
+    await runWorker(ctx, { signals: target as unknown as NodeJS.Process, kill: async () => true, pipeline: async () => ({ ok: false, error: 'x' }) });
+    for (const s of CANCEL_SIGNALS) expect(target.listenerCount(s)).toBe(0);
+  });
+});
