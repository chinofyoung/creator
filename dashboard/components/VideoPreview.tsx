'use client';

import type { Episode } from '@/lib/types';
import { mediaUrl } from './hooks';

/**
 * Native player over /api/media, which answers Range requests, so seeking never loads the whole file.
 * Plays the episode's MP4, or `file` (a Short's delivered MP4): /api/media only serves plain file names
 * inside this episode's folder, so `file` can never reach outside it.
 */
export function VideoPreview({ ep, file, label }: { ep: Episode; file?: string; label?: string }) {
  const name = file ?? ep.video?.name;
  if (!name) return null;
  // Shorts are vertical whatever the season; only a longform episode's own video is widescreen.
  const wide = !file && ep.season === 'longform';
  const poster = wide && ep.thumbnail ? mediaUrl(ep.id, ep.thumbnail) : undefined;
  return (
    <div className={`preview${wide ? ' wide' : ''}`}>
      <video controls preload="metadata" src={mediaUrl(ep.id, name)} poster={poster} aria-label={`Preview of ${label ?? ep.title}`} />
    </div>
  );
}
