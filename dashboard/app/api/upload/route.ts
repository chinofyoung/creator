import { locateEpisode, validateId } from '@/lib/api/files';
import { BadRequest, guarded, json, readJson } from '@/lib/api/guard';
import { getCtx } from '@/lib/ctx';
import { setUploaded } from '@/lib/statusStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export function POST(req: Request) {
  return guarded(req, async () => {
    const b = await readJson(req);
    validateId(b.id);
    if (b.platform !== 'youtube' && b.platform !== 'facebook') throw new BadRequest('platform must be "youtube" or "facebook"');
    if (typeof b.value !== 'boolean') throw new BadRequest('value must be true or false');
    const ctx = getCtx();
    const loc = await locateEpisode(ctx, b.id as string);
    if (!loc.entry && !loc.folderAbs) throw new BadRequest('Unknown episode');
    return json(await setUploaded(ctx.root, b.id as string, b.platform, b.value));
  });
}
