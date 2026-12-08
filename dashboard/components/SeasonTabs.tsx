'use client';

import type { SeasonKey, SeasonView } from '@/lib/types';

export function SeasonTabs({ seasons, value, onChange }: { seasons: SeasonView[]; value: SeasonKey | null; onChange: (k: SeasonKey) => void }) {
  if (seasons.length === 0) return null;
  return (
    <div className="tabs" role="group" aria-label="Seasons">
      {seasons.map((s) => (
        <button
          key={s.key}
          type="button"
          aria-pressed={s.key === value}
          className={`tab${s.key === value ? ' active' : ''}`}
          onClick={() => onChange(s.key)}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}
