'use client';

export interface BannerItem {
  id: string;
  kind: 'warn' | 'error' | 'info';
  text: string;
  list?: string[];
  /** Label for the button when it does more than dismiss (for example "Retry"). */
  action?: string;
}

export function Banners({ items, onDismiss }: { items: BannerItem[]; onDismiss: (id: string) => void }) {
  if (items.length === 0) return null;
  return (
    <div className="banners" role="status" aria-live="polite">
      {items.map((b) => (
        <div key={b.id} className={`banner ${b.kind}`}>
          <div>
            {b.text}
            {b.list && b.list.length > 0 && (
              <ul>{b.list.map((l, i) => <li key={i}>{l}</li>)}</ul>
            )}
          </div>
          {b.action ? (
            <button type="button" className="btn" onClick={() => onDismiss(b.id)}>{b.action}</button>
          ) : (
            <button type="button" className="x" aria-label="Dismiss" onClick={() => onDismiss(b.id)}>×</button>
          )}
        </div>
      ))}
    </div>
  );
}
