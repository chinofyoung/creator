'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

/**
 * A modal confirmation. `onConfirm` returns null on success (the dialog closes) or an error message, which
 * is shown inside the dialog so a refusal (for example "cancel the render first") is never lost.
 */
export function ConfirmDialog(props: {
  title: string;
  children?: ReactNode;
  confirmLabel: string;
  busyLabel?: string;
  tone?: 'danger' | 'primary';
  onConfirm: () => Promise<string | null>;
  onCancel: () => void;
  className?: string;
}) {
  const { title, children, confirmLabel, busyLabel, tone = 'danger', onConfirm, onCancel, className } = props;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    cancelRef.current?.focus();
    return () => prev?.focus?.();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !busy) onCancel();
      if (e.key === 'Tab' && boxRef.current) {
        const f = boxRef.current.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], input, [tabindex]:not([tabindex="-1"])');
        if (f.length === 0) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [busy, onCancel]);

  const confirm = async () => {
    setBusy(true);
    setError(null);
    const err = await onConfirm();
    setBusy(false);
    if (err) setError(err);
  };

  return (
    <div className="modal-wrap" onMouseDown={(e) => { if (e.target === e.currentTarget && !busy) onCancel(); }}>
      <div className={`modal${className ? ` ${className}` : ''}`} role="alertdialog" aria-modal="true" aria-labelledby={titleId} ref={boxRef}>
        <h4 id={titleId}>{title}</h4>
        {children}
        {error && <div className="err" role="alert">{error}</div>}
        <div className="row">
          <button type="button" className="btn ghost" ref={cancelRef} onClick={onCancel} disabled={busy}>Cancel</button>
          <button type="button" className={tone === 'danger' ? 'btn danger solid' : 'btn primary'} onClick={confirm} disabled={busy}>
            {busy ? busyLabel ?? 'Working…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
