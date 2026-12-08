// Pure, client-safe helpers for the dashboard UI. Type-only imports: nothing here touches Node.
import type { RendersView } from './render/queue';
import type { RenderState, RenderStatusFile } from './render/status';
import type { Episode, NicheView, SeasonKey } from './types';

export type Filter = 'all' | 'not-youtube' | 'not-facebook' | 'ready';
export type RenderRow = RendersView['statuses'][number];
export type Effective = RenderState | 'stale';

export const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'not-youtube', label: 'Not on YouTube' },
  { key: 'not-facebook', label: 'Not on Facebook' },
  { key: 'ready', label: 'Ready to render' },
];

/** Delivered means a playable MP4 is in the delivered folder (a re-render in progress keeps it delivered). */
export const isDelivered = (e: Episode) => e.video !== null;

export function filterEpisodes(eps: Episode[], f: Filter): Episode[] {
  switch (f) {
    case 'not-youtube':
      return eps.filter((e) => isDelivered(e) && !e.uploaded.youtube);
    case 'not-facebook':
      return eps.filter((e) => isDelivered(e) && !e.uploaded.facebook);
    case 'ready':
      return eps.filter((e) => e.status === 'ready');
    default:
      return eps;
  }
}

/** Case-insensitive match on the episode title, YouTube title, description and Facebook text. */
export function searchEpisodes(eps: Episode[], q: string): Episode[] {
  const needle = q.trim().toLowerCase();
  if (!needle) return eps;
  return eps.filter((e) => {
    const parts = [e.title, epLabel(e)];
    if (e.copy?.ok) parts.push(e.copy.youtubeTitle, e.copy.youtubeDescription, e.copy.facebookText ?? '');
    else if (e.copy) parts.push(e.copy.raw);
    return parts.some((p) => p.toLowerCase().includes(needle));
  });
}

const ACTIVE: ReadonlySet<string> = new Set(['queued', 'rendering', 'encoding', 'mastering', 'previewing', 'delivering']);

/** Ids that are in the queue or have a live (not stale) active status file. */
export function activeIds(renders: RendersView | null): Set<string> {
  const out = new Set<string>();
  if (!renders) return out;
  for (const q of renders.queue) out.add(q.id);
  for (const s of renders.statuses) if (ACTIVE.has(s.effective)) out.add(s.id);
  return out;
}

export function seasonStats(
  eps: Episode[],
  renders: RendersView | null,
): { episodes: number; delivered: number; active: number; youtube: number; facebook: number } {
  const act = activeIds(renders);
  let delivered = 0;
  let active = 0;
  let youtube = 0;
  let facebook = 0;
  for (const e of eps) {
    if (isDelivered(e)) {
      delivered++;
      if (e.uploaded.youtube) youtube++;
      if (e.uploaded.facebook) facebook++;
    }
    if (act.has(e.id) || e.status === 'queued' || e.status === 'rendering') active++;
  }
  return { episodes: eps.length, delivered, active, youtube, facebook };
}

/** `'S1 · 10 · LF 2'`: episode counts per numbered season, then longform. Empty seasons are skipped. */
export function sidebarSummary(n: NicheView): string {
  const parts: string[] = [];
  for (const s of n.seasons) {
    if (s.key === 'longform' || s.episodes.length === 0) continue;
    parts.push(`${s.key.toUpperCase()} · ${s.episodes.length}`);
  }
  const lf = n.seasons.find((s) => s.key === 'longform');
  if (lf && lf.episodes.length > 0) parts.push(`LF ${lf.episodes.length}`);
  return parts.length ? parts.join(' · ') : 'no episodes';
}

function clock(totalSec: number): string {
  const s = Math.max(0, totalSec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const ss = String(sec).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}

/** Video length, truncated to whole seconds: 59.4 → `0:59`, 529.03 → `8:49`, null → `—`. */
export function formatDuration(sec: number | null): string {
  if (sec === null || !Number.isFinite(sec)) return '—';
  return clock(Math.floor(sec));
}

/** Milliseconds as `M:SS` (rounded to the second): 108 000 → `1:48`. */
export function formatEta(ms: number | null): string {
  if (ms === null || !Number.isFinite(ms)) return '—';
  return clock(Math.round(ms / 1000));
}

/** `1262` → `1 262` (a space as the thousands separator). */
export function formatCount(n: number): string {
  return String(Math.max(0, Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function formatMB(bytes: number): string {
  return `${Math.round(bytes / 1_000_000)} MB`;
}

const minus = (n: number) => (n < 0 ? `−${Math.abs(n).toFixed(1)}` : n.toFixed(1));

/** `−13.6 LUFS · −1.2 dBTP` with a true minus sign. */
export function formatLoudness(l: { lufs: number; dbtp: number }): string {
  return `${minus(l.lufs)} LUFS · ${minus(l.dbtp)} dBTP`;
}

/** `Ep07`, `S2 · Ep01` for later seasons, `LF01` for longform. */
export function epLabel(e: { season: SeasonKey; number: number }): string {
  const nn = String(e.number).padStart(2, '0');
  if (e.season === 'longform') return `LF${nn}`;
  return e.season === 's1' ? `Ep${nn}` : `${e.season.toUpperCase()} · Ep${nn}`;
}

/** `YouTube`, `Facebook`, `YouTube/Facebook` or null. */
export function uploadedOn(u: { youtube: boolean; facebook: boolean }): string | null {
  if (u.youtube && u.facebook) return 'YouTube/Facebook';
  if (u.youtube) return 'YouTube';
  if (u.facebook) return 'Facebook';
  return null;
}

// ---------- render queue panel ----------

export type StepState = 'done' | 'now' | 'todo' | 'fail';
export interface StepView {
  label: string;
  state: StepState;
}

/** Percentage of the render step: frames rendered (then encoded) over the total. */
export function renderPct(s: Pick<RenderStatusFile, 'status' | 'framesRendered' | 'encodedFrames' | 'totalFrames' | 'step'>): number {
  if (!(s.totalFrames > 0)) return 0;
  if (s.status === 'done') return 100;
  const frames = s.status === 'encoding' ? s.encodedFrames : s.framesRendered;
  return Math.max(0, Math.min(100, Math.floor((frames / s.totalFrames) * 100)));
}

const STEP_INDEX: Record<string, number> = { render: 1, master: 2, preview: 3, deliver: 4 };
const STATE_INDEX: Partial<Record<Effective, number>> = {
  queued: 0, rendering: 1, encoding: 1, mastering: 2, previewing: 3, delivering: 4,
};

/** The trail `Prepare › Render NN% › Master › Preview › Deliver` for one status file. */
export function stepTrail(s: RenderRow): StepView[] {
  const pct = renderPct(s);
  const labels = ['Prepare', `Render ${pct}%`, 'Master', 'Preview', 'Deliver'];
  let at: number;
  let failed = false;
  if (s.effective === 'done') at = 5;
  else if (s.effective in STATE_INDEX) at = STATE_INDEX[s.effective]!;
  else {
    // failed, cancelled or stale: the step it stopped on.
    at = s.step ? STEP_INDEX[s.step] ?? 0 : 0;
    failed = s.effective !== 'cancelled';
  }
  return labels.map((label, i) => ({
    label: i === 1 && s.effective === 'done' ? 'Render' : label,
    state: i < at ? 'done' : i === at ? (s.effective === 'done' ? 'done' : failed ? 'fail' : s.effective === 'cancelled' ? 'todo' : 'now') : 'todo',
  }));
}

export type JobKind = 'running' | 'waiting' | 'paused' | 'done' | 'failed' | 'stale' | 'cancelled';

export interface PanelJob {
  id: string;
  kind: JobKind;
  /** 1-based position among waiting items. */
  position: number | null;
  status: RenderRow | null;
  /** True when the id still has a queue item, so it can be removed through /api/renders/cancel. */
  inQueue: boolean;
}

export const FADE_MS = 10 * 60_000;

/**
 * Rows for the render panel: running first, then waiting in queue order, then finished runs. Done, failed
 * and cancelled runs fade 10 minutes after `finishedAt`; stale runs 10 minutes after their last update
 * (unless still in the queue, where they show as paused until Resume).
 */
export function panelJobs(renders: RendersView | null, now: number): PanelJob[] {
  if (!renders) return [];
  const byId = new Map(renders.statuses.map((s) => [s.id, s]));
  const out: PanelJob[] = [];
  const seen = new Set<string>();
  let pos = 0;
  for (const q of renders.queue) {
    seen.add(q.id);
    const s = byId.get(q.id) ?? null;
    if (q.state === 'running') {
      // A finished file from an earlier run is ignored: the worker may not have written the new one yet.
      if (s?.effective === 'stale') out.push({ id: q.id, kind: 'stale', position: null, status: s, inQueue: true });
      else {
        const live = s && ACTIVE.has(s.effective) ? s : null;
        out.push({ id: q.id, kind: renders.paused ? 'paused' : 'running', position: null, status: live, inQueue: true });
      }
    } else {
      pos++;
      out.push({ id: q.id, kind: renders.paused ? 'paused' : 'waiting', position: pos, status: s && ACTIVE.has(s.effective) ? s : null, inQueue: true });
    }
  }
  // A live status file with no queue entry (e.g. a terminal `npm run deliver`).
  for (const s of renders.statuses) {
    if (seen.has(s.id)) continue;
    if (ACTIVE.has(s.effective)) {
      out.unshift({ id: s.id, kind: 'running', position: null, status: s, inQueue: false });
      continue;
    }
    const kind: JobKind | null =
      s.effective === 'done' ? 'done' : s.effective === 'failed' ? 'failed' : s.effective === 'cancelled' ? 'cancelled' : s.effective === 'stale' ? 'stale' : null;
    if (!kind) continue;
    const ref = Date.parse(kind === 'stale' ? s.updatedAt : s.finishedAt ?? s.updatedAt);
    if (!Number.isFinite(ref) || now - ref > FADE_MS) continue;
    out.push({ id: s.id, kind, position: null, status: s, inQueue: false });
  }
  const order: Record<JobKind, number> = { running: 0, stale: 1, paused: 2, waiting: 3, failed: 4, done: 5, cancelled: 6 };
  return out
    .map((j, i) => ({ j, i }))
    .sort((a, b) => order[a.j.kind] - order[b.j.kind] || a.i - b.i)
    .map(({ j }) => j);
}

/** Header line for the sidebar: `1 running · 2 queued`, `paused`, or `idle`. */
export function queueSummary(renders: RendersView | null): string {
  if (!renders) return '—';
  if (renders.paused) return 'paused';
  const running = renders.queue.filter((q) => q.state === 'running').length;
  const queued = renders.queue.filter((q) => q.state === 'queued').length;
  if (!running && !queued) return 'idle';
  return `${running} running · ${queued} queued`;
}

/** 1 s while anything is queued or active, 5 s when idle or paused. */
export function pollInterval(renders: RendersView | null): number {
  if (!renders) return 5000;
  // A paused queue (no live worker) makes no progress: poll slowly until something is live again.
  if (renders.paused && !renders.statuses.some((s) => ACTIVE.has(s.effective))) return 5000;
  return activeIds(renders).size > 0 ? 1000 : 5000;
}

/** Ids whose status turned `done` between two polls (by `finishedAt`, so a re-render counts again). */
export function newlyDone(prev: RendersView | null, next: RendersView): string[] {
  if (!prev) return [];
  const before = new Map(prev.statuses.map((s) => [s.id, s]));
  return next.statuses
    .filter((s) => s.effective === 'done')
    .filter((s) => {
      const p = before.get(s.id);
      return !p || p.effective !== 'done' || p.finishedAt !== s.finishedAt;
    })
    .map((s) => s.id);
}

/** A cheap signature of queue membership, so the library refetches when items join or leave. */
export function queueSignature(r: RendersView | null): string {
  return r ? r.queue.map((q) => `${q.id}:${q.state}`).join('|') : '';
}
