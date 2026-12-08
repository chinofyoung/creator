/**
 * Parses a single `Range: bytes=…` header against a file of `size` bytes.
 * null: no (or non-byte) range, serve the whole file. 'unsatisfiable': answer 416
 * (malformed, multi-range, start past the end, empty suffix, or an empty file).
 */
export function parseRange(header: string | null, size: number): { start: number; end: number } | 'unsatisfiable' | null {
  if (header === null || header === undefined) return null;
  const h = header.trim();
  if (!/^bytes\s*=/i.test(h)) return null;
  const m = /^bytes\s*=\s*(\d{0,15})\s*-\s*(\d{0,15})$/i.exec(h);
  if (!m || (m[1] === '' && m[2] === '')) return 'unsatisfiable';
  if (size <= 0) return 'unsatisfiable';
  if (m[1] === '') {
    const n = Number(m[2]);
    if (n === 0) return 'unsatisfiable';
    return { start: Math.max(0, size - n), end: size - 1 };
  }
  const start = Number(m[1]);
  const end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1);
  if (start >= size || start > end) return 'unsatisfiable';
  return { start, end };
}
