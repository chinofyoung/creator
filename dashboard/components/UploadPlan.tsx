'use client';

import { useState, type ReactNode } from 'react';
import { formatPht, isoToLocalInput, localInputToIso, slotState } from '@/lib/schedule';
import type { Episode, ShortInfo, ShortKind, SlotKind, UploadSlot } from '@/lib/types';
import { fileLineStatus, formatLoudness, shortCopyEntries, shortPill, shortPreviewFile, slotChip, type ShortJob } from '@/lib/view';
import { CopyButton } from './CopyButtons';
import { VideoPreview } from './VideoPreview';

export interface PlanActions {
  /** Saves (`at`, ISO +08:00) or clears (`null`) one slot. Resolves to an error message, or null. */
  onSchedule: (ep: Episode, kind: SlotKind, at: string | null) => Promise<string | null>;
  onShortToggle: (ep: Episode, kind: ShortKind, value: boolean) => void;
  /** Queues one Short as its own render job. */
  onRenderShort: (ep: Episode, kind: ShortKind) => void;
}

/** Render queue state of an episode's Short jobs, by kind. */
export type ShortJobs = Partial<Record<ShortKind, ShortJob>>;

/**
 * The episode's own controls, built by the card and placed in the Episode block (scheduled niches only):
 * `switches` on the header's right (upload toggles), `status` as the file line (usually a `FileLine`),
 * `after` under that (the episode preview player).
 */
export interface EpisodeRowControls {
  switches: ReactNode;
  status: ReactNode;
  after?: ReactNode;
}

/**
 * The second line of a plan block: the render chip (only when it isn't plain "Delivered") with a slim
 * progress bar while rendering; otherwise a check and the delivered file in muted text; actions on the right.
 */
export function FileLine(props: {
  /** The render chip; null when it would only say "Delivered" (see `fileLineStatus`). */
  chip: { cls: string; text: string } | null;
  progress: number | null;
  /** Muted file text (name · loudness); with `done`, it gets a check. */
  info?: ReactNode;
  done?: boolean;
  /** Green text instead of the file (uploaded, local file cleaned up). */
  cleaned?: string;
  actions?: ReactNode;
  label: string;
}) {
  const { chip, progress, info, done, cleaned, actions, label } = props;
  return (
    <div className="slotfile">
      {chip && <span className={`pill ${chip.cls}`}>{chip.text}</span>}
      {progress !== null && (
        <span className="slimbar" role="progressbar" aria-label={`${label} render progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
          <i style={{ width: `${progress}%` }} />
        </span>
      )}
      {cleaned ? (
        <span className="fileinfo cleaned">✓ {cleaned}</span>
      ) : info ? (
        <span className="fileinfo">{done && <span className="ok" aria-hidden="true">✓ </span>}{info}</span>
      ) : (
        <span className="fileinfo" aria-hidden="true" />
      )}
      {actions && <span className="fileacts">{actions}</span>}
    </div>
  );
}

/** A Short's file line: render chip / delivered file, ▶ Preview, Render / Re-render; the player below. */
function ShortRender(props: { ep: Episode; short: ShortInfo; job: ShortJob | undefined; actions: PlanActions }) {
  const { ep, short, job, actions } = props;
  const pill = shortPill(short, job);
  const { chip, progress } = fileLineStatus(pill, job?.row);
  const active = short.status === 'queued' || short.status === 'rendering' || !!job?.row;
  const stalled = job?.stalled ?? null;
  const [preview, setPreview] = useState(false);
  const file = shortPreviewFile(short);
  const label =
    stalled === 'stale' ? '↻ Render stopped' : stalled ? '↻ Paused' : short.status === 'queued' ? '↻ Queued…' : active ? '↻ Rendering…' :
    job?.busy ? '↻ Queuing…' : short.hasVideo ? '↻ Re-render' : '▶ Render';
  const info = short.deliveredFile ? (
    <span title={short.deliveredFile}>
      {short.deliveredFile}
      {short.hasVideo && short.loudness && <> · {formatLoudness(short.loudness)}</>}
    </span>
  ) : null;
  return (
    <>
      <FileLine
        chip={chip}
        progress={progress}
        info={info}
        done={short.hasVideo}
        label={short.label}
        actions={
          file || short.renderable ? (
            <>
              {file && (
                <button
                  type="button"
                  className="btn sm"
                  aria-expanded={preview}
                  aria-label={`${preview ? 'Close preview of' : 'Preview'} ${short.label}`}
                  onClick={() => setPreview((p) => !p)}
                >
                  {preview ? '■ Close preview' : '▶ Preview'}
                </button>
              )}
              {short.renderable && (
                <button
                  type="button"
                  // The block's one accent: Render when the Short is ready and has no video yet.
                  className={`btn sm${short.hasVideo ? '' : ' primary'}`}
                  aria-label={`${short.hasVideo ? 'Re-render' : 'Render'} ${short.label}`}
                  onClick={() => actions.onRenderShort(ep, short.kind)}
                  disabled={active || !!stalled || !!job?.busy}
                >
                  {label}
                </button>
              )}
            </>
          ) : null
        }
      />
      {preview && file && <VideoPreview ep={ep} file={file} label={`${ep.title} · ${short.label}`} />}
    </>
  );
}

/** The Short's own title (muted) and two small ghost copy buttons; nothing without copy. */
function ShortCopy({ short }: { short: ShortInfo }) {
  const entries = shortCopyEntries(short);
  if (entries.length === 0) return null;
  return (
    <div className="slotcopy">
      <span className="stitle" title={short.copy?.title}>{short.copy?.title ?? ''}</span>
      <span className="fileacts">
        {entries.map((c) => (
          <CopyButton key={c.label} label={c.label} text={c.text} compact ghost short={c.label.replace(/^Copy /, '')} />
        ))}
      </span>
    </div>
  );
}

function SlotRow(props: { ep: Episode; slot: UploadSlot; now: number; busy: boolean; actions: PlanActions; job?: ShortJob; controls?: EpisodeRowControls }) {
  const { ep, slot, now, busy, actions, job, controls } = props;
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const state = slotState(slot, now);
  const chip = slotChip(state);
  const isShort = slot.kind !== 'episode';
  const short = isShort ? ep.shorts?.find((x) => x.kind === slot.kind) : undefined;

  const open = () => {
    setValue(slot.at ? isoToLocalInput(slot.at) : '');
    setErr(null);
    setEditing(true);
  };
  const save = async (at: string | null) => {
    setErr(null);
    const e = await actions.onSchedule(ep, slot.kind, at);
    if (e) setErr(e);
    else setEditing(false);
  };
  const onSave = () => {
    const iso = localInputToIso(value);
    if (!iso) return setErr('Pick a date and time.');
    void save(iso);
  };

  return (
    <div className={`slot${isShort ? '' : ' main'}`}>
      <div className="slothead">
        <div className="slotleft">
          <span className="sl">{slot.label}</span>
          {slot.at ? (
            <span className="pht">{formatPht(slot.at)}</span>
          ) : state === 'uploaded' ? (
            <span className="et">No time recorded</span>
          ) : (
            <button type="button" className="linkbtn" onClick={open} disabled={busy}>Pick a date</button>
          )}
          {!editing && (slot.at || state === 'uploaded') && (
            <button type="button" className="quiet" onClick={open} disabled={busy} aria-label={`Edit upload time for ${slot.label}`}>Edit</button>
          )}
        </div>
        <div className="slotright">
          <span className={`pill ${chip.cls}`}>{chip.text}</span>
          {isShort && (
            <button
              type="button"
              role="switch"
              aria-checked={slot.uploaded}
              aria-label={`${slot.label} uploaded`}
              className="minisw"
              disabled={busy}
              title={slot.uploaded ? `Marked as uploaded` : `Mark ${slot.label} as uploaded`}
              onClick={() => actions.onShortToggle(ep, slot.kind as ShortKind, !slot.uploaded)}
            >
              <span className={`sw${slot.uploaded ? ' on' : ''}`} aria-hidden="true" />
            </button>
          )}
          {controls?.switches}
        </div>
      </div>
      {editing && (
        <div className="slotedit">
          <label>
            <span className="sr">Upload time for {slot.label}, Philippine time</span>
            <input type="datetime-local" value={value} onChange={(e) => setValue(e.target.value)} disabled={busy} />
          </label>
          <span className="et">PHT</span>
          <button type="button" className="btn sm primary" onClick={onSave} disabled={busy || !value}>Save</button>
          {slot.source === 'suggested' && slot.at && (
            <button type="button" className="btn sm" onClick={() => void save(slot.at)} disabled={busy}>Confirm suggested</button>
          )}
          {slot.source === 'scheduled' && (
            <button type="button" className="btn sm ghost danger" onClick={() => void save(null)} disabled={busy}>Clear</button>
          )}
          <button type="button" className="btn sm ghost" onClick={() => setEditing(false)} disabled={busy}>Cancel</button>
          {err && <div className="slotErr">{err}</div>}
        </div>
      )}
      {controls?.status}
      {controls?.after}
      {short && <ShortRender ep={ep} short={short} job={job} actions={actions} />}
      {short && <ShortCopy short={short} />}
    </div>
  );
}

export function UploadPlan(props: {
  ep: Episode;
  now: number;
  busy: boolean;
  actions: PlanActions;
  shortJobs?: ShortJobs;
  /** The episode's controls for its own block; without them the block only carries the schedule. */
  episodeControls?: EpisodeRowControls;
}) {
  const { ep, now, busy, actions, shortJobs, episodeControls } = props;
  if (!ep.plan || ep.plan.length === 0) return null;
  const hasShorts = (ep.shorts?.length ?? 0) > 0;
  return (
    <section className="plan" aria-label={hasShorts ? 'Upload plan and Shorts' : 'Upload plan'}>
      <div className="planhead">{hasShorts ? 'Upload plan · Shorts' : 'Upload plan'}</div>
      {ep.plan.map((slot) => (
        <SlotRow
          key={slot.kind}
          ep={ep}
          slot={slot}
          now={now}
          busy={busy}
          actions={actions}
          job={slot.kind === 'episode' ? undefined : shortJobs?.[slot.kind]}
          controls={slot.kind === 'episode' ? episodeControls : undefined}
        />
      ))}
    </section>
  );
}
