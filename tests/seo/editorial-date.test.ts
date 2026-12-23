import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatEditorialDate } from '../../src/components/marketing/editorialDate';

test('editorial dates preserve their published calendar day', () => {
  assert.equal(formatEditorialDate('2025-12-14T12:00:00Z'), 'Dec 14, 2025');
  assert.equal(formatEditorialDate('2025-03-01'), 'Mar 1, 2025');
  assert.equal(formatEditorialDate('2025-02-30'), null);
  assert.equal(formatEditorialDate(''), null);
});
