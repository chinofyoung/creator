'use client';

import type { seasonStats } from '@/lib/view';

export function StatsRow({ stats }: { stats: ReturnType<typeof seasonStats> }) {
  const cells: [string, string][] = [
    [String(stats.episodes), 'Episodes'],
    [String(stats.delivered), 'Delivered'],
    [String(stats.active), 'Rendering / queued'],
    [`${stats.youtube} / ${stats.delivered}`, 'On YouTube'],
    [`${stats.facebook} / ${stats.delivered}`, 'On Facebook'],
  ];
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
