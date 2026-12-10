import fs from 'node:fs';
import { getCtx } from '../lib/ctx';
import { parseJobId } from '../lib/parse/names';
import { resolveJob } from '../lib/render/pipeline';
import { enqueue, readQueue, removeQueued, requestCancel, workerAlive } from '../lib/render/queue';
import { readStatusFile, TERMINAL_STATES, type RenderStatusFile } from '../lib/render/status';
import { runWorker } from '../lib/render/worker';
import { readStatus } from '../lib/statusStore';

// npm run deliver -- <id>[#short1|#short2|#short3] [--overwrite]
// Exit codes: 0 done, 1 failed or cancelled, 2 refused before queueing.

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

function clock(ms: number): string {
  const s = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}

export function progressLine(s: RenderStatusFile, now: number): string {
  const pct = (d: number, t: number) => (t > 0 ? `${Math.floor((d / t) * 100)}%` : '');
  switch (s.status) {
    case 'rendering': {
      const started = Date.parse(s.startedAt);
      const eta = s.framesRendered > 0 && s.totalFrames > 0
        ? ` · ${clock(((now - started) * (s.totalFrames - s.framesRendered)) / s.framesRendered)} left` : '';
      return `[render] ${s.framesRendered}/${s.totalFrames} ${pct(s.framesRendered, s.totalFrames)}${eta}`;
    }
    case 'encoding': return `[encode] ${s.encodedFrames}/${s.totalFrames} ${pct(s.encodedFrames, s.totalFrames)}`;
    case 'mastering': return '[master] mastering loudness…';
    case 'previewing': return '[preview] encoding phone preview…';
    case 'delivering': return '[deliver] copying into the delivered folder…';
    case 'queued': return '[queue] starting…';
    case 'done': return `done — ${s.loudness ? `${s.loudness.lufs.toFixed(1)} LUFS, ${s.loudness.dbtp.toFixed(1)} dBTP` : ''} → ${s.outputPath}`;
    case 'cancelled': return 'cancelled';
    case 'failed': return `failed: ${s.error ?? 'unknown error'}`;
  }
}

async function main(): Promise<number> {
  const args = process.argv.slice(2);
  const overwrite = args.includes('--overwrite');
  const ids = args.filter((a) => !a.startsWith('--'));
  if (ids.length !== 1) {
    console.error('usage: npm run deliver -- <niche>/<s1|longform>/<NN>[#short1|#short2|#short3] [--overwrite]');
    return 2;
  }
  const id = ids[0];
  const ctx = getCtx();
  const root = ctx.root;

  const r = await resolveJob(ctx, id);
  if (!r.ok) {
    console.error(r.error.startsWith('Unknown id') ? `unknown id: ${id}` : `${id}: ${r.error}`);
    return 2;
  }
  if (!r.renderable) {
    console.error(`${id} is not renderable (missing entry file, composition or timeline)`);
    return 2;
  }
  if (!fs.existsSync(r.job.deliveredFolderAbs)) {
    console.error(`Delivered folder missing: ${r.job.entry.deliveredFolder}`);
    return 2;
  }
  if (fs.existsSync(r.job.deliveredAbs) && !overwrite) {
    let uploaded = 'upload flags unknown (status.json unreadable)';
    try {
      const st = await readStatus(root);
      const epId = parseJobId(id)?.episodeId ?? id;
      const e = Object.hasOwn(st, epId) ? st[epId] : undefined;
      if (r.job.short) {
        uploaded = e?.uploadedShorts?.[r.job.short] === true ? 'it is marked uploaded' : 'it is not marked uploaded';
      } else {
        const on = [e?.youtube && 'YouTube', e?.facebook && 'Facebook'].filter(Boolean);
        uploaded = on.length ? `it is marked uploaded to ${on.join(' and ')}` : 'it is not marked uploaded';
      }
    } catch { /* keep "unknown" */ }
    console.error(`${id} is already delivered (${r.job.entry.deliveredFolder}); ${uploaded}.`);
    console.error('Re-run with --overwrite to replace it (the old MP4 goes to the Trash).');
    return 2;
  }

  const q = await enqueue(root, id, { overwrite });
  const enqueuedAt = Date.parse((await readQueue(root)).items.find((i) => i.id === id)?.enqueuedAt ?? '') || Date.now();
  console.log(`queued ${id}${q.already ? ' (already queued)' : ''} at position ${q.position} (Ctrl-C cancels)`);
  return followOrRun(ctx, id, enqueuedAt);
}

/**
 * Until this id has left the queue: run the worker here whenever none is alive (first start, or the
 * worker died with the item still queued), otherwise follow the running one. Only a terminal status
 * written by a run that started after this enqueue counts as the result.
 */
async function followOrRun(ctx: ReturnType<typeof getCtx>, id: string, enqueuedAt: number): Promise<number> {
  const root = ctx.root;
  const inQueue = async () => (await readQueue(root)).items.some((i) => i.id === id);
  const ours = (s: RenderStatusFile | null) => !!s && Date.parse(s.startedAt) >= enqueuedAt - 1000;
  let last = '';
  const show = (s: RenderStatusFile | null) => {
    if (!ours(s)) return;
    const line = progressLine(s!, Date.now());
    if (line !== last) console.log(line);
    last = line;
  };

  // Follow-mode Ctrl-C: ask the other worker to cancel. Repeats within 1.5 s are the same Ctrl-C relayed by npm/tsx.
  let cancel: { at: number; done: Promise<void> } | null = null;
  const onSig = () => {
    const now = Date.now();
    if (!cancel) {
      console.log(`cancelling ${id}…`);
      cancel = {
        at: now,
        done: requestCancel(root, id).catch((e: unknown) => console.error(`cancel failed: ${(e as Error).message}`)),
      };
      return;
    }
    if (now - cancel.at < 1500) return;
    // Deliberate second Ctrl-C: stop following once the cancel request is on disk.
    void cancel.done.then(() => process.exit(130));
  };
  const sigs: NodeJS.Signals[] = process.platform === 'win32' ? ['SIGINT', 'SIGTERM', 'SIGHUP', 'SIGBREAK'] : ['SIGINT', 'SIGTERM', 'SIGHUP'];
  const follow = (on: boolean) => sigs.forEach((s) => (on ? process.on(s, onSig) : process.off(s, onSig)));

  let announced = false;
  for (;;) {
    if (await inQueue()) {
      if (!workerAlive(root)) {
        // Cancelled while no worker runs: drop a waiting item; a `running` leftover (worker killed) is
        // dropped by the worker below, whose resetRunning discards cancelled running items.
        if (cancel && (await removeQueued(root, id))) continue;
        console.log('no worker is running; running it here');
        const ticker = setInterval(() => void readStatusFile(root, id).then(show), 1000);
        try {
          // runWorker installs its own signal handlers (kill child, mark cancelled, exit 130).
          await runWorker(ctx, { log: (s) => { if (!s.includes(id)) console.log(s); } });
        } finally {
          clearInterval(ticker);
        }
        await sleep(250); // never spin, e.g. when another worker won the lock and then died at once
        continue;
      }
      if (!announced) {
        console.log('a worker is running; following its progress');
        announced = true;
        follow(true);
      }
      show(await readStatusFile(root, id));
      await sleep(1000);
      continue;
    }
    follow(false);
    const s = await readStatusFile(root, id);
    if (ours(s) && s && TERMINAL_STATES.has(s.status)) {
      show(s);
      return s.status === 'done' ? 0 : cancel ? 130 : 1;
    }
    if (ours(s) && s) {
      // Left the queue but the status is not terminal: the worker that ran it died mid-job.
      console.error(`${id}: the worker stopped before finishing (last state: ${s.status})`);
      return 1;
    }
    console.error(`${id} left the queue without running (removed or cancelled)`);
    return cancel ? 130 : 1;
  }
}

main().then(
  (code) => process.exit(code),
  (err: unknown) => {
    console.error((err as Error).message);
    process.exit(1);
  },
);
