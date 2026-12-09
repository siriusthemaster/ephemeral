// Bug bounty 9 Dec 2026 (Low, docs): the published H5 definition said "token-only" while measure() counts every stealth
// address with a token payment, also one that was paid ETH too (F34, 29 Oct). The method texts must say what the code counts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import { METHOD_NOTES } from '../lib/report.ts';

const here = dirname(fileURLToPath(import.meta.url));
const read = (p: string) => readFileSync(join(here, p), 'utf8');

test('METHOD_NOTES, METHODOLOGY.md and README describe H5 as every address with a token payment, never token-only', () => {
  const h5 = METHOD_NOTES.find((l) => l.startsWith('H5'));
  assert.ok(h5);
  assert.doesNotMatch(h5!, /token-only/u);
  assert.match(h5!, /also one that was paid ETH too/u);
  const method = read('../METHODOLOGY.md');
  const h5Lines = method.split('\n').filter((l) => /H5/u.test(l) && /gas funding|Gas funding/u.test(l));
  assert.ok(h5Lines.length >= 2);
  for (const l of h5Lines) assert.doesNotMatch(l, /token-only/u, l);
  const readme = read('../../README.md').split('\n').find((l) => l.startsWith('| H5 |'));
  assert.ok(readme);
  assert.doesNotMatch(readme!, /token-only/u);
});
