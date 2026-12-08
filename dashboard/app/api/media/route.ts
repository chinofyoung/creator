import fs from 'node:fs/promises';
import { streamFile } from '@/lib/api/actions';
import { resolveEpisodeFile } from '@/lib/api/files';
import { guarded } from '@/lib/api/guard';
import { parseRange } from '@/lib/api/range';
import { getCtx } from '@/lib/ctx';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export function GET(req: Request) {
  return guarded(req, async () => {
    const u = new URL(req.url);
    const abs = await resolveEpisodeFile(getCtx(), u.searchParams.get('id') ?? '', u.searchParams.get('name') ?? '', ['.mp4', '.png']);
    const size = (await fs.stat(abs)).size;
    const type = abs.toLowerCase().endsWith('.png') ? 'image/png' : 'video/mp4';
    const base = { 'content-type': type, 'accept-ranges': 'bytes', 'x-content-type-options': 'nosniff', 'cache-control': 'no-store' };
    const range = parseRange(req.headers.get('range'), size);
    if (range === 'unsatisfiable') {
      return new Response(null, { status: 416, headers: { ...base, 'content-range': `bytes */${size}` } });
    }
    if (size === 0) return new Response(null, { status: 200, headers: { ...base, 'content-length': '0' } });
    const { start, end } = range ?? { start: 0, end: size - 1 };
    // Streamed from disk; the file is never buffered, and a client abort destroys the read stream.
    const body = streamFile(abs, start, end);
    return new Response(body, {
      status: range ? 206 : 200,
      headers: { ...base, 'content-length': String(end - start + 1), ...(range ? { 'content-range': `bytes ${start}-${end}/${size}` } : {}) },
    });
  });
}
