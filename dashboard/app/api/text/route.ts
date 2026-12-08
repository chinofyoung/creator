import fs from 'node:fs/promises';
import { resolveEpisodeFile } from '@/lib/api/files';
import { guarded, TooLarge } from '@/lib/api/guard';
import { getCtx } from '@/lib/ctx';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export function GET(req: Request) {
  return guarded(req, async () => {
    const u = new URL(req.url);
    const abs = await resolveEpisodeFile(getCtx(), u.searchParams.get('id') ?? '', u.searchParams.get('name') ?? '', ['.md', '.txt']);
    if ((await fs.stat(abs)).size > 1_048_576) throw new TooLarge('File is larger than 1 MB');
    const text = await fs.readFile(abs, 'utf8');
    return new Response(text, {
      headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' },
    });
  });
}
