import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from 'vitest';
import { isLedgerDelivered, latestLedgerNote } from '@/lib/parse/ledger';

const read = (f: string) => fs.readFileSync(path.join(__dirname, '../fixtures/copy', f), 'utf8');

test('ledger note skips agent-id lines', () => {
  expect(latestLedgerNote(read('ledger-sample.md'))).toBe('Task 4: complete (1 fix round). Task 5: sonnet dispatched.');
});

test('ledger note strips bullet, truncates, falls back, handles empty', () => {
  expect(latestLedgerNote('- Task 1: ok')).toBe('Task 1: ok');
  const long = latestLedgerNote('Task 1: ' + 'x'.repeat(300))!;
  expect(long.length).toBe(160);
  expect(long.endsWith('…')).toBe(true);
  expect(latestLedgerNote('no tasks here\nlast line')).toBe('last line');
  expect(latestLedgerNote('  \n')).toBeNull();
});

test('ledger delivered marker', () => {
  expect(isLedgerDelivered('x\nTask 5: DONE. EPISODE DELIVERED.')).toBe(true);
  expect(isLedgerDelivered('Task 5: running')).toBe(false);
});
