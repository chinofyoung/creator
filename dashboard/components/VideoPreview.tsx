'use client';

import type { Episode } from '@/lib/types';
import { mediaUrl } from './hooks';

/** Native player over /api/media, which answers Range requests, so seeking never loads the whole file. */
export function VideoPreview({ ep }: { ep: Episode }) {
  if (!ep.video) return null;
  const wide = ep.season === 'longform';
  const poster = wide && ep.thumbnail ? mediaUrl(ep.id, ep.thumbnail) : undefined;
  return (
    <div className={`preview${wide ? ' wide' : ''}`}>
      <video controls preload="metadata" src={mediaUrl(ep.id, ep.video.name)} poster={poster} aria-label={`Preview of ${ep.title}`} />
    </div>
  );
}
