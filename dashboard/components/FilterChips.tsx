'use client';

import type { Platform } from '@/lib/types';
import { filtersFor, type Filter } from '@/lib/view';

export function FilterChips(props: {
  filter: Filter;
  onFilter: (f: Filter) => void;
  search: string;
  onSearch: (q: string) => void;
  counts: Record<Filter, number>;
  platforms: Platform[];
}) {
  const { filter, onFilter, search, onSearch, counts, platforms } = props;
  return (
    <div className="toolbar">
      <input
        type="search"
        placeholder="Search titles, descriptions…"
        aria-label="Search titles and descriptions"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
      <div role="group" aria-label="Filter episodes" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        {filtersFor(platforms).map((f) => (
          <button
            key={f.key}
            type="button"
            className={`chipf${filter === f.key ? ' on' : ''}`}
            aria-pressed={filter === f.key}
            onClick={() => onFilter(f.key)}
          >
            {f.label}
            {f.key !== 'all' && <span className="c">{counts[f.key]}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
