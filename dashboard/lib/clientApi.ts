// Client-safe JSON fetch helper (no React, no Node), shared by the hooks and the library sync.

export type ApiResult<T = Record<string, unknown>> = { ok: boolean; status: number; data: T & { error?: string } };

/** Default time limit for a mutating request (POST). Trash passes a longer one. */
export const MUTATION_TIMEOUT_MS = 30_000;
export const TRASH_TIMEOUT_MS = 120_000;

/**
 * JSON fetch that never throws: network failures and timeouts come back as status 0 with an error message.
 * POSTs are aborted after `timeoutMs` (default 30 s); GETs have no limit unless one is given.
 */
export async function api<T = Record<string, unknown>>(path: string, body?: unknown, opts: { timeoutMs?: number } = {}): Promise<ApiResult<T>> {
  const isPost = body !== undefined;
  const timeoutMs = opts.timeoutMs ?? (isPost ? MUTATION_TIMEOUT_MS : undefined);
  const ctrl = timeoutMs !== undefined ? new AbortController() : null;
  let timedOut = false;
  const timer = ctrl
    ? setTimeout(() => {
        timedOut = true;
        ctrl.abort();
      }, timeoutMs)
    : null;
  try {
    const res = await fetch(path, {
      method: isPost ? 'POST' : 'GET',
      headers: isPost ? { 'content-type': 'application/json' } : undefined,
      body: isPost ? JSON.stringify(body) : undefined,
      cache: 'no-store',
      signal: ctrl?.signal,
    });
    const text = await res.text();
    let data: T & { error?: string };
    try {
      data = (text ? JSON.parse(text) : {}) as T & { error?: string };
    } catch {
      data = { error: text.slice(0, 300) || `HTTP ${res.status}` } as T & { error?: string };
    }
    if (!res.ok && !data.error) data.error = `HTTP ${res.status}`;
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    const error = timedOut
      ? `The request timed out after ${Math.round((timeoutMs ?? 0) / 1000)} s. It may still finish on the server; the page will re-read the library.`
      : `Can't reach the dashboard server (${(err as Error).message})`;
    return { ok: false, status: 0, data: { error } as T & { error?: string } };
  } finally {
    if (timer) clearTimeout(timer);
  }
}
