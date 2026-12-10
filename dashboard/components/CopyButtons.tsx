'use client';

import { useEffect, useRef, useState } from 'react';
import type { ParsedCopy, Platform } from '@/lib/types';
import { copyEntries } from '@/lib/view';

/** `ghost` + `short`: a quiet small button showing `short` (e.g. "title"), with `label` as its accessible name. */
export function CopyButton({ label, text, compact = false, ghost = false, short }: { label: string; text: string; compact?: boolean; ghost?: boolean; short?: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (t.current) clearTimeout(t.current); }, []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState('failed');
    }
    if (t.current) clearTimeout(t.current);
    t.current = setTimeout(() => setState('idle'), 1400);
  };
  return (
    <button
      type="button"
      className={`btn${compact ? ' sm' : ''}${ghost ? ' ghost' : ''}${state === 'copied' ? ' flash' : ''}`}
      onClick={copy}
      aria-live="polite"
      aria-label={short && state === 'idle' ? label : undefined}
      title={short ? label : undefined}
    >
      {state === 'copied' ? '✓ Copied' : state === 'failed' ? 'Copy failed' : `⧉ ${short ?? label}`}
    </button>
  );
}

export function CopyButtons({ copy, platforms }: { copy: ParsedCopy | null; platforms: Platform[] }) {
  const entries = copyEntries(copy, platforms);
  if (entries.length === 0) return null;
  return (
    <>
      {entries.map((c) => <CopyButton key={c.label} label={c.label} text={c.text} />)}
    </>
  );
}
