import { locateEpisode, validateId } from '@/lib/api/files';
import { BadRequest, guarded, json, readJson } from '@/lib/api/guard';
import { getCtx } from '@/lib/ctx';
import { isSlotKind, nicheSlotKinds, normalizeIso } from '@/lib/schedule';
import { setSchedule } from '@/lib/statusStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** POST { id, kind, at }: saves an upload time (ISO 8601 with an offset, stored as +08:00) or clears it (null). */
export function POST(req: Request) {
  return guarded(req, async () => {
    const b = await readJson(req);
    validateId(b.id);
    if (!isSlotKind(b.kind)) throw new BadRequest('kind must be "episode", "short1", "short2" or "short3"');
    let at: string | null = null;
    if (b.at !== null) {
      at = normalizeIso(b.at);
      if (!at) throw new BadRequest('at must be an ISO 8601 date-time with an offset (e.g. 2027-01-09T21:00:00+08:00), or null to clear');
    }
    const ctx = getCtx();
    const loc = await locateEpisode(ctx, b.id as string);
    if (!loc.entry && !loc.folderAbs) throw new BadRequest('Unknown episode');
    if (!nicheSlotKinds(loc.niche).includes(b.kind)) throw new BadRequest(`This niche has no "${b.kind}" upload slot`);
    return json(await setSchedule(ctx.root, b.id as string, b.kind, at));
  });
}
