'use client';

import { useEffect, useRef, useState } from 'react';
import type { ParsedCopy } from '@/lib/types';

function CopyButton({ label, text }: { label: string; text: string }) {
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
    <button type="button" className={`btn${state === 'copied' ? ' flash' : ''}`} onClick={copy} aria-live="polite">
      {state === 'copied' ? '✓ Copied' : state === 'failed' ? 'Copy failed' : `⧉ ${label}`}
    </button>
  );
}

export function CopyButtons({ copy }: { copy: ParsedCopy | null }) {
  if (!copy || !copy.ok) return null;
  return (
    <>
      {copy.youtubeTitle && <CopyButton label="YT title" text={copy.youtubeTitle} />}
      {copy.youtubeDescription && <CopyButton label="YT description" text={copy.youtubeDescription} />}
      {copy.facebookText && <CopyButton label="FB text" text={copy.facebookText} />}
    </>
  );
}
