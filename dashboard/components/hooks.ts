'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { RendersView } from '@/lib/render/queue';
import type { Library } from '@/lib/types';
import { api } from '@/lib/clientApi';
import { LibrarySync } from '@/lib/librarySync';
import { newlyDone, pollInterval, queueSignature } from '@/lib/view';

export { api, type ApiResult } from '@/lib/clientApi';

/**
 * Runs `fn` with no overlap: a call made while one is in flight is coalesced into a single follow-up run.
 */
function useSerial(fn: () => Promise<void>) {
  const busy = useRef(false);
  const again = useRef(false);
  const fnRef = useRef(fn);
  fnRef.current = fn;
  return useCallback(async () => {
    if (busy.current) {
      again.current = true;
      return;
    }
    busy.current = true;
    try {
      do {
        again.current = false;
        await fnRef.current();
      } while (again.current);
    } finally {
      busy.current = false;
    }
  }, []);
}

/**
 * The library, loaded through LibrarySync: no overlapping GETs, and a GET that may predate a mutation's
 * write is discarded. Use `mutate` for anything that changes files, so the page refreshes after it settles.
 */
export function useLibrary() {
  const [library, setLibrary] = useState<Library | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sync] = useState(() => new LibrarySync({ set: (u) => setLibrary(u), setError }));
  useEffect(() => {
    void sync.refresh();
  }, [sync]);
  return { library, error, refresh: sync.refresh, mutate: sync.mutate };
}

/**
 * Polls /api/renders: every 1 s while anything is queued or active, every 5 s when idle. Polls are chained
 * (the next is scheduled after the previous returns), so a slow status call never stacks requests.
 * `onChange` fires when a render turns done or queue membership changes, so the library can refetch.
 */
export function useRenders(onChange?: () => void) {
  const [renders, setRenders] = useState<RendersView | null>(null);
  const [error, setError] = useState<string | null>(null);
  const prev = useRef<RendersView | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stopped = useRef(false);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const poll = useSerial(async () => {
    const r = await api<RendersView>('/api/renders');
    let next = prev.current;
    if (r.ok && Array.isArray(r.data.queue)) {
      next = r.data;
      const before = prev.current;
      const changed = before !== null && (newlyDone(before, next).length > 0 || queueSignature(before) !== queueSignature(next));
      prev.current = next;
      setRenders(next);
      setError(null);
      if (changed) onChangeRef.current?.();
    } else {
      setError(`Render status could not be read: ${r.data.error ?? `HTTP ${r.status}`}`);
    }
    if (stopped.current) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => void poll(), r.ok ? pollInterval(next) : 5000);
  });

  useEffect(() => {
    stopped.current = false;
    void poll();
    return () => {
      stopped.current = true;
      if (timer.current) clearTimeout(timer.current);
    };
  }, [poll]);

  return { renders, error, refresh: poll };
}

/** A clock that ticks once a second while `active`, and also refreshes whenever `tick` changes. */
export function useNow(active: boolean, tick?: unknown): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    setNow(Date.now());
  }, [tick]);
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [active]);
  return now;
}

export const mediaUrl = (id: string, name: string) =>
  `/api/media?id=${encodeURIComponent(id)}&name=${encodeURIComponent(name)}`;
export const textUrl = (id: string, name: string) =>
  `/api/text?id=${encodeURIComponent(id)}&name=${encodeURIComponent(name)}`;

/** Wall clock for schedule states (overdue, today): refreshes every `everyMs` (default one minute). */
export function useClock(everyMs = 60_000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), everyMs);
    return () => clearInterval(t);
  }, [everyMs]);
  return now;
}
