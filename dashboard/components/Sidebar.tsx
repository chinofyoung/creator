'use client';

import type { RendersView } from '@/lib/render/queue';
import type { NicheView } from '@/lib/types';
import { queueSummary, sidebarSummary } from '@/lib/view';

export function Sidebar(props: {
  niches: NicheView[];
  active: string | null;
  onSelect: (slug: string) => void;
  renders: RendersView | null;
  onQueue: () => void;
  onResume: () => void;
  resuming: boolean;
}) {
  const { niches, active, onSelect, renders, onQueue, onResume, resuming } = props;
  const summary = queueSummary(renders);
  return (
    <aside className="sidebar">
      <div className="brand">🎬 <span><b>Creator</b> Dashboard</span></div>
      <div className="navlabel">Niches</div>
      <nav aria-label="Niches">
        {niches.map((n) => (
          <a
            key={n.slug}
            href={`#${n.slug}`}
            className={`niche${n.slug === active ? ' active' : ''}`}
            aria-current={n.slug === active ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onSelect(n.slug);
            }}
          >
            {n.name} <small>{sidebarSummary(n)}</small>
          </a>
        ))}
      </nav>
      <div className="navlabel" style={{ marginTop: 14 }}>Renders</div>
      <button type="button" className="niche" onClick={onQueue}>
        Queue <small className={renders?.paused ? 'paused' : undefined}>{summary}</small>
      </button>
      {renders?.paused && (
        <button type="button" className="btn primary resume" onClick={onResume} disabled={resuming}>
          {resuming ? 'Resuming…' : '▶ Resume'}
        </button>
      )}
    </aside>
  );
}
