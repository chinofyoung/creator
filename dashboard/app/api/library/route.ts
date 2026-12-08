import { guarded, json } from '@/lib/api/guard';
import { getCtx } from '@/lib/ctx';
import { buildLibrary } from '@/lib/library';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export function GET(req: Request) {
  return guarded(req, async () => json(await buildLibrary(getCtx())));
}
