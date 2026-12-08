// Client-safe library loader that keeps optimistic edits from being overwritten by stale reads.
import { api, type ApiResult } from './clientApi';
import type { Library } from './types';

export type LibraryUpdater = (prev: Library | null) => Library | null;

/**
 * Loads /api/library with no overlapping requests (a refresh asked for mid-flight becomes one follow-up run).
 *
 * Every mutation bumps a generation counter. A GET response is discarded when a mutation began after
 * that GET started, or while any mutation is still pending: it may have read status.json before the
 * write. Each mutation refreshes once it settles, so the page always ends on what is really on disk.
 */
export class LibrarySync {
  private generation = 0;
  private pending = 0;
  private busy = false;
  private again = false;

  constructor(
    private readonly cb: {
      set: (u: LibraryUpdater) => void;
      setError: (msg: string | null) => void;
    },
  ) {}

  refresh = async (): Promise<void> => {
    if (this.busy) {
      this.again = true;
      return;
    }
    this.busy = true;
    try {
      do {
        this.again = false;
        await this.loadOnce();
      } while (this.again);
    } finally {
      this.busy = false;
    }
  };

  private async loadOnce(): Promise<void> {
    const started = this.generation;
    const r = await api<Library>('/api/library');
    if (started !== this.generation || this.pending > 0) return; // stale: a mutation's refresh follows
    if (r.ok && Array.isArray(r.data.niches)) {
      const lib = r.data;
      this.cb.set(() => lib);
      this.cb.setError(null);
    } else {
      this.cb.setError(`The library could not be loaded: ${r.data.error ?? `HTTP ${r.status}`}`);
    }
  }

  /** Mutations started and not yet settled (exposed for tests). */
  get pendingMutations(): number {
    return this.pending;
  }

  /**
   * Runs one mutation: `apply` patches the library at once, `send` makes the request, `rollback` undoes
   * the patch if the request fails. Whatever happens (a rejected or timed-out request, or a throwing
   * updater), the pending count drops and the library is refreshed once it settles.
   */
  mutate = async <T,>(o: { apply?: LibraryUpdater; rollback?: LibraryUpdater; send: () => Promise<ApiResult<T>> }): Promise<ApiResult<T>> => {
    this.generation++;
    this.pending++;
    let r!: ApiResult<T>;
    try {
      if (o.apply) this.cb.set(o.apply);
      try {
        r = await o.send();
      } catch (err) {
        r = { ok: false, status: 0, data: { error: (err as Error).message } as T & { error?: string } };
      }
      if (!r.ok && o.rollback) this.cb.set(o.rollback);
    } finally {
      this.pending--;
      // A GET that started while this mutation was pending may predate its write: invalidate it too.
      this.generation++;
      void this.refresh();
    }
    return r;
  };
}
