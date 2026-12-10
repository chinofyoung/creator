'use client';

import type { Platform } from '@/lib/types';
import { statCells, type seasonStats } from '@/lib/view';

export function StatsRow({ stats, platforms }: { stats: ReturnType<typeof seasonStats>; platforms: Platform[] }) {
  const cells = statCells(stats, platforms);
  return (
    <div className="stats">
      {cells.map(([n, l]) => (
        <div className="stat" key={l}>
          <div className="n">{n}</div>
          <div className="l">{l}</div>
        </div>
      ))}
    </div>
  );
}
