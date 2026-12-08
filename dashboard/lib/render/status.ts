import fs from 'node:fs/promises';
import path from 'node:path';
import { parseEpisodeId } from '../parse/names';
import { isAlive } from './proc';

export type RenderState =
  | 'queued'
  | 'rendering'
  | 'encoding'
  | 'mastering'
  | 'previewing'
  | 'delivering'
  | 'done'
  | 'failed'
  | 'cancelled';
export type RenderStep = 'render' | 'master' | 'preview' | 'deliver';

export interface RenderStatusFile {
  id: string;
  status: RenderState;
  step: RenderStep | null;
  framesRendered: number;
  totalFrames: number;
  encodedFrames: number;
  startedAt: string;
  updatedAt: string;
  finishedAt: string | null;
  outputPath: string;
  pid: number;
  childPid: number | null;
  replacing: boolean;
  loudness: { lufs: number; dbtp: number; lra: number | null; targetI: number; limiter: number | null } | null;
  warnings: string[];
  error: string | null;
}

export const ACTIVE_STATES: ReadonlySet<RenderState> = new Set([
  'queued', 'rendering', 'encoding', 'mastering', 'previewing', 'delivering',
]);
export const TERMINAL_STATES: ReadonlySet<RenderState> = new Set(['done', 'failed', 'cancelled']);
const ALL_STATES: ReadonlySet<string> = new Set([...ACTIVE_STATES, ...TERMINAL_STATES]);

/** Files and folders at the top of .render-status/ that are not status files. */
const RESERVED = new Set(['queue.json', 'worker.lock', 'queue.lock', 'worker.log', 'worker.spawn']);

export const renderStatusDir = (root: string) => path.join(root, '.render-status');

/** `<root>/.render-status/<id>.json`. Throws for anything that is not a canonical episode id. */
export function statusPath(root: string, id: string): string {
  if (!parseEpisodeId(id)) throw new Error(`Invalid episode id: ${JSON.stringify(id)}`);
  return path.join(renderStatusDir(root), ...id.split('/')) + '.json';
}

let tmpCounter = 0;
/** Write JSON via a temp file in the same folder, then rename over the target. */
export async function writeJsonAtomic(file: string, data: unknown): Promise<void> {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp-${process.pid}-${++tmpCounter}`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2) + '\n', 'utf8');
  for (let attempt = 0; ; attempt++) {
    try {
      await fs.rename(tmp, file);
      return;
    } catch (err) {
      const code = (err as NodeJS.ErrnoException).code;
      if (attempt < 3 && (code === 'EPERM' || code === 'EBUSY' || code === 'EACCES')) {
        await new Promise((r) => setTimeout(r, 25 * (attempt + 1)));
        continue;
      }
      await fs.rm(tmp, { force: true });
      throw err;
    }
  }
}

export function blankStatus(id: string, now = new Date()): RenderStatusFile {
  const iso = now.toISOString();
  return {
    id,
    status: 'queued',
    step: null,
    framesRendered: 0,
    totalFrames: 0,
    encodedFrames: 0,
    startedAt: iso,
    updatedAt: iso,
    finishedAt: null,
    outputPath: '',
    pid: process.pid,
    childPid: null,
    replacing: false,
    loudness: null,
    warnings: [],
    error: null,
  };
}

/**
 * Throttled, atomic status writer. The first state is written at once; later updates are coalesced
 * so the file is rewritten at most once per `minIntervalMs`. A heartbeat refreshes `updatedAt`.
 */
export function createStatusWriter(
  root: string,
  id: string,
  init: Partial<RenderStatusFile>,
  o: { minIntervalMs?: number; heartbeatMs?: number } = {},
): {
  update(p: Partial<RenderStatusFile>): void;
  flush(): Promise<void>;
  stop(): Promise<void>;
  /** Stops without a final write (the file now belongs to another worker). */
  abandon(): Promise<void>;
  current(): RenderStatusFile;
} {
  const file = statusPath(root, id);
  const minInterval = o.minIntervalMs ?? 500;
  const heartbeatMs = o.heartbeatMs ?? 5000;
  const state: RenderStatusFile = { ...blankStatus(id), ...init, id };
  let lastWrite = 0;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let chain: Promise<void> = Promise.resolve();
  let stopped = false;
  let abandoned = false;

  const write = () => {
    if (abandoned) return chain;
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    lastWrite = Date.now();
    const snapshot = JSON.parse(JSON.stringify(state)) as RenderStatusFile;
    chain = chain.then(() => writeJsonAtomic(file, snapshot)).catch(() => {
      /* a failed status write must never break the pipeline; the next write retries */
    });
    return chain;
  };
  const schedule = () => {
    if (stopped || timer) return;
    const wait = minInterval - (Date.now() - lastWrite);
    if (wait <= 0) {
      void write();
      return;
    }
    timer = setTimeout(() => {
      timer = null;
      void write();
    }, wait);
    timer.unref?.();
  };

  void write();
  const heartbeat = setInterval(() => {
    state.updatedAt = new Date().toISOString();
    schedule();
  }, heartbeatMs);
  heartbeat.unref?.();

  return {
    update(p) {
      if (stopped) return;
      Object.assign(state, p, { id, updatedAt: new Date().toISOString() });
      schedule();
    },
    flush() {
      return write();
    },
    async stop() {
      stopped = true;
      clearInterval(heartbeat);
      await write();
    },
    async abandon() {
      stopped = true;
      abandoned = true;
      clearInterval(heartbeat);
      if (timer) clearTimeout(timer);
      timer = null;
      await chain;
    },
    current() {
      return JSON.parse(JSON.stringify(state)) as RenderStatusFile;
    },
  };
}

function isStatusShape(j: unknown): j is RenderStatusFile {
  if (!j || typeof j !== 'object' || Array.isArray(j)) return false;
  const s = j as Record<string, unknown>;
  return typeof s.id === 'string' && parseEpisodeId(s.id) !== null && typeof s.status === 'string' && ALL_STATES.has(s.status);
}

export async function readStatusFile(root: string, id: string): Promise<RenderStatusFile | null> {
  try {
    const j = JSON.parse(await fs.readFile(statusPath(root, id), 'utf8')) as unknown;
    return isStatusShape(j) && j.id === id ? j : null;
  } catch {
    return null;
  }
}

/** Every status file below .render-status/, skipping the queue, locks, logs and temp files. */
export async function readAllStatuses(root: string): Promise<RenderStatusFile[]> {
  const out: RenderStatusFile[] = [];
  const walk = async (dir: string, top: boolean) => {
    let ents: import('node:fs').Dirent[];
    try {
      ents = await fs.readdir(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of ents) {
      if (top && RESERVED.has(e.name)) continue;
      const abs = path.join(dir, e.name);
      if (e.isDirectory()) {
        await walk(abs, false);
      } else if (e.isFile() && e.name.endsWith('.json')) {
        try {
          const j = JSON.parse(await fs.readFile(abs, 'utf8')) as unknown;
          // The file must sit at its own id's path, so a stray copy cannot shadow another episode.
          if (isStatusShape(j) && statusPath(root, j.id) === abs) out.push(j);
        } catch {
          /* half-written or hand-broken: skip */
        }
      }
    }
  };
  await walk(renderStatusDir(root), true);
  return out.sort((a, b) => a.id.localeCompare(b.id));
}

/** An active state whose worker is dead, or that has not been refreshed for 60 s, is stale. */
export function effectiveState(
  s: RenderStatusFile,
  now: number,
  alive: (pid: number) => boolean = isAlive,
): RenderState | 'stale' {
  if (!ACTIVE_STATES.has(s.status)) return s.status;
  const updated = Date.parse(s.updatedAt);
  if (!Number.isFinite(updated) || now - updated > 60_000) return 'stale';
  if (!Number.isInteger(s.pid) || s.pid <= 1 || !alive(s.pid)) return 'stale';
  return s.status;
}

/** elapsed × (total − done) / done, from rendered frames; null before the first frame. */
export function estimateRemainingMs(s: RenderStatusFile, now: number): number | null {
  const done = s.framesRendered;
  const total = s.totalFrames;
  const started = Date.parse(s.startedAt);
  if (!(done > 0) || !(total > 0) || !Number.isFinite(started)) return null;
  const elapsed = Math.max(0, now - started);
  return Math.max(0, Math.round((elapsed * (total - done)) / done));
}
