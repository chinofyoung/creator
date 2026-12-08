import { describe, expect, test } from 'vitest';
import type { RendersView } from '../lib/render/queue';
import type { Episode, NicheView, SeasonKey } from '../lib/types';
import {
  epLabel, filterEpisodes, formatCount, formatDuration, formatEta, formatLoudness, formatMB, newlyDone, panelJobs,
  pollInterval, queueSignature, queueSummary, renderPct, searchEpisodes, seasonStats, sidebarSummary, stepTrail,
  uploadedOn, type RenderRow,
} from '../lib/view';

function ep(over: Partial<Episode> & { number: number }): Episode {
  return {
    id: `still-unsolved/s1/${String(over.number).padStart(2, '0')}`,
    niche: 'still-unsolved',
    season: 's1',
    title: `Episode ${over.number}`,
    folder: null,
    files: [],
    video: null,
    otherVideos: [],
    copy: null,
    copyFile: null,
    scriptFile: null,
    thumbnail: null,
    status: 'in-production',
    uploaded: { youtube: false, facebook: false },
    manifest: null,
    renderable: false,
    ledgerNote: null,
    loudness: null,
    ...over,
  };
}
const video = { name: 'a.mp4', sizeBytes: 74_000_000, mtimeMs: 0, durationSec: 59 };

function nicheWith(counts: Record<string, number>): NicheView {
  return {
    slug: 'x', name: 'X', channel: 'C', tagline: 't', glyph: 'g', defaultSeason: null,
    seasons: Object.entries(counts).map(([key, n]) => ({
      key: key as SeasonKey, label: key, episodes: Array.from({ length: n }, (_, i) => ep({ number: i + 1 })),
    })),
  };
}

const NOW = Date.parse('2026-12-08T12:00:00Z');
const iso = (msAgo: number) => new Date(NOW - msAgo).toISOString();

function row(over: Partial<RenderRow>): RenderRow {
  return {
    id: 'still-unsolved/s1/02', status: 'rendering', effective: 'rendering', step: 'render', framesRendered: 1262,
    totalFrames: 2004, encodedFrames: 0, startedAt: iso(186_000), updatedAt: iso(500), finishedAt: null, outputPath: 'out/x.mp4',
    pid: 123, childPid: 124, replacing: false, loudness: null, warnings: [], error: null, etaMs: 108_000, ...over,
  };
}
function renders(over: Partial<RendersView>): RendersView {
  return { workerAlive: true, paused: false, queue: [], statuses: [], ...over };
}

describe('view helpers', () => {
  test('filterEpisodes not-youtube excludes undelivered and flagged', () => {
    const eps = [
      ep({ number: 1, video, status: 'delivered' }),
      ep({ number: 2, video, status: 'delivered', uploaded: { youtube: true, facebook: false } }),
      ep({ number: 3, status: 'ready', renderable: true }),
      ep({ number: 4 }),
    ];
    expect(filterEpisodes(eps, 'not-youtube').map((e) => e.number)).toEqual([1]);
    expect(filterEpisodes(eps, 'not-facebook').map((e) => e.number)).toEqual([1, 2]);
    expect(filterEpisodes(eps, 'ready').map((e) => e.number)).toEqual([3]);
    expect(filterEpisodes(eps, 'all')).toHaveLength(4);
  });

  test('searchEpisodes matches title and parsed copy', () => {
    const eps = [
      ep({ number: 1, title: 'The Mary Celeste' }),
      ep({ number: 2, copy: { ok: true, youtubeTitle: 'Ship found', youtubeDescription: 'Croatoan carved', facebookText: null, alternateTitles: [], tags: null, raw: '' } }),
    ];
    expect(searchEpisodes(eps, 'mary').map((e) => e.number)).toEqual([1]);
    expect(searchEpisodes(eps, 'CROATOAN').map((e) => e.number)).toEqual([2]);
    expect(searchEpisodes(eps, '  ')).toHaveLength(2);
  });

  test('seasonStats counts', () => {
    const eps = [
      ep({ number: 1, video, status: 'delivered', uploaded: { youtube: true, facebook: false } }),
      ep({ number: 2, video, status: 'rendering' }),
      ep({ number: 3, status: 'ready', renderable: true }),
      ep({ number: 4 }),
    ];
    const r = renders({ queue: [{ id: 'still-unsolved/s1/03', enqueuedAt: iso(0), overwrite: false, state: 'queued' }] });
    expect(seasonStats(eps, r)).toEqual({ episodes: 4, delivered: 2, active: 2, youtube: 1, facebook: 0 });
    expect(seasonStats([], null)).toEqual({ episodes: 0, delivered: 0, active: 0, youtube: 0, facebook: 0 });
  });

  test('sidebarSummary', () => {
    expect(sidebarSummary(nicheWith({ s1: 10, longform: 2 }))).toBe('S1 · 10 · LF 2');
    expect(sidebarSummary(nicheWith({ s1: 5 }))).toBe('S1 · 5');
    expect(sidebarSummary(nicheWith({ s1: 10, s2: 3 }))).toBe('S1 · 10 · S2 · 3');
    expect(sidebarSummary(nicheWith({}))).toBe('no episodes');
  });

  test('formatDuration / formatEta', () => {
    expect(formatDuration(59.4)).toBe('0:59');
    expect(formatDuration(529.03)).toBe('8:49');
    expect(formatDuration(null)).toBe('—');
    expect(formatDuration(3725)).toBe('1:02:05');
    expect(formatEta(108_000)).toBe('1:48');
    expect(formatEta(null)).toBe('—');
  });

  test('number, size, loudness and label formatting', () => {
    expect(formatCount(1262)).toBe('1 262');
    expect(formatCount(2004)).toBe('2 004');
    expect(formatCount(999)).toBe('999');
    expect(formatCount(1234567)).toBe('1 234 567');
    expect(formatMB(74_200_000)).toBe('74 MB');
    expect(formatLoudness({ lufs: -13.62, dbtp: -1.2 })).toBe('−13.6 LUFS · −1.2 dBTP');
    expect(epLabel({ season: 's1', number: 7 })).toBe('Ep07');
    expect(epLabel({ season: 's2', number: 1 })).toBe('S2 · Ep01');
    expect(epLabel({ season: 'longform', number: 2 })).toBe('LF02');
    expect(uploadedOn({ youtube: true, facebook: true })).toBe('YouTube/Facebook');
    expect(uploadedOn({ youtube: false, facebook: true })).toBe('Facebook');
    expect(uploadedOn({ youtube: false, facebook: false })).toBeNull();
  });

  test('renderPct and stepTrail', () => {
    expect(renderPct(row({}))).toBe(62);
    expect(renderPct(row({ status: 'encoding', effective: 'encoding', encodedFrames: 1002 }))).toBe(50);
    expect(renderPct(row({ totalFrames: 0 }))).toBe(0);
    const t = stepTrail(row({ framesRendered: 1263 }));
    expect(t.map((s) => s.label)).toEqual(['Prepare', 'Render 63%', 'Master', 'Preview', 'Deliver']);
    expect(t.map((s) => s.state)).toEqual(['done', 'now', 'todo', 'todo', 'todo']);
    const m = stepTrail(row({ status: 'mastering', effective: 'mastering', step: 'master' }));
    expect(m.map((s) => s.state)).toEqual(['done', 'done', 'now', 'todo', 'todo']);
    const f = stepTrail(row({ status: 'failed', effective: 'failed', step: 'master', error: 'boom' }));
    expect(f.map((s) => s.state)).toEqual(['done', 'done', 'fail', 'todo', 'todo']);
    const stale = stepTrail(row({ effective: 'stale' }));
    expect(stale[1].state).toBe('fail');
    const done = stepTrail(row({ status: 'done', effective: 'done', step: null }));
    expect(done.every((s) => s.state === 'done')).toBe(true);
  });

  test('panelJobs orders running, waiting, finished and fades old entries', () => {
    const r = renders({
      queue: [
        { id: 'still-unsolved/s1/02', enqueuedAt: iso(0), overwrite: false, state: 'running' },
        { id: 'still-unsolved/s1/03', enqueuedAt: iso(0), overwrite: false, state: 'queued' },
        { id: 'still-unsolved/s1/04', enqueuedAt: iso(0), overwrite: false, state: 'queued' },
      ],
      statuses: [
        row({}),
        row({ id: 'still-unsolved/s1/05', status: 'done', effective: 'done', finishedAt: iso(60_000) }),
        row({ id: 'still-unsolved/s1/06', status: 'failed', effective: 'failed', finishedAt: iso(11 * 60_000), error: 'x' }),
        row({ id: 'still-unsolved/s1/07', effective: 'stale', updatedAt: iso(2 * 60_000) }),
      ],
    });
    const jobs = panelJobs(r, NOW);
    expect(jobs.map((j) => [j.id.slice(-2), j.kind, j.position])).toEqual([
      ['02', 'running', null],
      ['07', 'stale', null],
      ['03', 'waiting', 1],
      ['04', 'waiting', 2],
      ['05', 'done', null],
    ]);
    expect(panelJobs(null, NOW)).toEqual([]);
  });

  test('panelJobs shows leftover queue items as paused', () => {
    const r = renders({
      workerAlive: false,
      paused: true,
      queue: [
        { id: 'still-unsolved/s1/02', enqueuedAt: iso(0), overwrite: false, state: 'running' },
        { id: 'still-unsolved/s1/03', enqueuedAt: iso(0), overwrite: false, state: 'queued' },
      ],
      statuses: [row({ effective: 'stale' })],
    });
    expect(panelJobs(r, NOW).map((j) => j.kind)).toEqual(['stale', 'paused']);
    expect(panelJobs(r, NOW).every((j) => j.inQueue)).toBe(true);
    expect(queueSummary(r)).toBe('paused');
    // Nothing progresses while paused: poll slowly until Resume.
    expect(pollInterval(r)).toBe(5000);
  });

  test('queueSummary and pollInterval', () => {
    const busy = renders({
      queue: [
        { id: 'a/s1/01', enqueuedAt: iso(0), overwrite: false, state: 'running' },
        { id: 'a/s1/02', enqueuedAt: iso(0), overwrite: false, state: 'queued' },
        { id: 'a/s1/03', enqueuedAt: iso(0), overwrite: false, state: 'queued' },
      ],
    });
    expect(queueSummary(busy)).toBe('1 running · 2 queued');
    expect(pollInterval(busy)).toBe(1000);
    const idle = renders({ statuses: [row({ status: 'done', effective: 'done' })] });
    expect(queueSummary(idle)).toBe('idle');
    expect(pollInterval(idle)).toBe(5000);
    expect(pollInterval(renders({ statuses: [row({ effective: 'stale' })] }))).toBe(5000);
    expect(pollInterval(null)).toBe(5000);
  });

  test('newlyDone and queueSignature', () => {
    const before = renders({ statuses: [row({})] });
    const after = renders({ statuses: [row({ status: 'done', effective: 'done', finishedAt: iso(0) })] });
    expect(newlyDone(null, after)).toEqual([]);
    expect(newlyDone(before, after)).toEqual(['still-unsolved/s1/02']);
    expect(newlyDone(after, after)).toEqual([]);
    expect(queueSignature(renders({ queue: [{ id: 'a/s1/01', enqueuedAt: '', overwrite: false, state: 'queued' }] }))).toBe('a/s1/01:queued');
  });
});
