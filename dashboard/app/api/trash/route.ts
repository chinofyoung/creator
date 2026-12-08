import { trashEpisode, TrashFollowUpError, type TrashFn } from '@/lib/api/actions';
import { BadRequest, guarded, json, readJson } from '@/lib/api/guard';
import { getCtx } from '@/lib/ctx';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// The real Trash is loaded here, only when a confirmed request reaches it.
const realTrash: TrashFn = async (paths) => {
  const { default: trash } = await import('trash');
  await trash(paths, { glob: false });
};

export function POST(req: Request) {
  return guarded(req, async () => {
    const b = await readJson(req);
    if (b.confirm !== true) throw new BadRequest('confirm: true is required');
    const name = b.name === undefined || b.name === null ? null : (b.name as string);
    try {
      return json(await trashEpisode(getCtx(), b.id as string, name, realTrash));
    } catch (err) {
      if (err instanceof TrashFollowUpError) return json({ error: err.message, trashed: err.trashed }, 500);
      throw err;
    }
  });
}
