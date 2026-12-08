export function isLedgerDelivered(text: string): boolean {
  return /EPISODE DELIVERED/.test(text);
}

export function latestLedgerNote(text: string): string | null {
  const lines = text.replace(/^﻿/, '').split(/\r?\n/).map((l) => l.trim()).filter((l) => l !== '');
  if (lines.length === 0) return null;
  const isTask = (l: string) => /\bTask\s+\d+[a-z]?\b/i.test(l) && !/\b(agent|reviewer)\s+[0-9a-f]{8,}\b/i.test(l);
  let line = lines[lines.length - 1];
  for (let i = lines.length - 1; i >= 0; i--) {
    if (isTask(lines[i])) {
      line = lines[i];
      break;
    }
  }
  line = line.replace(/^-\s+/, '');
  return line.length > 160 ? line.slice(0, 159) + '…' : line;
}
