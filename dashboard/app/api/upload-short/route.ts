import { locateEpisode, validateId } from '@/lib/api/files';
import { BadRequest, guarded, json, readJson } from '@/lib/api/guard';
import { getCtx } from '@/lib/ctx';
import { isShortKind, nicheSlotKinds } from '@/lib/schedule';
import { setShortUploaded } from '@/lib/statusStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** POST { id, kind: "short1" | "short2" | "short3", value }: marks a Short as uploaded or not. */
export function POST(req: Request) {
  return guarded(req, async () => {
    const b = await readJson(req);
    validateId(b.id);
    if (!isShortKind(b.kind)) throw new BadRequest('kind must be "short1", "short2" or "short3"');
    if (typeof b.value !== 'boolean') throw new BadRequest('value must be true or false');
    const ctx = getCtx();
    const loc = await locateEpisode(ctx, b.id as string);
    if (!loc.entry && !loc.folderAbs) throw new BadRequest('Unknown episode');
    if (!nicheSlotKinds(loc.niche).includes(b.kind)) throw new BadRequest(`This niche has no "${b.kind}" upload slot`);
    return json(await setShortUploaded(ctx.root, b.id as string, b.kind, b.value));
  });
}
