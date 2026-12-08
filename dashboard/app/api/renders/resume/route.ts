import { guarded, json } from '@/lib/api/guard';
import { getCtx } from '@/lib/ctx';
import { ensureWorker } from '@/lib/render/worker';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export function POST(req: Request) {
  return guarded(req, async () => json({ started: ensureWorker(getCtx()).started }));
}
