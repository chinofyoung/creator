'use client';

import { memo, useState } from 'react';
import type { Episode } from '@/lib/types';
import { epLabel, formatDuration, formatLoudness, formatMB, renderPct, type RenderRow } from '@/lib/view';
import { CopyButtons } from './CopyButtons';
import { UploadToggle } from './UploadToggle';
import { VideoPreview } from './VideoPreview';

export interface CardActions {
  onRender: (ep: Episode) => void;
  onToggle: (ep: Episode, platform: 'youtube' | 'facebook', value: boolean) => void;
  onOpen: (ep: Episode) => void;
  onTrash: (ep: Episode) => void;
  onScript: (ep: Episode) => void;
}

const PREPARED =
  'Prepared by Claude: script, voice-over, art and timeline are done. Press Render to make the video, master the loudness, and drop it into its folder.';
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
  busy: { render?: boolean; youtube?: boolean; facebook?: boolean };
  actions: CardActions;
}) {
  const { ep, glyph, row, position, stalled, busy, actions } = props;
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(false);
  const active = ep.status === 'queued' || ep.status === 'rendering' || !!row;
  const delivered = ep.video !== null;
  const kind: 'delivered' | 'ready' | 'prod' = delivered ? 'delivered' : ep.manifest && ep.renderable ? 'ready' : 'prod';
  const pill = pillFor(ep, row, position, stalled);
  const replacing = active && (row ? row.replacing : delivered);
  const copyOk = ep.copy?.ok ? ep.copy : null;
  const label = epLabel(ep);

  const toggles = (dim: boolean) => (
    <>
      <UploadToggle platform="youtube" on={ep.uploaded.youtube} disabled={dim} busy={busy.youtube} onChange={(v) => actions.onToggle(ep, 'youtube', v)} />
      <UploadToggle platform="facebook" on={ep.uploaded.facebook} disabled={dim} busy={busy.facebook} onChange={(v) => actions.onToggle(ep, 'facebook', v)} />
    </>
  );
  const scriptBtn = hasText(ep) ? (
    <button type="button" className="btn ghost" onClick={() => actions.onScript(ep)}>Script</button>
  ) : null;

  return (
    <article className={`ep${open || preview ? ' open' : ''}${open ? ' expanded' : ''}`} aria-label={`${label} ${ep.title}`}>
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
            {delivered && ep.video && (
              <div className="meta">
                {ep.video.name} · {formatMB(ep.video.sizeBytes)}
                {ep.loudness && <> · {formatLoudness(ep.loudness)}</>}
              </div>
            )}
            {ep.otherVideos.length > 0 && (
              <div className="warnchip">⚠ Other videos in this folder: {ep.otherVideos.join(', ')}</div>
            )}
            {kind === 'ready' && ep.ledgerNote && <div className="ledger">ledger › {ep.ledgerNote}</div>}
            {kind === 'delivered' && (copyOk || scriptBtn) && (
              <div className="copyrow">
                <CopyButtons copy={ep.copy} />
                {scriptBtn}
              </div>
            )}
          </>
        )}
      </div>

      <div className="side">
        {kind === 'delivered' && (
          <>
            {toggles(false)}
            <div className="actions">
              <button type="button" className="btn" aria-expanded={preview} onClick={() => setPreview((p) => !p)}>
                {preview ? '■ Close preview' : '▶ Preview'}
              </button>
              <button type="button" className="btn" onClick={() => actions.onOpen(ep)} disabled={!ep.folder}>📂 Folder</button>
              {ep.renderable ? (
                <button type="button" className="btn" onClick={() => actions.onRender(ep)} disabled={active || !!stalled || busy.render}>
                  {stalled === 'stale' ? '↻ Render stopped' : stalled ? '↻ Paused' : ep.status === 'queued' ? '↻ Queued…' : active ? '↻ Rendering…' : busy.render ? '↻ Queuing…' : '↻ Re-render'}
                </button>
              ) : null}
              <button type="button" className="btn danger" onClick={() => actions.onTrash(ep)} style={ep.renderable ? undefined : { gridColumn: '1 / -1' }}>🗑 Delete</button>
            </div>
          </>
        )}
        {kind === 'ready' && (
          <>
            <button type="button" className="btn primary big" onClick={() => actions.onRender(ep)} disabled={active || !!stalled || busy.render}>
              {stalled === 'stale' ? 'Render stopped' : stalled ? 'Paused' : ep.status === 'queued' ? 'Queued…' : active ? 'Rendering…' : busy.render ? 'Queuing…' : '▶ Render'}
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

      {preview && delivered && <VideoPreview ep={ep} />}
    </article>
  );
}

export const EpisodeCard = memo(EpisodeCardImpl);
