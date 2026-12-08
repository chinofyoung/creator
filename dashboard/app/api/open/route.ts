import { openEpisodeFolder } from '@/lib/api/actions';
import { guarded, json, readJson } from '@/lib/api/guard';
import { getCtx } from '@/lib/ctx';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export function POST(req: Request) {
  return guarded(req, async () => {
    const b = await readJson(req);
    await openEpisodeFolder(getCtx(), b.id as string);
    return json({ ok: true });
  });
}
