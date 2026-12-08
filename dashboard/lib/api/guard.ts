import { StatusFileCorruptError } from '../statusStore';

export const DEFAULT_ALLOWED = ['127.0.0.1:3333', 'localhost:3333'];

export class BadRequest extends Error {
  readonly status = 400;
}
export class Conflict extends Error {
  readonly status = 409;
}
export class TooLarge extends Error {
  readonly status = 413;
}

export type GuardResult = { ok: true } | { ok: false; status: 403; error: string };

/**
 * Every request must carry an allowed Host (DNS-rebinding guard). Anything but GET/HEAD must also carry an
 * Origin of `http://` plus an allowed host (cross-site POST guard).
 */
export function checkRequest(req: { method: string; headers: Headers }, allowed: string[] = DEFAULT_ALLOWED): GuardResult {
  const ok = allowed.map((a) => a.toLowerCase());
  const host = req.headers.get('host')?.toLowerCase();
  if (!host || !ok.includes(host)) return { ok: false, status: 403, error: 'Forbidden: unexpected Host header' };
  const m = req.method.toUpperCase();
  if (m !== 'GET' && m !== 'HEAD') {
    const origin = req.headers.get('origin')?.toLowerCase();
    if (!origin || !ok.some((a) => origin === `http://${a}`)) return { ok: false, status: 403, error: 'Forbidden: unexpected Origin header' };
  }
  return { ok: true };
}

export function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });
}

export function errorResponse(err: unknown): Response {
  if (err instanceof StatusFileCorruptError) return json({ error: `status.json is corrupt: ${err.message}` }, 409);
  const status = (err as { status?: number })?.status;
  if (status === 400 || status === 409 || status === 413) return json({ error: (err as Error).message }, status);
  const code = (err as NodeJS.ErrnoException)?.code;
  return json({ error: `${(err as Error)?.message ?? 'Internal error'}${code ? ` (${code})` : ''}` }, 500);
}

/** Runs the Origin/Host check first, then the handler; maps thrown errors to JSON responses. */
export async function guarded(req: Request, fn: () => Promise<Response>): Promise<Response> {
  const g = checkRequest(req);
  if (!g.ok) return json({ error: g.error }, g.status);
  try {
    return await fn();
  } catch (err) {
    return errorResponse(err);
  }
}

/** Small JSON body reader: object only, capped at 64 KB. */
export async function readJson(req: Request): Promise<Record<string, unknown>> {
  const text = await req.text();
  if (text.length > 65_536) throw new BadRequest('Request body too large');
  let v: unknown;
  try {
    v = text ? JSON.parse(text) : {};
  } catch {
    throw new BadRequest('Request body is not valid JSON');
  }
  if (!v || typeof v !== 'object' || Array.isArray(v)) throw new BadRequest('Request body must be a JSON object');
  return v as Record<string, unknown>;
}
