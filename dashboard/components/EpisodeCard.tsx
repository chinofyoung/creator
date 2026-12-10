'use client';

import { memo, useState } from 'react';
import type { Episode, Platform } from '@/lib/types';
import {
  cardKind, episodeControlsLayout, episodeRenderLabel, epLabel, fileLineStatus, formatDuration, formatLoudness, formatMB, renderPct, type RenderRow,
} from '@/lib/view';
import { CopyButtons } from './CopyButtons';
import { FileLine, UploadPlan, type EpisodeRowControls, type PlanActions, type ShortJobs } from './UploadPlan';
import { MiniUploadToggle, UploadToggle } from './UploadToggle';
import { VideoPreview } from './VideoPreview';

export interface CardActions extends PlanActions {
  onRender: (ep: Episode) => void;
  onToggle: (ep: Episode, platform: 'youtube' | 'facebook', value: boolean) => void;
  onOpen: (ep: Episode) => void;
  onTrash: (ep: Episode) => void;
  onScript: (ep: Episode) => void;
}

const PREPARED =
  'Prepared by Claude: script, voice-over, art and timeline are done. Press Render to make the video, master the loudness, and drop it into its folder.';
const CLEANED = 'Uploaded · local file cleaned up';
const REPLACING = 'Replacing the delivered file — the old MP4 goes to the Trash when this finishes.';

function pillFor(ep: Episode, row: RenderRow | undefined, position: number | null, stalled: 'paused' | 'stale' | null): { cls: string; text: string } {
  if (stalled === 'stale') return { cls: 'p-fail', text: 'Render stopped' };
  if (stalled === 'paused') return { cls: 'p-prod', text: 'Paused · waiting for Resume' };
  if (ep.status === 'rendering' || (row && ep.status !== 'queued')) {
    if (row && ['mastering', 'previewing', 'delivering'].includes(row.effective)) {
      const word = row.effective === 'mastering' ? 'Mastering' : row.effective === 'previewing' ? 'Making preview' : 'Delivering';
      return { cls: 'p-run', text: `${word}…` };
    }
    return { cls: 'p-run', text: `Rendering ${row ? renderPct(row) : 0}%` };
  }
  if (ep.status === 'queued') return { cls: 'p-run', text: position ? `Queued · #${position}` : 'Queued' };
  if (ep.status === 'delivered') return { cls: 'p-del', text: 'Delivered' };
  if (ep.status === 'ready') return { cls: 'p-ready', text: 'Ready to render' };
  return { cls: 'p-prod', text: 'In production' };
}

const hasText = (ep: Episode) => ep.files.some((f) => /\.(md|txt)$/i.test(f));

function EpisodeCardImpl(props: {
  ep: Episode;
  glyph: string;
  row: RenderRow | undefined;
  position: number | null;
  /** A leftover queue item with no live worker (after a crash or restart). */
  stalled: 'paused' | 'stale' | null;
  busy: { render?: boolean; youtube?: boolean; facebook?: boolean; plan?: boolean };
  actions: CardActions;
  /** Wall clock for the upload plan's overdue state. */
  now: number;
  /** The niche's platforms: one upload toggle each (bible-stories: YouTube only). */
  platforms: Platform[];
  /** Render queue state of this episode's Short jobs (`<id>#short1` …), by kind. */
  shortJobs?: ShortJobs;
  /** The niche has an upload schedule: the episode's controls go on its Upload plan row, not a side column. */
  scheduled?: boolean;
}) {
  const { ep, glyph, row, position, stalled, busy, actions, now, platforms, shortJobs, scheduled = false } = props;
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(false);
  const active = ep.status === 'queued' || ep.status === 'rendering' || !!row;
  const delivered = ep.video !== null;
  // 'cleaned': uploaded on every platform and the local MP4 was removed; it stays delivered, with no render action.
  const kind = cardKind(ep);
  const pill = pillFor(ep, row, position, stalled);
  const replacing = active && (row ? row.replacing : delivered);
  const copyOk = ep.copy?.ok ? ep.copy : null;
  const label = epLabel(ep);
  const inline = episodeControlsLayout(scheduled, ep) === 'inline';
  const renderLabel = (rerender: boolean) =>
    episodeRenderLabel({ rerender, stalled, queued: ep.status === 'queued', active, busy: !!busy.render });

  const toggles = (dim: boolean) => (
    <>
      {platforms.map((p) => (
        <UploadToggle key={p} platform={p} on={ep.uploaded[p]} disabled={dim} busy={busy[p]} onChange={(v) => actions.onToggle(ep, p, v)} />
      ))}
    </>
  );
  const scriptBtn = hasText(ep) ? (
    <button type="button" className="btn ghost" onClick={() => actions.onScript(ep)}>Script</button>
  ) : null;
  const previewBtn = (cls: string) => (
    <button type="button" className={cls} aria-expanded={preview} onClick={() => setPreview((p) => !p)}>
      {preview ? '■ Close preview' : '▶ Preview'}
    </button>
  );

  // Scheduled niches: the episode's own controls sit on its Upload plan row, like each Short's.
  const rowControls: EpisodeRowControls | undefined = inline
    ? {
        switches:
          kind === 'prod' ? null : (
            <>
              {platforms.map((p) => (
                <MiniUploadToggle
                  key={p}
                  platform={p}
                  subject="Episode"
                  showDot={platforms.length > 1}
                  on={ep.uploaded[p]}
                  disabled={kind === 'ready'}
                  busy={busy[p]}
                  onChange={(v) => actions.onToggle(ep, p, v)}
                />
              ))}
            </>
          ),
        status: (
          <FileLine
            chip={fileLineStatus(pill, row).chip}
            progress={fileLineStatus(pill, row).progress}
            label="Episode"
            done={kind === 'delivered'}
            info={
              kind === 'delivered' && ep.video ? (
                <span title={ep.video.name}>
                  {ep.video.name} · {formatMB(ep.video.sizeBytes)}
                  {ep.loudness && <> · {formatLoudness(ep.loudness)}</>}
                </span>
              ) : null
            }
            cleaned={kind === 'cleaned' ? CLEANED : undefined}
            actions={
              kind === 'delivered' || kind === 'ready' ? (
                <>
                  {kind === 'delivered' && previewBtn('btn sm')}
                  {kind === 'delivered' && ep.renderable && (
                    <button type="button" className="btn sm" aria-label="Re-render the episode" onClick={() => actions.onRender(ep)} disabled={active || !!stalled || busy.render}>
                      {renderLabel(true)}
                    </button>
                  )}
                  {kind === 'ready' && (
                    <button type="button" className="btn sm primary" aria-label="Render the episode" onClick={() => actions.onRender(ep)} disabled={active || !!stalled || busy.render}>
                      {renderLabel(false)}
                    </button>
                  )}
                </>
              ) : null
            }
          />
        ),
        after: preview && delivered ? <VideoPreview ep={ep} /> : null,
      }
    : undefined;

  // Inline layout: whole-folder actions (Folder, Delete — which also trashes the Shorts) in a footer row.
  const footer = !inline ? null : kind === 'delivered' ? (
    <>
      <button type="button" className="btn sm ghost" onClick={() => actions.onOpen(ep)} disabled={!ep.folder}>📂 Folder</button>
      <button type="button" className="btn sm ghost danger" onClick={() => actions.onTrash(ep)}>🗑 Delete</button>
    </>
  ) : kind === 'cleaned' && ep.folder ? (
    <>
      <button type="button" className="btn sm ghost" onClick={() => actions.onOpen(ep)}>📂 Folder</button>
      <button type="button" className="btn sm ghost danger" onClick={() => actions.onTrash(ep)}>🗑 Delete</button>
    </>
  ) : kind === 'ready' && (ep.folder || scriptBtn) ? (
    <>
      {ep.folder && <button type="button" className="btn sm ghost" onClick={() => actions.onOpen(ep)}>📂 Folder</button>}
      {scriptBtn}
    </>
  ) : null;

  return (
    <article className={`ep${inline ? ' inline' : ''}${open || preview ? ' open' : ''}${open ? ' expanded' : ''}`} aria-label={`${label} ${ep.title}`}>
      <div className={`thumb${kind === 'ready' ? ' t-ready' : kind === 'prod' ? ' t-prod' : ''}`} aria-hidden="true">
        {glyph}
        <span className="dur">{formatDuration(ep.video?.durationSec ?? null)}</span>
      </div>

      <div className="body">
        <div className="eptitle">
          <span className="num">{label}</span>
          <h3>{ep.title || 'Untitled'}</h3>
          <span className={`pill ${pill.cls}`}>{pill.text}</span>
        </div>

        {ep.playlist && <div className="meta plline">Playlist: {ep.playlist.name}</div>}

        {kind === 'prod' ? (
          <>
            <div className="desc" style={{ marginTop: 8 }}>Claude is still preparing this one.</div>
            {ep.ledgerNote && <div className="ledger">ledger › {ep.ledgerNote}</div>}
          </>
        ) : (
          <>
            {copyOk?.youtubeTitle && <div className="yttitle">{copyOk.youtubeTitle}</div>}
            {kind === 'ready' ? (
              <div className="desc" style={copyOk?.youtubeTitle ? undefined : { marginTop: 8 }}>{PREPARED}</div>
            ) : copyOk ? (
              copyOk.youtubeDescription ? (
                <button type="button" className="desc" aria-expanded={open} onClick={() => setOpen((o) => !o)} title={open ? 'Show less' : 'Show the full description'}>
                  {copyOk.youtubeDescription}
                </button>
              ) : (
                <div className="meta">No YouTube description in the post copy.</div>
              )
            ) : ep.copy ? (
              <div className="rawcopy">
                <div className="lbl">Couldn't parse — raw copy</div>
                <pre>{ep.copy.raw}</pre>
              </div>
            ) : (
              <div className="meta" style={{ marginTop: 8 }}>No post copy in this folder yet.</div>
            )}
            {replacing && <div className="meta warn">{REPLACING}</div>}
            {!inline && delivered && ep.video && (
              <div className="meta">
                {ep.video.name} · {formatMB(ep.video.sizeBytes)}
                {ep.loudness && <> · {formatLoudness(ep.loudness)}</>}
              </div>
            )}
            {ep.otherVideos.length > 0 && (
              <div className="warnchip">⚠ Other videos in this folder: {ep.otherVideos.join(', ')}</div>
            )}
            {!inline && kind === 'cleaned' && <div className="meta cleaned">{CLEANED}</div>}
            {kind === 'ready' && ep.ledgerNote && <div className="ledger">ledger › {ep.ledgerNote}</div>}
            {(kind === 'delivered' || kind === 'cleaned') && (copyOk || scriptBtn) && (
              <div className="copyrow">
                <CopyButtons copy={ep.copy} platforms={platforms} />
                {scriptBtn}
              </div>
            )}
          </>
        )}
        <UploadPlan ep={ep} now={now} busy={!!busy.plan} actions={actions} shortJobs={shortJobs} episodeControls={rowControls} />
        {footer && <div className="epfoot">{footer}</div>}
      </div>

      {!inline && (
        <div className="side">
          {kind === 'delivered' && (
            <>
              {toggles(false)}
              <div className="actions">
                {previewBtn('btn')}
                <button type="button" className="btn" onClick={() => actions.onOpen(ep)} disabled={!ep.folder}>📂 Folder</button>
                {ep.renderable ? (
                  <button type="button" className="btn" onClick={() => actions.onRender(ep)} disabled={active || !!stalled || busy.render}>
                    {renderLabel(true)}
                  </button>
                ) : null}
                <button type="button" className="btn danger" onClick={() => actions.onTrash(ep)} style={ep.renderable ? undefined : { gridColumn: '1 / -1' }}>🗑 Delete</button>
              </div>
            </>
          )}
          {kind === 'cleaned' && (
            <>
              {toggles(false)}
              {ep.folder && (
                <div className="actions">
                  <button type="button" className="btn" onClick={() => actions.onOpen(ep)}>📂 Folder</button>
                  <button type="button" className="btn danger" onClick={() => actions.onTrash(ep)}>🗑 Delete</button>
                </div>
              )}
            </>
          )}
          {kind === 'ready' && (
            <>
              <button type="button" className="btn primary big" onClick={() => actions.onRender(ep)} disabled={active || !!stalled || busy.render}>
                {renderLabel(false)}
              </button>
              {toggles(true)}
              {(ep.folder || scriptBtn) && (
                <div className="actions">
                  {ep.folder && <button type="button" className="btn" onClick={() => actions.onOpen(ep)}>📂 Folder</button>}
                  {scriptBtn}
                </div>
              )}
            </>
          )}
          {kind === 'prod' && (
            <button type="button" className="btn big" disabled>Not ready yet</button>
          )}
        </div>
      )}

      {!inline && preview && delivered && <VideoPreview ep={ep} />}
    </article>
  );
}

export const EpisodeCard = memo(EpisodeCardImpl);
