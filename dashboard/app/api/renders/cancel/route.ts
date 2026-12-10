import { cancelRender } from '@/lib/api/actions';
import { validateRenderTarget } from '@/lib/api/files';
import { guarded, json, readJson } from '@/lib/api/guard';
import { getCtx } from '@/lib/ctx';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export function POST(req: Request) {
  return guarded(req, async () => {
    const b = await readJson(req);
    const ctx = getCtx();
    const r = await cancelRender(ctx, validateRenderTarget(ctx, b));
    return r.ok ? json({ ok: true }) : json({ error: r.error }, r.status);
  });
}
