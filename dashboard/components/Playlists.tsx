'use client';

import { useState } from 'react';
import type { NicheView, PlaylistView } from '@/lib/types';
import { CopyButton } from './CopyButtons';

function PlaylistRow({ niche, p }: { niche: string; p: PlaylistView }) {
  const [open, setOpen] = useState(false);
  const n = p.episodeCount;
  return (
    <div className={`pl${open ? ' expanded' : ''}`}>
      {p.hasCover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="plcover" src={`/api/playlist-cover?niche=${encodeURIComponent(niche)}&id=${encodeURIComponent(p.id)}`} alt={`Cover for ${p.name}`} loading="lazy" />
      ) : (
        <div className="plcover none" aria-hidden="true">No cover</div>
      )}
      <div>
        <div className="plname">
          <span>{p.name}</span>
          <span className="count">{n} {n === 1 ? 'episode' : 'episodes'}</span>
        </div>
        <button type="button" className="desc" aria-expanded={open} onClick={() => setOpen((o) => !o)} title={open ? 'Show less' : 'Show the full description'}>
          {p.description}
        </button>
        <div className="copyrow">
          <CopyButton label="Copy name" text={p.name} compact />
          <CopyButton label="Copy description" text={p.description} compact />
        </div>
      </div>
    </div>
  );
}

/** The niche's YouTube playlists, for creating them in Studio. Hidden when the niche has none. */
export function Playlists({ niche }: { niche: NicheView }) {
  if (niche.playlists.length === 0) return null;
  return (
    <section className="render playlists" aria-label="Playlists">
      <h2>Playlists</h2>
      {niche.playlists.map((p) => <PlaylistRow key={p.id} niche={niche.slug} p={p} />)}
    </section>
  );
}
