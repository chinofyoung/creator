'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Banners, type BannerItem } from '@/components/Banners';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { EpisodeCard, type CardActions } from '@/components/EpisodeCard';
import { FilterChips } from '@/components/FilterChips';
import { ComingUp } from '@/components/ComingUp';
import { Playlists } from '@/components/Playlists';
import { api, useClock, useLibrary, useNow, useRenders } from '@/components/hooks';
import { NicheHeader } from '@/components/NicheHeader';
import { RenderQueuePanel, type EpisodeRef } from '@/components/RenderQueuePanel';
import type { ShortJobs } from '@/components/UploadPlan';
import { Sidebar } from '@/components/Sidebar';
import { StatsRow } from '@/components/StatsRow';
import { TextViewer } from '@/components/TextViewer';
import { TRASH_TIMEOUT_MS } from '@/lib/clientApi';
import { parseJobId } from '@/lib/parse/names';
import type { Episode, Library, SeasonKey, ShortKind, SlotKind, UploadSlot } from '@/lib/types';
import {
  FILTERS, epLabel, filterEpisodes, jobEpisodeId, jobTitle, panelJobs, searchEpisodes, seasonStats, uploadedOn, type Filter, type RenderRow,
} from '@/lib/view';

type Dialog =
  | { kind: 'trash'; ep: Episode; file: string | null }
  | { kind: 'overwrite'; ep: Episode; short?: ShortKind; deliveredFile: string; uploaded: { youtube: boolean; facebook: boolean } };

type Busy = { render?: boolean; youtube?: boolean; facebook?: boolean; plan?: boolean };
const NO_BUSY: Busy = {};
const ACTIVE = new Set(['queued', 'rendering', 'encoding', 'mastering', 'previewing', 'delivering']);

function patchEpisode(lib: Library | null, id: string, fn: (e: Episode) => Episode): Library | null {
  if (!lib) return lib;
  return {
    ...lib,
    niches: lib.niches.map((n) => ({
      ...n,
      seasons: n.seasons.map((s) => (s.episodes.some((e) => e.id === id) ? { ...s, episodes: s.episodes.map((e) => (e.id === id ? fn(e) : e)) } : s)),
    })),
  };
}

/** Patches one upload slot of an episode (optimistic update; the library refresh recomputes suggestions). */
const patchSlot = (e: Episode, kind: SlotKind, fn: (s: UploadSlot) => UploadSlot): Episode => ({
  ...e,
  plan: e.plan.map((s) => (s.kind === kind ? fn(s) : s)),
});
/** The episode slot is uploaded once every platform it targets is flagged. */
const withEpisodeUploaded = (e: Episode): Episode =>
  patchSlot(e, 'episode', (s) => ({ ...s, uploaded: s.platforms.every((p) => e.uploaded[p]) }));

const readHash = () => (typeof window === 'undefined' ? '' : decodeURIComponent(window.location.hash.slice(1)));

export default function Page() {
  const { library, error: libError, refresh: refreshLib, mutate } = useLibrary();
  const { renders, error: rendersError, refresh: refreshRenders } = useRenders(refreshLib);
  const [nicheSlug, setNicheSlug] = useState<string | null>(null);
  const [seasonBy, setSeasonBy] = useState<Record<string, SeasonKey>>({});
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const [banners, setBanners] = useState<BannerItem[]>([]);
  const [dismissedWarnings, setDismissedWarnings] = useState<string | null>(null);
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const [viewerId, setViewerId] = useState<string | null>(null);
  const [busy, setBusy] = useState<Record<string, Busy>>({});
  const [busyIds, setBusyIds] = useState<Set<string>>(new Set());
  const [resuming, setResuming] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const bannerSeq = useRef(0);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ----- feedback -----
  const addBanner = useCallback((kind: BannerItem['kind'], text: string) => {
    const id = `b${++bannerSeq.current}`;
    setBanners((b) => [...b.filter((x) => x.text !== text), { id, kind, text }]);
  }, []);
  const showToast = useCallback((text: string) => {
    setToast(text);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);
  const setEpBusy = useCallback((id: string, key: keyof Busy, on: boolean) => {
    setBusy((b) => {
      const next = { ...b, [id]: { ...b[id], [key]: on } };
      if (!Object.values(next[id]).some(Boolean)) delete next[id];
      return next;
    });
  }, []);
  const setIdBusy = useCallback((id: string, on: boolean) => {
    setBusyIds((s) => {
      const n = new Set(s);
      if (on) n.add(id);
      else n.delete(id);
      return n;
    });
  }, []);

  // ----- niche selection (kept in the URL hash) -----
  useEffect(() => {
    const sync = () => setNicheSlug(readHash() || null);
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  const selectNiche = useCallback((slug: string) => {
    setNicheSlug(slug);
    setFilter('all');
    setSearch('');
    window.history.replaceState(null, '', `#${slug}`);
  }, []);

  const niche = library ? library.niches.find((n) => n.slug === nicheSlug) ?? library.niches[0] ?? null : null;
  const seasonKey: SeasonKey | null = niche
    ? (seasonBy[niche.slug] && niche.seasons.some((s) => s.key === seasonBy[niche.slug]) ? seasonBy[niche.slug] : niche.defaultSeason ?? niche.seasons[0]?.key ?? null)
    : null;
  const season = niche?.seasons.find((s) => s.key === seasonKey) ?? null;
  const seasonEps = useMemo(() => season?.episodes ?? [], [season]);

  const episodesById = useMemo(() => {
    const m = new Map<string, EpisodeRef>();
    for (const n of library?.niches ?? []) for (const s of n.seasons) for (const e of s.episodes) m.set(e.id, { ep: e, nicheName: n.name, nicheSlug: n.slug });
    return m;
  }, [library]);

  const { rowById, positionById } = useMemo(() => {
    const rows = new Map<string, RenderRow>();
    const pos = new Map<string, number>();
    for (const s of renders?.statuses ?? []) if (ACTIVE.has(s.effective)) rows.set(s.id, s);
    let i = 0;
    for (const q of renders?.queue ?? []) if (q.state === 'queued') pos.set(q.id, ++i);
    return { rowById: rows, positionById: pos };
  }, [renders]);

  // Tick every second only while a job is running; otherwise each poll (a new `renders`) refreshes the clock.
  const now = useNow(renders?.queue.some((q) => q.state === 'running') ?? false, renders);
  // Leftover queue items after a crash: the card must say paused or stopped, not "Rendering 0%". A stale run
  // with no queue item is not included: that episode can simply be rendered again.
  const stalledById = useMemo(() => {
    const m = new Map<string, 'paused' | 'stale'>();
    for (const j of panelJobs(renders, Date.now())) if (j.inQueue && (j.kind === 'paused' || j.kind === 'stale')) m.set(j.id, j.kind);
    return m;
  }, [renders]);

  // Short jobs (`<episode id>#short1` …) grouped by episode, for the Short rows on each card. Rebuilt only
  // when the queue or busy state changes, so the memoized cards keep a stable prop otherwise.
  const shortJobsById = useMemo(() => {
    const m = new Map<string, ShortJobs>();
    const ids = new Set<string>([...rowById.keys(), ...positionById.keys(), ...stalledById.keys(), ...Object.keys(busy)]);
    for (const id of ids) {
      const p = parseJobId(id);
      if (!p?.short) continue;
      const jobs = m.get(p.episodeId) ?? {};
      jobs[p.short] = {
        row: rowById.get(id),
        position: positionById.get(id) ?? null,
        stalled: stalledById.get(id) ?? null,
        busy: !!busy[id]?.render,
      };
      m.set(p.episodeId, jobs);
    }
    return m;
  }, [rowById, positionById, stalledById, busy]);

  const clock = useClock();
  const stats = seasonStats(seasonEps, renders);
  const counts = useMemo(() => {
    const searched = searchEpisodes(seasonEps, search);
    return Object.fromEntries(FILTERS.map((f) => [f.key, filterEpisodes(searched, f.key).length])) as Record<Filter, number>;
  }, [seasonEps, search]);
  const shown = useMemo(() => searchEpisodes(filterEpisodes(seasonEps, filter), search), [seasonEps, filter, search]);

  // ----- actions -----
  /** Queues the episode, or one of its Shorts (`short`) as its own job. */
  const queueRender = useCallback(
    async (ep: Episode, overwrite: boolean, short?: ShortKind): Promise<string | null> => {
      const busyId = short ? `${ep.id}#${short}` : ep.id;
      const label = jobTitle(busyId, ep);
      setEpBusy(busyId, 'render', true);
      const r = await mutate({
        send: () =>
          api<{ queued?: boolean; position?: number; needsConfirm?: boolean; deliveredFile?: string; uploaded?: { youtube: boolean; facebook: boolean } }>(
            '/api/renders',
            short ? { id: ep.id, short, overwrite } : { id: ep.id, overwrite },
          ),
      });
      setEpBusy(busyId, 'render', false);
      if (r.status === 409 && r.data.needsConfirm) {
        setDialog({ kind: 'overwrite', ep, short, deliveredFile: r.data.deliveredFile ?? '', uploaded: r.data.uploaded ?? ep.uploaded });
        return null;
      }
      if (!r.ok) return `Couldn't queue ${label}: ${r.data.error}`;
      showToast(`Queued ${label}${r.data.position ? ` · #${r.data.position}` : ''}`);
      void refreshRenders();
      return null;
    },
    [mutate, refreshRenders, setEpBusy, showToast],
  );

  const actions: CardActions = useMemo(
    () => ({
      onRender: (ep) => {
        void queueRender(ep, false).then((err) => err && addBanner('error', err));
      },
      onRenderShort: (ep, kind) => {
        void queueRender(ep, false, kind).then((err) => err && addBanner('error', err));
      },
      onToggle: async (ep, platform, value) => {
        setEpBusy(ep.id, platform, true);
        // Optimistic: patched now, rolled back on error, and the library is re-read after the POST settles.
        const r = await mutate({
          apply: (l) => patchEpisode(l, ep.id, (e) => withEpisodeUploaded({ ...e, uploaded: { ...e.uploaded, [platform]: value } })),
          rollback: (l) => patchEpisode(l, ep.id, (e) => withEpisodeUploaded({ ...e, uploaded: { ...e.uploaded, [platform]: !value } })),
          send: () => api('/api/upload', { id: ep.id, platform, value }),
        });
        setEpBusy(ep.id, platform, false);
        if (!r.ok) {
          const where = platform === 'youtube' ? 'YouTube' : 'Facebook';
          addBanner('error', `The ${where} flag for ${epLabel(ep)} · ${ep.title} was not saved: ${r.data.error}`);
        }
      },
      onOpen: async (ep) => {
        const r = await api('/api/open', { id: ep.id });
        if (!r.ok) addBanner('error', `Couldn't open the folder for ${epLabel(ep)} · ${ep.title}: ${r.data.error}`);
      },
      onTrash: (ep) => setDialog({ kind: 'trash', ep, file: null }),
      onScript: (ep) => setViewerId(ep.id),
      onSchedule: async (ep, kind, at) => {
        setEpBusy(ep.id, 'plan', true);
        const before = ep.plan.find((s) => s.kind === kind);
        const r = await mutate({
          apply: (l) => patchEpisode(l, ep.id, (e) => patchSlot(e, kind, (s) => ({ ...s, at, source: at ? 'scheduled' : null }))),
          rollback: (l) => patchEpisode(l, ep.id, (e) => patchSlot(e, kind, (s) => (before ? { ...s, at: before.at, source: before.source } : s))),
          send: () => api('/api/schedule', { id: ep.id, kind, at }),
        });
        setEpBusy(ep.id, 'plan', false);
        if (!r.ok) return `Not saved: ${r.data.error}`;
        return null;
      },
      onShortToggle: async (ep, kind: ShortKind, value) => {
        setEpBusy(ep.id, 'plan', true);
        const set = (v: boolean) => (e: Episode) => patchSlot({ ...e, uploadedShorts: { ...e.uploadedShorts, [kind]: v } }, kind, (s) => ({ ...s, uploaded: v }));
        const r = await mutate({
          apply: (l) => patchEpisode(l, ep.id, set(value)),
          rollback: (l) => patchEpisode(l, ep.id, set(!value)),
          send: () => api('/api/upload-short', { id: ep.id, kind, value }),
        });
        setEpBusy(ep.id, 'plan', false);
        if (!r.ok) addBanner('error', `The Short upload flag for ${epLabel(ep)} · ${ep.title} was not saved: ${r.data.error}`);
      },
    }),
    [addBanner, mutate, queueRender, setEpBusy],
  );

  const cancelOrRemove = useCallback(
    async (id: string, verb: 'cancel' | 'remove') => {
      setIdBusy(id, true);
      const p = parseJobId(id);
      const body = p?.short ? { id: p.episodeId, short: p.short } : { id };
      const r = await mutate({ send: () => api('/api/renders/cancel', body) });
      setIdBusy(id, false);
      const label = jobTitle(id, episodesById.get(jobEpisodeId(id))?.ep);
      if (!r.ok) {
        // 409 is "finishing delivery, can't cancel": a notice, not a failure.
        if (r.status === 409) addBanner('info', `${label}: ${r.data.error}`);
        else addBanner('error', `Couldn't ${verb} ${label}: ${r.data.error}`);
      } else {
        showToast(verb === 'cancel' ? `Cancelling ${label}` : `Removed ${label} from the queue`);
      }
      void refreshRenders();
    },
    [addBanner, episodesById, mutate, refreshRenders, setIdBusy, showToast],
  );
  const onCancel = useCallback((id: string) => void cancelOrRemove(id, 'cancel'), [cancelOrRemove]);
  const onRemove = useCallback((id: string) => void cancelOrRemove(id, 'remove'), [cancelOrRemove]);

  const onResume = useCallback(async () => {
    setResuming(true);
    const r = await api<{ started?: boolean }>('/api/renders/resume', {});
    setResuming(false);
    if (!r.ok) addBanner('error', `Couldn't resume the queue: ${r.data.error}`);
    else showToast(r.data.started ? 'Resumed the render queue' : 'The render worker is already running');
    void refreshRenders();
  }, [addBanner, refreshRenders, showToast]);

  const confirmTrash = useCallback(
    async (ep: Episode, file: string | null): Promise<string | null> => {
      // mutate() re-reads the library afterwards, which also covers a 500 that still moved the folder.
      const r = await mutate({ send: () => api<{ trashed?: string[] }>('/api/trash', { id: ep.id, name: file, confirm: true }, { timeoutMs: TRASH_TIMEOUT_MS }) });
      if (!r.ok) return r.data.error ?? `HTTP ${r.status}`;
      setDialog(null);
      if (!file && viewerId === ep.id) setViewerId(null);
      showToast(`Moved ${file ?? `${epLabel(ep)} · ${ep.title}`} to the Trash`);
      return null;
    },
    [mutate, showToast, viewerId],
  );

  const closeDialog = useCallback(() => setDialog(null), []);
  const closeViewer = useCallback(() => setViewerId(null), []);
  const viewerEp = viewerId ? episodesById.get(viewerId)?.ep ?? null : null;
  const onTrashFile = useCallback((name: string) => viewerEp && setDialog({ kind: 'trash', ep: viewerEp, file: name }), [viewerEp]);

  // ----- banners: library warnings (dismissible until they change), load errors, action errors -----
  const warnSig = library?.warnings.join('\n') ?? '';
  const allBanners: BannerItem[] = [
    ...(libError ? [{ id: 'lib-error', kind: 'error' as const, text: library ? `${libError}. Showing the last loaded data.` : libError, action: 'Retry' }] : []),
    ...(library && library.warnings.length > 0 && dismissedWarnings !== warnSig
      ? [{ id: 'lib-warnings', kind: 'warn' as const, text: library.warnings.length === 1 ? 'The library loaded with a warning:' : `The library loaded with ${library.warnings.length} warnings:`, list: library.warnings }]
      : []),
    ...banners,
  ];
  const dismiss = (id: string) => {
    if (id === 'lib-warnings') setDismissedWarnings(warnSig);
    else if (id !== 'lib-error') setBanners((b) => b.filter((x) => x.id !== id));
    else void refreshLib();
  };

  return (
    <div className="app">
      <Sidebar
        niches={library?.niches ?? []}
        active={niche?.slug ?? null}
        onSelect={selectNiche}
        renders={renders}
        onQueue={() => document.getElementById('render-queue')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
        onResume={onResume}
        resuming={resuming}
      />
      <main className="main">
        {niche ? (
          <NicheHeader niche={niche} season={seasonKey} onSeason={(k) => setSeasonBy((m) => ({ ...m, [niche.slug]: k }))} />
        ) : (
          <header className="nh"><div><h1>Creator Dashboard</h1><div className="sub">{library ? 'No niches are configured.' : libError ? "Couldn't load the library." : 'Loading the library…'}</div></div></header>
        )}

        <Banners items={allBanners} onDismiss={dismiss} />

        {niche && <StatsRow stats={stats} platforms={niche.platforms} />}

        {niche && <ComingUp niche={niche} now={clock} />}

        {niche && <Playlists niche={niche} />}

        <RenderQueuePanel
          renders={renders}
          error={rendersError}
          episodes={episodesById}
          currentNiche={niche?.slug ?? null}
          now={now}
          busyIds={busyIds}
          onCancel={onCancel}
          onRemove={onRemove}
          onResume={onResume}
          resuming={resuming}
        />

        {niche && (
          <>
            <FilterChips filter={filter} onFilter={setFilter} search={search} onSearch={setSearch} counts={counts} platforms={niche.platforms} />
            <div className="eps">
              {shown.length === 0 ? (
                <div className="none">
                  {seasonEps.length === 0 ? 'No episodes in this season yet.' : 'No episodes match this filter.'}
                </div>
              ) : (
                shown.map((ep) => (
                  <EpisodeCard
                    key={ep.id}
                    ep={ep}
                    glyph={niche.glyph}
                    row={rowById.get(ep.id)}
                    position={positionById.get(ep.id) ?? null}
                    stalled={stalledById.get(ep.id) ?? null}
                    busy={busy[ep.id] ?? NO_BUSY}
                    actions={actions}
                    now={clock}
                    platforms={niche.platforms}
                    shortJobs={shortJobsById.get(ep.id)}
                    scheduled={niche.scheduled}
                  />
                ))
              )}
            </div>
          </>
        )}
        {!library && !libError && <div className="loadingpage">Loading the library…</div>}
      </main>

      {viewerEp && <TextViewer ep={viewerEp} onClose={closeViewer} onTrashFile={onTrashFile} suspended={dialog !== null} />}

      {dialog?.kind === 'trash' && (() => {
        // Read live by id, so a library refresh while the dialog is open keeps the list accurate.
        const ep = episodesById.get(dialog.ep.id)?.ep ?? dialog.ep;
        const { file } = dialog;
        const files = file ? [file] : ep.files;
        const flagged = uploadedOn(ep.uploaded, niche?.platforms);
        const showFlag = flagged && (!file || file === ep.video?.name);
        return (
          <ConfirmDialog
            title={`Move “${file ?? `${epLabel(ep)} · ${ep.title}`}” to the Trash?`}
            confirmLabel="Move to Trash"
            busyLabel="Moving…"
            onConfirm={() => confirmTrash(ep, file)}
            onCancel={closeDialog}
          >
            <ul>
              <li>Folder: {ep.folder ?? '(no folder)'}/</li>
              <li>
                {files.length} {files.length === 1 ? 'file' : 'files'}:
                <ul>{files.map((f) => <li key={f}>{f}</li>)}</ul>
              </li>
              {!file && <li>The whole folder is moved, including any hidden files and subfolders.</li>}
              {showFlag && <li className="flagged">Marked as uploaded on {flagged}. Deleting it here doesn&apos;t remove the online video.</li>}
            </ul>
            <div className="sub">You can restore it from the Trash.</div>
          </ConfirmDialog>
        );
      })()}

      {dialog?.kind === 'overwrite' && (() => {
        const { ep, short, deliveredFile, uploaded } = dialog;
        const flagged = uploadedOn(uploaded, niche?.platforms);
        return (
          <ConfirmDialog
            title={short ? `Replace the delivered ${jobTitle(`${ep.id}#${short}`, ep)} MP4?` : 'Replace the delivered MP4?'}
            confirmLabel="Replace and render"
            busyLabel="Queuing…"
            onConfirm={async () => {
              const err = await queueRender(ep, true, short);
              if (!err) setDialog(null);
              return err;
            }}
            onCancel={closeDialog}
          >
            <div className="sub">The old file goes to the Trash.</div>
            {deliveredFile && <ul><li>{deliveredFile}</li></ul>}
            {flagged && (
              <p className="danger-note">This {short ? 'Short' : 'episode'} is marked uploaded on {flagged}. Replacing the file won&apos;t update the online video.</p>
            )}
          </ConfirmDialog>
        );
      })()}

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
