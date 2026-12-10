import fs from 'node:fs/promises';
import { resolvePlaylistCover } from '@/lib/api/files';
import { guarded } from '@/lib/api/guard';
import { getCtx } from '@/lib/ctx';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const TYPES: Record<string, string> = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp' };

/** A playlist's cover image, found through the config (niche + playlist id), never a client-supplied path. */
export function GET(req: Request) {
  return guarded(req, async () => {
    const u = new URL(req.url);
    const abs = await resolvePlaylistCover(getCtx(), u.searchParams.get('niche'), u.searchParams.get('id'));
    const body = await fs.readFile(abs);
    const ext = abs.slice(abs.lastIndexOf('.') + 1).toLowerCase();
    return new Response(new Uint8Array(body), {
      headers: { 'content-type': TYPES[ext] ?? 'application/octet-stream', 'content-length': String(body.length), 'x-content-type-options': 'nosniff', 'cache-control': 'no-store' },
    });
  });
}
