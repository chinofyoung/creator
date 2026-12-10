import { afterEach, describe, expect, test, vi } from 'vitest';
import { LibrarySync, type LibraryUpdater } from '../lib/librarySync';
import type { Episode, Library } from '../lib/types';

// Fixture data and a mocked fetch only: nothing here reaches a server or the filesystem.
const ID = 'still-unsolved/s1/01';

function lib(youtube: boolean): Library {
  const ep = {
    id: ID, niche: 'still-unsolved', season: 's1', number: 1, title: 'The Mary Celeste', folder: null, files: [],
    video: { name: 'a.mp4', sizeBytes: 1, mtimeMs: 0, durationSec: 59 }, otherVideos: [], copy: null, copyFile: null,
    scriptFile: null, thumbnail: null, status: 'delivered', uploaded: { youtube, facebook: false }, manifest: null,
    renderable: false, ledgerNote: null, loudness: null, plan: [], uploadedShorts: {}, shorts: [], playlist: null,
  } as Episode;
  return {
    niches: [{ slug: 'still-unsolved', name: 'Still Unsolved', channel: 'C', tagline: 't', glyph: 'g', platforms: ['youtube', 'facebook'], scheduled: false, playlists: [], defaultSeason: 's1', seasons: [{ key: 's1', label: 'Season 1', episodes: [ep] }] }],
    warnings: [],
    generatedAt: new Date(0).toISOString(),
  };
}

const setYt = (v: boolean): LibraryUpdater => (l) =>
  l && { ...l, niches: l.niches.map((n) => ({ ...n, seasons: n.seasons.map((s) => ({ ...s, episodes: s.episodes.map((e) => ({ ...e, uploaded: { ...e.uploaded, youtube: v } })) })) })) };

const ytOf = (l: Library | null) => l?.niches[0].seasons[0].episodes[0].uploaded.youtube;

function deferred<T>() {
  let resolve!: (v: T) => void;
  const promise = new Promise<T>((r) => { resolve = r; });
  return { promise, resolve };
}
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
const flush = () => new Promise((r) => setTimeout(r, 0));

/** A mocked fetch: each GET /api/library and POST /api/upload waits for the test to resolve it. */
function mockFetch() {
  const gets: ReturnType<typeof deferred<Response>>[] = [];
  const posts: ReturnType<typeof deferred<Response>>[] = [];
  vi.stubGlobal('fetch', vi.fn((url: string, init?: RequestInit) => {
    const d = deferred<Response>();
    if (url === '/api/library' && (init?.method ?? 'GET') === 'GET') gets.push(d);
    else if (url === '/api/upload' && init?.method === 'POST') posts.push(d);
    else throw new Error(`unexpected request ${init?.method} ${url}`);
    return d.promise;
  }));
  return { gets, posts };
}

function harness(initial: Library) {
  let state: Library | null = initial;
  let error: string | null = null;
  const sync = new LibrarySync({ set: (u) => { state = u(state); }, setError: (e) => { error = e; } });
  return { sync, get: () => state, err: () => error };
}

afterEach(() => vi.unstubAllGlobals());

describe('LibrarySync', () => {
  test('a stale in-flight GET cannot overwrite an optimistic toggle', async () => {
    const { gets, posts } = mockFetch();
    const h = harness(lib(false));

    // 1. A library GET starts (for example after a queue change), reading status.json before the write.
    const refreshing = h.sync.refresh();
    await flush();
    expect(gets).toHaveLength(1);

    // 2. The user flips YouTube on: optimistic patch, POST in flight.
    const toggling = h.sync.mutate({ apply: setYt(true), rollback: setYt(false), send: async () => {
      const { api } = await import('../lib/clientApi');
      return api('/api/upload', { id: ID, platform: 'youtube', value: true });
    } });
    await flush();
    expect(ytOf(h.get())).toBe(true);
    expect(posts).toHaveLength(1);

    // 3. The stale GET resolves with youtube:false. It must be discarded.
    gets[0].resolve(json(lib(false)));
    await refreshing;
    expect(ytOf(h.get())).toBe(true);

    // 4. The POST succeeds; a follow-up GET reads what is really in status.json.
    posts[0].resolve(json({ youtube: true, facebook: false, updatedAt: 'x' }));
    await toggling;
    await flush();
    expect(gets).toHaveLength(2);
    gets[1].resolve(json(lib(true)));
    await flush();
    await flush();
    expect(ytOf(h.get())).toBe(true);
    expect(h.err()).toBeNull();
  });

  test('a failed toggle rolls back and re-reads the library', async () => {
    const { gets, posts } = mockFetch();
    const h = harness(lib(false));
    const { api } = await import('../lib/clientApi');
    const p = h.sync.mutate({ apply: setYt(true), rollback: setYt(false), send: () => api('/api/upload', { id: ID, platform: 'youtube', value: true }) });
    await flush();
    expect(ytOf(h.get())).toBe(true);
    posts[0].resolve(json({ error: 'status.json is corrupt: conflict markers' }, 409));
    const r = await p;
    expect(r.ok).toBe(false);
    expect(r.data.error).toMatch(/corrupt/);
    expect(ytOf(h.get())).toBe(false);
    await flush();
    expect(gets).toHaveLength(1);
    gets[0].resolve(json(lib(false)));
    await flush();
    await flush();
    expect(ytOf(h.get())).toBe(false);
  });

  test('a GET that resolves while a mutation is still pending is discarded', async () => {
    const { gets, posts } = mockFetch();
    const h = harness(lib(false));
    const { api } = await import('../lib/clientApi');
    const p = h.sync.mutate({ apply: setYt(true), rollback: setYt(false), send: () => api('/api/upload', { id: ID, platform: 'youtube', value: true }) });
    await flush();
    // A refresh that starts after the mutation began, but before its POST lands.
    const r = h.sync.refresh();
    await flush();
    gets[0].resolve(json(lib(false)));
    await r;
    expect(ytOf(h.get())).toBe(true);
    posts[0].resolve(json({ youtube: true }));
    await p;
    await flush();
    gets[1].resolve(json(lib(true)));
    await flush();
    await flush();
    expect(ytOf(h.get())).toBe(true);
  });

  test('overlapping refreshes coalesce into one follow-up; errors keep the last data', async () => {
    const { gets } = mockFetch();
    const h = harness(lib(true));
    const a = h.sync.refresh();
    void h.sync.refresh();
    void h.sync.refresh();
    await flush();
    expect(gets).toHaveLength(1);
    gets[0].resolve(json({ error: 'boom' }, 500));
    await flush();
    await flush();
    expect(gets).toHaveLength(2);
    expect(h.err()).toMatch(/could not be loaded: boom/);
    gets[1].resolve(json(lib(false)));
    await a;
    expect(ytOf(h.get())).toBe(false);
    expect(h.err()).toBeNull();
  });

  test('a mutation that rejects leaves pending at 0, and later GETs apply', async () => {
    const { gets } = mockFetch();
    const h = harness(lib(false));
    const r = await h.sync.mutate({ apply: setYt(true), rollback: setYt(false), send: () => Promise.reject(new Error('socket hang up')) });
    expect(r.ok).toBe(false);
    expect(r.data.error).toBe('socket hang up');
    expect(ytOf(h.get())).toBe(false);
    expect(h.sync.pendingMutations).toBe(0);
    await flush();
    gets[0].resolve(json(lib(true)));
    await flush();
    await flush();
    expect(ytOf(h.get())).toBe(true);
  });

  test('a throwing updater still settles: pending drops to 0 and the library is re-read', async () => {
    const { gets } = mockFetch();
    const h = harness(lib(false));
    await expect(h.sync.mutate({ apply: () => { throw new Error('bad patch'); }, send: async () => ({ ok: true, status: 200, data: {} }) })).rejects.toThrow('bad patch');
    expect(h.sync.pendingMutations).toBe(0);
    await flush();
    expect(gets).toHaveLength(1);
    gets[0].resolve(json(lib(true)));
    await flush();
    await flush();
    expect(ytOf(h.get())).toBe(true);
  });

  test('a mutation that times out surfaces an error, leaves pending at 0, and the follow-up GET applies', async () => {
    vi.useFakeTimers();
    try {
      const gets: ReturnType<typeof deferred<Response>>[] = [];
      vi.stubGlobal('fetch', vi.fn((url: string, init?: RequestInit) => {
        if (url === '/api/library') {
          const d = deferred<Response>();
          gets.push(d);
          return d.promise;
        }
        // A POST that never answers, but honours its abort signal like a real fetch.
        return new Promise<Response>((_, reject) => {
          init?.signal?.addEventListener('abort', () => reject(new DOMException('The operation was aborted.', 'AbortError')));
        });
      }));
      const { api, MUTATION_TIMEOUT_MS } = await import('../lib/clientApi');
      const h = harness(lib(false));
      const p = h.sync.mutate({ apply: setYt(true), rollback: setYt(false), send: () => api('/api/upload', { id: ID, platform: 'youtube', value: true }) });
      await vi.advanceTimersByTimeAsync(MUTATION_TIMEOUT_MS - 1);
      expect(h.sync.pendingMutations).toBe(1);
      expect(ytOf(h.get())).toBe(true);
      await vi.advanceTimersByTimeAsync(1);
      const r = await p;
      expect(r.ok).toBe(false);
      expect(r.status).toBe(0);
      expect(r.data.error).toMatch(/timed out after 30 s/);
      expect(h.sync.pendingMutations).toBe(0);
      expect(ytOf(h.get())).toBe(false);
      // The follow-up refresh fired and is applied (the server did write after all).
      expect(gets).toHaveLength(1);
      gets[0].resolve(json(lib(true)));
      await vi.advanceTimersByTimeAsync(0);
      expect(ytOf(h.get())).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });

  test('trash gets a longer time limit than other mutations', async () => {
    const { MUTATION_TIMEOUT_MS, TRASH_TIMEOUT_MS } = await import('../lib/clientApi');
    expect(MUTATION_TIMEOUT_MS).toBe(30_000);
    expect(TRASH_TIMEOUT_MS).toBe(120_000);
  });

  test('a GET that started during a mutation but resolves after it settled is discarded', async () => {
    const { gets, posts } = mockFetch();
    const h = harness(lib(false));
    const { api } = await import('../lib/clientApi');
    const p = h.sync.mutate({ apply: setYt(true), rollback: setYt(false), send: () => api('/api/upload', { id: ID, platform: 'youtube', value: true }) });
    await flush();
    void h.sync.refresh(); // starts while the POST is pending
    await flush();
    expect(gets).toHaveLength(1);
    posts[0].resolve(json({ youtube: true }));
    await p; // settled: pending is 0, but the old GET predates the write
    gets[0].resolve(json(lib(false)));
    await flush();
    await flush();
    expect(ytOf(h.get())).toBe(true); // no flicker back to the stale value
    expect(gets).toHaveLength(2);
    gets[1].resolve(json(lib(true)));
    await flush();
    await flush();
    expect(ytOf(h.get())).toBe(true);
  });
});
