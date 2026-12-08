import { cancelRender } from '@/lib/api/actions';
import { validateId } from '@/lib/api/files';
import { guarded, json, readJson } from '@/lib/api/guard';
import { getCtx } from '@/lib/ctx';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export function POST(req: Request) {
  return guarded(req, async () => {
    const b = await readJson(req);
    validateId(b.id);
    const r = await cancelRender(getCtx(), b.id as string);
    return r.ok ? json({ ok: true }) : json({ error: r.error }, r.status);
  });
}
