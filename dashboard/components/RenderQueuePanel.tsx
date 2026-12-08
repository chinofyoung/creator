'use client';

import type { ReactNode } from 'react';
import type { RendersView } from '@/lib/render/queue';
import type { Episode } from '@/lib/types';
import {
  epLabel, formatCount, formatEta, formatLoudness, panelJobs, renderPct, stepTrail, type PanelJob, type RenderRow,
} from '@/lib/view';

export interface EpisodeRef {
  ep: Episode;
  nicheName: string;
  nicheSlug: string;
}

function elapsedMs(s: RenderRow, now: number): number | null {
  const start = Date.parse(s.startedAt);
  if (!Number.isFinite(start)) return null;
  const end = s.finishedAt ? Date.parse(s.finishedAt) : s.effective === 'stale' ? Date.parse(s.updatedAt) : now;
  return Math.max(0, (Number.isFinite(end) ? end : now) - start);
}

function Eta({ job, now }: { job: PanelJob; now: number }): ReactNode {
  const s = job.status;
  if (job.kind === 'waiting') return 'waiting';
  if (job.kind === 'paused' && (!s || s.effective === 'queued')) return 'paused';
  if (!s) return 'starting…';
  const el = elapsedMs(s, now);
  const elapsed = el === null ? null : `${formatEta(el)} elapsed`;
  switch (s.effective) {
    case 'queued':
      return 'preparing…';
    case 'rendering':
      return (
        <>
          <span className="nw">{formatCount(s.framesRendered)} / {formatCount(s.totalFrames)} frames</span>
          <br />
          {s.etaMs !== null ? <b>{formatEta(s.etaMs)} left</b> : <b>estimating…</b>}
          {elapsed && <> · {elapsed}</>}
        </>
      );
    case 'encoding':
      return (
        <>
          <span className="nw">encoding {formatCount(s.encodedFrames)} / {formatCount(s.totalFrames)}</span>
          <br />{elapsed}
        </>
      );
    case 'mastering':
      return <><b>mastering loudness</b><br />{elapsed}</>;
    case 'previewing':
      return <><b>making the preview</b><br />{elapsed}</>;
    case 'delivering':
      return <><b>delivering</b><br />{elapsed}</>;
    case 'done':
      return s.loudness ? <span className="nw">{formatLoudness(s.loudness)}</span> : 'done';
    case 'failed':
      return <span style={{ color: 'var(--red)' }}>failed{elapsed ? ` after ${formatEta(el)}` : ''}</span>;
    case 'stale':
      return <span style={{ color: 'var(--red)' }}>stopped responding</span>;
    case 'cancelled':
      return 'cancelled';
    default:
      return null;
  }
}

function JobRow(props: { job: PanelJob; ref_: EpisodeRef | undefined; currentNiche: string | null; now: number; busy: boolean; onCancel: (id: string) => void; onRemove: (id: string) => void }) {
  const { job, ref_, currentNiche, now, busy, onCancel, onRemove } = props;
  const s = job.status;
  const title = ref_ ? `${epLabel(ref_.ep)} · ${ref_.ep.title}` : job.id;
  const otherNiche = ref_ && ref_.nicheSlug !== currentNiche ? ref_.nicheName : null;
  const showTrail = s && job.kind !== 'waiting' && !(job.kind === 'paused' && s.effective === 'queued');
  const pct = !s ? 0 : ['done', 'mastering', 'previewing', 'delivering'].includes(s.effective) ? 100 : renderPct(s);
  const barClass = job.kind === 'running' ? 'bar live' : job.kind === 'done' ? 'bar ok' : job.kind === 'failed' || job.kind === 'stale' ? 'bar bad' : 'bar';
  const isQueued = job.position !== null;
  const errText =
    job.kind === 'failed' ? s?.error ?? 'The render failed.' :
    job.kind === 'stale' ? s?.error ?? 'The render stopped responding: its worker exited, or the machine slept or restarted. The delivered file was not touched.' :
    null;
  return (
    <div className={`job${job.kind === 'done' || job.kind === 'cancelled' ? ' faded' : ''}`}>
      <div className="jt">
        <b title={title}>{title}{otherNiche && <span className="jn"> · {otherNiche}</span>}</b>
        {showTrail && s ? (
          <div className="steps">
            {stepTrail(s).map((st, i) => (
              <span key={i} style={{ display: 'contents' }}>
                {i > 0 && '› '}
                <span className={st.state === 'todo' ? undefined : st.state}>{st.state === 'done' ? '✓ ' : st.state === 'fail' ? '✕ ' : ''}{st.label}</span>
              </span>
            ))}
          </div>
        ) : (
          <div className="steps">{job.kind === 'paused' ? 'Paused' : 'Queued'}{job.position !== null ? ` · #${job.position}` : ''}</div>
        )}
      </div>
      <div className={barClass} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={`${title} progress`}>
        <i style={{ width: `${pct}%` }} />
      </div>
      <div className={`eta${job.kind === 'done' ? ' okc' : ''}`}><Eta job={job} now={now} /></div>
      <div>
        {job.kind === 'running' && !isQueued && (
          <button type="button" className="btn danger" onClick={() => onCancel(job.id)} disabled={busy}>
            {busy ? 'Cancelling…' : 'Cancel'}
          </button>
        )}
        {!isQueued && (job.kind === 'stale' || job.kind === 'paused') && job.inQueue && (
          <button type="button" className="btn ghost" onClick={() => onRemove(job.id)} disabled={busy}>
            {busy ? 'Removing…' : 'Remove'}
          </button>
        )}
        {isQueued && (
          <button type="button" className="btn ghost" onClick={() => onRemove(job.id)} disabled={busy}>
            {busy ? 'Removing…' : 'Remove'}
          </button>
        )}
      </div>
      {errText && <div className="joberr">{errText}</div>}
      {job.kind === 'done' && s && s.warnings.length > 0 && <div className="jobwarn">⚠ {s.warnings.join(' · ')}</div>}
    </div>
  );
}

export function RenderQueuePanel(props: {
  renders: RendersView | null;
  error: string | null;
  episodes: Map<string, EpisodeRef>;
  currentNiche: string | null;
  now: number;
  busyIds: Set<string>;
  onCancel: (id: string) => void;
  onRemove: (id: string) => void;
  onResume: () => void;
  resuming: boolean;
}) {
  const { renders, error, episodes, currentNiche, now, busyIds, onCancel, onRemove, onResume, resuming } = props;
  const jobs = panelJobs(renders, now);
  return (
    <section className="render" id="render-queue" aria-label="Render queue">
      <h2>
        <span>Render queue — one at a time</span>
        {renders?.paused ? (
          <span className="wstate paused">
            Paused: leftover jobs wait for Resume
            <button type="button" className="btn primary" onClick={onResume} disabled={resuming}>{resuming ? 'Resuming…' : '▶ Resume'}</button>
          </span>
        ) : (
          <span className="wstate">{renders ? (renders.workerAlive ? 'Worker running' : 'Idle') : '…'}</span>
        )}
      </h2>
      {error && <div className="joberr" style={{ marginBottom: 6 }}>{error}</div>}
      {jobs.length === 0 ? (
        <div className="empty">Nothing rendering. Press Render on a ready episode to queue it.</div>
      ) : (
        jobs.map((j) => (
          <JobRow
            key={j.id}
            job={j}
            ref_={episodes.get(j.id)}
            currentNiche={currentNiche}
            now={now}
            busy={busyIds.has(j.id)}
            onCancel={onCancel}
            onRemove={onRemove}
          />
        ))
      )}
    </section>
  );
}
