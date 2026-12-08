import { enqueueRender } from '@/lib/api/actions';
import { validateId } from '@/lib/api/files';
import { guarded, json, readJson } from '@/lib/api/guard';
import { getCtx } from '@/lib/ctx';
import { rendersView } from '@/lib/render/queue';
import { ensureWorker } from '@/lib/render/worker';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Polled every second by the UI: rendersView only does cheap pid checks, and the heartbeat-stale identity
// probe (a sync `ps`/powershell call) is cached for 30 s inside lockHolderAlive. Nothing here forces one.
export function GET(req: Request) {
  return guarded(req, async () => json(await rendersView(getCtx().root)));
}

export function POST(req: Request) {
  return guarded(req, async () => {
    const b = await readJson(req);
    validateId(b.id);
    const ctx = getCtx();
    const r = await enqueueRender(ctx, b.id as string, b.overwrite === true);
    if ('error' in r) return json(r, 400);
    if ('needsConfirm' in r) return json(r, 409);
    ensureWorker(ctx);
    return json(r);
  });
}
