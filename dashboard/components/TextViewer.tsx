'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { Episode } from '@/lib/types';
import { epLabel } from '@/lib/view';
import { textUrl } from './hooks';

const isText = (n: string) => /\.(md|txt)$/i.test(n);

/** Script, post copy and other text files of one episode, plus its file list with per-file Trash. */
export function TextViewer(props: { ep: Episode; onClose: () => void; onTrashFile: (name: string) => void; suspended: boolean }) {
  const { ep, onClose, onTrashFile, suspended } = props;
  const texts = ep.files.filter(isText);
  const first = ep.scriptFile && texts.includes(ep.scriptFile) ? ep.scriptFile : ep.copyFile && texts.includes(ep.copyFile) ? ep.copyFile : texts[0] ?? null;
  const [current, setCurrent] = useState<string | null>(first);
  const [text, setText] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => prev?.focus?.();
  }, []);

  useEffect(() => {
    if (suspended) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      // Keep Tab inside the dialog (it is aria-modal).
      if (e.key === 'Tab' && boxRef.current) {
        const f = boxRef.current.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], input, [tabindex]:not([tabindex="-1"])');
        if (f.length === 0) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (!boxRef.current.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, suspended]);

  useEffect(() => {
    if (!current) return;
    let live = true;
    setText(null);
    setError(null);
    fetch(textUrl(ep.id, current), { cache: 'no-store' })
      .then(async (r) => {
        const body = await r.text();
        if (!live) return;
        if (r.ok) setText(body);
        else {
          let msg = body;
          try { msg = (JSON.parse(body) as { error?: string }).error ?? body; } catch { /* plain text */ }
          setError(`Couldn't open ${current}: ${msg}`);
        }
      })
      .catch((e: Error) => live && setError(`Couldn't open ${current}: ${e.message}`));
    return () => { live = false; };
  }, [ep.id, current]);

  // Keep the selection valid when a file is trashed and the library refreshes.
  useEffect(() => {
    if (current && !ep.files.includes(current)) setCurrent(texts[0] ?? null);
  }, [ep.files, current, texts]);

  return (
    <div className="modal-wrap" onMouseDown={(e) => { if (e.target === e.currentTarget && !suspended) onClose(); }}>
      <div className="modal viewer" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={boxRef}>
        <div className="vhead">
          <div>
            <h4 id={titleId}>{epLabel(ep)} · {ep.title}</h4>
            {ep.folder && <div className="sub" style={{ fontSize: 12 }}>{ep.folder}/</div>}
          </div>
          <button type="button" className="btn ghost" ref={closeRef} onClick={onClose}>Close</button>
        </div>
        {texts.length > 0 ? (
          <>
            <div className="vtabs" role="group" aria-label="Text files">
              {texts.map((n) => (
                <button key={n} type="button" aria-pressed={n === current} className={`tab${n === current ? ' active' : ''}`} onClick={() => setCurrent(n)}>
                  {n}
                </button>
              ))}
            </div>
            {error ? <div className="err" role="alert" style={{ color: 'var(--red)', fontSize: 13 }}>{error}</div> : text === null ? <div className="loading">Loading…</div> : <pre>{text}</pre>}
          </>
        ) : (
          <div className="loading">No script or text files in this folder.</div>
        )}
        {ep.files.length > 0 && (
          <ul className="files" aria-label="Files in this folder">
            {ep.files.map((n) => (
              <li key={n}>
                <span>{n}</span>
                <button type="button" className="icon" aria-label={`Move ${n} to the Trash`} title="Move to Trash" onClick={() => onTrashFile(n)}>🗑</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
