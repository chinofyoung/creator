'use client';

import type { NicheView, SeasonKey } from '@/lib/types';
import { SeasonTabs } from './SeasonTabs';

export function NicheHeader({ niche, season, onSeason }: { niche: NicheView; season: SeasonKey | null; onSeason: (k: SeasonKey) => void }) {
  return (
    <header className="nh">
      <div>
        <h1>{niche.name}</h1>
        <div className="sub">{niche.tagline}</div>
      </div>
      <SeasonTabs seasons={niche.seasons} value={season} onChange={onSeason} />
    </header>
  );
}
