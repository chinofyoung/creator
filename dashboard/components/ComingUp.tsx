'use client';

import { comingUp, formatPht } from '@/lib/schedule';
import type { NicheView } from '@/lib/types';
import { epLabel } from '@/lib/view';

/** The next upload slots across the whole niche (all seasons), soonest first. Today / this week are PHT. */
export function ComingUp({ niche, now }: { niche: NicheView; now: number }) {
  const { items, overdue } = comingUp(niche, now, 7);
  return (
    <section className="render upcoming" aria-label="Coming up">
      <h2>
        Coming up
        <span className="wstate">
          {overdue > 0 && <span className="over">{overdue} overdue</span>}
          <span>Philippine time</span>
        </span>
      </h2>
      {items.length === 0 ? (
        <div className="empty">Nothing scheduled yet. Pick a date in an episode&apos;s Upload plan.</div>
      ) : (
        <ol className="uplist">
          {items.map(({ ep, slot, when }) => (
            <li key={`${ep.id}:${slot.kind}`} className={when ? `u-${when}` : undefined}>
              <span className="uwhen">
                {when === 'today' ? <b className="tag">Today</b> : when === 'week' ? <b className="tag">This week</b> : null}
                <span className="pht">{formatPht(slot.at!)}</span>
              </span>
              <span className="uwhat">
                <span className="num">{epLabel(ep)}</span> {ep.title || 'Untitled'}
                <span className="sk"> · {slot.label}</span>
              </span>
              <span className={`pill ${slot.source === 'scheduled' ? 'p-run' : 'p-ready'}`}>{slot.source === 'scheduled' ? 'scheduled' : 'suggested'}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
